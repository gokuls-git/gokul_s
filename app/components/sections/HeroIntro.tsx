import { INTRO_WORDS } from '~/constants/site';

/** Counter and hints for the loading intro. The letters are the hero's own. */
export function HeroIntro() {
  return (
    <div
      data-intro
      className="gutter pointer-events-none invisible absolute inset-0 z-10 flex flex-col pb-6 pt-5"
    >
      <div className="flex items-start justify-between gap-6" aria-hidden="true">
        <p data-intro-word className="eyebrow m-0 !text-volt">
          {INTRO_WORDS[0]}
        </p>
        <p
          data-intro-count
          className="condensed tnum m-0 text-[clamp(56px,min(11vw,18vh),168px)] text-paper"
        >
          000
        </p>
      </div>
      <div className="mt-auto">
        <div className="mb-[calc(var(--hero-size)*0.8+24px)] flex items-end justify-between gap-6">
          <p className="eyebrow m-0" aria-hidden="true">
            <span className="hidden [@media(hover:hover)]:inline">
              Move your cursor. Click to scatter.
            </span>
            <span className="[@media(hover:hover)]:hidden">Tap to scatter.</span>
          </p>
          <button
            type="button"
            data-intro-skip
            className="eyebrow pointer-events-auto -m-3 p-3 !text-paper transition-colors hover:!text-volt"
          >
            Skip intro
          </button>
        </div>
      </div>
      <div
        data-intro-bar
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-volt"
        aria-hidden="true"
      />
    </div>
  );
}
