import type { AchievementDefinition } from '@/types';

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'first-solve',
    title: 'First Move',
    description: 'Log your first question.',
    check: (s) => s.totalQuestions >= 1,
  },
  {
    id: 'century',
    title: 'Century',
    description: 'Solve 100 questions in total.',
    check: (s) => s.totalQuestions >= 100,
  },
  {
    id: 'five-hundred',
    title: 'Five Hundred',
    description: 'Solve 500 questions in total.',
    check: (s) => s.totalQuestions >= 500,
  },
  {
    id: 'thousand',
    title: 'The Thousand',
    description: 'Solve 1,000 questions in total.',
    check: (s) => s.totalQuestions >= 1000,
  },
  {
    id: 'streak-3',
    title: 'Momentum',
    description: 'Keep a 3-day streak alive.',
    check: (s) => s.currentStreak >= 3,
  },
  {
    id: 'streak-7',
    title: 'One Week Unbroken',
    description: 'Keep a 7-day streak alive.',
    check: (s) => s.currentStreak >= 7,
  },
  {
    id: 'streak-30',
    title: 'Iron Discipline',
    description: 'Keep a 30-day streak alive.',
    check: (s) => s.currentStreak >= 30,
  },
  {
    id: 'consistency-80',
    title: 'Consistent',
    description: 'Reach an 80% consistency score.',
    check: (s) => s.consistencyScore >= 0.8 && s.daysActive >= 7,
  },
  {
    id: 'big-day',
    title: 'Heavy Session',
    description: 'Solve 50 questions in a single day.',
    check: (s) => s.todayQuestions >= 50,
  },
];
