import type { CoverKind } from '~/types/content';

/** Generated cover art as plain shape data, so server and client render the same markup. */
export type CoverShape =
  | { type: 'polyline'; points: string; tone: Tone; width: number }
  | { type: 'path'; d: string; tone: Tone; width: number }
  | {
      type: 'rect';
      x: number;
      y: number;
      w: number;
      h: number;
      r: number;
      fill?: Tone;
      stroke?: Tone;
    }
  | { type: 'circle'; cx: number; cy: number; r: number; fill?: Tone; stroke?: Tone };

export type Tone = 'line' | 'mid' | 'volt' | 'ink';

export const COVER_SIZE = 1000;

const round = (value: number) => Math.round(value * 100) / 100;

/** Small seeded generator so every render draws the same picture. */
function seeded(start: number) {
  let seed = start;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/** Agro platform: contour lines over a field. */
function field(): CoverShape[] {
  const ring = (radius: number, phase: number) => {
    const points: string[] = [];
    for (let step = 0; step <= 72; step++) {
      const angle = (step / 72) * Math.PI * 2;
      const wobble =
        1 + 0.13 * Math.sin(3 * angle + phase) + 0.07 * Math.sin(5 * angle - phase * 2);
      points.push(
        `${round(620 + Math.cos(angle) * radius * wobble)},${round(420 + Math.sin(angle) * radius * wobble)}`,
      );
    }
    return points.join(' ');
  };

  const shapes: CoverShape[] = [];
  for (let i = 1; i <= 16; i++) {
    shapes.push({
      type: 'polyline',
      points: ring(i * 62, 0.6 + i * 0.09),
      tone: i === 6 ? 'volt' : 'line',
      width: i === 6 ? 3 : 1.5,
    });
  }
  shapes.push({ type: 'circle', cx: 620, cy: 420, r: 9, fill: 'volt' });
  return shapes;
}

/** Mobile-first apps: seven phones, one for each app. */
function devices(): CoverShape[] {
  const shapes: CoverShape[] = [];
  for (let i = 0; i < 7; i++) {
    const x = 40 + i * 136;
    const y = round(300 + Math.sin(i * 0.95) * 170);
    const lit = i === 3;
    shapes.push({
      type: 'rect',
      x,
      y,
      w: 108,
      h: 228,
      r: 16,
      fill: lit ? 'volt' : undefined,
      stroke: lit ? 'volt' : 'mid',
    });
    for (let row = 0; row < 3; row++) {
      shapes.push({
        type: 'rect',
        x: x + 14,
        y: round(y + 24 + row * 34),
        w: 80 - row * 18,
        h: 12,
        r: 0,
        fill: lit ? 'ink' : 'line',
      });
    }
  }
  return shapes;
}

/** UI system: a grid of interface primitives. */
function system(): CoverShape[] {
  const random = seeded(41);
  const cell = COVER_SIZE / 6;
  const shapes: CoverShape[] = [];

  for (let col = 0; col < 6; col++) {
    for (let row = 0; row < 6; row++) {
      const x = round(col * cell + cell / 2);
      const y = round(row * cell + cell / 2);
      const tone: Tone = random() > 0.84 ? 'volt' : 'mid';
      const pick = Math.floor(random() * 4);
      if (pick === 0) {
        shapes.push({ type: 'rect', x: x - 44, y: y - 44, w: 88, h: 88, r: 14, stroke: tone });
      } else if (pick === 1) {
        shapes.push({ type: 'rect', x: x - 58, y: y - 20, w: 116, h: 40, r: 20, fill: tone });
      } else if (pick === 2) {
        shapes.push({ type: 'circle', cx: x, cy: y, r: 40, stroke: tone });
      } else {
        shapes.push({ type: 'rect', x: x - 40, y: y - 18, w: 80, h: 36, r: 18, stroke: tone });
        shapes.push({ type: 'circle', cx: x + 20, cy: y, r: 12, fill: tone });
      }
    }
  }
  return shapes;
}

/** Motion: a family of easing curves with one highlighted. */
function ease(): CoverShape[] {
  const shapes: CoverShape[] = [
    { type: 'path', d: 'M120 880 H880 M120 880 V120', tone: 'mid', width: 2 },
  ];
  for (let i = 0; i < 13; i++) {
    const t = i / 12;
    const lit = i === 9;
    shapes.push({
      type: 'path',
      d: `M120 880 C ${round(120 + 620 * t)} 880, ${round(880 - 620 * (1 - t))} 120, 880 120`,
      tone: lit ? 'volt' : 'line',
      width: lit ? 4 : 1.5,
    });
  }
  shapes.push({ type: 'circle', cx: 880, cy: 120, r: 12, fill: 'volt' });
  shapes.push({ type: 'circle', cx: 120, cy: 880, r: 12, fill: 'volt' });
  return shapes;
}

/** Design system: a package of components fanning out to the apps that use it. */
function library(): CoverShape[] {
  const shapes: CoverShape[] = [];
  // The package
  for (let layer = 0; layer < 4; layer++) {
    const lit = layer === 0;
    shapes.push({
      type: 'rect',
      x: 140 + layer * 18,
      y: 340 - layer * 18,
      w: 260,
      h: 320,
      r: 18,
      fill: lit ? 'volt' : undefined,
      stroke: lit ? 'volt' : 'mid',
    });
  }
  for (let row = 0; row < 4; row++) {
    shapes.push({
      type: 'rect',
      x: 170,
      y: 380 + row * 60,
      w: 150 - row * 20,
      h: 22,
      r: 11,
      fill: 'ink',
    });
  }
  // The apps it serves
  [180, 420, 660].forEach((y, index) => {
    shapes.push({
      type: 'path',
      d: `M400 500 C 560 500, 560 ${y + 90}, 700 ${y + 90}`,
      tone: index === 1 ? 'volt' : 'line',
      width: index === 1 ? 3 : 1.5,
    });
    shapes.push({
      type: 'rect',
      x: 700,
      y,
      w: 200,
      h: 180,
      r: 14,
      stroke: index === 1 ? 'volt' : 'mid',
    });
    shapes.push({ type: 'rect', x: 724, y: y + 28, w: 120, h: 14, r: 7, fill: 'line' });
    shapes.push({ type: 'rect', x: 724, y: y + 60, w: 80, h: 14, r: 7, fill: 'line' });
  });
  return shapes;
}

const GENERATORS: Record<CoverKind, () => CoverShape[]> = { field, devices, system, ease, library };

export const coverShapes = (kind: CoverKind) => GENERATORS[kind]();
