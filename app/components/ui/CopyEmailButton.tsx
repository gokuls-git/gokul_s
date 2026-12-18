import { Check, Copy } from 'lucide-react';

import { MagneticButton } from '~/components/ui/MagneticButton';
import { useCopyToClipboard, type CopyStatus } from '~/hooks/useCopyToClipboard';

const LABELS: Record<CopyStatus, string> = {
  idle: 'Copy email',
  copied: 'Copied',
  failed: 'Select the address to copy',
};

export function CopyEmailButton({ email }: { email: string }) {
  const { status, copy } = useCopyToClipboard();
  const Icon = status === 'copied' ? Check : Copy;

  return (
    <MagneticButton onClick={() => void copy(email)}>
      <Icon aria-hidden="true" size={16} />
      <span aria-live="polite">{LABELS[status]}</span>
    </MagneticButton>
  );
}
