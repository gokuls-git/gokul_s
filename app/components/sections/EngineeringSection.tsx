import { useRef } from 'react';

import { LAYERS, PRINCIPLES } from '~/constants/engineering';
import { EASE, MOTION } from '~/constants/motion';
import { useScene } from '~/hooks/useScene';
import type { SceneProps } from '~/types/content';
import { gsap } from '~/utils/gsap';
import { buildReveals } from '~/utils/reveals';

const GAP = 78; // px between exploded layers

/**
 * Chapter 04. Clean Architecture as an exploded stack: the layers separate, each is
 * explained in turn, then a request travels down through all of them.
 */
export function EngineeringSection({ ready }: SceneProps) {
  const scope = useRef<HTMLElement>(null);

  useScene(scope, ready, ({ reduced, desktop }, root) => {
    const plates = gsap.utils.toArray<HTMLElement>('[data-plate]', root);
    const items = gsap.utils.toArray<HTMLElement>('[data-layer-item]', root);
    const principles = gsap.utils.toArray<HTMLElement>('[data-principle]', root);
    const pulse = root.querySelector('[data-pulse]');
    const exploded = (index: number) => (plates.length - 1 - index) * GAP;

    const activate = (active: number) => {
      plates.forEach((plate, index) => plate.classList.toggle('is-on', index === active));
      items.forEach((item, index) => item.classList.toggle('is-on', index === active));
    };

    if (reduced) {
      plates.forEach((plate, index) => gsap.set(plate, { z: exploded(index) }));
      principles.forEach((principle) => principle.classList.add('is-on'));
      return undefined;
    }

    buildReveals(root);

    const timeline = gsap.timeline({
      defaults: { ease: EASE.scrub },
      scrollTrigger: {
        trigger: root.querySelector('[data-scrolly]'),
        start: desktop ? 'top top' : 'top 70%',
        end: desktop ? 'bottom bottom' : 'bottom 60%',
        scrub: MOTION.scrub,
        onUpdate: (self) => {
          const p = self.progress;
          activate(p < 0.3 ? -1 : Math.min(LAYERS.length - 1, Math.floor((p - 0.3) / 0.14)));
          principles.forEach((principle, index) =>
            principle.classList.toggle('is-on', p > 0.25 + index * 0.17),
          );
        },
      },
    });

    // 1. The stack separates, top layer furthest.
    plates.forEach((plate, index) => {
      timeline.fromTo(plate, { z: 0 }, { z: exploded(index), duration: 0.3 }, 0);
    });
    timeline.fromTo('[data-stack]', { rotateZ: -32 }, { rotateZ: -44, duration: 1 }, 0);

    // 2. A request travels from the screen down to the services.
    if (pulse) {
      timeline
        .fromTo(
          pulse,
          { z: exploded(0) + 30, autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.03 },
          0.86,
        )
        .to(pulse, { z: -20, duration: 0.12 }, 0.88);
    }
    return undefined;
  });

  return (
    <section
      ref={scope}
      id="engineering"
      aria-labelledby="engineering-title"
      className="relative overflow-x-clip"
    >
      <div data-scrolly className="lg:h-[360vh]">
        <div className="gutter grid gap-10 py-24 lg:sticky lg:top-0 lg:h-svh lg:grid-cols-12 lg:items-center lg:pb-6 lg:pt-20">
          <div className="min-w-0 lg:col-span-5">
            <p className="eyebrow mb-3">04 · How I engineer</p>
            <h2
              id="engineering-title"
              data-reveal="lines"
              className="display max-w-[16ch] text-[clamp(28px,min(4vw,6vh),68px)]"
            >
              Clean layers, so complexity stays where it belongs.
            </h2>

            <ol className="layer-list m-0 mt-6 flex list-none flex-col gap-1 p-0">
              {LAYERS.map((layer, index) => (
                <li key={layer.id} data-layer-item className="layer-item">
                  <p className="m-0 flex items-baseline gap-3 text-lg font-semibold">
                    <span className="eyebrow">{String(index + 1).padStart(2, '0')}</span>
                    {layer.name}
                  </p>
                  <p className="layer-detail m-0 mt-1 text-[14px] leading-snug text-mute">
                    {layer.detail}
                  </p>
                </li>
              ))}
            </ol>

            <ul className="m-0 mt-6 flex list-none flex-wrap gap-x-5 gap-y-2 p-0">
              {PRINCIPLES.map((principle) => (
                <li key={principle} data-principle className="principle eyebrow">
                  {principle}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="iso-stage relative h-[420px] lg:col-span-7 lg:h-[78vh]"
            aria-hidden="true"
          >
            <div data-stack className="iso-stack">
              {LAYERS.map((layer) => (
                <div key={layer.id} data-plate className="iso-plate">
                  <span className="eyebrow !text-inherit">{layer.name}</span>
                  <span className="mt-auto flex flex-wrap gap-2">
                    {layer.tech.map((item) => (
                      <span key={item} className="iso-chip">
                        {item}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
              <span data-pulse className="iso-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
