import type { MutableRefObject, RefObject } from 'react';
import { useRef } from 'react';

import { EASE, MEDIA, MOTION, REVEAL_EASE, type MediaConditions } from '~/constants/motion';
import { INTRO_WORDS } from '~/constants/site';
import { useSmoothScroll } from '~/hooks/useSmoothScroll';
import { dur, gsap, showHero, SplitText, useGSAP } from '~/utils/gsap';
import { playHeroIntro, shouldPlayIntro } from '~/utils/heroIntro';

const LIFT = gsap.utils.wrap([170, 300, 120, 340, 210, 90]);
const SPIN = gsap.utils.wrap([-7, 5, -3, 8, -5, 4]);

/** A playable intro on first visit, a short rise after that, then the break-apart on scroll. */
export function useHeroScene(
  scope: RefObject<HTMLElement>,
  ready: boolean,
  progress: MutableRefObject<number>,
) {
  const introPlayed = useRef(false);
  const { setLocked } = useSmoothScroll();

  useGSAP(
    () => {
      if (!ready) return undefined;
      const media = gsap.matchMedia(scope.current ?? undefined);

      media.add(MEDIA, (context) => {
        const { desktop, mobile, reduced, mouse } = context.conditions as MediaConditions;
        if (reduced) {
          showHero();
          return undefined;
        }

        const name = scope.current?.querySelector<HTMLElement>('[data-hero-name]');
        if (!name) return undefined;

        const split = SplitText.create(name, { type: 'chars', charsClass: 'char' });
        const chars = split.chars as HTMLElement[];

        // Build the scroll scene first: scrolling is locked during the intro, and the
        // intro only touches properties this scene leaves alone.
        if (desktop) buildDesktopScene(scope, split, progress);
        const stopDepth = mouse ? bindPointerDepth(scope) : undefined;
        if (mobile) {
          gsap.to(chars, {
            yPercent: (index: number) => (index % 2 ? -18 : -42),
            ease: 'none',
            scrollTrigger: {
              trigger: scope.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }

        const firstRun = !introPlayed.current;
        introPlayed.current = true;
        const overlay = scope.current?.querySelector<HTMLElement>('[data-intro]');

        if (firstRun && overlay && shouldPlayIntro()) {
          const stopIntro = playHeroIntro({
            chars,
            overlay,
            words: INTRO_WORDS,
            setLocked,
            reveal: gsap.utils.toArray<Element>(
              '[data-hero-fade] > *, [data-hero-svg], [data-hero-3d], .site-header, .chapter-rail',
              document,
            ),
          });
          showHero();
          return () => {
            stopIntro();
            stopDepth?.();
          };
        }

        showHero();
        if (firstRun) playShortRise(name, chars);
        return stopDepth;
      });

      return () => media.revert();
    },
    { scope, dependencies: [ready], revertOnUpdate: true },
  );
}

/** For return visits: letters rise out of a mask. */
function playShortRise(name: HTMLElement, chars: HTMLElement[]) {
  name.style.overflow = 'hidden';
  gsap.from(chars, {
    yPercent: 110,
    duration: dur(1.3),
    ease: REVEAL_EASE,
    stagger: 0.05,
    // The scroll scene needs letters to leave the name's box, so drop the mask here.
    onComplete: () => {
      name.style.overflow = '';
    },
  });
  gsap.from('[data-hero-fade] > *', {
    autoAlpha: 0,
    y: 20,
    duration: dur(1),
    delay: 0.5,
    stagger: 0.1,
    ease: 'power3.out',
  });
}

/** Desktop: the hero pins while the name splits and the stack rides the curve. */
function buildDesktopScene(
  scope: RefObject<HTMLElement>,
  split: SplitText,
  progress: MutableRefObject<number>,
) {
  const textPath = scope.current?.querySelector('textPath');
  const curve = { offset: 100 };

  gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: scope.current,
        start: 'top top',
        end: `+=${MOTION.heroPin}%`,
        pin: true,
        scrub: MOTION.scrub,
        anticipatePin: 1,
        onUpdate: (self) => {
          progress.current = self.progress;
        },
      },
    })
    .to('[data-hero-fade]', { autoAlpha: 0, y: -48, duration: 0.2 }, 0)
    .to(
      split.chars,
      {
        yPercent: (index: number) => -LIFT(index) * MOTION.scatter,
        rotation: (index: number) => SPIN(index) * MOTION.scatter,
        scale: 1.35,
        transformOrigin: '50% 100%',
        duration: 0.8,
        stagger: { each: 0.025, from: 'center' },
      },
      0,
    )
    .to(split.chars, { autoAlpha: 0, duration: 0.25, stagger: { each: 0.02, from: 'edges' } }, 0.62)
    .to('[data-hero-curve]', { autoAlpha: 0, duration: 0.2 }, 0.8)
    .to('[data-hero-3d-inner]', { autoAlpha: 0, yPercent: -12, duration: 0.3 }, 0.6)
    .to(
      curve,
      {
        offset: -95,
        duration: 1,
        onUpdate: () => textPath?.setAttribute('startOffset', `${curve.offset}%`),
      },
      0,
    );
}

/** Background layers drift against the pointer, nearer layers further. */
function bindPointerDepth(scope: RefObject<HTMLElement>) {
  const section = scope.current;
  if (!section) return undefined;

  const layers = [
    { selector: '[data-hero-svg]', depth: 0.6 },
    { selector: '[data-hero-3d-inner]', depth: 1.4 },
  ].flatMap(({ selector, depth }) => {
    const element = section.querySelector(selector);
    if (!element) return [];
    return [
      {
        depth,
        toX: gsap.quickTo(element, 'x', { duration: 1.1, ease: EASE.soft }),
        toY: gsap.quickTo(element, 'y', { duration: 1.1, ease: EASE.soft }),
      },
    ];
  });

  const onMove = (event: PointerEvent) => {
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;
    layers.forEach(({ depth, toX, toY }) => {
      toX(-x * MOTION.pointerDepth * 2 * depth);
      toY(-y * MOTION.pointerDepth * 2 * depth);
    });
  };

  window.addEventListener('pointermove', onMove, { passive: true });
  return () => window.removeEventListener('pointermove', onMove);
}
