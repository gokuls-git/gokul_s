import type { Project } from '~/types/content';

/*
 * Every fact here comes from the resume or from Gokul's own description of his work.
 * Titles describe the work because the products are not public. Fill in `story`,
 * `results`, `liveUrl` and `image` as you can share them.
 */
export const PROJECTS: readonly Project[] = [
  {
    slug: 'agro-platform',
    title: 'Agro platform',
    company: 'KJBN Labs',
    period: '2025 – Present',
    summary:
      'A server-rendered web platform for farmers and agro stakeholders, with responsive UI and real-time updates across devices.',
    problem:
      'Farmers and agro stakeholders need fast, findable pages that hold up on whatever device they have in the field.',
    cover: 'field',
    tech: ['Remix.js', 'SSR', 'GraphQL', 'Go backend', 'Zustand', 'Tailwind CSS'],
    results: [],
    highlights: [
      'Server-side rendering on Remix.js for SEO-friendly, high-performance delivery.',
      'Clean Architecture layers and Domain-Driven Design for modularity and long-term maintainability.',
      'Feature modules shaped around bounded contexts, with Zustand for lean, reactive state.',
      'GraphQL integration with a Go backend.',
      'Worked with cross-functional teams to define domain models and align UI boundaries with backend APIs.',
    ],
    story: [],
    liveUrl: null,
  },
  {
    slug: 'shared-design-system',
    title: 'Shared design system',
    company: 'KJBN Labs',
    period: '2025 – Present',
    summary:
      'A reusable component library architected to live as its own package and be consumed across applications.',
    problem:
      'Several enterprise applications need the same components and behaviour without each team copying and drifting.',
    cover: 'library',
    tech: ['React', 'TypeScript', 'Component architecture', 'i18n'],
    results: [],
    highlights: [
      'Architected as a separate package and repository that applications consume as a dependency.',
      'Typed component APIs, so misuse fails at compile time rather than in review.',
      'Built for internationalised products in English, Hindi and Portuguese.',
    ],
    story: [],
    liveUrl: null,
  },
  {
    slug: 'mobile-first-web-apps',
    title: 'Mobile-first web apps',
    company: 'Webandcrafts',
    period: '2022 – 2025',
    summary:
      '7+ fully responsive applications, tuned through cross-browser testing and WCAG-aligned accessibility work.',
    problem:
      'Clients needed products that worked as well on a phone as on a desktop, for everyone.',
    cover: 'devices',
    tech: ['React', 'Next.js', 'Responsive design', 'WCAG', 'Cross-browser testing'],
    results: ['+20% engagement', '+20% Lighthouse'],
    highlights: [
      'Spearheaded 7+ mobile-first, fully responsive web applications, with a 20% increase in user engagement.',
      'Accessibility enhancements in line with WCAG, reducing user complaints and support tickets.',
      'Cross-browser testing and optimisation that raised Lighthouse performance and accessibility scores by 20%.',
    ],
    story: [],
    liveUrl: null,
  },
  {
    slug: 'reusable-ui-system',
    title: 'Reusable UI system',
    company: 'Webandcrafts',
    period: '2022 – 2025',
    summary:
      'Scalable Tailwind CSS components and a modular UI architecture shared across projects.',
    problem: 'Every new project was rebuilding the same interface pieces from scratch.',
    cover: 'system',
    tech: ['Tailwind CSS', 'SCSS', 'Component architecture'],
    results: ['+30% efficiency', '−40% future timelines'],
    highlights: [
      'Reusable, scalable UI components with Tailwind CSS, improving development efficiency by 30% across projects.',
      'A modular, maintainable UI architecture that shortened future development timelines by 40% and simplified collaboration.',
    ],
    story: [],
    liveUrl: null,
  },
  {
    slug: 'motion-and-interaction',
    title: 'Motion and interaction',
    company: 'Webandcrafts',
    period: '2022 – 2025',
    summary:
      'Advanced animation and 3D that made products more engaging to use, with GSAP, Framer Motion and Three.js.',
    problem: 'Static pages were losing visitors before the content had a chance to land.',
    cover: 'ease',
    tech: ['GSAP', 'Framer Motion', 'Three.js', 'React Three Fiber'],
    results: ['+30% average session duration'],
    highlights: [
      'Advanced animations with Framer Motion and GSAP, increasing average session duration by 30%.',
      'Interactive 3D with Three.js and React Three Fiber.',
    ],
    story: [],
    liveUrl: null,
  },
];

export function findProject(slug: string | undefined): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

/** The project after this one, wrapping to the first. */
export function nextProject(project: Project): Project {
  const index = PROJECTS.indexOf(project);
  return PROJECTS[(index + 1) % PROJECTS.length] ?? project;
}
