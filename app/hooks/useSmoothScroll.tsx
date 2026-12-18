import Lenis from 'lenis';
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type PropsWithChildren,
} from 'react';

import { MEDIA, MOTION } from '~/constants/motion';
import { gsap, ScrollTrigger } from '~/utils/gsap';
import { resolveScrollTarget } from '~/utils/scroll';

interface SmoothScroll {
  /** Glides to a section on the current page. Returns false if it is not there. */
  scrollToSection: (sectionId: string, options?: { immediate?: boolean }) => boolean;
  /** Stops scrolling while an overlay such as the mobile menu is open. */
  setLocked: (locked: boolean) => void;
}

const SmoothScrollContext = createContext<SmoothScroll | null>(null);

/** Runs Lenis on desktop. Phones and reduced-motion visitors keep native scrolling. */
export function SmoothScrollProvider({ children }: PropsWithChildren) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const media = gsap.matchMedia();

    media.add(MEDIA.desktop, () => {
      const lenis = new Lenis({ duration: MOTION.scrollEase, smoothWheel: true });
      lenisRef.current = lenis;

      // One clock for smooth scrolling and scrubbed tweens.
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
      };
    });

    return () => media.revert();
  }, []);

  const value = useMemo<SmoothScroll>(
    () => ({
      scrollToSection(sectionId, options) {
        const target = resolveScrollTarget(sectionId);
        if (!target) return false;

        const lenis = lenisRef.current;
        if (lenis) {
          lenis.resize(); // the page height may have just changed
          lenis.scrollTo(target, { duration: 1.4, immediate: options?.immediate });
        } else {
          const reduced = window.matchMedia(MEDIA.reduced).matches;
          const instant = reduced || options?.immediate;
          target.scrollIntoView({ behavior: instant ? 'auto' : 'smooth' });
        }
        return true;
      },
      setLocked(locked) {
        document.documentElement.style.overflow = locked ? 'hidden' : '';
        if (locked) lenisRef.current?.stop();
        else lenisRef.current?.start();
      },
    }),
    [],
  );

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}

export function useSmoothScroll() {
  const context = useContext(SmoothScrollContext);
  if (!context) throw new Error('useSmoothScroll must be used inside SmoothScrollProvider');
  return context;
}
