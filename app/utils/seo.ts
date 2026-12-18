import type { MetaDescriptor } from '@remix-run/node';

import { SITE } from '~/constants/site';

interface PageMeta {
  title: string;
  description: string;
  /** Path of this page, starting with a slash. */
  path: string;
  /** Site origin from the root loader, e.g. https://example.com */
  origin?: string;
  type?: 'website' | 'article';
}

/** Standard, Open Graph and Twitter tags for a page. */
export function buildMeta({
  title,
  description,
  path,
  origin = '',
  type = 'website',
}: PageMeta): MetaDescriptor[] {
  const url = `${origin}${path}`;
  const image = `${origin}${SITE.ogImage}`;

  return [
    { title },
    { name: 'description', content: description },
    { tagName: 'link', rel: 'canonical', href: url },
    { property: 'og:type', content: type },
    { property: 'og:site_name', content: SITE.name },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: image },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: `${SITE.name}, ${SITE.role}` },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: image },
  ];
}

/** Reads the public origin from the request, so no site URL has to be configured. */
export function getOrigin(request: Request) {
  const url = new URL(request.url);
  const host = request.headers.get('x-forwarded-host') ?? url.host;
  const protocol = request.headers.get('x-forwarded-proto') ?? url.protocol.replace(':', '');
  return `${protocol}://${host}`;
}
