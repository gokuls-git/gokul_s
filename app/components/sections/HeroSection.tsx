import { useRef } from 'react';

import { HeroObjectSlot } from '~/components/three/HeroObjectSlot';

import { HeroIntro } from '~/components/sections/HeroIntro';
import { SectionLink } from '~/components/ui/SectionLink';
import { HERO_STACK_LINE, SITE } from '~/constants/site';
import { useHeroScene } from '~/hooks/useHeroScene';
import type { SceneProps } from '~/types/content';

export function HeroSection({ ready }: SceneProps) {
  const scope = useRef<HTMLElement>(null);
  // Written by the scroll scene each frame, read by the 3D object. No React renders.
  const progress = useRef(0);
  useHeroScene(scope, ready, progress);

  return (
    <section
      ref={scope}
      id="hero"
      className="relative flex h-svh min-h-[540px] flex-col justify-end overflow-hidden pb-6"
    >
      {/* The stack rides this curve as the scroll begins (desktop only) */}
      <svg
        data-hero-svg
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          id="hero-curve"
          data-hero-curve
          d="M -80 700 C 320 180, 620 860, 980 420 S 1400 180, 1560 300"
          fill="none"
          stroke="var(--rule)"
          strokeWidth="1"
        />
        <text
          className="eyebrow"
          style={{ fontSize: 22, fill: 'var(--volt)', letterSpacing: '.06em' }}
        >
          <textPath href="#hero-curve" startOffset="100%">
            {HERO_STACK_LINE}
          </textPath>
        </text>
      </svg>

      <HeroObjectSlot progress={progress} />

      <HeroIntro />

      <div className="gutter relative">
        <div
          className="mb-8 grid grid-cols-1 items-end gap-8 lg:mb-10 lg:grid-cols-12"
          data-hero-fade
        >
          <p className="max-w-[34ch] text-xl leading-snug text-paper lg:col-span-6 lg:text-2xl">
            {SITE.intro}
          </p>
          <dl className="grid grid-cols-2 gap-6 lg:col-span-4">
            <div>
              <dt className="eyebrow mb-1">Based in</dt>
              <dd className="m-0 text-paper">{SITE.location}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-1">Now</dt>
              <dd className="m-0 text-paper">{SITE.now}</dd>
            </div>
          </dl>
          <SectionLink
            sectionId="experience"
            className="scroll-cue eyebrow flex items-center gap-3 lg:col-span-2 lg:justify-end"
          >
            Scroll down
            <span className="scroll-track" aria-hidden="true" />
          </SectionLink>
        </div>
        <h1 data-hero-name className="hero-name display">
          GOKUL S
        </h1>
      </div>
    </section>
  );
}
