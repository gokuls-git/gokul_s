import { SITE } from '~/constants/site';

export function SiteFooter() {
  return (
    <footer className="gutter pb-10">
      <div className="eyebrow flex flex-wrap justify-between gap-3 border-t border-rule pt-5">
        <span>
          © {new Date().getFullYear()} {SITE.name}
        </span>
        <span>Built with Remix, GSAP, Framer Motion and Tailwind CSS</span>
      </div>
    </footer>
  );
}
