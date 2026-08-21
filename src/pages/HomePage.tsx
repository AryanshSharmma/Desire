import { motion } from 'motion/react';
import { CalendarCheck } from 'lucide-react';
import { BalanceHero } from '@/components/dashboard/BalanceHero';
import { StatCard } from '@/components/dashboard/StatCard';
import { WeeklyGoalCard } from '@/components/dashboard/WeeklyGoalCard';
import { StreakIndicator } from '@/components/dashboard/StreakIndicator';
import { SolveQuestionPanel } from '@/components/dashboard/SolveQuestionPanel';
import { useAppStore } from '@/stores/useAppStore';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export function HomePage() {
  const stats = useAppStore((s) => s.stats);

  return (
    <motion.div initial="hidden" animate="show" variants={container} className="pb-10">
      <motion.header variants={item} className="mb-8 md:mb-12 text-center md:text-left">
        <p className="type-eyebrow mb-3">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
        <h1 className="type-display hidden md:block">Desire</h1>
        <p className="type-body text-[var(--text-secondary)] mt-3 max-w-md mx-auto md:mx-0">
          Earn your distractions.
        </p>
      </motion.header>

      <motion.div variants={item}>
        <BalanceHero />
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-10 md:mt-14">
        <StatCard
          label="Solved today"
          value={String(stats.todayQuestions)}
          caption="questions"
          icon={<CalendarCheck />}
        />
        <StatCard
          label="Total solved"
          value={String(stats.totalQuestions)}
          caption="all time"
        />
        <WeeklyGoalCard />
        <StreakIndicator />
      </motion.div>

      <motion.div variants={item} className="mt-6 md:mt-8">
        <SolveQuestionPanel />
      </motion.div>
    </motion.div>
  );
}
