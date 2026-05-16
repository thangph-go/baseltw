import { TASK_STORAGE_KEY } from './constants';
import { initialTasks } from './data';
import type { Task } from './types';

export const getStoredTasks = (): Task[] => {
	if (typeof window === 'undefined') return initialTasks;

	const rawData = window.localStorage.getItem(TASK_STORAGE_KEY);
	if (!rawData) {
		window.localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(initialTasks));
		return initialTasks;
	}

	try {
		return JSON.parse(rawData) as Task[];
	} catch {
		window.localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(initialTasks));
		return initialTasks;
	}
};

export const saveStoredTasks = (tasks: Task[]) => {
	if (typeof window === 'undefined') return;
	window.localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(tasks));
};
