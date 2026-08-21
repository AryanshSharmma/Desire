import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { QuestionLogEntry, WithdrawalEntry, Settings, UnlockedAchievement } from '@/types';

const DB_NAME = 'desire-db';
// Bumped from 1 -> 2. Raising this forces the `upgrade` callback below to run
// again even for a database that already exists at the old version. Since
// every store is created behind an `objectStoreNames.contains(...)` check,
// this safely backfills any stores that are missing (e.g. if a prior
// `desire-db` on this origin was created with an older or partial schema)
// without touching or deleting any data already in the stores it does have.
const DB_VERSION = 2;

interface DesireDB extends DBSchema {
  log: {
    key: string;
    value: QuestionLogEntry;
    indexes: { 'by-date': string };
  };
  withdrawals: {
    key: string;
    value: WithdrawalEntry;
    indexes: { 'by-timestamp': string };
  };
  settings: {
    key: string;
    value: Settings;
  };
  achievements: {
    key: string;
    value: UnlockedAchievement;
  };
}

let dbPromise: Promise<IDBPDatabase<DesireDB>> | null = null;

export function getDB(): Promise<IDBPDatabase<DesireDB>> {
  if (!dbPromise) {
    dbPromise = openDB<DesireDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('log')) {
          const store = db.createObjectStore('log', { keyPath: 'id' });
          store.createIndex('by-date', 'date');
        }
        if (!db.objectStoreNames.contains('withdrawals')) {
          const store = db.createObjectStore('withdrawals', { keyPath: 'id' });
          store.createIndex('by-timestamp', 'timestamp');
        }
        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings');
        }
        if (!db.objectStoreNames.contains('achievements')) {
          db.createObjectStore('achievements', { keyPath: 'id' });
        }
      },
    });
  }
  return dbPromise;
}

export const dbService = {
  async getAllLog(): Promise<QuestionLogEntry[]> {
    const db = await getDB();
    return db.getAll('log');
  },
  async addLogEntry(entry: QuestionLogEntry): Promise<void> {
    const db = await getDB();
    await db.put('log', entry);
  },
  async deleteLogEntry(id: string): Promise<void> {
    const db = await getDB();
    await db.delete('log', id);
  },

  async getAllWithdrawals(): Promise<WithdrawalEntry[]> {
    const db = await getDB();
    return db.getAll('withdrawals');
  },
  async addWithdrawal(entry: WithdrawalEntry): Promise<void> {
    const db = await getDB();
    await db.put('withdrawals', entry);
  },

  async getSettings(): Promise<Settings | undefined> {
    const db = await getDB();
    return db.get('settings', 'singleton');
  },
  async saveSettings(settings: Settings): Promise<void> {
    const db = await getDB();
    await db.put('settings', settings, 'singleton');
  },

  async getUnlockedAchievements(): Promise<UnlockedAchievement[]> {
    const db = await getDB();
    return db.getAll('achievements');
  },
  async unlockAchievement(entry: UnlockedAchievement): Promise<void> {
    const db = await getDB();
    await db.put('achievements', entry);
  },

  async exportAll() {
    const [log, withdrawals, settings, achievements] = await Promise.all([
      this.getAllLog(),
      this.getAllWithdrawals(),
      this.getSettings(),
      this.getUnlockedAchievements(),
    ]);
    return { log, withdrawals, settings, achievements, exportedAt: new Date().toISOString() };
  },

  async importAll(data: {
    log: QuestionLogEntry[];
    withdrawals: WithdrawalEntry[];
    settings?: Settings;
    achievements: UnlockedAchievement[];
  }) {
    const db = await getDB();
    const tx = db.transaction(['log', 'withdrawals', 'settings', 'achievements'], 'readwrite');
    await Promise.all([
      ...data.log.map((e) => tx.objectStore('log').put(e)),
      ...data.withdrawals.map((e) => tx.objectStore('withdrawals').put(e)),
      ...data.achievements.map((e) => tx.objectStore('achievements').put(e)),
      data.settings ? tx.objectStore('settings').put(data.settings, 'singleton') : Promise.resolve(),
    ]);
    await tx.done;
  },

  async clearAll() {
    const db = await getDB();
    const tx = db.transaction(['log', 'withdrawals', 'settings', 'achievements'], 'readwrite');
    await Promise.all([
      tx.objectStore('log').clear(),
      tx.objectStore('withdrawals').clear(),
      tx.objectStore('settings').clear(),
      tx.objectStore('achievements').clear(),
    ]);
    await tx.done;
  },
};
