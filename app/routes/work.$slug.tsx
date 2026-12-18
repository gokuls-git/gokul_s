import type { LoaderFunctionArgs, MetaFunction } from '@remix-run/node';
import { Link, useLoaderData } from '@remix-run/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

import { ProjectCover } from '~/components/ui/ProjectCover';
import { Reveal } from '~/components/ui/Reveal';
import { findProject, nextProject } from '~/constants/projects';
import { SITE } from '~/constants/site';
import type { loader as rootLoader } from '~/root';
import { buildMeta } from '~/utils/seo';

export async function loader({ params }: LoaderFunctionArgs) {
  const project = findProject(params.slug);
  if (!project) throw new Response('Not found', { status: 404 });
  return { project, next: nextProject(project) };
}

export const meta: MetaFunction<typeof loader, { root: typeof rootLoader }> = ({
  data,
  matches,
  location,
}) => {
  if (!data) return [{ title: `Page not found | ${SITE.name}` }];

  return buildMeta({
    title: `${data.project.title} | ${SITE.name}`,
    description: data.project.summary,
    path: location.pathname,
    origin: matches.find((match) => match.id === 'root')?.data?.origin,
    type: 'article',
  });
};

export default function CaseStudy() {
  const { project, next } = useLoaderData<typeof loader>();

  return (
    <article className="gutter pb-24 pt-28 lg:pb-40 lg:pt-36">
      <Link
        to="/#work"
        className="eyebrow inline-flex items-center gap-2 transition-colors hover:!text-volt"
      >
        <ArrowLeft aria-hidden="true" size={14} />
        All work
      </Link>

      <Reveal className="mt-10">
        <p className="eyebrow mb-5">
          {project.company} · {project.period}
        </p>
        <h1 className="display max-w-[14ch] text-[clamp(44px,8vw,136px)]">{project.title}</h1>
        <p className="mt-8 max-w-[52ch] text-xl leading-snug text-paper lg:text-2xl">
          {project.summary}
        </p>
      </Reveal>

      <Reveal className="mt-16 lg:mt-24" delay={0.1}>
        <figure className="work thumb m-0 !aspect-[16/9]">
          <ProjectCover project={project} />
        </figure>
      </Reveal>

      <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h2 className="eyebrow mb-4 font-normal">Stack</h2>
          <ul className="chips m-0 list-none p-0">
            {project.tech.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {project.results.length > 0 && (
            <>
              <h2 className="eyebrow mb-4 mt-10 font-normal">Results</h2>
              <ul className="m-0 flex list-none flex-col gap-1 p-0">
                {project.results.map((result) => (
                  <li key={result} className="condensed text-4xl text-volt">
                    {result}
                  </li>
                ))}
              </ul>
            </>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic mt-10"
            >
              Visit project
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          )}
        </Reveal>

        <Reveal className="min-w-0 lg:col-span-7 lg:col-start-6">
          <h2 className="eyebrow mb-4 font-normal">Problem</h2>
          <p className="mb-12 text-xl leading-snug text-paper">{project.problem}</p>
          <h2 className="eyebrow mb-4 font-normal">Approach</h2>
          <ul className="m-0 flex list-none flex-col gap-4 p-0 text-lg leading-snug text-mute">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>

          {project.story.length > 0 ? (
            <div className="mt-12 flex flex-col gap-5 text-lg leading-relaxed text-paper">
              {project.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : (
            <p className="mt-12 border border-dashed border-rule p-5 text-mute">
              [PLACEHOLDER: add the case study story, screenshots and project link in
              app/constants/projects.ts]
            </p>
          )}
        </Reveal>
      </div>

      <Link
        to={`/work/${next.slug}`}
        prefetch="intent"
        className="group mt-24 flex flex-wrap items-end justify-between gap-4 border-t border-rule pt-6 lg:mt-40"
      >
        <span>
          <span className="eyebrow mb-3 block">Next project</span>
          <span className="display block text-[clamp(30px,5vw,84px)] transition-colors group-hover:text-volt">
            {next.title}
          </span>
        </span>
        <ArrowRight aria-hidden="true" size={32} className="text-volt" />
      </Link>
    </article>
  );
}
