import type { HTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
  padding?: 'sm' | 'md' | 'lg' | 'none';
}

const paddingClass = {
  none: '',
  sm: 'p-4',
  md: 'p-5 md:p-6',
  lg: 'p-7 md:p-8',
};

export function Card({ children, interactive = false, padding = 'md', className, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        'bg-[var(--bg-elevated)] rounded-[var(--radius-lg)]',
        'shadow-[var(--shadow-sm)]',
        interactive &&
          'transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] hover:bg-[var(--bg-elevated-hover)] hover:shadow-[var(--shadow-md)] hover:-translate-y-[1px] cursor-pointer',
        paddingClass[padding],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={clsx('type-eyebrow mb-2', className)}>{children}</p>;
}
