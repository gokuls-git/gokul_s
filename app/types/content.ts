export interface SocialLink {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  /** Id of the home page section this item scrolls to. */
  sectionId: string;
}

export interface Role {
  title: string;
  company: string;
  location: string;
  period: string;
  /** One line on what this chapter of the career was about. */
  summary: string;
  highlights: readonly string[];
  stack: readonly string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
}

export interface ImpactStat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

/** Each panel of the horizontal timeline. `id` also names its spine label. */
export type TimelinePanel =
  | { kind: 'about'; id: string; spineLabel: string }
  | { kind: 'education'; id: string; spineLabel: string; year: string; education: Education }
  | { kind: 'role'; id: string; spineLabel: string; year: string; role: Role }
  | { kind: 'impact'; id: string; spineLabel: string }
  | { kind: 'shift'; id: string; spineLabel: string };

export type CoverKind = 'field' | 'devices' | 'system' | 'ease' | 'library';

export interface Project {
  slug: string;
  title: string;
  company: string;
  period: string;
  summary: string;
  /** The problem the work answered. */
  problem: string;
  cover: CoverKind;
  /** Optional real screenshot in /public. The generated cover is used until this is set. */
  image?: { src: string; alt: string };
  tech: readonly string[];
  /** Measured outcomes. Empty when there are none to publish yet. */
  results: readonly string[];
  /** Engineering approach and decisions. */
  highlights: readonly string[];
  /** Long-form case study paragraphs. Empty until written; see PLACEHOLDERS.md. */
  story: readonly string[];
  /** Live project link. Null until there is one to share. */
  liveUrl: string | null;
}

/** Passed to home sections: their scroll scenes wait until text can be measured. */
export interface SceneProps {
  ready: boolean;
}

/** One chapter of the home page story. */
export interface Chapter {
  /** Id of the section that starts this chapter. */
  sectionId: string;
  number: string;
  label: string;
  /** Lighting for the fixed background while this chapter is on screen. */
  light: ChapterLight;
}

export interface ChapterLight {
  /** Warm glow position, as CSS percentages. */
  warmX: string;
  warmY: string;
  /** 0 to 1. */
  warm: number;
  /** Cool glow position and strength. */
  coolX: string;
  coolY: string;
  cool: number;
}
