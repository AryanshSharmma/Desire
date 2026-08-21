import { formatWeekday } from '@/utils/date';

interface ActivityBarChartProps {
  cells: { date: string; count: number }[];
}

export function ActivityBarChart({ cells }: ActivityBarChartProps) {
  const max = Math.max(1, ...cells.map((c) => c.count));

  return (
    <div className="flex items-end gap-2.5 h-40">
      {cells.map((cell) => (
        <div key={cell.date} className="flex-1 flex flex-col items-center gap-2.5 h-full justify-end">
          <div className="w-full flex-1 flex items-end">
            <div
              className="w-full rounded-t-[4px] bg-[var(--accent-brass)] transition-[height] duration-[var(--duration-slow)] ease-[var(--ease-out)]"
              style={{ height: `${Math.max(3, (cell.count / max) * 100)}%`, opacity: cell.count === 0 ? 0.12 : 1 }}
            />
          </div>
          <span className="type-eyebrow">{formatWeekday(cell.date)}</span>
        </div>
      ))}
    </div>
  );
}
