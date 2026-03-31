import { Registration, RegistrationStatus, ActionHistory } from '../types';
import { storage, STORAGE_KEYS, generateId } from '../utils/localStorage';

const ADMIN_NAME = 'Admin'; // Có thể lấy từ auth context

export const registrationService = {
  getAll: (): Registration[] => {
    return storage.get<Registration[]>(STORAGE_KEYS.REGISTRATIONS, []);
  },

  getById: (id: string): Registration | undefined => {
    return registrationService.getAll().find(r => r.id === id);
  },

  getByClub: (clubId: string): Registration[] => {
    return registrationService.getAll().filter(r => r.clubId === clubId);
  },

  getApprovedByClub: (clubId: string): Registration[] => {
    return registrationService.getAll().filter(
      r => r.clubId === clubId && r.status === 'Approved'
    );
  },

  create: (data: Omit<Registration, 'id' | 'status' | 'history' | 'rejectNote' | 'createdAt' | 'updatedAt'>): Registration => {
    const regs = registrationService.getAll();
    const historyEntry: ActionHistory = {
      id: generateId(),
      action: 'Created',
      performedBy: ADMIN_NAME,
      performedAt: new Date().toISOString(),
      note: 'Đơn đăng ký được tạo',
    };
    const newReg: Registration = {
      ...data,
      id: generateId(),
      status: 'Pending',
      rejectNote: '',
      history: [historyEntry],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    storage.set(STORAGE_KEYS.REGISTRATIONS, [...regs, newReg]);
    return newReg;
  },

  update: (id: string, data: Partial<Registration>): Registration => {
    const regs = registrationService.getAll();
    const updated = regs.map(r =>
      r.id === id ? { ...r, ...data, updatedAt: new Date().toISOString() } : r
    );
    storage.set(STORAGE_KEYS.REGISTRATIONS, updated);
    return updated.find(r => r.id === id)!;
  },

  // Thay đổi status + ghi lịch sử
  changeStatus: (
    ids: string[],
    status: RegistrationStatus,
    note: string = ''
  ): void => {
    const regs = registrationService.getAll();
    const historyEntry: ActionHistory = {
      id: generateId(),
      action: status,
      performedBy: ADMIN_NAME,
      performedAt: new Date().toISOString(),
      note,
    };
    const updated = regs.map(r =>
      ids.includes(r.id)
        ? {
            ...r,
            status,
            rejectNote: status === 'Rejected' ? note : r.rejectNote,
            history: [...r.history, historyEntry],
            updatedAt: new Date().toISOString(),
          }
        : r
    );
    storage.set(STORAGE_KEYS.REGISTRATIONS, updated);
  },

  // Chuyển CLB cho nhiều thành viên
  transferClub: (ids: string[], newClubId: string): void => {
    const regs = registrationService.getAll();
    const historyEntry: ActionHistory = {
      id: generateId(),
      action: 'Updated',
      performedBy: ADMIN_NAME,
      performedAt: new Date().toISOString(),
      note: `Chuyển sang CLB mới`,
    };
    const updated = regs.map(r =>
      ids.includes(r.id)
        ? {
            ...r,
            clubId: newClubId,
            history: [...r.history, historyEntry],
            updatedAt: new Date().toISOString(),
          }
        : r
    );
    storage.set(STORAGE_KEYS.REGISTRATIONS, updated);
  },

  delete: (id: string): void => {
    const regs = registrationService.getAll().filter(r => r.id !== id);
    storage.set(STORAGE_KEYS.REGISTRATIONS, regs);
  },
};