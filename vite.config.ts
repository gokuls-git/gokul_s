import { vitePlugin as remix } from '@remix-run/dev';
import { vercelPreset } from '@vercel/remix/vite';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

declare module '@remix-run/node' {
  interface Future {
    v3_singleFetch: true;
  }
}

export default defineConfig({
  plugins: [
    remix({
      // Vercel sets VERCEL=1 during its build. Everywhere else the output stays a
      // plain Node server that `npm start` can run.
      presets: process.env.VERCEL ? [vercelPreset()] : [],
      future: {
        v3_fetcherPersist: true,
        v3_relativeSplatPath: true,
        v3_throwAbortReason: true,
        v3_lazyRouteDiscovery: true,
        v3_singleFetch: true,
      },
    }),
    tsconfigPaths(),
  ],
  ssr: {
    // GSAP's plugin subpaths are not resolvable by Node's ESM loader, so bundle them.
    noExternal: ['gsap', '@gsap/react'],
  },
});
