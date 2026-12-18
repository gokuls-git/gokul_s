import type { RefObject } from 'react';

import { EASE, MEDIA, MOTION, TOGGLE_ACTIONS, type MediaConditions } from '~/constants/motion';
import { dur, gsap, ScrollTrigger, useGSAP } from '~/utils/gsap';

/** On phones this is a plain stack. On desktop it pins and scrolls sideways. */
export function useExperienceScene(scope: RefObject<HTMLElement>, ready: boolean) {
  useGSAP(
    () => {
      if (!ready) return undefined;
      const media = gsap.matchMedia(scope.current ?? undefined);

      media.add(MEDIA, (context) => {
        const { desktop, mobile } = context.conditions as MediaConditions;
        if (desktop) buildHorizontal(scope);
        if (mobile && scope.current) buildStacked(scope.current);
      });

      return () => media.revert();
    },
    { scope, dependencies: [ready], revertOnUpdate: true },
  );
}

function buildHorizontal(scope: RefObject<HTMLElement>) {
  const section = scope.current;
  const track = section?.querySelector<HTMLElement>('[data-track]');
  if (!section || !track) return;

  const fill = gsap.quickSetter('[data-spine-fill]', 'scaleX');
  const distance = () => track.scrollWidth - window.innerWidth;

  // Spine labels: light the panel that has crossed 55% of the screen.
  const panels = gsap.utils.toArray<HTMLElement>('[data-panel]');
  const labels = gsap.utils.toArray<HTMLElement>('[data-spine-label]');
  let stops: number[] = [];
  let current = -1;
  const measureStops = () => {
    stops = panels.map((panel) => panel.offsetLeft);
  };
  const lightLabel = (travel: number) => {
    const line = travel + window.innerWidth * 0.55;
    let active = 0;
    stops.forEach((stop, index) => {
      if (stop <= line) active = index;
    });
    if (active === current) return;
    current = active;
    labels.forEach((label, index) => label.classList.toggle('is-on', index === active));
  };

  const slide = gsap.to(track, {
    x: () => -distance(),
    ease: 'none', // containerAnimation requires a linear tween
    onUpdate(this: gsap.core.Tween) {
      const progress = this.progress();
      fill(progress);
      lightLabel(progress * distance());
      // Scrub keeps moving the track after scrolling stops, and triggers inside it
      // only check themselves on update, so nudge them until the track settles.
      ScrollTrigger.update();
    },
    scrollTrigger: {
      trigger: section,
      pin: true,
      start: 'top top',
      end: () => `+=${distance() * MOTION.trackLength}`,
      scrub: MOTION.scrub,
      invalidateOnRefresh: true,
      anticipatePin: 1,
      onRefresh: measureStops,
    },
  });

  measureStops();
  lightLabel(0);

  panels.forEach((panel, index) => {
    // Years drift against the track for depth.
    const year = panel.querySelector('[data-year]');
    if (year) {
      gsap.fromTo(
        year,
        { x: MOTION.yearDrift },
        {
          x: -MOTION.yearDrift,
          ease: 'none',
          scrollTrigger: {
            trigger: panel,
            containerAnimation: slide,
            start: 'left right',
            end: 'right left',
            scrub: true,
          },
        },
      );
    }

    // The first panel is on screen when the pin starts, so it reveals on the way in.
    const reveal: ScrollTrigger.Vars =
      index === 0
        ? { trigger: section, start: 'top 65%', toggleActions: TOGGLE_ACTIONS }
        : {
            trigger: panel,
            containerAnimation: slide,
            start: 'left 78%',
            toggleActions: TOGGLE_ACTIONS,
          };

    gsap.from(panel.querySelectorAll('.fade-up'), {
      autoAlpha: 0,
      y: 36,
      duration: dur(0.9),
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: reveal,
    });

    animateCounters(panel, reveal);
  });

  buildShift(section, (trigger, start, end) => ({
    trigger,
    containerAnimation: slide,
    start,
    end,
    scrub: true,
  }));
}

type ShiftTrigger = (trigger: Element, start: string, end: string) => ScrollTrigger.Vars;

/** The turn from interactive web to enterprise work: a line draws, the new word fills. */
function buildShift(root: HTMLElement, trigger: ShiftTrigger, vertical = false) {
  const shift = root.querySelector('[data-shift]');
  if (!shift) return;

  gsap.fromTo(
    shift.querySelector('[data-shift-line]'),
    { scaleX: 0 },
    {
      scaleX: 1,
      ease: EASE.scrub,
      scrollTrigger: trigger(
        shift,
        vertical ? 'top 80%' : 'left 75%',
        vertical ? 'top 40%' : 'center 55%',
      ),
    },
  );
  gsap.fromTo(
    shift.querySelector('[data-shift-fill]'),
    { clipPath: 'inset(0% 100% 0% 0%)' },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      ease: EASE.scrub,
      scrollTrigger: trigger(
        shift,
        vertical ? 'top 60%' : 'left 45%',
        vertical ? 'center 40%' : 'right 70%',
      ),
    },
  );
}

function buildStacked(root: HTMLElement) {
  gsap.utils.toArray<HTMLElement>('[data-panel]').forEach((panel) => {
    const reveal: ScrollTrigger.Vars = {
      trigger: panel,
      start: 'top 80%',
      toggleActions: TOGGLE_ACTIONS,
    };
    gsap.from(panel.querySelectorAll('.fade-up'), {
      autoAlpha: 0,
      y: 28,
      duration: dur(0.8),
      stagger: 0.07,
      ease: 'power3.out',
      scrollTrigger: reveal,
    });
    animateCounters(panel, reveal);
  });

  buildShift(root, (trigger, start, end) => ({ trigger, start, end, scrub: true }), true);
}

/** Counts each figure up to its value. The final text is already in the server HTML. */
function animateCounters(scope: HTMLElement, scrollTrigger: ScrollTrigger.Vars) {
  scope.querySelectorAll<HTMLElement>('[data-count]').forEach((element) => {
    const { count, prefix = '', suffix = '' } = element.dataset;
    const value = { current: 0 };
    gsap.to(value, {
      current: Number(count),
      duration: dur(1.4),
      ease: 'power2.out',
      scrollTrigger,
      onUpdate: () => {
        element.textContent = `${prefix}${Math.round(value.current)}${suffix}`;
      },
    });
  });
}
