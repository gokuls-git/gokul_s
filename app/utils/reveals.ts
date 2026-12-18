import { DURATION, EASE, TOGGLE_ACTIONS } from '~/constants/motion';
import { dur, gsap, SplitText } from '~/utils/gsap';

/**
 * Shared entrances, driven by markup:
 *   data-reveal="lines"  each line slides up from behind a mask
 *   data-reveal="fade"   fades and rises
 *   data-reveal-group    its children fade in one after another
 * Call inside a scene build, so cleanup is automatic.
 */
export function buildReveals(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-reveal="lines"]').forEach((element) => {
    SplitText.create(element, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          duration: dur(DURATION.slow),
          stagger: 0.08,
          ease: EASE.reveal,
          scrollTrigger: { trigger: element, start: 'top 85%', toggleActions: TOGGLE_ACTIONS },
        }),
    });
  });

  root.querySelectorAll<HTMLElement>('[data-reveal="fade"]').forEach((element) => {
    gsap.from(element, {
      autoAlpha: 0,
      y: 24,
      duration: dur(DURATION.base),
      ease: EASE.soft,
      scrollTrigger: { trigger: element, start: 'top 90%', toggleActions: TOGGLE_ACTIONS },
    });
  });

  root.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
    gsap.from(group.children, {
      autoAlpha: 0,
      y: 20,
      duration: dur(DURATION.base),
      stagger: 0.06,
      ease: EASE.soft,
      scrollTrigger: { trigger: group, start: 'top 88%', toggleActions: TOGGLE_ACTIONS },
    });
  });
}
