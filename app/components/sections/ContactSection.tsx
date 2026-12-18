import { ArrowUpRight, Download } from 'lucide-react';
import { useRef } from 'react';

import { CopyEmailButton } from '~/components/ui/CopyEmailButton';
import { MagneticButton } from '~/components/ui/MagneticButton';
import { SITE, SOCIAL_LINKS } from '~/constants/site';
import { useContactScene } from '~/hooks/useContactScene';
import type { SceneProps } from '~/types/content';

export function ContactSection({ ready }: SceneProps) {
  const scope = useRef<HTMLElement>(null);
  useContactScene(scope, ready);

  return (
    <section
      ref={scope}
      id="contact"
      className="gutter overflow-hidden border-t border-rule pb-20 pt-[var(--section-y)] lg:pb-28"
    >
      <h2 data-contact-title className="contact-title display" aria-label="Let’s talk.">
        <span className="mask-bleed" aria-hidden="true">
          Let’s talk.
        </span>
      </h2>

      <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-2">
        <div className="min-w-0">
          <p className="eyebrow mb-3">Email</p>
          <a
            href={`mailto:${SITE.email}`}
            className="break-words text-[clamp(22px,3vw,44px)] font-medium transition-colors hover:text-volt"
          >
            {SITE.email}
          </a>
          <p className="eyebrow mb-3 mt-8">Phone</p>
          <a href={SITE.phoneHref} className="text-xl transition-colors hover:text-volt">
            {SITE.phone}
          </a>
        </div>

        <ul
          data-socials
          className="m-0 flex list-none flex-wrap content-end gap-3 p-0 lg:justify-end"
        >
          <li>
            <CopyEmailButton email={SITE.email} />
          </li>
          {SOCIAL_LINKS.map((link) => (
            <li key={link.href}>
              <MagneticButton href={link.href} external>
                {link.label}
                <ArrowUpRight aria-hidden="true" size={16} />
              </MagneticButton>
            </li>
          ))}
          <li>
            <MagneticButton href={SITE.resumeHref} download>
              Resume
              <Download aria-hidden="true" size={16} />
            </MagneticButton>
          </li>
        </ul>
      </div>
    </section>
  );
}
