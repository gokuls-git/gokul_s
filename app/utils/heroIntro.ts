import { gsap } from '~/utils/gsap';

const SEEN_KEY = 'gokul-intro-seen';
const CURSOR_RADIUS = 260;
const CURSOR_FORCE = 2.4;
const CLICK_RADIUS = 520;
const CLICK_FORCE = 34;
const SPRING = 0.055;
const DAMPING = 0.87;

/** Where each letter starts: share of screen width, share of screen height, degrees. */
const SCATTER = [
  [0.2, 0.32, -14],
  [0.42, 0.2, 11],
  [0.31, 0.54, -6],
  [0.56, 0.5, 16],
  [0.45, 0.64, 9],
  [0.88, 0.56, -18],
] as const;

interface Letter {
  element: HTMLElement;
  setX: (value: number) => void;
  setY: (value: number) => void;
  homeX: number;
  homeY: number;
  scatterX: number;
  scatterY: number;
  spin: number;
  /** 1 while scattered, 0 once in place. */
  spread: number;
  pushX: number;
  pushY: number;
  speedX: number;
  speedY: number;
}

interface HeroIntroOptions {
  chars: HTMLElement[];
  overlay: HTMLElement;
  /** Hidden during the intro, faded in at the end. */
  reveal: Element[];
  /** Status words shown while the counter runs. */
  words: readonly string[];
  setLocked: (locked: boolean) => void;
}

/** Plays once per browser session, and never when arriving partway down the page. */
export function shouldPlayIntro() {
  if (window.location.hash || window.scrollY > 40) return false;
  try {
    return window.sessionStorage.getItem(SEEN_KEY) === null;
  } catch {
    return true;
  }
}

function rememberIntro() {
  try {
    window.sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    // Storage can be blocked. The intro then simply plays again next time.
  }
}

/**
 * The name's real letters start scattered and outlined, gather as the counter runs,
 * and can be pushed around meanwhile. Spring offsets sit on top of the scatter, so
 * the letters always land exactly where the hero expects them.
 *
 * Rotation uses the CSS `rotate` property because the scroll scene owns the transform's.
 */
export function playHeroIntro({ chars, overlay, reveal, words, setLocked }: HeroIntroOptions) {
  rememberIntro();
  setLocked(true);

  const letters: Letter[] = chars.map((element, index) => {
    const box = element.getBoundingClientRect();
    const [x, y, spin] = SCATTER[index % SCATTER.length] ?? [0.5, 0.5, 0];
    const homeX = box.left + box.width / 2;
    const homeY = box.top + box.height / 2;
    return {
      element,
      setX: gsap.quickSetter(element, 'x', 'px') as (value: number) => void,
      setY: gsap.quickSetter(element, 'y', 'px') as (value: number) => void,
      homeX,
      homeY,
      scatterX: x * window.innerWidth - homeX,
      scatterY: y * window.innerHeight - homeY,
      spin,
      spread: 1,
      pushX: 0,
      pushY: 0,
      speedX: 0,
      speedY: 0,
    };
  });

  const counter = overlay.querySelector<HTMLElement>('[data-intro-count]');
  const status = overlay.querySelector<HTMLElement>('[data-intro-word]');
  const bar = overlay.querySelector<HTMLElement>('[data-intro-bar]');
  const skip = overlay.querySelector<HTMLElement>('[data-intro-skip]');

  let pointer: { x: number; y: number } | null = null;

  /* Physics, once per frame */
  const tick = () => {
    const step = gsap.ticker.deltaRatio(60);

    letters.forEach((letter) => {
      if (pointer) {
        const x = letter.homeX + letter.scatterX * letter.spread + letter.pushX;
        const y = letter.homeY + letter.scatterY * letter.spread + letter.pushY;
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        const force = Math.max(0, 1 - distance / CURSOR_RADIUS) * CURSOR_FORCE * step;
        letter.speedX += (dx / distance) * force;
        letter.speedY += (dy / distance) * force;
      }

      letter.speedX = (letter.speedX - letter.pushX * SPRING * step) * DAMPING ** step;
      letter.speedY = (letter.speedY - letter.pushY * SPRING * step) * DAMPING ** step;
      letter.pushX += letter.speedX * step;
      letter.pushY += letter.speedY * step;

      letter.setX(letter.scatterX * letter.spread + letter.pushX);
      letter.setY(letter.scatterY * letter.spread + letter.pushY);
      letter.element.style.rotate = `${letter.spin * letter.spread + letter.speedX * 0.5}deg`;
    });
  };

  const onPointerMove = (event: PointerEvent) => {
    pointer = { x: event.clientX, y: event.clientY };
  };

  /* A click or tap sends a shockwave through the letters */
  const onPointerDown = (event: PointerEvent) => {
    if (skip?.contains(event.target as Node)) return;
    letters.forEach((letter) => {
      const dx = letter.homeX + letter.scatterX * letter.spread - event.clientX;
      const dy = letter.homeY + letter.scatterY * letter.spread - event.clientY;
      const distance = Math.hypot(dx, dy) || 1;
      const force = Math.max(0, 1 - distance / CLICK_RADIUS) * CLICK_FORCE;
      letter.speedX += (dx / distance) * force;
      letter.speedY += (dy / distance) * force;
    });
  };

  const skipIntro = () => intro.progress(1);
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Tab') skipIntro();
  };

  const stopListening = () => {
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('wheel', skipIntro);
    skip?.removeEventListener('click', skipIntro);
  };

  const stopPhysics = () => {
    gsap.ticker.remove(tick);
    letters.forEach((letter) => {
      letter.setX(0);
      letter.setY(0);
      letter.element.style.rotate = '';
    });
  };

  let exit: gsap.core.Timeline | null = null;

  const finish = () => {
    stopListening();
    pointer = null;
    setLocked(false);

    exit = gsap
      .timeline()
      .to(bar, { scaleX: 0, transformOrigin: 'right center', duration: 0.5, ease: 'power3.inOut' })
      .to(overlay, { autoAlpha: 0, duration: 0.4, ease: 'power2.out' }, 0.1)
      .to(reveal, { autoAlpha: 1, duration: 0.8, stagger: 0.06, ease: 'power2.out' }, 0.15)
      .add(stopPhysics); // lets any pushed letters spring home first
  };

  const progress = { value: 0 };

  const intro = gsap
    .timeline({ onComplete: finish })
    .to(
      progress,
      {
        value: 100,
        duration: 2.7,
        ease: 'power1.inOut',
        onUpdate() {
          const percent = Math.round(progress.value);
          if (counter) counter.textContent = String(percent).padStart(3, '0');
          if (status) {
            const index = Math.min(words.length - 1, Math.floor((percent / 100) * words.length));
            status.textContent = words[index] ?? '';
          }
          if (bar) gsap.set(bar, { scaleX: progress.value / 100 });
        },
      },
      0,
    )
    .to(
      letters,
      {
        spread: 0,
        duration: 1.25,
        ease: 'expo.inOut',
        stagger: {
          each: 0.09,
          from: 'random',
          onComplete(this: gsap.core.Tween) {
            const [letter] = this.targets() as Letter[];
            letter?.element.classList.remove('intro-outline');
          },
        },
      },
      0.75,
    );

  gsap.set(reveal, { autoAlpha: 0 });
  gsap.set(overlay, { autoAlpha: 1 });
  chars.forEach((char) => char.classList.add('intro-outline'));
  tick();
  gsap.ticker.add(tick);

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('wheel', skipIntro, { passive: true });
  skip?.addEventListener('click', skipIntro);

  return () => {
    intro.kill();
    exit?.kill();
    stopListening();
    stopPhysics();
    setLocked(false);
    chars.forEach((char) => char.classList.remove('intro-outline'));
  };
}
