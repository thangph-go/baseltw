import type { Exercise, Goal, HealthLog, Workout } from './types';

export const initialWorkouts: Workout[] = [
	{
		id: 1,
		date: '2026-05-02',
		name: 'Chạy bộ buổi sáng',
		type: 'Cardio',
		duration: 45,
		calories: 420,
		note: 'Tốc độ ổn định',
		status: 'Hoàn thành',
	},
	{
		id: 2,
		date: '2026-05-05',
		name: 'Tập thân trên',
		type: 'Strength',
		duration: 60,
		calories: 360,
		note: 'Bench press, row, shoulder press',
		status: 'Hoàn thành',
	},
	{
		id: 3,
		date: '2026-05-08',
		name: 'Yoga phục hồi',
		type: 'Yoga',
		duration: 35,
		calories: 150,
		note: 'Giãn cơ nhẹ',
		status: 'Hoàn thành',
	},
	{
		id: 4,
		date: '2026-05-12',
		name: 'HIIT toàn thân',
		type: 'HIIT',
		duration: 30,
		calories: 390,
		note: '8 vòng, nghỉ 45 giây',
		status: 'Hoàn thành',
	},
	{
		id: 5,
		date: '2026-05-14',
		name: 'Ngày tập chân',
		type: 'Strength',
		duration: 55,
		calories: 340,
		note: 'Squat và lunges',
		status: 'Hoàn thành',
	},
	{
		id: 6,
		date: '2026-05-16',
		name: 'Đạp xe',
		type: 'Cardio',
		duration: 40,
		calories: 310,
		note: 'Đường bằng',
		status: 'Bỏ lỡ',
	},
];

export const initialHealthLogs: HealthLog[] = [
	{ id: 1, date: '2026-04-20', weight: 72.8, height: 172, restingHeartRate: 72, sleepHours: 6.5 },
	{ id: 2, date: '2026-04-27', weight: 72.1, height: 172, restingHeartRate: 70, sleepHours: 7 },
	{ id: 3, date: '2026-05-04', weight: 71.6, height: 172, restingHeartRate: 69, sleepHours: 7.2 },
	{ id: 4, date: '2026-05-11', weight: 71.1, height: 172, restingHeartRate: 68, sleepHours: 7.5 },
	{ id: 5, date: '2026-05-16', weight: 70.9, height: 172, restingHeartRate: 67, sleepHours: 7 },
];

export const initialGoals: Goal[] = [
	{
		id: 1,
		name: 'Đốt 9000 calo trong tháng',
		type: 'Cải thiện sức bền',
		targetValue: 9000,
		currentValue: 1970,
		unit: 'calo',
		deadline: '2026-05-31',
		status: 'Đang thực hiện',
	},
	{
		id: 2,
		name: 'Giảm còn 70 kg',
		type: 'Giảm cân',
		targetValue: 70,
		currentValue: 70.9,
		unit: 'kg',
		deadline: '2026-06-15',
		status: 'Đang thực hiện',
	},
	{
		id: 3,
		name: 'Hoàn thành 20 buổi tập',
		type: 'Khác',
		targetValue: 20,
		currentValue: 6,
		unit: 'buổi',
		deadline: '2026-05-31',
		status: 'Đang thực hiện',
	},
];

export const initialExercises: Exercise[] = [
	{
		id: 1,
		name: 'Push Up',
		muscleGroup: 'Chest',
		difficulty: 'Dễ',
		description: 'Bài tập ngực và tay sau với trọng lượng cơ thể.',
		caloriesPerHour: 420,
		instruction:
			'Đặt hai tay rộng hơn vai, giữ thân người thành một đường thẳng. Hạ ngực gần sàn rồi đẩy lên, siết cơ bụng trong suốt chuyển động.',
	},
	{
		id: 2,
		name: 'Deadlift',
		muscleGroup: 'Back',
		difficulty: 'Khó',
		description: 'Bài tập sức mạnh cho lưng, mông và đùi sau.',
		caloriesPerHour: 520,
		instruction:
			'Đứng sát thanh tạ, giữ lưng trung lập, đẩy hông ra sau. Kéo tạ lên bằng lực chân và hông, không giật lưng khi bắt đầu.',
	},
	{
		id: 3,
		name: 'Squat',
		muscleGroup: 'Legs',
		difficulty: 'Trung bình',
		description: 'Tăng sức mạnh thân dưới và cải thiện ổn định khớp.',
		caloriesPerHour: 480,
		instruction:
			'Đặt chân rộng bằng vai, hạ hông xuống như ngồi ghế. Giữ gối theo hướng mũi chân và đẩy lên bằng gót chân.',
	},
	{
		id: 4,
		name: 'Plank',
		muscleGroup: 'Core',
		difficulty: 'Dễ',
		description: 'Tăng sức bền cơ bụng và khả năng giữ ổn định.',
		caloriesPerHour: 220,
		instruction:
			'Chống khuỷu tay dưới vai, giữ thân người thẳng từ đầu đến gót. Siết bụng, không võng lưng hoặc nâng hông quá cao.',
	},
	{
		id: 5,
		name: 'Burpee',
		muscleGroup: 'Full Body',
		difficulty: 'Khó',
		description: 'Bài HIIT toàn thân giúp tăng nhịp tim nhanh.',
		caloriesPerHour: 650,
		instruction:
			'Từ tư thế đứng, chống tay xuống sàn, bật chân về sau, chống đẩy tùy sức, bật chân về trước rồi nhảy lên cao.',
	},
	{
		id: 6,
		name: 'Shoulder Press',
		muscleGroup: 'Shoulders',
		difficulty: 'Trung bình',
		description: 'Phát triển vai trước, vai giữa và tay sau.',
		caloriesPerHour: 360,
		instruction:
			'Giữ tạ ngang vai, cổ tay thẳng. Đẩy tạ lên qua đầu, kiểm soát khi hạ xuống và tránh ưỡn lưng quá mức.',
	},
];
