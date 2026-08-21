import { useMemo } from 'react';
import clsx from 'clsx';
import { formatDisplayDate, parseDateKey, toDateKey } from '@/utils/date';

interface HeatmapCalendarProps {
  cells: { date: string; count: number }[];
}

function intensityClass(count: number, max: number): string {
  if (count === 0) return 'bg-[var(--bg-surface)]';
  const ratio = max > 0 ? count / max : 0;
  if (ratio > 0.75) return 'bg-[var(--accent-brass)]';
  if (ratio > 0.5) return 'bg-[var(--accent-brass)]/70';
  if (ratio > 0.25) return 'bg-[var(--accent-brass)]/45';
  return 'bg-[var(--accent-brass)]/25';
}

export function HeatmapCalendar({ cells }: HeatmapCalendarProps) {
  const max = useMemo(() => Math.max(1, ...cells.map((c) => c.count)), [cells]);

  // Group into weeks (columns), starting from the first cell's weekday offset.
  const weeks = useMemo(() => {
    const result: (typeof cells[number] | null)[][] = [];
    let week: (typeof cells[number] | null)[] = [];
    const firstDay = parseDateKey(cells[0]?.date ?? toDateKey()).getDay();
    for (let i = 0; i < firstDay; i++) week.push(null);
    for (const cell of cells) {
      week.push(cell);
      if (week.length === 7) {
        result.push(week);
        week = [];
      }
    }
    if (week.length) result.push(week);
    return result;
  }, [cells]);

  return (
    <div className="overflow-x-auto">
      <div className="flex gap-[3px] min-w-fit">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((cell, di) =>
              cell ? (
                <div
                  key={cell.date}
                  title={`${formatDisplayDate(cell.date)} — ${cell.count} solved`}
                  className={clsx('size-[13px] rounded-[3px]', intensityClass(cell.count, max))}
                />
              ) : (
                <div key={di} className="size-[13px]" />
              ),
            )}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-4">
        <span className="type-eyebrow">Less</span>
        <div className="flex gap-[3px]">
          <div className="size-[11px] rounded-[3px] bg-[var(--bg-surface)]" />
          <div className="size-[11px] rounded-[3px] bg-[var(--accent-brass)]/25" />
          <div className="size-[11px] rounded-[3px] bg-[var(--accent-brass)]/45" />
          <div className="size-[11px] rounded-[3px] bg-[var(--accent-brass)]/70" />
          <div className="size-[11px] rounded-[3px] bg-[var(--accent-brass)]" />
        </div>
        <span className="type-eyebrow">More</span>
      </div>
    </div>
  );
}
