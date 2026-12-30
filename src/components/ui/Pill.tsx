import type { ReactNode } from 'react';

type PillVariant = 'default' | 'ok' | 'err' | 'dark';

interface PillProps {
  children: ReactNode;
  variant?: PillVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<PillVariant, string> = {
  default: 'bg-surface text-ink ring-1 ring-ink/10',
  ok: 'bg-status-ok-bg text-status-ok-fg',
  err: 'bg-status-err-bg text-status-err-fg',
  dark: 'bg-panel text-surface ring-1 ring-white/10',
};

export function Pill({ children, variant = 'default', className = '' }: PillProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
