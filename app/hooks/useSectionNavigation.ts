import { useLocation, useNavigate } from '@remix-run/react';
import { useCallback, type MouseEvent } from 'react';

import { useSmoothScroll } from '~/hooks/useSmoothScroll';

/** Click handling for links to home page sections, from any route. */
export function useSectionNavigation() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { scrollToSection } = useSmoothScroll();

  return useCallback(
    (event: MouseEvent<HTMLAnchorElement>, sectionId: string, onDone?: () => void) => {
      onDone?.();
      if (pathname !== '/') return; // the link itself goes to /#section
      event.preventDefault();
      if (scrollToSection(sectionId)) {
        navigate(`/#${sectionId}`, { replace: true, preventScrollReset: true });
      }
    },
    [navigate, pathname, scrollToSection],
  );
}
