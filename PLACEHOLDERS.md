# Placeholders and missing information

Nothing here blocks a deploy. Items 1 to 4 show on the live site until they are filled in.

## Shown on the site

1. **Case study stories.** Each `/work/...` page shows a dashed `[PLACEHOLDER: ...]` box.
   Add paragraphs to `story` in `app/constants/projects.ts` and the box disappears.
2. **Project names.** The products are not public, so the five titles describe the work:
   Agro platform, Shared design system, Mobile-first web apps, Reusable UI system, Motion and
   interaction.
3. **Project images.** The covers are generated artwork, not screenshots. Set `image` on a project.
4. **Results for KJBN Labs projects.** Agro platform and Shared design system have no measured
   outcomes yet, so their cards show no Impact line. Add them to `results` when you can share them.

## Assets to add (optional)

5. **"What I build" image sequence.** The chapter is drawn in code until frames exist. To use a
   rendered sequence (for example a Blender or After Effects render of the interface assembling):
   - 120 frames as WebP, 1920 × 1200, about 60 to 90 KB each.
   - Names `frame-0001.webp` to `frame-0120.webp` in `public/sequences/build/`.
   - The same frames at 960 × 600 in `public/sequences/build/960/` for screens under 1024px.
   - Set `frameCount: 120` in `BUILD_SEQUENCE` in `app/constants/story.ts`.
   - Keep the four stages in step with the captions: structure, components, data, product.

## Copy written for this upgrade, please check

6. **Your voice.** The About line, chapter headings, project "Problem" lines, graph notes and the
   closing "What's next" statement were written from your description of your work. Edit them in
   `app/constants/` so they sound like you.
7. **Shared design system.** Described as architected to live as its own package, from your note
   that it is intended to be maintained separately. Update it once it ships that way.
8. **Agro platform stack.** Kept as Remix.js, GraphQL and a Go backend from the resume. If it is the
   same product you now build on React Router v7 with gRPC, update its `tech` and `highlights`.

## Hidden until provided

9. **Project links.** `liveUrl` is `null` on all projects. The "Visit project" button appears when
   you set one.

## Please check

10. **Resume PDF.** It still says "Frontend Developer" at KJBN and 3.5 years of experience. The site
    now says Software Engineer at KJBN Labs. Update the PDF in `public/resume/` before sharing.
11. **Phone number.** It is public in the contact section. Remove `phone` there if you prefer.
12. **Certifications.** None provided, so there is no such section.
