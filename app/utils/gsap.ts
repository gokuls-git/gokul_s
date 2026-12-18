import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

import { MOTION } from '~/constants/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
}

export { gsap, ScrollTrigger, SplitText, useGSAP };

/** Reveal length, scaled by the design's saved reveal time. */
export const dur = (seconds: number) => seconds * MOTION.revealTime;

/** Reveals the hero name once it has been split. See the inline script in root.tsx. */
export const showHero = () => document.documentElement.classList.remove('js');
