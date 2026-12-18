import { useMemo, useState } from 'react';

import type { Project } from '~/types/content';
import { COVER_SIZE, coverShapes, type CoverShape, type Tone } from '~/utils/covers';

const TONES: Record<Tone, string> = {
  line: 'var(--rule)',
  mid: 'var(--mute)',
  volt: 'var(--volt)',
  ink: 'var(--ink)',
};

const paint = (tone?: Tone) => (tone ? TONES[tone] : 'none');

function Shape({ shape }: { shape: CoverShape }) {
  switch (shape.type) {
    case 'polyline':
      return (
        <polyline
          points={shape.points}
          fill="none"
          stroke={TONES[shape.tone]}
          strokeWidth={shape.width}
        />
      );
    case 'path':
      return <path d={shape.d} fill="none" stroke={TONES[shape.tone]} strokeWidth={shape.width} />;
    case 'rect':
      return (
        <rect
          x={shape.x}
          y={shape.y}
          width={shape.w}
          height={shape.h}
          rx={shape.r}
          fill={paint(shape.fill)}
          stroke={paint(shape.stroke)}
          strokeWidth={shape.stroke ? 2 : undefined}
        />
      );
    case 'circle':
      return (
        <circle
          cx={shape.cx}
          cy={shape.cy}
          r={shape.r}
          fill={paint(shape.fill)}
          stroke={paint(shape.stroke)}
          strokeWidth={shape.stroke ? 2 : undefined}
        />
      );
  }
}

/** A real screenshot when one is set and loads. Otherwise the generated cover art. */
export function ProjectCover({ project }: { project: Project }) {
  const [imageFailed, setImageFailed] = useState(false);
  const shapes = useMemo(() => coverShapes(project.cover), [project.cover]);

  if (project.image && !imageFailed) {
    return (
      <img
        className="cover object-cover"
        src={project.image.src}
        alt={project.image.alt}
        loading="lazy"
        decoding="async"
        onError={() => setImageFailed(true)}
      />
    );
  }

  return (
    <svg
      className="cover"
      viewBox={`0 0 ${COVER_SIZE} ${COVER_SIZE}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {shapes.map((shape, index) => (
        <Shape key={index} shape={shape} />
      ))}
    </svg>
  );
}
