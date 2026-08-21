import { Trash2 } from 'lucide-react';
import type { QuestionLogEntry } from '@/types';
import { formatDisplayDate } from '@/utils/date';

const SUBJECT_LABEL: Record<string, string> = {
  physics: 'Physics',
  chemistry: 'Chemistry',
  maths: 'Maths',
  other: 'Other',
};

export function HistoryEntryCard({
  entry,
  onDelete,
}: {
  entry: QuestionLogEntry;
  onDelete: (id: string) => void;
}) {
  return (
    <div className="group flex items-center justify-between py-4 px-1 hairline-bottom">
      <div className="flex items-center gap-4 min-w-0">
        <div className="w-16 shrink-0">
          <p className="type-small tabular text-[var(--text-primary)]">{formatDisplayDate(entry.date)}</p>
        </div>
        <div className="min-w-0">
          <p className="type-body">
            {entry.count} question{entry.count === 1 ? '' : 's'} · {SUBJECT_LABEL[entry.subject] ?? entry.subject}
          </p>
          {entry.note && <p className="type-small truncate">{entry.note}</p>}
        </div>
      </div>
      <div className="flex items-center gap-4 shrink-0">
        <span className="type-small tabular text-[var(--accent-brass)]">+{entry.minutesEarned}m</span>
        <button
          onClick={() => onDelete(entry.id)}
          aria-label="Delete entry"
          className="opacity-0 group-hover:opacity-100 text-[var(--text-tertiary)] hover:text-[var(--signal-error)] transition-opacity duration-[var(--duration-fast)]"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}
