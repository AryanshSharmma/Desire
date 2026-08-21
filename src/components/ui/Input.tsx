import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import clsx from 'clsx';

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={clsx(
        'w-full h-11 px-4 rounded-[var(--radius-md)] bg-[var(--bg-surface)]',
        'border border-[var(--border-hairline-strong)] text-[var(--text-primary)]',
        'placeholder:text-[var(--text-tertiary)] type-body',
        'transition-colors duration-[var(--duration-fast)]',
        'focus:border-[var(--accent-brass)]',
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = 'Input';
