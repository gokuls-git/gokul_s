import type { RefObject } from 'react';

import { MEDIA, type MediaConditions } from '~/constants/motion';
import { gsap, useGSAP } from '~/utils/gsap';

export type SceneCleanup = (() => void) | undefined | void;

/**
 * Runs a section's animations once fonts are ready, rebuilt per screen size and motion
 * preference. Everything created inside `build` is reverted on unmount or when the
 * media conditions change, so scenes never leak tweens or ScrollTriggers.
 */
export function useScene(
  scope: RefObject<HTMLElement>,
  ready: boolean,
  build: (conditions: MediaConditions, root: HTMLElement) => SceneCleanup,
) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!ready || !root) return undefined;

      const media = gsap.matchMedia(root);
      media.add(MEDIA, (context) => build(context.conditions as MediaConditions, root));
      return () => media.revert();
    },
    { scope, dependencies: [ready], revertOnUpdate: true },
  );
}
