import { useCallback, useRef } from 'react';

import { MOTION } from '~/constants/motion';
import { BUILD_SEQUENCE, BUILD_STAGES } from '~/constants/story';
import { useImageSequence } from '~/hooks/useImageSequence';
import { useScene } from '~/hooks/useScene';
import type { SceneProps } from '~/types/content';
import { readToken } from '~/utils/device';
import { gsap } from '~/utils/gsap';
import { buildReveals } from '~/utils/reveals';
import { drawAssembly, type Palette } from '~/utils/sequenceArt';

/**
 * Chapter 03. A scroll-controlled sequence: an application assembles from wireframe
 * to finished product. The stage stays on screen with CSS sticky positioning, so touch
 * scrolling is never taken over.
 */
export function BuildSection({ ready }: SceneProps) {
  const scope = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  // Colours come from the CSS tokens, read once on the first draw.
  const paletteRef = useRef<Palette | null>(null);
  const fallback = useCallback(
    (context: CanvasRenderingContext2D, width: number, height: number, progress: number) => {
      paletteRef.current ??= {
        ink: readToken('--ink', '#0d0d0d'),
        raised: readToken('--raised', '#151715'),
        paper: readToken('--paper', '#ece6d8'),
        mute: readToken('--mute', '#a39a8b'),
        rule: readToken('--rule', '#2a2d29'),
        volt: readToken('--volt', '#ffb02e'),
        cool: readToken('--cool', '#8fa8c8'),
      };
      drawAssembly(context, width, height, progress, paletteRef.current);
    },
    [],
  );
  const render = useImageSequence(canvas, BUILD_SEQUENCE, fallback);

  useScene(scope, ready, ({ reduced }, root) => {
    const stages = Array.from(root.querySelectorAll<HTMLElement>('[data-stage]'));
    const bars = stages.map((stage) => stage.querySelector<HTMLElement>('[data-stage-bar]'));

    const show = (progress: number) => {
      render(progress);
      stages.forEach((stage, index) => {
        const local = gsap.utils.clamp(0, 1, progress * stages.length - index);
        stage.classList.toggle('is-on', local > 0 || index === 0);
        const bar = bars[index];
        if (bar) bar.style.transform = `scaleX(${local})`;
      });
    };

    if (reduced) {
      show(1);
      return undefined;
    }

    buildReveals(root);
    const state = { progress: 0 };
    show(0);
    gsap.to(state, {
      progress: 1,
      ease: 'none',
      onUpdate: () => show(state.progress),
      scrollTrigger: {
        trigger: root.querySelector('[data-scrolly]'),
        start: 'top top',
        end: 'bottom bottom',
        scrub: MOTION.scrub,
      },
    });
    return undefined;
  });

  return (
    <section ref={scope} id="build" aria-labelledby="build-title" className="relative">
      <div data-scrolly className="scrolly h-[340vh]">
        <div className="scrolly-stage gutter sticky top-0 flex h-svh flex-col pb-8 pt-24">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <div>
              <p className="eyebrow mb-3">03 · What I build</p>
              <h2
                id="build-title"
                data-reveal="lines"
                className="display max-w-[22ch] text-[clamp(28px,min(3.6vw,6vh),64px)]"
              >
                Enterprise interfaces, from structure to product.
              </h2>
            </div>
          </div>

          <div className="relative my-6 min-h-0 flex-1">
            <canvas
              ref={canvas}
              className="h-full w-full"
              role="img"
              aria-label="An application interface assembling in four stages: layout structure, reusable components, live data from GraphQL and gRPC services, and the finished product in three languages."
            />
          </div>

          <ol className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-4 p-0 md:grid-cols-4">
            {BUILD_STAGES.map((stage, index) => (
              <li key={stage.label} data-stage className="build-stage min-w-0">
                <span className="mb-3 block h-px bg-rule">
                  <span data-stage-bar className="block h-full origin-left scale-x-0 bg-volt" />
                </span>
                <p className="eyebrow mb-1">
                  {String(index + 1).padStart(2, '0')} · {stage.label}
                </p>
                <p className="m-0 text-sm leading-snug text-mute md:text-base">{stage.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
