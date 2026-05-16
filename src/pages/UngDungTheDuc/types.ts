export type WorkoutType = 'Cardio' | 'Strength' | 'Yoga' | 'HIIT' | 'Other';
export type WorkoutStatus = 'Hoàn thành' | 'Bỏ lỡ';
export type GoalType = 'Giảm cân' | 'Tăng cơ' | 'Cải thiện sức bền' | 'Khác';
export type GoalStatus = 'Đang thực hiện' | 'Đã đạt' | 'Đã hủy';
export type Difficulty = 'Dễ' | 'Trung bình' | 'Khó';
export type MuscleGroup = 'Chest' | 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Core' | 'Full Body';

export type Workout = {
	id: number;
	date: string;
	name: string;
	type: WorkoutType;
	duration: number;
	calories: number;
	note: string;
	status: WorkoutStatus;
};

export type HealthLog = {
	id: number;
	date: string;
	weight: number;
	height: number;
	restingHeartRate: number;
	sleepHours: number;
};

export type Goal = {
	id: number;
	name: string;
	type: GoalType;
	targetValue: number;
	currentValue: number;
	unit: string;
	deadline: string;
	status: GoalStatus;
};

export type Exercise = {
	id: number;
	name: string;
	muscleGroup: MuscleGroup;
	difficulty: Difficulty;
	description: string;
	caloriesPerHour: number;
	instruction: string;
};
