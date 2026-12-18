/*
 * The technology graph. Positions are in a 1200 × 680 box; columns read left to right
 * from language, through frameworks and data, to the ideas the tools serve.
 */
export type ClusterId = 'language' | 'framework' | 'data' | 'ui' | 'concept';

export interface TechNode {
  id: string;
  label: string;
  cluster: ClusterId;
  x: number;
  y: number;
  note: string;
}

export const CLUSTERS: readonly { id: ClusterId; label: string }[] = [
  { id: 'language', label: 'Languages' },
  { id: 'framework', label: 'Frameworks' },
  { id: 'data', label: 'Data and state' },
  { id: 'ui', label: 'UI and motion' },
  { id: 'concept', label: 'Engineering' },
];

export const GRAPH_SIZE = { width: 1200, height: 680 } as const;

export const NODES: readonly TechNode[] = [
  {
    id: 'ts',
    label: 'TypeScript',
    cluster: 'language',
    x: 90,
    y: 250,
    note: 'Strict types across components, stores and service clients.',
  },
  {
    id: 'js',
    label: 'JavaScript',
    cluster: 'language',
    x: 90,
    y: 430,
    note: 'The foundation, ES6+ from day one.',
  },

  {
    id: 'react',
    label: 'React',
    cluster: 'framework',
    x: 330,
    y: 160,
    note: 'The core of everything I ship, from interactive sites to enterprise apps.',
  },
  {
    id: 'next',
    label: 'Next.js',
    cluster: 'framework',
    x: 330,
    y: 340,
    note: 'Server-rendered sites and apps at Webandcrafts.',
  },
  {
    id: 'rr7',
    label: 'Remix / React Router v7',
    cluster: 'framework',
    x: 330,
    y: 520,
    note: 'Enterprise applications at KJBN Labs, and this portfolio.',
  },

  {
    id: 'graphql',
    label: 'GraphQL',
    cluster: 'data',
    x: 590,
    y: 90,
    note: 'Typed queries between the frontend and its services.',
  },
  {
    id: 'apollo',
    label: 'Apollo GraphQL',
    cluster: 'data',
    x: 590,
    y: 220,
    note: 'Caching and server state for GraphQL data.',
  },
  {
    id: 'grpc',
    label: 'gRPC',
    cluster: 'data',
    x: 590,
    y: 350,
    note: 'Service integrations in enterprise applications.',
  },
  {
    id: 'zustand',
    label: 'Zustand',
    cluster: 'data',
    x: 590,
    y: 470,
    note: 'Lean client state, organised by bounded context.',
  },
  {
    id: 'redux',
    label: 'Redux',
    cluster: 'data',
    x: 590,
    y: 590,
    note: 'Predictable state for larger client apps.',
  },

  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    cluster: 'ui',
    x: 830,
    y: 180,
    note: 'Responsive, reusable component systems.',
  },
  {
    id: 'gsap',
    label: 'GSAP',
    cluster: 'ui',
    x: 830,
    y: 360,
    note: 'Scroll-driven motion, including this page.',
  },
  {
    id: 'three',
    label: 'Three.js / R3F',
    cluster: 'ui',
    x: 830,
    y: 540,
    note: '3D and WebGL for interactive experiences.',
  },

  {
    id: 'clean',
    label: 'Clean Architecture',
    cluster: 'concept',
    x: 1090,
    y: 60,
    note: 'Layers that keep UI, rules and services apart.',
  },
  {
    id: 'ddd',
    label: 'Domain-Driven Design',
    cluster: 'concept',
    x: 1090,
    y: 140,
    note: 'Frontend modules shaped by bounded contexts.',
  },
  {
    id: 'components',
    label: 'Component Architecture',
    cluster: 'concept',
    x: 1090,
    y: 220,
    note: 'Small, typed, composable building blocks.',
  },
  {
    id: 'design-system',
    label: 'Reusable Design Systems',
    cluster: 'concept',
    x: 1090,
    y: 300,
    note: 'One component library as a package, used across applications.',
  },
  {
    id: 'state',
    label: 'State Management',
    cluster: 'concept',
    x: 1090,
    y: 380,
    note: 'The right home for each kind of state.',
  },
  {
    id: 'i18n',
    label: 'Internationalisation',
    cluster: 'concept',
    x: 1090,
    y: 460,
    note: 'English, Hindi and Portuguese from one codebase.',
  },
  {
    id: 'perf',
    label: 'Performance Optimisation',
    cluster: 'concept',
    x: 1090,
    y: 540,
    note: 'Server rendering, lean bundles and Lighthouse budgets.',
  },
  {
    id: 'enterprise',
    label: 'Enterprise Applications',
    cluster: 'concept',
    x: 1090,
    y: 620,
    note: 'Complex workflows and data-heavy interfaces.',
  },
];

/** Each pair is drawn left to right. */
export const EDGES: readonly (readonly [string, string])[] = [
  ['ts', 'react'],
  ['ts', 'next'],
  ['ts', 'rr7'],
  ['js', 'react'],
  ['js', 'next'],
  ['react', 'apollo'],
  ['react', 'zustand'],
  ['react', 'redux'],
  ['react', 'tailwind'],
  ['react', 'gsap'],
  ['react', 'three'],
  ['rr7', 'graphql'],
  ['rr7', 'grpc'],
  ['rr7', 'zustand'],
  ['next', 'gsap'],
  ['graphql', 'apollo'],
  ['apollo', 'state'],
  ['zustand', 'state'],
  ['redux', 'state'],
  ['grpc', 'enterprise'],
  ['graphql', 'enterprise'],
  ['tailwind', 'design-system'],
  ['tailwind', 'components'],
  ['gsap', 'perf'],
  ['ts', 'clean'],
  ['ts', 'ddd'],
  ['ts', 'components'],
  ['rr7', 'i18n'],
  ['rr7', 'perf'],
  ['rr7', 'enterprise'],
  ['next', 'perf'],
  ['zustand', 'ddd'],
  ['apollo', 'clean'],
];

export const CLUSTER_ORDER: readonly ClusterId[] = [
  'language',
  'framework',
  'data',
  'ui',
  'concept',
];
