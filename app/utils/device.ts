interface NetworkInformation {
  saveData?: boolean;
}

/**
 * Whether this device should get the WebGL hero. Skipped for reduced motion,
 * data saver, small screens, low core counts and browsers without WebGL.
 */
export function canRunHeavyVisuals(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (!window.matchMedia('(min-width: 768px)').matches) return false;

  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  if (connection?.saveData) return false;
  if ((navigator.hardwareConcurrency ?? 8) < 4) return false;

  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

/** Reads a CSS custom property from the root, for canvas and WebGL colours. */
export function readToken(name: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}
