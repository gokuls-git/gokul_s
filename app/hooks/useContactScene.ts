import type { RefObject } from 'react';

import {
  MEDIA,
  MOTION,
  REVEAL_EASE,
  TOGGLE_ACTIONS,
  type MediaConditions,
} from '~/constants/motion';
import { dur, gsap, SplitText, useGSAP } from '~/utils/gsap';

/** Sign-off reveal, plus letters that lean away from the cursor. */
export function useContactScene(scope: RefObject<HTMLElement>, ready: boolean) {
  useGSAP(
    () => {
      if (!ready) return undefined;
      const media = gsap.matchMedia(scope.current ?? undefined);

      media.add(MEDIA, (context) => {
        const { reduced, mouse } = context.conditions as MediaConditions;
        if (reduced) return;

        const title = scope.current?.querySelector<HTMLElement>('[data-contact-title]');
        const mask = title?.querySelector<HTMLElement>('.mask-bleed');
        if (!title || !mask) return;

        const split = SplitText.create(mask, {
          type: 'words,chars',
          charsClass: 'char',
          aria: 'none',
        });

        gsap.from(split.chars, {
          yPercent: 115,
          duration: dur(1.1),
          stagger: 0.035,
          ease: REVEAL_EASE,
          scrollTrigger: { trigger: title, start: 'top 85%', toggleActions: TOGGLE_ACTIONS },
        });

        gsap.from('[data-socials] li', {
          autoAlpha: 0,
          y: 26,
          duration: dur(0.8),
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-socials]',
            start: 'top 92%',
            toggleActions: TOGGLE_ACTIONS,
          },
        });

        return mouse ? bindCursorText(title, split.chars as HTMLElement[]) : undefined;
      });

      return () => media.revert();
    },
    { scope, dependencies: [ready], revertOnUpdate: true },
  );
}

interface Letter {
  element: HTMLElement;
  centerX: number;
  centerY: number;
  toX: gsap.QuickToFunc;
  toY: gsap.QuickToFunc;
}

function bindCursorText(title: HTMLElement, chars: HTMLElement[]) {
  const letters: Letter[] = chars.map((element) => ({
    element,
    centerX: 0,
    centerY: 0,
    toX: gsap.quickTo(element, 'x', { duration: 0.45, ease: 'power3.out' }),
    toY: gsap.quickTo(element, 'y', { duration: 0.45, ease: 'power3.out' }),
  }));

  // Measure once per entry, not per mouse move, to keep layout reads out of the hot path.
  let left = 0;
  const measure = () => {
    const box = title.getBoundingClientRect();
    left = box.left;
    letters.forEach((letter) => {
      const rect = letter.element.getBoundingClientRect();
      letter.centerX = rect.left + rect.width / 2 - box.left;
      letter.centerY = rect.top + rect.height / 2 - box.top;
    });
  };

  const onMove = (event: PointerEvent) => {
    const top = title.getBoundingClientRect().top; // the page may scroll while hovering
    const pointerX = event.clientX - left;
    const pointerY = event.clientY - top;

    letters.forEach(({ element, centerX, centerY, toX, toY }) => {
      const dx = centerX - pointerX;
      const dy = centerY - pointerY;
      const distance = Math.hypot(dx, dy) || 1;
      const force = Math.max(0, 1 - distance / MOTION.cursorRadius);
      toX((dx / distance) * force * MOTION.cursorPush);
      toY((dy / distance) * force * MOTION.cursorPush);
      element.classList.toggle('is-near', force > 0.3);
    });
  };

  const onLeave = () => {
    letters.forEach(({ element, toX, toY }) => {
      toX(0);
      toY(0);
      element.classList.remove('is-near');
    });
  };

  title.addEventListener('pointerenter', measure);
  title.addEventListener('pointermove', onMove);
  title.addEventListener('pointerleave', onLeave);

  return () => {
    title.removeEventListener('pointerenter', measure);
    title.removeEventListener('pointermove', onMove);
    title.removeEventListener('pointerleave', onLeave);
  };
}
