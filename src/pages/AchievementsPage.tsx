import { motion } from 'motion/react';
import { AchievementBadge } from '@/components/achievements/AchievementBadge';
import { useAppStore } from '@/stores/useAppStore';
import { ACHIEVEMENTS } from '@/utils/achievements';

export function AchievementsPage() {
  const unlocked = useAppStore((s) => s.unlockedAchievements);
  const unlockedMap = new Map(unlocked.map((u) => [u.id, u.unlockedAt]));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="pb-10">
      <header className="mb-8">
        <p className="type-eyebrow mb-2">
          {unlocked.length} of {ACHIEVEMENTS.length} unlocked
        </p>
        <h1 className="type-h1">Achievements</h1>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {ACHIEVEMENTS.map((def) => (
          <AchievementBadge
            key={def.id}
            definition={def}
            unlocked={unlockedMap.has(def.id)}
            unlockedAt={unlockedMap.get(def.id)}
          />
        ))}
      </div>
    </motion.div>
  );
}
