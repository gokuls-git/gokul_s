import { Link } from '@remix-run/react';
import type { ReactNode } from 'react';

import { useSectionNavigation } from '~/hooks/useSectionNavigation';

interface SectionLinkProps {
  sectionId: string;
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
}

/** Link to a home page section. Glides on the home page, navigates from anywhere else. */
export function SectionLink({ sectionId, className, children, onNavigate }: SectionLinkProps) {
  const goToSection = useSectionNavigation();

  return (
    <Link
      to={`/#${sectionId}`}
      className={className}
      onClick={(event) => goToSection(event, sectionId, onNavigate)}
    >
      {children}
    </Link>
  );
}
