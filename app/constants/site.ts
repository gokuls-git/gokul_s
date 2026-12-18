import type { NavItem, SocialLink } from '~/types/content';

export const SITE = {
  name: 'Gokul S',
  role: 'Frontend Engineer',
  title: 'Gokul S — Frontend Engineer',
  description:
    'Gokul S is a frontend engineer in Bengaluru building enterprise React applications, reusable design systems and interactive web experiences with TypeScript, React Router v7, GraphQL and GSAP.',
  intro:
    'Frontend engineer building enterprise React applications, design systems and interactive web experiences.',
  location: 'Bengaluru, India',
  now: 'Software Engineer, KJBN Labs',
  email: 'gokul.kumarrs7@gmail.com',
  phone: '+91 730 667 1610',
  phoneHref: 'tel:+917306671610',
  resumeHref: '/resume/Gokul_S_Frontend_Developer_Resume.pdf',
  ogImage: '/og-image.png',
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Journey', sectionId: 'experience' },
  { label: 'Engineering', sectionId: 'engineering' },
  { label: 'Work', sectionId: 'work' },
  { label: 'Contact', sectionId: 'contact' },
];

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/gokul-s-89120b209' },
  { label: 'GitHub', href: 'https://github.com/gokuls-git' },
];

/** Status words that cycle while the loading intro counts up. */
export const INTRO_WORDS = ['React', 'TypeScript', 'React Router v7', 'GraphQL', 'gRPC', 'GSAP'];

/** Text that rides the curve in the hero on desktop. */
export const HERO_STACK_LINE =
  'React · TypeScript · React Router v7 · GraphQL · gRPC · Zustand · Apollo · Tailwind CSS · GSAP · Three.js';
