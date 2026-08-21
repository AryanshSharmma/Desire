import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { motion } from 'motion/react';
import clsx from 'clsx';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  children?: ReactNode;
}

const variantClass: Record<Variant, string> = {
  primary:
    'bg-[var(--accent-brass)] text-[var(--text-on-accent)] hover:bg-[#d4b378] active:bg-[#b8955c]',
  secondary:
    'bg-transparent text-[var(--text-primary)] border border-[var(--border-hairline-strong)] hover:border-[var(--text-tertiary)] hover:bg-[var(--bg-elevated)]',
  ghost: 'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]',
  danger: 'bg-transparent text-[var(--signal-error)] border border-[var(--signal-error)]/30 hover:bg-[var(--signal-error-soft)]',
};

const sizeClass: Record<Size, string> = {
  sm: 'h-8 px-3 text-[0.8125rem] gap-1.5 rounded-[var(--radius-sm)]',
  md: 'h-10 px-4 text-[0.875rem] gap-2 rounded-[var(--radius-md)]',
  lg: 'h-12 px-6 text-[0.9375rem] gap-2 rounded-[var(--radius-md)]',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = 'primary', size = 'md', icon, iconPosition = 'left', children, className, disabled, ...props },
    ref,
  ) => {
    return (
      <motion.button
        ref={ref}
        className={clsx(
          'inline-flex items-center justify-center font-medium select-none',
          'transition-colors duration-[var(--duration-fast)]',
          'disabled:opacity-40 disabled:pointer-events-none',
          variantClass[variant],
          sizeClass[size],
          className,
        )}
        disabled={disabled}
        whileTap={disabled ? undefined : { scale: 0.97 }}
        transition={{ duration: 0.12, ease: [0.4, 0, 0.2, 1] }}
        {...props}
      >
        {icon && iconPosition === 'left' && <span className="shrink-0 [&>svg]:size-4">{icon}</span>}
        {children}
        {icon && iconPosition === 'right' && <span className="shrink-0 [&>svg]:size-4">{icon}</span>}
      </motion.button>
    );
  },
);

Button.displayName = 'Button';
