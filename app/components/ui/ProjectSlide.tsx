import { Link } from '@remix-run/react';
import { ArrowUpRight } from 'lucide-react';

import { ProjectCover } from '~/components/ui/ProjectCover';
import type { Project } from '~/types/content';

interface ProjectSlideProps {
  project: Project;
  index: number;
  total: number;
}

const pad = (value: number) => String(value).padStart(2, '0');

/** One full-screen case study card. On desktop the cards stack as you scroll. */
export function ProjectSlide({ project, index, total }: ProjectSlideProps) {
  const approach = project.highlights.slice(0, 2);

  return (
    <article
      data-slide
      aria-labelledby={`project-${project.slug}`}
      className="project-slide gutter flex items-center border-t border-rule py-16 lg:sticky lg:top-0 lg:h-svh lg:py-0 lg:pt-16"
    >
      <div
        data-slide-inner
        className="grid w-full gap-10 lg:grid-cols-12 lg:items-center lg:gap-14"
      >
        {/* Layered mockup: a back plate and a browser window at different depths */}
        <div className="relative lg:col-span-7">
          <div
            data-depth-back
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-xl border border-rule"
            aria-hidden="true"
          />
          <div
            data-browser
            className="relative overflow-hidden rounded-xl border border-rule bg-raised"
          >
            <div
              className="flex items-center gap-1.5 border-b border-rule px-4 py-3"
              aria-hidden="true"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-volt" />
              <span className="h-2.5 w-2.5 rounded-full bg-rule" />
              <span className="h-2.5 w-2.5 rounded-full bg-rule" />
              <span className="eyebrow ml-4 truncate">/work/{project.slug}</span>
            </div>
            <div className="thumb !aspect-[16/10]">
              <div className="thumb-inner">
                <ProjectCover project={project} />
              </div>
            </div>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <p className="eyebrow mb-4">
            <span className="text-volt">
              {pad(index + 1)} / {pad(total)}
            </span>{' '}
            · {project.company} · {project.period}
          </p>
          <h3
            id={`project-${project.slug}`}
            data-slide-title
            className="display text-[clamp(32px,min(3.8vw,7vh),64px)]"
          >
            {project.title}
          </h3>

          <dl data-slide-copy className="m-0 mt-6 flex flex-col gap-4">
            <div>
              <dt className="eyebrow mb-1">Problem</dt>
              <dd className="m-0 leading-snug text-paper">{project.problem}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-1">Approach</dt>
              <dd className="m-0">
                <ul className="m-0 flex list-none flex-col gap-1.5 p-0 leading-snug text-mute">
                  {approach.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
            {project.results.length > 0 && (
              <div>
                <dt className="eyebrow mb-1">Impact</dt>
                <dd className="condensed m-0 text-2xl text-volt">{project.results.join(' · ')}</dd>
              </div>
            )}
          </dl>

          <ul data-slide-copy className="chips mt-5 !text-sm" aria-label="Technology">
            {project.tech.map((item) => (
              <li key={item} className="!text-[13px] !text-mute">
                {item}
              </li>
            ))}
          </ul>

          <Link
            data-slide-copy
            to={`/work/${project.slug}`}
            prefetch="intent"
            className="magnetic mt-7"
          >
            <span data-magnetic-label>
              Read case study
              <ArrowUpRight aria-hidden="true" size={16} />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
