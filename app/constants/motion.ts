/*
 * The motion system. Every scene takes its easing and timing from here, so the
 * whole page moves with one voice. Colors and spacing live in app/styles/tailwind.css.
 */
export const MOTION = {
  scrollEase: 1.1,
  scrub: 1,
  heroPin: 140,
  trackLength: 1,
  scatter: 1,
  revealTime: 1,
  parallax: 12.5,
  yearDrift: 160,
  cursorPush: 26,
  cursorRadius: 240,
  magnetStrength: 0.35,
  /** How far hero layers drift with the pointer, in px. */
  pointerDepth: 14,
} as const;

/** Named eases. Use these instead of writing ease strings in scenes. */
export const EASE = {
  /** Reveals: fast start, long settle. */
  reveal: 'expo.out',
  /** Elements that move from one place to another. */
  travel: 'expo.inOut',
  /** Small entrances and UI feedback. */
  soft: 'power3.out',
  /** Anything tied to the scrollbar. */
  scrub: 'none',
} as const;

/** Base durations in seconds, before the reveal-time multiplier. */
export const DURATION = {
  quick: 0.45,
  base: 0.8,
  slow: 1.2,
} as const;

/** Non-scrubbed reveals undo on the way back up. */
export const TOGGLE_ACTIONS = 'play none none reverse';

export const REVEAL_EASE = EASE.reveal;

/** gsap.matchMedia conditions shared by every scene. */
export const MEDIA = {
  desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
  mouse: '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
} as const;

export type MediaConditions = Record<keyof typeof MEDIA, boolean>;
