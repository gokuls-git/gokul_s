import { useMemo, useRef, useState } from 'react';

import {
  CLUSTER_ORDER,
  CLUSTERS,
  EDGES,
  GRAPH_SIZE,
  NODES,
  type TechNode,
} from '~/constants/expertise';
import { EASE, MOTION } from '~/constants/motion';
import { useScene } from '~/hooks/useScene';
import type { SceneProps } from '~/types/content';
import { gsap } from '~/utils/gsap';
import { buildReveals } from '~/utils/reveals';

const nodeById = new Map(NODES.map((node) => [node.id, node]));

/** Left-to-right curve between two nodes. */
function edgePath(from: TechNode, to: TechNode) {
  const mid = (from.x + to.x) / 2;
  return `M${from.x} ${from.y} C${mid} ${from.y}, ${mid} ${to.y}, ${to.x} ${to.y}`;
}

const percent = (value: number, total: number) => `${(value / total) * 100}%`;

/**
 * Chapter 05. The stack as a connected system rather than a list of badges. Columns
 * light up left to right as the visitor scrolls; hovering or focusing a node shows
 * what it connects to and how I use it.
 */
export function ExpertiseSection({ ready }: SceneProps) {
  const scope = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  const connected = useMemo(() => {
    if (!activeId) return null;
    const ids = new Set([activeId]);
    EDGES.forEach(([from, to]) => {
      if (from === activeId) ids.add(to);
      if (to === activeId) ids.add(from);
    });
    return ids;
  }, [activeId]);

  const active = activeId ? nodeById.get(activeId) : undefined;
  const links = active
    ? NODES.filter((node) => node.id !== active.id && connected?.has(node.id)).map(
        (node) => node.label,
      )
    : [];

  useScene(scope, ready, ({ reduced, desktop }, root) => {
    if (reduced) return undefined;
    buildReveals(root);
    if (!desktop) return undefined;

    const timeline = gsap.timeline({
      defaults: { ease: EASE.scrub },
      scrollTrigger: {
        trigger: root.querySelector('[data-scrolly]'),
        start: 'top top',
        end: 'bottom bottom',
        scrub: MOTION.scrub,
      },
    });

    CLUSTER_ORDER.forEach((cluster, step) => {
      const at = step * 0.18;
      timeline.from(
        root.querySelectorAll(`[data-graph-node][data-cluster="${cluster}"]`),
        { autoAlpha: 0, scale: 0.7, duration: 0.12, stagger: 0.02 },
        at,
      );
      timeline.from(
        root.querySelectorAll(`[data-graph-label="${cluster}"]`),
        { autoAlpha: 0, y: 10, duration: 0.1 },
        at,
      );
      const edges = root.querySelectorAll(`[data-edge][data-from-cluster="${cluster}"]`);
      if (edges.length > 0) {
        timeline.fromTo(
          edges,
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.22, stagger: 0.01 },
          at + 0.06,
        );
      }
    });
    return undefined;
  });

  return (
    <section ref={scope} id="expertise" aria-labelledby="expertise-title" className="relative">
      <div data-scrolly className="lg:h-[260vh]">
        <div className="gutter flex flex-col py-24 lg:sticky lg:top-0 lg:h-svh lg:py-0 lg:pb-8 lg:pt-24">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div>
              <p className="eyebrow mb-3">05 · Technical expertise</p>
              <h2
                id="expertise-title"
                data-reveal="lines"
                className="display max-w-[20ch] text-[clamp(32px,min(4.2vw,7.5vh),72px)]"
              >
                A connected system, not a list of badges.
              </h2>
            </div>
            <div className="hidden min-h-[4.5em] max-w-[44ch] lg:block" aria-live="polite">
              {active ? (
                <>
                  <p className="m-0 font-semibold text-volt">{active.label}</p>
                  <p className="m-0 mt-1 leading-snug text-paper">{active.note}</p>
                  {links.length > 0 && (
                    <p className="eyebrow m-0 mt-2">Connects to {links.join(', ')}</p>
                  )}
                </>
              ) : (
                <p className="eyebrow m-0">Hover or focus a node to trace its connections</p>
              )}
            </div>
          </div>

          {/* Desktop graph */}
          <div className="relative mt-14 hidden min-h-0 flex-1 items-center justify-center lg:flex">
            <div
              className="graph relative w-full"
              style={{
                aspectRatio: `${GRAPH_SIZE.width} / ${GRAPH_SIZE.height}`,
                maxWidth: `calc((100svh - 300px) * ${GRAPH_SIZE.width / GRAPH_SIZE.height})`,
              }}
            >
              <svg
                className="absolute inset-0 h-full w-full overflow-visible"
                viewBox={`0 0 ${GRAPH_SIZE.width} ${GRAPH_SIZE.height}`}
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {EDGES.map(([fromId, toId]) => {
                  const from = nodeById.get(fromId);
                  const to = nodeById.get(toId);
                  if (!from || !to) return null;
                  const state = !connected
                    ? ''
                    : connected.has(fromId) &&
                        connected.has(toId) &&
                        (fromId === activeId || toId === activeId)
                      ? 'is-on'
                      : 'is-dim';
                  return (
                    <path
                      key={`${fromId}-${toId}`}
                      data-edge
                      data-from-cluster={from.cluster}
                      className={`graph-edge ${state}`}
                      d={edgePath(from, to)}
                      pathLength={1}
                    />
                  );
                })}
              </svg>

              {CLUSTERS.map((cluster) => {
                const first = NODES.find((node) => node.cluster === cluster.id);
                if (!first) return null;
                return (
                  <p
                    key={cluster.id}
                    data-graph-label={cluster.id}
                    className="eyebrow absolute -top-8 m-0 -translate-x-1/2 whitespace-nowrap"
                    style={{ left: percent(first.x, GRAPH_SIZE.width) }}
                  >
                    {cluster.label}
                  </p>
                );
              })}

              {NODES.map((node) => {
                const state = !connected ? '' : connected.has(node.id) ? 'is-on' : 'is-dim';
                return (
                  <button
                    key={node.id}
                    type="button"
                    data-graph-node
                    data-cluster={node.cluster}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{
                      left: percent(node.x, GRAPH_SIZE.width),
                      top: percent(node.y, GRAPH_SIZE.height),
                    }}
                    aria-describedby={activeId === node.id ? 'expertise-note' : undefined}
                    onPointerEnter={() => setActiveId(node.id)}
                    onPointerLeave={() => setActiveId(null)}
                    onFocus={() => setActiveId(node.id)}
                    onBlur={() => setActiveId(null)}
                  >
                    <span
                      className={`graph-node ${node.cluster === 'concept' ? 'is-concept' : ''} ${state}`}
                    >
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Phones and tablets: the same knowledge as readable groups */}
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:hidden" data-reveal-group>
            {CLUSTERS.map((cluster) => (
              <div key={cluster.id} className="min-w-0">
                <h3 className="eyebrow mb-3 font-normal">{cluster.label}</h3>
                <dl className="m-0 flex flex-col gap-3">
                  {NODES.filter((node) => node.cluster === cluster.id).map((node) => (
                    <div key={node.id}>
                      <dt className="font-semibold text-paper">{node.label}</dt>
                      <dd className="m-0 text-[15px] leading-snug text-mute">{node.note}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p id="expertise-note" className="sr-only">
        {active ? `${active.note} Connects to ${links.join(', ')}.` : ''}
      </p>
    </section>
  );
}
