import { useState } from 'react';
import { Play } from 'lucide-react';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { Button } from '@/components/ui/Button';
import { YouTubeGate } from './YouTubeGate';
import { useCountUp } from '@/hooks/useCountUp';
import { formatMinutes } from '@/utils/format';
import { useAppStore } from '@/stores/useAppStore';

export function BalanceHero() {
  const stats = useAppStore((s) => s.stats);
  const dailyTarget = useAppStore((s) => s.settings.dailyGoal.targetQuestions);
  const [gateOpen, setGateOpen] = useState(false);

  const animatedBalance = useCountUp(stats.currentBalance);

  return (
    <div className="flex flex-col items-center text-center py-4">
      <ProgressRing value={stats.todayQuestions} max={dailyTarget} size={280} strokeWidth={3}>
        <span className="type-eyebrow mb-3">Balance</span>
        <span className="type-display tabular leading-none">{Math.round(animatedBalance)}</span>
        <span className="type-small mt-1">minutes available</span>
        <span className="type-small mt-5 text-[var(--text-tertiary)]">
          {stats.todayQuestions} / {dailyTarget} solved today
        </span>
      </ProgressRing>

      <Button
        variant="primary"
        size="lg"
        icon={<Play fill="currentColor" />}
        className="mt-9"
        onClick={() => setGateOpen(true)}
      >
        Open YouTube
      </Button>
      <p className="type-small mt-3 max-w-[280px]">
        {stats.currentBalance > 0
          ? `You can spend up to ${formatMinutes(stats.currentBalance)} right now.`
          : 'Solve a question to unlock time.'}
      </p>

      <YouTubeGate open={gateOpen} onClose={() => setGateOpen(false)} />
    </div>
  );
}
