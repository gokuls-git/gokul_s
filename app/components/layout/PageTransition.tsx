import { useLocation } from '@remix-run/react';
import { motion } from 'framer-motion';
import type { PropsWithChildren } from 'react';

/**
 * Fades each route in. Opacity only: a transform here would become the containing
 * block for the pinned sections and break them.
 */
export function PageTransition({ children }: PropsWithChildren) {
  const { pathname } = useLocation();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
