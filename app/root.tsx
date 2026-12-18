import archivoLatin from '@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2?url';
import '@fontsource-variable/archivo/standard.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import type { LinksFunction, LoaderFunctionArgs } from '@remix-run/node';
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteError,
} from '@remix-run/react';
import { MotionConfig } from 'framer-motion';
import type { PropsWithChildren } from 'react';

import { NavigationIndicator } from '~/components/layout/NavigationIndicator';
import { PageTransition } from '~/components/layout/PageTransition';
import { ScrollProgress } from '~/components/layout/ScrollProgress';
import { SiteFooter } from '~/components/layout/SiteFooter';
import { SiteHeader } from '~/components/layout/SiteHeader';
import { ErrorView } from '~/components/ui/ErrorView';
import { SmoothScrollProvider } from '~/hooks/useSmoothScroll';
import stylesheet from '~/styles/tailwind.css?url';
import { getOrigin } from '~/utils/seo';

export const links: LinksFunction = () => [
  { rel: 'preload', href: archivoLatin, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
  { rel: 'stylesheet', href: stylesheet },
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
  { rel: 'manifest', href: '/site.webmanifest' },
];

export async function loader({ request }: LoaderFunctionArgs) {
  return { origin: getOrigin(request) };
}

/* Hides the name until it is split. The timeout keeps it readable if scripts fail. */
const HIDE_UNTIL_SPLIT = `document.documentElement.classList.add('js');setTimeout(function(){document.documentElement.classList.remove('js')},3500);`;

export function Layout({ children }: PropsWithChildren) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#0d0d0d" />
        <script dangerouslySetInnerHTML={{ __html: HIDE_UNTIL_SPLIT }} />
        <Meta />
        <Links />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-volt focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <MotionConfig reducedMotion="user">
          <SmoothScrollProvider>
            <ScrollProgress />
            <NavigationIndicator />
            <SiteHeader />
            <main id="main" className="relative z-[1] overflow-x-clip">
              {children}
            </main>
            <SiteFooter />
          </SmoothScrollProvider>
        </MotionConfig>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <PageTransition>
      <Outlet />
    </PageTransition>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <ErrorView
        code="404"
        title="Page not found"
        message="This page does not exist or has moved."
      />
    );
  }

  return (
    <ErrorView
      code="Error"
      title="Something went wrong"
      message="The page could not load. Please try again in a moment."
    />
  );
}
