import clsx from 'clsx';
import type { ReactNode } from 'react';

type Tone = 'neutral' | 'brass' | 'success' | 'error';

const toneClass: Record<Tone, string> = {
  neutral: 'bg-[var(--bg-elevated-hover)] text-[var(--text-secondary)]',
  brass: 'bg-[var(--accent-brass-soft)] text-[var(--accent-brass)]',
  success: 'bg-[var(--signal-success-soft)] text-[var(--signal-success)]',
  error: 'bg-[var(--signal-error-soft)] text-[var(--signal-error)]',
};

export function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: Tone }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 px-2.5 py-1 rounded-full type-eyebrow',
        toneClass[tone],
      )}
    >
      {children}
    </span>
  );
}
