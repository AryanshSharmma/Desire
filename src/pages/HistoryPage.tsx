import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { motion } from 'motion/react';
import { Input } from '@/components/ui/Input';
import { HistoryEntryCard } from '@/components/history/HistoryEntryCard';
import { useAppStore } from '@/stores/useAppStore';
import type { Subject } from '@/types';
import clsx from 'clsx';

const FILTERS: { id: Subject | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'physics', label: 'Physics' },
  { id: 'chemistry', label: 'Chemistry' },
  { id: 'maths', label: 'Maths' },
  { id: 'other', label: 'Other' },
];

export function HistoryPage() {
  const log = useAppStore((s) => s.log);
  const deleteLogEntry = useAppStore((s) => s.deleteLogEntry);

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Subject | 'all'>('all');

  const filtered = useMemo(() => {
    return [...log]
      .filter((e) => (filter === 'all' ? true : e.subject === filter))
      .filter((e) => (query ? (e.note ?? '').toLowerCase().includes(query.toLowerCase()) : true))
      .sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  }, [log, filter, query]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="pb-10">
      <header className="mb-8">
        <p className="type-eyebrow mb-2">Timeline</p>
        <h1 className="type-h1">History</h1>
      </header>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
          <Input
            placeholder="Search notes…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={clsx(
                'px-3 h-11 rounded-[var(--radius-md)] type-small whitespace-nowrap transition-colors duration-[var(--duration-fast)]',
                filter === f.id
                  ? 'bg-[var(--accent-brass-soft)] text-[var(--accent-brass)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center">
          <p className="type-h3 text-[var(--text-secondary)] mb-1">Nothing here yet</p>
          <p className="type-small">Solved questions will appear on this timeline.</p>
        </div>
      ) : (
        <div>
          {filtered.map((entry) => (
            <HistoryEntryCard key={entry.id} entry={entry} onDelete={deleteLogEntry} />
          ))}
        </div>
      )}
    </motion.div>
  );
}
