import { useRef, type ReactNode } from 'react';

import { useMagnetic } from '~/hooks/useMagnetic';

type MagneticButtonProps = { children: ReactNode } & (
  | { href: string; external?: boolean; download?: boolean; onClick?: never }
  | { href?: never; external?: never; download?: never; onClick: () => void }
);

/** Pill that leans toward the cursor. Renders a link when given an href. */
export function MagneticButton({
  children,
  href,
  external,
  download,
  onClick,
}: MagneticButtonProps) {
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useMagnetic(href ? anchorRef : buttonRef);

  const label = <span data-magnetic-label>{children}</span>;

  if (href) {
    return (
      <a
        ref={anchorRef}
        className="magnetic"
        href={href}
        download={download || undefined}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {label}
      </a>
    );
  }

  return (
    <button ref={buttonRef} type="button" className="magnetic" onClick={onClick}>
      {label}
    </button>
  );
}
