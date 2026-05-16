import { Tag } from 'antd';
import moment from 'moment';
import type { Difficulty, GoalStatus, WorkoutStatus } from './types';

export const getBmi = (weight: number, height: number) => {
	const heightMeter = height / 100;
	return Number((weight / (heightMeter * heightMeter)).toFixed(1));
};

export const getBmiTag = (bmi: number) => {
	if (bmi < 18.5) return <Tag color='blue'>Thiếu cân</Tag>;
	if (bmi < 25) return <Tag color='green'>Bình thường</Tag>;
	if (bmi < 30) return <Tag color='gold'>Thừa cân</Tag>;
	return <Tag color='red'>Béo phì</Tag>;
};

export const getDifficultyTag = (difficulty: Difficulty) => {
	const colorMap: Record<Difficulty, string> = {
		Dễ: 'green',
		'Trung bình': 'gold',
		Khó: 'red',
	};

	return <Tag color={colorMap[difficulty]}>{difficulty}</Tag>;
};

export const getStatusTag = (status: WorkoutStatus | GoalStatus) => {
	const colorMap: Record<string, string> = {
		'Hoàn thành': 'green',
		'Bỏ lỡ': 'red',
		'Đang thực hiện': 'processing',
		'Đã đạt': 'green',
		'Đã hủy': 'default',
	};

	return <Tag color={colorMap[status]}>{status}</Tag>;
};

export const toMoment = (date?: string) => (date ? moment(date, 'YYYY-MM-DD') : undefined);
