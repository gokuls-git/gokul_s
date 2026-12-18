import { useEffect, useLayoutEffect, useState } from 'react';

const FONT_WAIT_MS = 2000;
const useIsomorphicLayoutEffect = typeof document === 'undefined' ? useEffect : useLayoutEffect;

/**
 * True once web fonts have loaded, or after a short wait if they never do.
 * Text is measured and split for animation, so scenes build after this.
 */
export function useFontsReady() {
  const [ready, setReady] = useState(false);

  useIsomorphicLayoutEffect(() => {
    let cancelled = false;
    const finish = () => {
      if (!cancelled) setReady(true);
    };

    // Keep the name hidden until its scene takes over, including on client navigation.
    document.documentElement.classList.add('js');
    // Reading layout makes the browser request the fonts this page needs right now.
    void document.body.offsetHeight;

    const timer = setTimeout(finish, FONT_WAIT_MS);
    document.fonts.ready.then(finish);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  return ready;
}
