import { useCallback, useEffect, useRef, type RefObject } from 'react';

export interface SequenceSource {
  /** 0 draws `fallback` instead of frames. */
  frameCount: number;
  folder: string;
  mobileFolder: string;
}

type Fallback = (
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
) => void;

const framePath = (folder: string, index: number) =>
  `${folder}/frame-${String(index + 1).padStart(4, '0')}.webp`;

/**
 * Draws a scroll-controlled frame sequence onto a canvas.
 *
 * Frames start loading only when the canvas is near the viewport, key frames first
 * (every eighth), then the rest, so scrubbing is usable almost immediately. Until a
 * frame arrives, the nearest loaded one is shown. With no frames configured, the
 * `fallback` renderer draws the scene in code. Returns `render(progress)`, which never
 * triggers a React render.
 */
export function useImageSequence(
  canvasRef: RefObject<HTMLCanvasElement>,
  source: SequenceSource,
  fallback: Fallback,
) {
  const frames = useRef<(HTMLImageElement | null)[]>([]);
  const progressRef = useRef(0);
  const size = useRef({ width: 0, height: 0 });

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const { width, height } = size.current;
    const progress = progressRef.current;
    context.clearRect(0, 0, width, height);

    if (source.frameCount === 0) {
      fallback(context, width, height, progress);
      return;
    }

    const target = Math.round(progress * (source.frameCount - 1));
    const image = nearestLoaded(frames.current, target);
    if (!image) {
      fallback(context, width, height, progress);
      return;
    }

    // Cover the canvas, like object-fit: cover.
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const drawWidth = image.naturalWidth * scale;
    const drawHeight = image.naturalHeight * scale;
    context.drawImage(
      image,
      (width - drawWidth) / 2,
      (height - drawHeight) / 2,
      drawWidth,
      drawHeight,
    );
  }, [canvasRef, fallback, source.frameCount]);

  // Keep the canvas sharp at its displayed size.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(box.width * ratio);
      canvas.height = Math.round(box.height * ratio);
      canvas.getContext('2d')?.setTransform(ratio, 0, 0, ratio, 0, 0);
      size.current = { width: box.width, height: box.height };
      draw();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    return () => observer.disconnect();
  }, [canvasRef, draw]);

  // Lazy, progressive preloading.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || source.frameCount === 0) return undefined;

    let cancelled = false;
    const folder = window.matchMedia('(min-width: 1024px)').matches
      ? source.folder
      : source.mobileFolder;
    frames.current = new Array(source.frameCount).fill(null);

    const order = [
      ...Array.from({ length: source.frameCount }, (_, i) => i).filter((i) => i % 8 === 0),
      ...Array.from({ length: source.frameCount }, (_, i) => i).filter((i) => i % 8 !== 0),
    ];

    const load = async () => {
      for (const index of order) {
        if (cancelled) return;
        const image = new Image();
        image.decoding = 'async';
        image.src = framePath(folder, index);
        try {
          await image.decode();
          frames.current[index] = image;
          draw();
        } catch {
          // A missing frame is skipped; its neighbours stand in for it.
        }
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        void load();
      },
      { rootMargin: '150% 0px' },
    );
    observer.observe(canvas);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [canvasRef, draw, source.folder, source.frameCount, source.mobileFolder]);

  return useCallback(
    (progress: number) => {
      progressRef.current = progress;
      draw();
    },
    [draw],
  );
}

function nearestLoaded(frames: (HTMLImageElement | null)[], target: number) {
  for (let offset = 0; offset < frames.length; offset++) {
    const before = frames[target - offset];
    if (before) return before;
    const after = frames[target + offset];
    if (after) return after;
  }
  return null;
}
