import { Link } from '@remix-run/react';
import { ArrowLeft } from 'lucide-react';

interface ErrorViewProps {
  code: string;
  title: string;
  message: string;
}

export function ErrorView({ code, title, message }: ErrorViewProps) {
  return (
    <section className="gutter flex min-h-svh flex-col justify-center gap-6 pb-16 pt-28">
      <p className="eyebrow">{code}</p>
      <h1 className="display max-w-[14ch] text-[clamp(40px,8vw,132px)]">{title}</h1>
      <p className="max-w-[52ch] text-lg leading-relaxed text-mute">{message}</p>
      <Link to="/" className="eyebrow inline-flex items-center gap-2 !text-paper hover:!text-volt">
        <ArrowLeft aria-hidden="true" size={14} />
        Back to home
      </Link>
    </section>
  );
}
