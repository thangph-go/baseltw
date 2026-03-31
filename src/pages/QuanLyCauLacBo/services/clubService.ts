import { storage, STORAGE_KEYS, generateId } from '../utils/localStorage';
import { Club } from '../types';

export const clubService = {
  getAll: (): Club[] => {
    return storage.get<Club[]>(STORAGE_KEYS.CLUBS, []);
  },

  getById: (id: string): Club | undefined => {
    return clubService.getAll().find(c => c.id === id);
  },

  create: (data: Omit<Club, 'id' | 'createdAt' | 'updatedAt'>): Club => {
    const clubs = clubService.getAll();
    const newClub: Club = {
      ...data,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    storage.set(STORAGE_KEYS.CLUBS, [...clubs, newClub]);
    return newClub;
  },

  update: (id: string, data: Partial<Club>): Club => {
    const clubs = clubService.getAll();
    const updated = clubs.map(c =>
      c.id === id ? { ...c, ...data, updatedAt: new Date().toISOString() } : c
    );
    storage.set(STORAGE_KEYS.CLUBS, updated);
    return updated.find(c => c.id === id)!;
  },

  delete: (id: string): void => {
    const clubs = clubService.getAll().filter(c => c.id !== id);
    storage.set(STORAGE_KEYS.CLUBS, clubs);
  },
};