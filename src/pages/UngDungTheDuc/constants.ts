import type { Difficulty, GoalStatus, GoalType, MuscleGroup, WorkoutStatus, WorkoutType } from './types';

export const WORKOUT_TYPES: WorkoutType[] = ['Cardio', 'Strength', 'Yoga', 'HIIT', 'Other'];
export const WORKOUT_STATUSES: WorkoutStatus[] = ['Hoàn thành', 'Bỏ lỡ'];
export const GOAL_TYPES: GoalType[] = ['Giảm cân', 'Tăng cơ', 'Cải thiện sức bền', 'Khác'];
export const GOAL_STATUSES: GoalStatus[] = ['Đang thực hiện', 'Đã đạt', 'Đã hủy'];
export const MUSCLE_GROUPS: MuscleGroup[] = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'];
export const DIFFICULTIES: Difficulty[] = ['Dễ', 'Trung bình', 'Khó'];
export const ALL_STATUSES = 'Tất cả';
