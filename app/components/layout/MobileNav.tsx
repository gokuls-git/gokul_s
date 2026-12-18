import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { SectionLink } from '~/components/ui/SectionLink';
import { NAV_ITEMS, SITE } from '~/constants/site';
import { useSmoothScroll } from '~/hooks/useSmoothScroll';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Full-screen menu below the md breakpoint. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { setLocked } = useSmoothScroll();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    setLocked(open);
    if (!open) return undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      setLocked(false);
    };
  }, [open, setLocked]);

  return (
    <div className="md:hidden">
      <button
        ref={toggleRef}
        type="button"
        className="relative z-50 -m-3 flex h-11 w-11 items-center justify-center text-paper"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="gutter fixed inset-0 z-40 flex flex-col justify-center gap-6 bg-ink"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {NAV_ITEMS.map((item, index) => (
              <motion.div
                key={item.sectionId}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05 + index * 0.06, ease: EASE }}
              >
                <SectionLink
                  sectionId={item.sectionId}
                  className="display text-[clamp(40px,12vw,72px)] text-paper hover:text-volt"
                  onNavigate={close}
                >
                  {item.label}
                </SectionLink>
              </motion.div>
            ))}
            <motion.a
              href={SITE.resumeHref}
              download
              className="eyebrow mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Download resume
            </motion.a>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
