# Gokul S — Portfolio

Personal portfolio converted from the **Portfolio Motion** Claude Design page into a server-rendered
Remix app.

## Stack

| Area          | Choice                                                               |
| ------------- | -------------------------------------------------------------------- |
| Framework     | Remix 2 on Vite, React 18, TypeScript (strict)                       |
| Styling       | Tailwind CSS 3, design tokens in `app/styles/tailwind.css`           |
| Scroll motion | GSAP with ScrollTrigger and SplitText, Lenis for smooth scrolling    |
| UI motion     | Framer Motion for the mobile menu, page fades and case study reveals |
| Icons         | Lucide React                                                         |
| Fonts         | Archivo and JetBrains Mono, self-hosted through Fontsource           |
| Hosting       | Vercel, or any Node 20+ host                                         |

GSAP stays for the scroll scenes because the design's pinning, scrubbing and text splitting are
built on it. Framer Motion handles everything outside those scenes.

## Requirements

- Node.js 20 or newer (`.nvmrc` is included)
- npm

No environment variables are needed. The site reads its public URL from each request for canonical
links, Open Graph tags, the sitemap and robots.txt, so there is no `.env` file to create.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints, normally http://localhost:5173.

## Commands

| Command             | What it does                             |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Starts the dev server                    |
| `npm run build`     | Creates the production build in `build/` |
| `npm start`         | Serves the production build on port 3000 |
| `npm run typecheck` | Runs TypeScript                          |
| `npm run lint`      | Runs ESLint                              |
| `npm run format`    | Formats with Prettier                    |
| `npm run check`     | Runs typecheck, lint and build in order  |

Use `PORT=8080 npm start` to choose another port.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected settings (framework preset Remix) and click **Deploy**.

Or from your terminal:

```bash
npm i -g vercel
vercel --prod
```

`vite.config.ts` turns on the Vercel preset only when Vercel builds the project, and `vercel.json`
adds long-term caching for hashed assets plus security headers. All routes are server-rendered, so
refreshing `/work/agro-platform` works directly.

## Deploy to any Node host

Render, Railway, Fly.io or a VPS all work the same way:

```bash
npm ci
npm run build
npm start
```

Set the host's start command to `npm start`. It respects the `PORT` variable those hosts provide.
If your host sits behind a proxy, it should forward `x-forwarded-host` and `x-forwarded-proto` so
canonical URLs are correct.

## Project structure

```text
app/
  components/
    layout/      Header, mobile menu, footer, progress bar, page transition
    sections/    Hero, Experience, Work, Contact
    ui/          Buttons, links, project card and cover, reveal, error view
  constants/     All content and motion settings
  hooks/         GSAP scenes, smooth scroll, magnetic buttons, clipboard, fonts
  routes/        Home, case study, 404, sitemap, robots.txt
  styles/        Tailwind entry and design tokens
  types/         Content types
  utils/         GSAP setup, cover art, SEO, scrolling
public/          Favicon, social image, manifest, resume PDF
```

## Editing content

| To change                         | Edit                           |
| --------------------------------- | ------------------------------ |
| Name, intro, contact, nav, social | `app/constants/site.ts`        |
| Journey, roles, impact numbers    | `app/constants/experience.ts`  |
| Chapters, lighting, build stages  | `app/constants/story.ts`       |
| Architecture layers               | `app/constants/engineering.ts` |
| Technology graph                  | `app/constants/expertise.ts`   |
| Projects and case studies         | `app/constants/projects.ts`    |
| Colors and spacing                | `app/styles/tailwind.css`      |
| Animation speed and distances     | `app/constants/motion.ts`      |

To use a real screenshot, put it in `public/images/` and set `image` on the project:

```ts
image: { src: '/images/agro-platform.webp', alt: 'Agro platform dashboard' },
```

If an image is missing or fails to load, the generated cover art appears instead.

To change the resume, replace the PDF in `public/resume/` and keep the file name, or update
`resumeHref` in `app/constants/site.ts`.

## The story

The home page reads as one continuous story. Each chapter shifts the background lighting, and a
chapter rail on wide screens shows where you are.

| #   | Chapter        | What happens                                                                         | File                                             |
| --- | -------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------ |
| 01  | Who I am       | Interactive loading intro, WebGL crystal that follows the pointer, name breaks apart | `HeroSection.tsx`, `three/HeroObject.tsx`        |
| 02  | Journey        | Pinned horizontal timeline; "the shift" from interactive web to enterprise           | `ExperienceSection.tsx`                          |
| 03  | What I build   | Scroll-controlled canvas sequence: an interface assembles in four stages             | `BuildSection.tsx`, `utils/sequenceArt.ts`       |
| 04  | How I engineer | Clean Architecture as an exploded 3D stack, explained layer by layer                 | `EngineeringSection.tsx`                         |
| 05  | Expertise      | Technology graph that draws itself; hover or focus a node to trace its connections   | `ExpertiseSection.tsx`, `constants/expertise.ts` |
| 06  | Selected work  | Full-screen case study cards that stack as you scroll                                | `WorkSection.tsx`, `ui/ProjectSlide.tsx`         |
| 07  | What's next    | Closing statement lights word by word, then contact                                  | `NextSection.tsx`, `ContactSection.tsx`          |

### Motion system

- **Tokens:** `app/constants/motion.ts` holds the shared eases (`EASE`), durations (`DURATION`)
  and distances. Scenes never write their own ease strings.
- **Scenes:** `useScene(scope, ready, build)` runs a section's GSAP code once fonts are ready, inside
  `gsap.matchMedia`, so everything reverts on unmount and rebuilds when the screen size or motion
  preference changes.
- **Reveals:** mark up `data-reveal="lines"`, `data-reveal="fade"` or `data-reveal-group` and call
  `buildReveals(root)` inside a scene.
- **No re-renders while scrolling:** scroll values go into refs and DOM classes, never React state.
- **Pins vs sticky:** the hero and journey use ScrollTrigger pins on desktop. Chapters 03 to 07 use
  CSS `position: sticky` with scrubbed timelines, which never fights touch scrolling.

### 3D

`HeroObject.tsx` uses React Three Fiber. It is a separate lazy chunk (about 220 KB gzipped) that only
downloads on screens 768px and wider with WebGL, 4+ CPU cores, no data saver and no reduced motion,
after the page is idle. It stops rendering when the hero is off screen.

### Image sequence

`useImageSequence` draws frames to a canvas from scroll progress, loading key frames first and the
rest progressively once the section is near. Until frames exist, `utils/sequenceArt.ts` draws the
same four stages in code. See `PLACEHOLDERS.md` for adding rendered frames.

## Loading intro

On a visitor's first page load in a session, the letters of the name start scattered and outlined,
then gather as a counter runs to 100 in about 2.7 seconds. The cursor pushes them, a click or tap
sends a shockwave through them, and Skip intro, any key or the scroll wheel ends it early. Later
visits in the session get a short rise instead. To tune it, edit `app/utils/heroIntro.ts`. The
counter is timed for effect, it does not measure real loading.

To replay it, run this in the browser console:

```js
sessionStorage.removeItem('gokul-intro-seen');
scrollTo(0, 0);
location.href = '/';
```

## Responsive and motion behaviour

- **1024px and wider:** Lenis smooth scroll, pinned hero, pinned horizontal timeline, sticky
  chapter scenes, the technology graph and stacking case study cards.
- **Below 1024px:** native scrolling, no pinning; the timeline, cards and graph become readable
  vertical stacks. The build sequence still plays with sticky positioning.
- **Below 768px, or weak devices:** no WebGL; the hero is typography only.
- **Below 768px:** the header switches to the full-screen menu.
- **Reduced motion:** the intro, 3D, scroll scenes, smooth scroll and magnetic effects are all off,
  and every chapter shows its finished state.

See `PLACEHOLDERS.md` for everything still to fill in.
