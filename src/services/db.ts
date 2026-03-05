import { openDB, IDBPDatabase } from 'idb';
import { GameProgress, UnlockedEnding, Episode } from '../types';

const DB_NAME = 'twd_engine_db';
const STORE_PROGRESS = 'progress';
const STORE_ENDINGS = 'endings';
const STORE_PACKS = 'packs';
const STORE_CATALOG = 'catalog';

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, 2, {
      upgrade(db, oldVersion) {
        if (oldVersion < 1) {
          db.createObjectStore(STORE_PROGRESS, { keyPath: 'episodeId' });
          db.createObjectStore(STORE_ENDINGS, { keyPath: ['episodeId', 'endingId'] });
        }
        if (oldVersion < 2) {
          db.createObjectStore(STORE_PACKS, { keyPath: 'id' });
          db.createObjectStore(STORE_CATALOG, { keyPath: 'id' });
        }
      },
    });
  }
  return dbPromise;
}

export const dbService = {
  // Progress & Saves
  async saveProgress(progress: GameProgress) {
    const db = await getDB();
    await db.put(STORE_PROGRESS, progress);
  },

  async getProgress(episodeId: string): Promise<GameProgress | undefined> {
    const db = await getDB();
    return db.get(STORE_PROGRESS, episodeId);
  },

  async getAllProgress(): Promise<GameProgress[]> {
    const db = await getDB();
    return db.getAll(STORE_PROGRESS);
  },

  async clearProgress(episodeId: string) {
    const db = await getDB();
    await db.delete(STORE_PROGRESS, episodeId);
  },

  // Endings
  async unlockEnding(ending: UnlockedEnding) {
    const db = await getDB();
    await db.put(STORE_ENDINGS, ending);
  },

  async getUnlockedEndings(episodeId?: string): Promise<UnlockedEnding[]> {
    const db = await getDB();
    const all = await db.getAll(STORE_ENDINGS);
    if (episodeId) {
      return all.filter(e => e.episodeId === episodeId);
    }
    return all;
  },

  // Packs & Episodes
  async savePack(episode: Episode) {
    const db = await getDB();
    await db.put(STORE_PACKS, episode);
  },

  async getPack(episodeId: string): Promise<Episode | undefined> {
    const db = await getDB();
    return db.get(STORE_PACKS, episodeId);
  },

  async getAllPacks(): Promise<Episode[]> {
    const db = await getDB();
    return db.getAll(STORE_PACKS);
  }
};
