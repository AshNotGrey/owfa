import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

export const PRIMARY_CTA_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-surface transition hover:bg-panel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-60';

export const SECONDARY_CTA_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-60';

interface PillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: ReactNode;
}

export function PillButton({
  variant = 'primary',
  className = '',
  children,
  ...props
}: PillButtonProps) {
  const base = variant === 'primary' ? PRIMARY_CTA_CLASSES : SECONDARY_CTA_CLASSES;
  return (
    <button className={`${base} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}

interface PillLinkProps extends LinkProps {
  variant?: 'primary' | 'secondary';
  children: ReactNode;
}

export function PillLink({
  variant = 'primary',
  className = '',
  children,
  ...props
}: PillLinkProps) {
  const base = variant === 'primary' ? PRIMARY_CTA_CLASSES : SECONDARY_CTA_CLASSES;
  return (
    <Link className={`${base} ${className}`.trim()} {...props}>
      {children}
    </Link>
  );
}
