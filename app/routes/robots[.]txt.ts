import type { LoaderFunctionArgs } from '@remix-run/node';

import { getOrigin } from '~/utils/seo';

export async function loader({ request }: LoaderFunctionArgs) {
  const body = `User-agent: *
Allow: /

Sitemap: ${getOrigin(request)}/sitemap.xml
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain', 'Cache-Control': 'public, max-age=3600' },
  });
}
