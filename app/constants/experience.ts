import type { ImpactStat, Role, TimelinePanel } from '~/types/content';

export const ABOUT = {
  eyebrow: 'About',
  heading: 'From interactive web to enterprise applications.',
  body: 'I build frontends that hold real complexity: data-heavy workflows, shared design systems and typed service integrations, with the motion and polish I learned building interactive sites.',
} as const;

const WEBANDCRAFTS: Role = {
  title: 'Associate UI Developer',
  company: 'Webandcrafts',
  location: 'Kochi',
  period: 'Feb 2022 – Feb 2025',
  summary: 'The foundation: interactive web experiences, modern UI, animation and performance.',
  highlights: [
    'Led development of 7+ mobile-first, fully responsive web applications.',
    'Built reusable, scalable UI components with Tailwind CSS.',
    'Built interactive experiences with GSAP, Framer Motion, Three.js and React Three Fiber.',
    'Delivered WCAG accessibility improvements and cross-browser performance work.',
  ],
  stack: ['React', 'Next.js', 'JavaScript', 'GSAP', 'Three.js', 'React Three Fiber', 'SCSS'],
};

const KJBN_LABS: Role = {
  title: 'Software Engineer — Product Development',
  company: 'KJBN Labs',
  location: 'Bengaluru',
  period: 'June 2025 – Present',
  summary:
    'Production-grade enterprise applications: complex business workflows on scalable React foundations.',
  highlights: [
    'Enterprise frontends in React, TypeScript and React Router v7, with complex workflows and data-heavy interfaces.',
    'GraphQL and gRPC service integrations, with Apollo Client and Zustand for state.',
    'Clean Architecture and domain-driven frontend patterns that keep concerns separate and code maintainable.',
    'Internationalisation in English, Hindi and Portuguese.',
    'A reusable design system, architected to live as its own package and serve several applications.',
  ],
  stack: ['React', 'TypeScript', 'React Router v7', 'GraphQL', 'gRPC', 'Apollo Client', 'Zustand'],
};

export const TIMELINE: readonly TimelinePanel[] = [
  { kind: 'about', id: 'about', spineLabel: 'About' },
  {
    kind: 'education',
    id: '2017',
    spineLabel: '2017',
    year: '2017',
    education: {
      degree: 'Bachelor of Engineering in Computer Science',
      school: 'Einstein College of Engineering, Anna University',
      period: 'July 2017 – Aug 2021',
    },
  },
  { kind: 'role', id: '2022', spineLabel: '2022', year: '2022', role: WEBANDCRAFTS },
  { kind: 'impact', id: 'impact', spineLabel: 'Impact' },
  { kind: 'shift', id: 'shift', spineLabel: 'Shift' },
  { kind: 'role', id: '2025', spineLabel: '2025', year: '2025', role: KJBN_LABS },
];

export const IMPACT_HEADING = 'Impact at Webandcrafts';

export const IMPACT_STATS: readonly ImpactStat[] = [
  { value: 7, suffix: '+', label: 'web apps delivered' },
  { value: 20, prefix: '+', suffix: '%', label: 'user engagement' },
  { value: 30, prefix: '+', suffix: '%', label: 'development efficiency' },
  { value: 30, prefix: '+', suffix: '%', label: 'average session duration' },
  { value: 20, prefix: '+', suffix: '%', label: 'Lighthouse performance and accessibility' },
  { value: 40, prefix: '−', suffix: '%', label: 'future development timelines' },
];

export const SHIFT = {
  from: 'Interactive web',
  to: 'Enterprise applications',
  body: 'The same care for detail, now applied to workflows, data and architecture that teams build on for years.',
} as const;
