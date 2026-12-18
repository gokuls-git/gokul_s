import type { LoaderFunctionArgs } from '@remix-run/node';

import { PROJECTS } from '~/constants/projects';
import { getOrigin } from '~/utils/seo';

export async function loader({ request }: LoaderFunctionArgs) {
  const origin = getOrigin(request);
  const paths = ['/', ...PROJECTS.map((project) => `/work/${project.slug}`)];
  const urls = paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=3600' },
  });
}
