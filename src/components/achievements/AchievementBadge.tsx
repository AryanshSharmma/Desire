import { Lock, Trophy } from 'lucide-react';
import clsx from 'clsx';
import type { AchievementDefinition } from '@/types';

interface AchievementBadgeProps {
  definition: AchievementDefinition;
  unlocked: boolean;
  unlockedAt?: string;
}

export function AchievementBadge({ definition, unlocked, unlockedAt }: AchievementBadgeProps) {
  return (
    <div
      className={clsx(
        'flex flex-col items-center text-center p-6 rounded-[var(--radius-lg)] transition-colors duration-[var(--duration-base)]',
        unlocked ? 'bg-[var(--bg-elevated)]' : 'bg-[var(--bg-surface)]',
      )}
    >
      <div
        className={clsx(
          'size-14 rounded-full flex items-center justify-center mb-4',
          unlocked ? 'bg-[var(--accent-brass-soft)]' : 'bg-[var(--bg-elevated-hover)]',
        )}
      >
        {unlocked ? (
          <Trophy size={22} className="text-[var(--accent-brass)]" />
        ) : (
          <Lock size={18} className="text-[var(--text-tertiary)]" />
        )}
      </div>
      <p className={clsx('type-h3 mb-1', !unlocked && 'text-[var(--text-tertiary)]')}>{definition.title}</p>
      <p className="type-small">{definition.description}</p>
      {unlocked && unlockedAt && (
        <p className="type-eyebrow mt-3 text-[var(--text-tertiary)]">
          {new Date(unlockedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </p>
      )}
    </div>
  );
}
