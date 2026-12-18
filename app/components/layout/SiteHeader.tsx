import { Link } from '@remix-run/react';

import { MobileNav } from '~/components/layout/MobileNav';
import { SectionLink } from '~/components/ui/SectionLink';
import { NAV_ITEMS, SITE } from '~/constants/site';

export function SiteHeader() {
  return (
    <header className="site-header gutter fixed inset-x-0 top-0 z-30 flex items-center justify-between pb-6 pt-5">
      <Link to="/" className="eyebrow !text-paper">
        {SITE.name}
      </Link>
      <nav aria-label="Primary" className="hidden gap-8 md:flex">
        {NAV_ITEMS.map((item) => (
          <SectionLink
            key={item.sectionId}
            sectionId={item.sectionId}
            className="eyebrow transition-colors hover:!text-volt"
          >
            {item.label}
          </SectionLink>
        ))}
      </nav>
      <MobileNav />
    </header>
  );
}
