import { lazy, Suspense, useEffect, useState, type MutableRefObject } from 'react';

import { canRunHeavyVisuals } from '~/utils/device';

const HeroObject = lazy(() => import('~/components/three/HeroObject'));

interface HeroObjectSlotProps {
  progress: MutableRefObject<number>;
}

/**
 * Holds the place for the WebGL object. Three.js only downloads on devices that can
 * run it, after the page is idle, and fades in once its first frame is ready.
 */
export function HeroObjectSlot({ progress }: HeroObjectSlotProps) {
  const [enabled, setEnabled] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!canRunHeavyVisuals()) return undefined;
    const start = () => setEnabled(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(start, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      data-hero-3d
      aria-hidden="true"
      className="pointer-events-none absolute right-[2%] top-[6%] h-[62%] w-[48%] md:right-[4%]"
    >
      {/* Three layers, three owners: the intro, the scroll scene, and the load fade. */}
      <div data-hero-3d-inner className="h-full w-full">
        <div
          className={`h-full w-full transition-opacity duration-[1400ms] ${loaded ? 'opacity-100' : 'opacity-0'}`}
        >
          {enabled && (
            <Suspense fallback={null}>
              <HeroObject progress={progress} onReady={() => setLoaded(true)} />
            </Suspense>
          )}
        </div>
      </div>
    </div>
  );
}
