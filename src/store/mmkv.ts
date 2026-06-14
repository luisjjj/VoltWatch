import { StateStorage } from 'zustand/middleware';
import { Platform } from 'react-native';

let storageInstance: any;

try {
  // This will fail in Expo Go or Web since the native module isn't linked
  const { MMKV } = require('react-native-mmkv');
  storageInstance = new MMKV({
    id: 'voltwatch-storage',
  });
} catch (error) {
  console.warn('MMKV native module not found (likely running in Expo Go or Web). Using in-memory mock storage.');
  const mockStorage = new Map<string, string>();
  storageInstance = {
    set: (key: string, value: string | number | boolean) => mockStorage.set(key, value.toString()),
    getString: (key: string) => mockStorage.get(key),
    delete: (key: string) => mockStorage.delete(key),
    clearAll: () => mockStorage.clear(),
  };
}

export const storage = storageInstance;

export const zustandStorage: StateStorage = {
  setItem: (name, value) => {
    return storage.set(name, value);
  },
  getItem: (name) => {
    const value = storage.getString(name);
    return value ?? null;
  },
  removeItem: (name) => {
    return storage.delete(name);
  },
};

