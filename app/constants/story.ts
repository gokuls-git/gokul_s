import type { Chapter } from '~/types/content';

/**
 * The home page as one story. Each chapter sets the background lighting while it is on
 * screen, and appears in the chapter rail.
 */
export const CHAPTERS: readonly Chapter[] = [
  {
    sectionId: 'hero',
    number: '01',
    label: 'Who I am',
    light: { warmX: '78%', warmY: '18%', warm: 0.2, coolX: '10%', coolY: '90%', cool: 0 },
  },
  {
    sectionId: 'experience',
    number: '02',
    label: 'Journey',
    light: { warmX: '18%', warmY: '80%', warm: 0.12, coolX: '90%', coolY: '20%', cool: 0.04 },
  },
  {
    sectionId: 'build',
    number: '03',
    label: 'What I build',
    light: { warmX: '50%', warmY: '100%', warm: 0.08, coolX: '50%', coolY: '40%', cool: 0.14 },
  },
  {
    sectionId: 'engineering',
    number: '04',
    label: 'How I engineer',
    light: { warmX: '70%', warmY: '50%', warm: 0.1, coolX: '25%', coolY: '30%', cool: 0.16 },
  },
  {
    sectionId: 'expertise',
    number: '05',
    label: 'Expertise',
    light: { warmX: '90%', warmY: '50%', warm: 0.12, coolX: '15%', coolY: '50%', cool: 0.1 },
  },
  {
    sectionId: 'work',
    number: '06',
    label: 'Selected work',
    light: { warmX: '80%', warmY: '25%', warm: 0.12, coolX: '20%', coolY: '85%', cool: 0.05 },
  },
  {
    sectionId: 'next',
    number: '07',
    label: "What's next",
    light: { warmX: '50%', warmY: '115%', warm: 0.32, coolX: '50%', coolY: '0%', cool: 0 },
  },
];

/** Captions for the "What I build" sequence, each owning a quarter of the scroll. */
export const BUILD_STAGES = [
  { label: 'Structure', text: 'Layout and component boundaries come first.' },
  { label: 'Components', text: 'Typed, reusable pieces from a shared design system.' },
  { label: 'Data', text: 'GraphQL and gRPC services, held in Apollo Client and Zustand.' },
  { label: 'Product', text: 'Complex workflows, shipped in English, Hindi and Portuguese.' },
] as const;

/**
 * Optional rendered frames for the "What I build" sequence. While `frameCount` is 0 the
 * sequence is drawn in code. See PLACEHOLDERS.md for the frames it expects.
 */
export const BUILD_SEQUENCE = {
  frameCount: 0,
  /** Frame n lives at `${folder}/frame-0001.webp` and so on. */
  folder: '/sequences/build',
  /** Smaller frames for screens under 1024px wide. Same names. */
  mobileFolder: '/sequences/build/960',
} as const;

export const NEXT_STATEMENT =
  'Next: more products where the frontend carries real complexity, built to feel simple to use and safe to change.';
