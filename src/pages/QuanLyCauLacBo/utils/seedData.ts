import { clubService } from '../services/clubService';
import { registrationService } from '../services/registrationService';
import { STORAGE_KEYS } from './localStorage';

export const seedIfEmpty = () => {
  const existingClubs = clubService.getAll();
  if (existingClubs.length > 0) return; // Đã có dữ liệu

  // Tạo CLB mẫu
  const club1 = clubService.create({
    name: 'CLB Lập trình', avatar: '', foundedDate: '2020-01-15',
    description: '<p>CLB dành cho các bạn yêu thích <b>lập trình</b></p>',
    president: 'Nguyễn Văn A', isActive: true,
  });
  const club2 = clubService.create({
    name: 'CLB Âm nhạc', avatar: '', foundedDate: '2019-06-01',
    description: '<p>CLB <em>âm nhạc</em> đa thể loại</p>',
    president: 'Trần Thị B', isActive: true,
  });

  // Tạo đơn mẫu
  registrationService.create({
    fullName: 'Phạm Văn C', email: 'c@example.com', phone: '0901234567',
    gender: 'Male', address: 'Hà Nội', skills: 'JavaScript, React',
    clubId: club1.id, reason: 'Muốn học hỏi thêm',
  });
  // ... thêm các đơn mẫu khác
};