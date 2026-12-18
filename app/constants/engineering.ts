/** Clean Architecture as practised on the frontend, top layer first. */
export const LAYERS = [
  {
    id: 'presentation',
    name: 'Presentation',
    detail:
      'React components from the shared design system, with copy in English, Hindi and Portuguese.',
    tech: ['React', 'Design system', 'i18n'],
  },
  {
    id: 'application',
    name: 'Application',
    detail: 'Workflows and use cases. Zustand stores coordinate state so screens stay thin.',
    tech: ['React Router v7', 'Zustand'],
  },
  {
    id: 'domain',
    name: 'Domain',
    detail: 'Entities and rules grouped by bounded context, with strict types at every edge.',
    tech: ['DDD', 'TypeScript'],
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure',
    detail:
      'Apollo Client for GraphQL and clients for gRPC services, kept behind domain interfaces.',
    tech: ['Apollo Client', 'GraphQL', 'gRPC'],
  },
] as const;

export const PRINCIPLES = [
  'Separation of concerns',
  'Type safety end to end',
  'One design system, many applications',
  'Built for three languages',
] as const;
