import moment from 'moment';
import type { Task } from './types';

export const initialTasks: Task[] = [
	{
		id: 'task-1',
		title: 'Lên kế hoạch học tập tuần này',
		description: 'Xác định các môn cần ưu tiên và chia thời gian học theo ngày.',
		deadline: moment().add(1, 'day').format('YYYY-MM-DD'),
		priority: 'Cao',
		tag: 'Học tập',
		status: 'todo',
		createdAt: moment().subtract(2, 'day').toISOString(),
	},
	{
		id: 'task-2',
		title: 'Hoàn thiện báo cáo cá nhân',
		description: 'Tổng hợp nội dung, rà soát lỗi chính tả và xuất file cuối.',
		deadline: moment().add(3, 'day').format('YYYY-MM-DD'),
		priority: 'Trung bình',
		tag: 'Công việc',
		status: 'doing',
		createdAt: moment().subtract(1, 'day').toISOString(),
	},
	{
		id: 'task-3',
		title: 'Dọn dẹp danh sách ghi chú',
		description: 'Xóa ghi chú cũ, gom các đầu việc còn dùng vào từng nhóm.',
		deadline: moment().subtract(1, 'day').format('YYYY-MM-DD'),
		priority: 'Thấp',
		tag: 'Cá nhân',
		status: 'todo',
		createdAt: moment().subtract(5, 'day').toISOString(),
	},
	{
		id: 'task-4',
		title: 'Nộp bài thực hành',
		description: 'Kiểm tra lại giao diện và nộp link đúng hạn.',
		deadline: moment().format('YYYY-MM-DD'),
		priority: 'Cao',
		tag: 'Deadline',
		status: 'done',
		createdAt: moment().subtract(4, 'day').toISOString(),
	},
];
