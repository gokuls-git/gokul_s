import { useRef } from 'react';

import { ProjectSlide } from '~/components/ui/ProjectSlide';
import { DURATION, EASE, MOTION, TOGGLE_ACTIONS } from '~/constants/motion';
import { PROJECTS } from '~/constants/projects';
import { useScene } from '~/hooks/useScene';
import type { SceneProps } from '~/types/content';
import { dur, gsap } from '~/utils/gsap';
import { buildReveals } from '~/utils/reveals';

/**
 * Chapter 06. Case studies as full-screen cards. On desktop each card holds while the
 * next slides over it, and the one underneath recedes. Phones get a plain stack.
 */
export function WorkSection({ ready }: SceneProps) {
  const scope = useRef<HTMLElement>(null);

  useScene(scope, ready, ({ reduced, desktop }, root) => {
    if (reduced) return undefined;
    buildReveals(root);

    const slides = gsap.utils.toArray<HTMLElement>('[data-slide]', root);
    // The inner layer overscans its frame, so this travel never shows an edge.
    const travel = (MOTION.parallax * 100) / (100 + MOTION.parallax * 2);

    slides.forEach((slide, index) => {
      const entering = { trigger: slide, start: 'top bottom', end: 'top top', scrub: true };

      gsap.fromTo(
        slide.querySelector('.thumb-inner'),
        { yPercent: -travel },
        { yPercent: travel, ease: EASE.scrub, scrollTrigger: entering },
      );
      gsap.fromTo(
        slide.querySelector('[data-depth-back]'),
        { x: 40, y: 40 },
        { x: 16, y: 16, ease: EASE.scrub, scrollTrigger: entering },
      );

      const reveal = { trigger: slide, start: 'top 55%', toggleActions: TOGGLE_ACTIONS };
      gsap.from(slide.querySelector('[data-slide-title]'), {
        autoAlpha: 0,
        y: 40,
        duration: dur(DURATION.slow),
        ease: EASE.reveal,
        scrollTrigger: reveal,
      });
      gsap.from(slide.querySelectorAll('[data-slide-copy]'), {
        autoAlpha: 0,
        y: 20,
        duration: dur(DURATION.base),
        stagger: 0.08,
        delay: 0.1,
        ease: EASE.soft,
        scrollTrigger: reveal,
      });

      // The card underneath recedes as the next one covers it.
      const next = slides[index + 1];
      if (desktop && next) {
        gsap.to(slide.querySelector('[data-slide-inner]'), {
          scale: 0.9,
          autoAlpha: 0.2,
          yPercent: -4,
          ease: EASE.scrub,
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true },
        });
      }
    });
    return undefined;
  });

  return (
    <section ref={scope} id="work" aria-labelledby="work-title" className="relative">
      <div className="gutter pb-12 pt-[var(--section-y)]">
        <p className="eyebrow mb-5">06 · Selected work</p>
        <h2
          id="work-title"
          data-reveal="lines"
          className="display max-w-[16ch] text-[clamp(40px,7vw,120px)]"
        >
          What I shipped, and what it changed.
        </h2>
        <p data-reveal="fade" className="mt-8 max-w-[52ch] text-lg leading-relaxed text-mute">
          Each project as a short case study: the problem, the engineering approach, and the result
          where it can be measured.
        </p>
      </div>

      <div>
        {PROJECTS.map((project, index) => (
          <ProjectSlide
            key={project.slug}
            project={project}
            index={index}
            total={PROJECTS.length}
          />
        ))}
      </div>
    </section>
  );
}
