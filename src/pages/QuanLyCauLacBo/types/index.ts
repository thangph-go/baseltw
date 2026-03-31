// ===== CLUB =====
export interface Club {
  id: string;
  avatar: string;           // URL ảnh đại diện
  name: string;
  foundedDate: string;      // ISO string
  description: string;      // HTML content
  president: string;        // Chủ nhiệm CLB
  isActive: boolean;        // Hoạt động: true/false
  createdAt: string;
  updatedAt: string;
}

// ===== REGISTRATION =====
export type RegistrationStatus = 'Pending' | 'Approved' | 'Rejected';
export type Gender = 'Male' | 'Female' | 'Other';

export interface Registration {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  gender: Gender;
  address: string;
  skills: string;           // Sở trường
  clubId: string;
  reason: string;           // Lý do đăng ký
  status: RegistrationStatus;
  rejectNote: string;       // Lý do từ chối
  history: ActionHistory[]; // Lịch sử thao tác
  createdAt: string;
  updatedAt: string;
}

// ===== HISTORY =====
export interface ActionHistory {
  id: string;
  action: 'Approved' | 'Rejected' | 'Pending' | 'Updated' | 'Created';
  performedBy: string;      // Tên admin thực hiện
  performedAt: string;      // ISO datetime
  note: string;             // Ghi chú (lý do từ chối...)
}