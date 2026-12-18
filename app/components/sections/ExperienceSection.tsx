import { useRef } from 'react';

import { ABOUT, IMPACT_HEADING, IMPACT_STATS, SHIFT, TIMELINE } from '~/constants/experience';
import { useExperienceScene } from '~/hooks/useExperienceScene';
import type { Education, ImpactStat, Role, SceneProps, TimelinePanel } from '~/types/content';

const PANEL_CLASS = 'gutter flex flex-col justify-center gap-6 py-16 lg:h-full lg:pb-28 lg:pt-24';
const YEAR_CLASS = 'condensed outline-type text-[clamp(72px,min(13vw,24vh),240px)]';

function Year({ value }: { value: string }) {
  return (
    <p data-year className={YEAR_CLASS} aria-hidden="true">
      {value}
    </p>
  );
}

function AboutPanel() {
  return (
    <>
      <p className="eyebrow fade-up">02 · {ABOUT.eyebrow}</p>
      <h2 className="display fade-up text-[clamp(40px,min(6.4vw,12vh),112px)]">{ABOUT.heading}</h2>
      <p className="fade-up max-w-[52ch] text-lg leading-relaxed text-mute">{ABOUT.body}</p>
    </>
  );
}

function EducationPanel({ year, education }: { year: string; education: Education }) {
  return (
    <>
      <Year value={year} />
      <div className="fade-up">
        <p className="eyebrow mb-3">{education.period}</p>
        <h3 className="text-3xl font-semibold leading-tight">{education.degree}</h3>
        <p className="mt-3 text-lg text-mute">{education.school}</p>
      </div>
    </>
  );
}

function RolePanel({ year, role }: { year: string; role: Role }) {
  return (
    <>
      <Year value={year} />
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="fade-up">
          <p className="eyebrow mb-3">
            {role.period} · {role.location}
          </p>
          <h3 className="text-3xl font-semibold leading-tight">{role.title}</h3>
          <p className="mt-2 text-lg text-mute">{role.company}</p>
          <p className="mt-5 max-w-[40ch] text-lg leading-snug text-paper">{role.summary}</p>
          <ul className="chips mt-6 !text-sm" aria-label={`${role.company} stack`}>
            {role.stack.map((item) => (
              <li key={item} className="!text-volt">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <ul className="fade-up flex min-w-0 flex-col gap-3 leading-snug text-mute">
          {role.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

function Stat({ stat }: { stat: ImpactStat }) {
  const { value, prefix = '', suffix = '', label } = stat;
  return (
    <div className="fade-up">
      <dd className="condensed tnum m-0 text-[clamp(52px,min(7vw,14vh),128px)] text-volt">
        <span data-count={value} data-prefix={prefix} data-suffix={suffix}>
          {prefix}
          {value}
          {suffix}
        </span>
      </dd>
      <dt className="mt-2 text-mute">{label}</dt>
    </div>
  );
}

function ImpactPanel() {
  return (
    <>
      <h3 className="eyebrow fade-up font-normal">{IMPACT_HEADING}</h3>
      <dl className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-3 lg:gap-x-12">
        {IMPACT_STATS.map((stat) => (
          <Stat key={stat.label} stat={stat} />
        ))}
      </dl>
    </>
  );
}

/** The turn in the story. The second phrase fills in as it scrolls past. */
function ShiftPanel() {
  return (
    <div data-shift className="flex flex-col gap-8">
      <p className="eyebrow fade-up">The shift</p>
      <p className="display text-[clamp(36px,min(5.6vw,11vh),104px)]">
        <span className="block text-mute">{SHIFT.from}</span>
        <span className="my-4 block h-px w-full max-w-[520px] bg-rule" aria-hidden="true">
          <span data-shift-line className="block h-full origin-left bg-volt" />
        </span>
        <span className="relative block">
          <span className="outline-type block" aria-hidden="true">
            {SHIFT.to}
          </span>
          <span data-shift-fill className="absolute inset-0 block text-paper">
            {SHIFT.to}
          </span>
        </span>
      </p>
      <p className="fade-up max-w-[46ch] text-lg leading-relaxed text-mute">{SHIFT.body}</p>
    </div>
  );
}

/** Desktop width and body of each panel. */
function renderPanel(panel: TimelinePanel) {
  switch (panel.kind) {
    case 'about':
      return { width: 'gap-8 lg:w-[72vw]', body: <AboutPanel /> };
    case 'education':
      return {
        width: 'lg:w-[52vw]',
        body: <EducationPanel year={panel.year} education={panel.education} />,
      };
    case 'role':
      return { width: 'lg:w-[90vw]', body: <RolePanel year={panel.year} role={panel.role} /> };
    case 'impact':
      return { width: 'gap-8 lg:w-[80vw]', body: <ImpactPanel /> };
    case 'shift':
      return { width: 'lg:w-[80vw]', body: <ShiftPanel /> };
  }
}

export function ExperienceSection({ ready }: SceneProps) {
  const scope = useRef<HTMLElement>(null);
  useExperienceScene(scope, ready);

  return (
    <section
      ref={scope}
      id="experience"
      className="relative lg:h-screen lg:overflow-hidden"
      aria-label="Engineering journey"
    >
      <div data-track className="flex flex-col lg:h-full lg:w-max lg:flex-row">
        {TIMELINE.map((panel) => {
          const { width, body } = renderPanel(panel);
          return (
            <article key={panel.id} data-panel className={`${PANEL_CLASS} ${width}`}>
              {body}
            </article>
          );
        })}
      </div>

      {/* Timeline spine: stays put while the track moves (desktop only) */}
      <div className="gutter absolute inset-x-0 bottom-7 hidden lg:block" aria-hidden="true">
        <div className="relative mb-3 h-px bg-rule">
          <div data-spine-fill className="absolute inset-0 bg-volt" />
        </div>
        <ol className="eyebrow m-0 flex list-none justify-between p-0">
          {TIMELINE.map((panel) => (
            <li key={panel.id} data-spine-label className="spine-label">
              {panel.spineLabel}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
