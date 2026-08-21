import { useState } from 'react';
import { Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardLabel } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/stores/useAppStore';
import type { Subject } from '@/types';
import clsx from 'clsx';

const SUBJECT_LABEL: Record<Subject, string> = {
  physics: 'Physics',
  chemistry: 'Chemistry',
  maths: 'Maths',
  other: 'Other',
};

const QUICK_AMOUNTS = [1, 5, 10];

export function SolveQuestionPanel() {
  const logQuestions = useAppStore((s) => s.logQuestions);
  const minutesPerQuestion = useAppStore((s) => s.settings.minutesPerQuestion);
  const subjectsEnabled = useAppStore((s) => s.settings.subjectsEnabled);

  const [subject, setSubject] = useState<Subject>(subjectsEnabled[0] ?? 'physics');
  const [count, setCount] = useState(1);
  const [confirmed, setConfirmed] = useState(false);

  const handleLog = async () => {
    await logQuestions(count, subject);
    setConfirmed(true);
    setTimeout(() => setConfirmed(false), 1600);
  };

  return (
    <Card>
      <CardLabel>Log solved questions</CardLabel>

      <div className="flex gap-2 mb-5 mt-3 flex-wrap">
        {subjectsEnabled.map((s) => (
          <button
            key={s}
            onClick={() => setSubject(s)}
            className={clsx(
              'px-3 h-8 rounded-full type-small transition-colors duration-[var(--duration-fast)]',
              subject === s
                ? 'bg-[var(--accent-brass-soft)] text-[var(--accent-brass)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
            )}
          >
            {SUBJECT_LABEL[s]}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4 mb-5">
        <button
          onClick={() => setCount((c) => Math.max(1, c - 1))}
          className="size-9 rounded-full bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated-hover)] flex items-center justify-center type-h3 transition-colors duration-[var(--duration-fast)]"
          aria-label="Decrease"
        >
          –
        </button>
        <span className="type-stat tabular w-12 text-center">{count}</span>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="size-9 rounded-full bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated-hover)] flex items-center justify-center type-h3 transition-colors duration-[var(--duration-fast)]"
          aria-label="Increase"
        >
          +
        </button>
        <div className="flex gap-1.5 ml-auto">
          {QUICK_AMOUNTS.map((n) => (
            <button
              key={n}
              onClick={() => setCount(n)}
              className="px-2.5 h-7 rounded-full type-small bg-[var(--bg-surface)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors duration-[var(--duration-fast)]"
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mb-5 pt-4 hairline-top">
        <span className="type-small">This will earn</span>
        <span className="type-h3 tabular text-[var(--accent-brass)]">
          +{count * minutesPerQuestion} min
        </span>
      </div>

      <Button variant="primary" className="w-full" onClick={handleLog}>
        <AnimatePresence mode="wait" initial={false}>
          {confirmed ? (
            <motion.span
              key="confirmed"
              className="flex items-center gap-1.5"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
            >
              <Check size={16} /> Logged
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
            >
              Log {count} question{count === 1 ? '' : 's'}
            </motion.span>
          )}
        </AnimatePresence>
      </Button>
    </Card>
  );
}
