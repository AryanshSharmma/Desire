import { motion } from 'motion/react';
import clsx from 'clsx';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}

export function Toggle({ checked, onChange, label, disabled }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={clsx(
        'relative inline-flex h-6 w-10 shrink-0 items-center rounded-full transition-colors duration-[var(--duration-fast)]',
        checked ? 'bg-[var(--accent-brass)]' : 'bg-[var(--bg-elevated-hover)]',
        disabled && 'opacity-40 pointer-events-none',
      )}
    >
      <motion.span
        className="block size-[18px] rounded-full bg-[var(--text-primary)]"
        animate={{ x: checked ? 18 : 3 }}
        transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
      />
    </button>
  );
}
