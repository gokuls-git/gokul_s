import { useLocation } from '@remix-run/react';
import { useEffect } from 'react';

import { useSmoothScroll } from '~/hooks/useSmoothScroll';
import { ScrollTrigger } from '~/utils/gsap';

/**
 * Pins change the height of the page, so anything measured before they exist is
 * wrong. Once scenes are built this re-measures, then honours a #section in the URL.
 */
export function useHomeLayoutSync(scenesReady: boolean) {
  const { hash } = useLocation();
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    if (!scenesReady) return;
    ScrollTrigger.refresh();
    if (hash) scrollToSection(hash.slice(1), { immediate: true });
    // Only on arrival: same-page section clicks scroll on their own.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scenesReady]);
}
