export type TaskStatus = 'todo' | 'doing' | 'done';
export type TaskPriority = 'Cao' | 'Trung bình' | 'Thấp';

export type Task = {
	id: string;
	title: string;
	description: string;
	deadline: string;
	priority: TaskPriority;
	tag: string;
	status: TaskStatus;
	createdAt: string;
};
