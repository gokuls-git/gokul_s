import type { RefObject } from 'react';

import { MEDIA, MOTION } from '~/constants/motion';
import { gsap, useGSAP } from '~/utils/gsap';

/** Pulls an element toward the cursor. The label travels further than the pill. */
export function useMagnetic(ref: RefObject<HTMLElement>) {
  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(MEDIA.mouse, () => {
        const button = ref.current;
        const label = button?.querySelector('[data-magnetic-label]');
        if (!button || !label) return;

        const onMove = (event: PointerEvent) => {
          const box = button.getBoundingClientRect();
          const x = event.clientX - box.left - box.width / 2;
          const y = event.clientY - box.top - box.height / 2;
          const pull = MOTION.magnetStrength;
          const motion = { duration: 0.4, ease: 'power3.out', overwrite: 'auto' as const };
          gsap.to(button, { x: x * pull, y: y * pull, ...motion });
          gsap.to(label, { x: x * pull * 0.4, y: y * pull * 0.4, ...motion });
        };

        const onLeave = () => {
          gsap.to([button, label], {
            x: 0,
            y: 0,
            duration: 0.8,
            ease: 'elastic.out(1, 0.4)',
            overwrite: 'auto',
          });
        };

        button.addEventListener('pointermove', onMove);
        button.addEventListener('pointerleave', onLeave);

        return () => {
          button.removeEventListener('pointermove', onMove);
          button.removeEventListener('pointerleave', onLeave);
        };
      });

      return () => media.revert();
    },
    { scope: ref },
  );
}
