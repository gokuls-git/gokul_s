import { useRef, type CSSProperties } from 'react';

import { MEDIA } from '~/constants/motion';
import { CHAPTERS } from '~/constants/story';
import { useSmoothScroll } from '~/hooks/useSmoothScroll';
import type { ChapterLight, SceneProps } from '~/types/content';
import { gsap, ScrollTrigger, useGSAP } from '~/utils/gsap';
import { resolveScrollTarget } from '~/utils/scroll';

const lightVars = (light: ChapterLight) => ({
  '--warm-x': light.warmX,
  '--warm-y': light.warmY,
  '--warm-a': light.warm,
  '--cool-x': light.coolX,
  '--cool-y': light.coolY,
  '--cool-a': light.cool,
});

/**
 * The page-wide layer of the story: background lighting that shifts with each chapter,
 * a slow parallax grid behind everything, and the chapter rail. Rendered after the
 * sections so their pins exist before these triggers are measured.
 */
export function StoryChrome({ ready }: SceneProps) {
  const atmosphere = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLElement>(null);
  const { scrollToSection } = useSmoothScroll();

  useGSAP(
    () => {
      if (!ready) return undefined;
      const media = gsap.matchMedia();

      // Both conditions are listed so the scene runs either way and rebuilds on change.
      media.add(
        { reduced: MEDIA.reduced, full: '(prefers-reduced-motion: no-preference)' },
        (context) => {
          const reduced = Boolean(context.conditions?.reduced);
          const items = Array.from(rail.current?.querySelectorAll('[data-rail-item]') ?? []);

          const enter = (index: number) => {
            const chapter = CHAPTERS[index];
            if (!chapter) return;
            items.forEach((item, i) => item.classList.toggle('is-on', i === index));
            gsap.to(atmosphere.current, {
              ...lightVars(chapter.light),
              duration: reduced ? 0 : 1.6,
              ease: 'power2.inOut',
              overwrite: true,
            });
          };

          CHAPTERS.forEach((chapter, index) => {
            const target = resolveScrollTarget(chapter.sectionId);
            if (!target) return;
            ScrollTrigger.create({
              trigger: target,
              start: 'top 55%',
              end: 'bottom 55%',
              refreshPriority: -1,
              onToggle: (self) => {
                if (self.isActive) enter(index);
              },
            });
          });

          if (!reduced) {
            gsap.to(grid.current, {
              yPercent: -22,
              ease: 'none',
              scrollTrigger: { start: 0, end: 'max', scrub: true, refreshPriority: -1 },
            });
          }
        },
      );

      return () => media.revert();
    },
    { dependencies: [ready], revertOnUpdate: true },
  );

  const first = CHAPTERS[0];

  return (
    <>
      <div
        ref={atmosphere}
        data-atmosphere
        className="atmosphere"
        style={first ? (lightVars(first.light) as CSSProperties) : undefined}
        aria-hidden="true"
      />
      <div ref={grid} className="atmosphere-grid" aria-hidden="true" />

      <nav
        ref={rail}
        aria-label="Chapters"
        className="chapter-rail fixed right-[max(12px,env(safe-area-inset-right,0px))] top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
      >
        {CHAPTERS.map((chapter, index) => (
          <button
            key={chapter.sectionId}
            type="button"
            data-rail-item
            className={`rail-item ${index === 0 ? 'is-on' : ''}`}
            aria-label={`${chapter.number} ${chapter.label}`}
            onClick={() => scrollToSection(chapter.sectionId)}
          >
            <span className="rail-label" aria-hidden="true">
              {chapter.label}
            </span>
            <span className="rail-number">{chapter.number}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
