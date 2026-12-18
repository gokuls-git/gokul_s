import { useRef } from 'react';

import { MOTION } from '~/constants/motion';
import { NEXT_STATEMENT } from '~/constants/story';
import { useScene } from '~/hooks/useScene';
import type { SceneProps } from '~/types/content';
import { ScrollTrigger } from '~/utils/gsap';

const WORDS = NEXT_STATEMENT.split(' ');

/** Chapter 07. The closing statement lights word by word, then hands over to contact. */
export function NextSection({ ready }: SceneProps) {
  const scope = useRef<HTMLElement>(null);

  useScene(scope, ready, ({ reduced, desktop }, root) => {
    const words = Array.from(root.querySelectorAll<HTMLElement>('[data-word]'));
    if (reduced) {
      words.forEach((word) => word.classList.add('is-lit'));
      return undefined;
    }

    ScrollTrigger.create({
      trigger: root.querySelector('[data-scrolly]'),
      start: desktop ? 'top top' : 'top 75%',
      end: desktop ? 'bottom bottom' : 'bottom 45%',
      scrub: MOTION.scrub,
      onUpdate: (self) => {
        const lit = Math.floor(self.progress * (words.length + 1));
        words.forEach((word, index) => word.classList.toggle('is-lit', index < lit));
      },
    });
    return undefined;
  });

  return (
    <section ref={scope} id="next" aria-labelledby="next-title" className="relative">
      <div data-scrolly className="lg:h-[220vh]">
        <div className="gutter flex flex-col justify-center gap-10 py-28 lg:sticky lg:top-0 lg:h-svh lg:py-0">
          <h2 id="next-title" className="eyebrow m-0 font-normal">
            07 · What&apos;s next
          </h2>
          <p className="display m-0 max-w-[22ch] text-[clamp(34px,min(5.6vw,10vh),104px)]">
            {WORDS.map((word, index) => (
              <span key={`${word}-${index}`} data-word className="next-word">
                {word}{' '}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
