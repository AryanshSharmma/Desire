import { useMemo } from 'react';
import { motion } from 'motion/react';
import { Card, CardLabel } from '@/components/ui/Card';
import { HeatmapCalendar } from '@/components/charts/HeatmapCalendar';
import { ActivityBarChart } from '@/components/charts/ActivityBarChart';
import { useAppStore } from '@/stores/useAppStore';
import { buildHeatmap } from '@/utils/stats';
import { formatMinutes, formatPercent } from '@/utils/format';

export function StatisticsPage() {
  const log = useAppStore((s) => s.log);
  const stats = useAppStore((s) => s.stats);

  const heatmapCells = useMemo(() => buildHeatmap(log, 12 * 7), [log]);
  const weekCells = useMemo(() => buildHeatmap(log, 7), [log]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="pb-10">
      <header className="mb-8">
        <p className="type-eyebrow mb-2">Overview</p>
        <h1 className="type-h1">Statistics</h1>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
        <Card>
          <CardLabel>Avg / day</CardLabel>
          <p className="type-stat tabular">{stats.averageDailyQuestions.toFixed(1)}</p>
        </Card>
        <Card>
          <CardLabel>Consistency</CardLabel>
          <p className="type-stat tabular">{formatPercent(stats.consistencyScore)}</p>
        </Card>
        <Card>
          <CardLabel>Minutes earned</CardLabel>
          <p className="type-stat tabular">{formatMinutes(stats.totalMinutesEarned)}</p>
        </Card>
        <Card>
          <CardLabel>Minutes spent</CardLabel>
          <p className="type-stat tabular">{formatMinutes(stats.totalMinutesSpent)}</p>
        </Card>
      </div>

      <Card className="mb-6">
        <CardLabel>This week</CardLabel>
        <div className="mt-4">
          <ActivityBarChart cells={weekCells} />
        </div>
      </Card>

      <Card>
        <CardLabel>Last 12 weeks</CardLabel>
        <div className="mt-4">
          <HeatmapCalendar cells={heatmapCells} />
        </div>
      </Card>
    </motion.div>
  );
}
