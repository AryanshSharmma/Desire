export interface QuestionLogEntry {
  id: string;
  /** ISO date string, e.g. 2026-08-19 */
  date: string;
  /** ISO timestamp of when it was logged */
  timestamp: string;
  subject: Subject;
  count: number;
  minutesEarned: number;
  note?: string;
}

export type Subject = 'physics' | 'chemistry' | 'maths' | 'other';

export interface WithdrawalEntry {
  id: string;
  timestamp: string;
  minutesSpent: number;
  balanceAfter: number;
}

export interface DailyGoal {
  targetQuestions: number;
}

export interface WeeklyGoal {
  targetQuestions: number;
}

export interface Settings {
  minutesPerQuestion: number;
  dailyGoal: DailyGoal;
  weeklyGoal: WeeklyGoal;
  reducedMotion: boolean;
  theme: 'dark' | 'light';
  subjectsEnabled: Subject[];
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  check: (stats: DerivedStats) => boolean;
}

export interface UnlockedAchievement {
  id: string;
  unlockedAt: string;
}

export interface DerivedStats {
  totalQuestions: number;
  totalMinutesEarned: number;
  totalMinutesSpent: number;
  currentBalance: number;
  currentStreak: number;
  longestStreak: number;
  todayQuestions: number;
  weekQuestions: number;
  averageDailyQuestions: number;
  consistencyScore: number;
  daysActive: number;
}

export interface AppState {
  log: QuestionLogEntry[];
  withdrawals: WithdrawalEntry[];
  settings: Settings;
  unlockedAchievements: UnlockedAchievement[];
}

export const DEFAULT_SETTINGS: Settings = {
  minutesPerQuestion: 3,
  dailyGoal: { targetQuestions: 20 },
  weeklyGoal: { targetQuestions: 120 },
  reducedMotion: false,
  theme: 'dark',
  subjectsEnabled: ['physics', 'chemistry', 'maths'],
};
