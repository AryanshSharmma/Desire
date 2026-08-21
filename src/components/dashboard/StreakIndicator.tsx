import { Flame } from 'lucide-react';
import { Card, CardLabel } from '@/components/ui/Card';
import { useAppStore } from '@/stores/useAppStore';

export function StreakIndicator() {
  const currentStreak = useAppStore((s) => s.stats.currentStreak);
  const longestStreak = useAppStore((s) => s.stats.longestStreak);

  return (
    <Card>
      <div className="flex items-start justify-between mb-4">
        <CardLabel className="mb-0">Streak</CardLabel>
        <Flame
          size={16}
          className={currentStreak > 0 ? 'text-[var(--accent-brass)]' : 'text-[var(--text-tertiary)]'}
        />
      </div>
      <p className="type-stat tabular">
        {currentStreak} <span className="type-small">day{currentStreak === 1 ? '' : 's'}</span>
      </p>
      <p className="type-small mt-1.5">Longest streak: {longestStreak} days</p>
    </Card>
  );
}
