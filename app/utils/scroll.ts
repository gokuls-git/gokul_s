/**
 * Where to scroll for a section. A pinned section is wrapped in a spacer by
 * ScrollTrigger, and the spacer is what keeps its true place in the page.
 */
export function resolveScrollTarget(sectionId: string): HTMLElement | null {
  const section = document.getElementById(sectionId);
  if (!section) return null;
  return section.closest<HTMLElement>('.pin-spacer') ?? section;
}
