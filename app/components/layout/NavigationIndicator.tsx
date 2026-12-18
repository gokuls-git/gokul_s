import { useNavigation } from '@remix-run/react';
import { AnimatePresence, motion } from 'framer-motion';

/** Loading state for route changes that take longer than a moment. */
export function NavigationIndicator() {
  const { state } = useNavigation();

  return (
    <AnimatePresence>
      {state !== 'idle' && (
        <motion.div
          role="status"
          aria-label="Loading page"
          className="fixed left-0 top-0 z-50 h-[2px] w-full origin-left bg-paper"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 0.85 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
        />
      )}
    </AnimatePresence>
  );
}
