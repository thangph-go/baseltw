import type { TaskPriority, TaskStatus } from './types';

export const TASK_STORAGE_KEY = 'personal_kanban_tasks';

export const STATUS_LABELS: Record<TaskStatus, string> = {
	todo: 'Cần làm',
	doing: 'Đang làm',
	done: 'Hoàn thành',
};

export const STATUS_COLORS: Record<TaskStatus, string> = {
	todo: 'default',
	doing: 'processing',
	done: 'success',
};

export const PRIORITY_COLORS: Record<TaskPriority, string> = {
	Cao: 'red',
	'Trung bình': 'gold',
	Thấp: 'green',
};

export const STATUS_OPTIONS: TaskStatus[] = ['todo', 'doing', 'done'];
export const PRIORITY_OPTIONS: TaskPriority[] = ['Cao', 'Trung bình', 'Thấp'];
