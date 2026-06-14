import { storage } from '../store/mmkv';

export const CacheManager = {
  set: (key: string, value: any) => {
    storage.set(key, JSON.stringify(value));
  },
  get: <T>(key: string): T | null => {
    const value = storage.getString(key);
    if (value) {
      try {
        return JSON.parse(value) as T;
      } catch (e) {
        return null;
      }
    }
    return null;
  },
  remove: (key: string) => {
    storage.delete(key);
  },
  clearAll: () => {
    storage.clearAll();
  }
};
