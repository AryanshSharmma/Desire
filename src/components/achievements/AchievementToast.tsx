import { AnimatePresence, motion } from 'motion/react';
import { Trophy } from 'lucide-react';
import { useAppStore } from '@/stores/useAppStore';
import { ACHIEVEMENTS } from '@/utils/achievements';
import { useEffect } from 'react';

export function AchievementToast() {
  const newlyUnlocked = useAppStore((s) => s.newlyUnlocked);
  const dismissUnlock = useAppStore((s) => s.dismissUnlock);

  useEffect(() => {
    if (!newlyUnlocked) return;
    const timer = setTimeout(dismissUnlock, 4200);
    return () => clearTimeout(timer);
  }, [newlyUnlocked, dismissUnlock]);

  const def = newlyUnlocked ? ACHIEVEMENTS.find((a) => a.id === newlyUnlocked.id) : null;

  return (
    <div className="fixed top-5 inset-x-0 flex justify-center z-[var(--z-toast)] pointer-events-none px-4">
      <AnimatePresence>
        {def && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto flex items-center gap-3 bg-[var(--bg-elevated)] shadow-[var(--shadow-lg)] rounded-[var(--radius-lg)] pl-4 pr-5 py-3.5"
          >
            <div className="size-9 rounded-full bg-[var(--accent-brass-soft)] flex items-center justify-center shrink-0">
              <Trophy size={16} className="text-[var(--accent-brass)]" />
            </div>
            <div>
              <p className="type-eyebrow mb-0.5">Achievement unlocked</p>
              <p className="type-body font-medium leading-tight">{def.title}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
