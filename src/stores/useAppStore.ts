import { create } from 'zustand';
import { dbService } from '@/services/db';
import { generateId } from '@/utils/id';
import { toDateKey } from '@/utils/date';
import { computeDerivedStats } from '@/utils/stats';
import { ACHIEVEMENTS } from '@/utils/achievements';
import { DEFAULT_SETTINGS } from '@/types';
import type {
  QuestionLogEntry,
  WithdrawalEntry,
  Settings,
  UnlockedAchievement,
  DerivedStats,
  Subject,
} from '@/types';

interface AppStore {
  ready: boolean;
  initError: string | null;
  log: QuestionLogEntry[];
  withdrawals: WithdrawalEntry[];
  settings: Settings;
  unlockedAchievements: UnlockedAchievement[];
  stats: DerivedStats;
  newlyUnlocked: UnlockedAchievement | null;

  init: () => Promise<void>;
  logQuestions: (count: number, subject: Subject, note?: string) => Promise<void>;
  requestWithdrawal: (minutes: number) => Promise<{ ok: boolean; reason?: string }>;
  updateSettings: (patch: Partial<Settings>) => Promise<void>;
  deleteLogEntry: (id: string) => Promise<void>;
  exportData: () => Promise<string>;
  importData: (json: string) => Promise<void>;
  resetAll: () => Promise<void>;
  dismissUnlock: () => void;
}

function emptyStats(): DerivedStats {
  return {
    totalQuestions: 0,
    totalMinutesEarned: 0,
    totalMinutesSpent: 0,
    currentBalance: 0,
    currentStreak: 0,
    longestStreak: 0,
    todayQuestions: 0,
    weekQuestions: 0,
    averageDailyQuestions: 0,
    consistencyScore: 0,
    daysActive: 0,
  };
}

export const useAppStore = create<AppStore>((set, get) => ({
  ready: false,
  initError: null,
  log: [],
  withdrawals: [],
  settings: DEFAULT_SETTINGS,
  unlockedAchievements: [],
  stats: emptyStats(),
  newlyUnlocked: null,

  init: async () => {
    try {
      const [log, withdrawals, settings, unlockedAchievements] = await Promise.all([
        dbService.getAllLog(),
        dbService.getAllWithdrawals(),
        dbService.getSettings(),
        dbService.getUnlockedAchievements(),
      ]);
      const resolvedSettings = settings ?? DEFAULT_SETTINGS;
      if (!settings) await dbService.saveSettings(resolvedSettings);

      set({
        log,
        withdrawals,
        settings: resolvedSettings,
        unlockedAchievements,
        stats: computeDerivedStats(log, withdrawals),
        ready: true,
        initError: null,
      });
    } catch (err) {
      console.error('DESIRE failed to start:', err);
      set({ initError: err instanceof Error ? err.message : 'Something went wrong starting the app.' });
    }
  },

  logQuestions: async (count, subject, note) => {
    const { settings, log, withdrawals, unlockedAchievements } = get();
    const entry: QuestionLogEntry = {
      id: generateId(),
      date: toDateKey(),
      timestamp: new Date().toISOString(),
      subject,
      count,
      minutesEarned: count * settings.minutesPerQuestion,
      note,
    };
    await dbService.addLogEntry(entry);
    const nextLog = [...log, entry];
    const stats = computeDerivedStats(nextLog, withdrawals);

    const alreadyUnlockedIds = new Set(unlockedAchievements.map((a) => a.id));
    const newlyUnlockedDef = ACHIEVEMENTS.find(
      (a) => !alreadyUnlockedIds.has(a.id) && a.check(stats),
    );

    let nextUnlocked = unlockedAchievements;
    let newlyUnlocked: UnlockedAchievement | null = null;
    if (newlyUnlockedDef) {
      newlyUnlocked = { id: newlyUnlockedDef.id, unlockedAt: new Date().toISOString() };
      await dbService.unlockAchievement(newlyUnlocked);
      nextUnlocked = [...unlockedAchievements, newlyUnlocked];
    }

    set({ log: nextLog, stats, unlockedAchievements: nextUnlocked, newlyUnlocked });
  },

  requestWithdrawal: async (minutes) => {
    const { stats, withdrawals, log } = get();
    if (minutes <= 0) return { ok: false, reason: 'Enter a number of minutes greater than zero.' };
    if (minutes > stats.currentBalance) {
      return { ok: false, reason: 'Not enough balance. Solve more to unlock this.' };
    }
    const entry: WithdrawalEntry = {
      id: generateId(),
      timestamp: new Date().toISOString(),
      minutesSpent: minutes,
      balanceAfter: stats.currentBalance - minutes,
    };
    await dbService.addWithdrawal(entry);
    const nextWithdrawals = [...withdrawals, entry];
    set({ withdrawals: nextWithdrawals, stats: computeDerivedStats(log, nextWithdrawals) });
    return { ok: true };
  },

  updateSettings: async (patch) => {
    const next = { ...get().settings, ...patch };
    await dbService.saveSettings(next);
    set({ settings: next });
  },

  deleteLogEntry: async (id) => {
    await dbService.deleteLogEntry(id);
    const nextLog = get().log.filter((e) => e.id !== id);
    set({ log: nextLog, stats: computeDerivedStats(nextLog, get().withdrawals) });
  },

  exportData: async () => {
    const data = await dbService.exportAll();
    return JSON.stringify(data, null, 2);
  },

  importData: async (json) => {
    const parsed = JSON.parse(json);
    await dbService.importAll(parsed);
    await get().init();
  },

  resetAll: async () => {
    await dbService.clearAll();
    await dbService.saveSettings(DEFAULT_SETTINGS);
    set({
      log: [],
      withdrawals: [],
      settings: DEFAULT_SETTINGS,
      unlockedAchievements: [],
      stats: emptyStats(),
      newlyUnlocked: null,
    });
  },

  dismissUnlock: () => set({ newlyUnlocked: null }),
}));
