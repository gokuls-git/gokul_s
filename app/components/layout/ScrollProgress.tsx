import { useLocation } from '@remix-run/react';
import { useRef } from 'react';

import { MEDIA } from '~/constants/motion';
import { gsap, useGSAP } from '~/utils/gsap';

/** Thin bar along the top of the page. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(`${MEDIA.desktop}, ${MEDIA.mobile}`, () => {
        gsap.to(bar.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
        });
      });
      return () => media.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <div
      ref={bar}
      className="fixed left-0 right-0 top-0 z-40 h-[2px] origin-left scale-x-0 bg-volt"
      aria-hidden="true"
    />
  );
}
