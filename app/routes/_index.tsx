import type { MetaFunction } from '@remix-run/node';

import { BuildSection } from '~/components/sections/BuildSection';
import { ContactSection } from '~/components/sections/ContactSection';
import { EngineeringSection } from '~/components/sections/EngineeringSection';
import { ExperienceSection } from '~/components/sections/ExperienceSection';
import { ExpertiseSection } from '~/components/sections/ExpertiseSection';
import { HeroSection } from '~/components/sections/HeroSection';
import { NextSection } from '~/components/sections/NextSection';
import { WorkSection } from '~/components/sections/WorkSection';
import { StoryChrome } from '~/components/story/StoryChrome';
import { SITE, SOCIAL_LINKS } from '~/constants/site';
import { useFontsReady } from '~/hooks/useFontsReady';
import { useHomeLayoutSync } from '~/hooks/useHomeLayoutSync';
import type { loader as rootLoader } from '~/root';
import { buildMeta } from '~/utils/seo';

export const meta: MetaFunction<unknown, { root: typeof rootLoader }> = ({ matches }) => {
  const origin = matches.find((match) => match.id === 'root')?.data?.origin;

  return [
    ...buildMeta({ title: SITE.title, description: SITE.description, path: '/', origin }),
    {
      'script:ld+json': {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: SITE.name,
        jobTitle: SITE.role,
        email: `mailto:${SITE.email}`,
        address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' },
        sameAs: SOCIAL_LINKS.map((link) => link.href),
        url: origin,
      },
    },
  ];
};

export default function Home() {
  const ready = useFontsReady();
  useHomeLayoutSync(ready);

  return (
    <>
      <HeroSection ready={ready} />
      <ExperienceSection ready={ready} />
      <BuildSection ready={ready} />
      <EngineeringSection ready={ready} />
      <ExpertiseSection ready={ready} />
      <WorkSection ready={ready} />
      <NextSection ready={ready} />
      <ContactSection ready={ready} />
      <StoryChrome ready={ready} />
    </>
  );
}
