import { Card, CardLabel } from '@/components/ui/Card';
import { useAppStore } from '@/stores/useAppStore';
import { clamp } from '@/utils/format';

export function WeeklyGoalCard() {
  const weekQuestions = useAppStore((s) => s.stats.weekQuestions);
  const target = useAppStore((s) => s.settings.weeklyGoal.targetQuestions);
  const percent = clamp(target > 0 ? weekQuestions / target : 0, 0, 1) * 100;
  const remaining = Math.max(0, target - weekQuestions);

  return (
    <Card>
      <CardLabel>Weekly goal</CardLabel>
      <div className="flex items-baseline justify-between mb-3">
        <p className="type-stat tabular">{weekQuestions}</p>
        <p className="type-small tabular">of {target}</p>
      </div>
      <div className="h-[3px] w-full rounded-full bg-[var(--bg-elevated-hover)] overflow-hidden">
        <div
          className="h-full rounded-full bg-[var(--accent-brass)] transition-[width] duration-[var(--duration-slow)] ease-[var(--ease-out)]"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="type-small mt-3">
        {remaining === 0 ? 'Goal reached this week.' : `${remaining} more to reach this week's target.`}
      </p>
    </Card>
  );
}
