import type { MetaFunction } from '@remix-run/node';

import { SITE } from '~/constants/site';

/** Any unknown URL lands on the root error boundary with a real 404 status. */
export const loader = async () => {
  throw new Response('Not found', { status: 404 });
};

export const meta: MetaFunction = () => [
  { title: `Page not found | ${SITE.name}` },
  { name: 'robots', content: 'noindex' },
];

export default function CatchAll() {
  return null;
}
