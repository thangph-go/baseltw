import { Form, Tabs, Typography, message } from 'antd';
import moment, { type Moment } from 'moment';
import { useMemo, useState } from 'react';
import Dashboard from './components/Dashboard';
import ExerciseDetailModal from './components/ExerciseDetailModal';
import ExerciseLibrary from './components/ExerciseLibrary';
import ExerciseModal, { type ExerciseFormValues } from './components/ExerciseModal';
import GoalDrawer, { type GoalFormValues } from './components/GoalDrawer';
import GoalManager from './components/GoalManager';
import HealthLogTable from './components/HealthLogTable';
import HealthModal, { type HealthFormValues } from './components/HealthModal';
import WorkoutLog from './components/WorkoutLog';
import WorkoutModal, { type WorkoutFormValues } from './components/WorkoutModal';
import { ALL_STATUSES } from './constants';
import { initialExercises, initialGoals, initialHealthLogs, initialWorkouts } from './data';
import type { Difficulty, Exercise, Goal, HealthLog, MuscleGroup, Workout, WorkoutType } from './types';
import { toMoment } from './utils';

const { TabPane } = Tabs;
const { Title } = Typography;

export default function UngDungTheDuc() {
	const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);
	const [healthLogs, setHealthLogs] = useState<HealthLog[]>(initialHealthLogs);
	const [goals, setGoals] = useState<Goal[]>(initialGoals);
	const [exercises, setExercises] = useState<Exercise[]>(initialExercises);

	const [workoutForm] = Form.useForm();
	const [healthForm] = Form.useForm();
	const [goalForm] = Form.useForm();
	const [exerciseForm] = Form.useForm();

	const [workoutModalOpen, setWorkoutModalOpen] = useState(false);
	const [editingWorkout, setEditingWorkout] = useState<Workout | undefined>();
	const [workoutSearch, setWorkoutSearch] = useState('');
	const [workoutTypeFilter, setWorkoutTypeFilter] = useState<WorkoutType | undefined>();
	const [workoutDateRange, setWorkoutDateRange] = useState<[Moment, Moment] | undefined>();

	const [healthModalOpen, setHealthModalOpen] = useState(false);
	const [editingHealthLog, setEditingHealthLog] = useState<HealthLog | undefined>();

	const [goalDrawerOpen, setGoalDrawerOpen] = useState(false);
	const [goalStatusFilter, setGoalStatusFilter] = useState(ALL_STATUSES);

	const [exerciseModalOpen, setExerciseModalOpen] = useState(false);
	const [editingExercise, setEditingExercise] = useState<Exercise | undefined>();
	const [viewingExercise, setViewingExercise] = useState<Exercise | undefined>();
	const [exerciseSearch, setExerciseSearch] = useState('');
	const [muscleFilter, setMuscleFilter] = useState<MuscleGroup | undefined>();
	const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | undefined>();

	const completedWorkouts = useMemo(() => workouts.filter((item) => item.status === 'Hoàn thành'), [workouts]);
	const monthWorkouts = useMemo(
		() => completedWorkouts.filter((item) => moment(item.date).isSame(moment(), 'month')),
		[completedWorkouts],
	);

	const totalCalories = useMemo(
		() => monthWorkouts.reduce((sum, item) => sum + item.calories, 0),
		[monthWorkouts],
	);

	const completedGoalRate = goals.length
		? Math.round((goals.filter((item) => item.status === 'Đã đạt').length / goals.length) * 100)
		: 0;

	const streak = useMemo(() => {
		const trainedDays = new Set(completedWorkouts.map((item) => item.date));
		let cursor = moment().startOf('day');
		let count = 0;

		while (trainedDays.has(cursor.format('YYYY-MM-DD'))) {
			count += 1;
			cursor = cursor.subtract(1, 'day');
		}

		return count;
	}, [completedWorkouts]);

	const weeklyWorkoutCount = useMemo(() => {
		const weeks = [0, 0, 0, 0, 0];
		monthWorkouts.forEach((item) => {
			const weekIndex = Math.min(Math.floor((moment(item.date).date() - 1) / 7), 4);
			weeks[weekIndex] += 1;
		});

		return weeks;
	}, [monthWorkouts]);

	const filteredWorkouts = useMemo(
		() =>
			workouts.filter((item) => {
				const matchSearch = item.name.toLowerCase().includes(workoutSearch.trim().toLowerCase());
				const matchType = !workoutTypeFilter || item.type === workoutTypeFilter;
				const matchDate =
					!workoutDateRange ||
					moment(item.date).isBetween(
						workoutDateRange[0].clone().startOf('day'),
						workoutDateRange[1].clone().endOf('day'),
						undefined,
						'[]',
					);

				return matchSearch && matchType && matchDate;
			}),
		[workoutDateRange, workoutSearch, workoutTypeFilter, workouts],
	);

	const filteredGoals = useMemo(
		() => goals.filter((item) => goalStatusFilter === ALL_STATUSES || item.status === goalStatusFilter),
		[goalStatusFilter, goals],
	);

	const filteredExercises = useMemo(
		() =>
			exercises.filter((item) => {
				const matchSearch = item.name.toLowerCase().includes(exerciseSearch.trim().toLowerCase());
				const matchMuscle = !muscleFilter || item.muscleGroup === muscleFilter;
				const matchDifficulty = !difficultyFilter || item.difficulty === difficultyFilter;

				return matchSearch && matchMuscle && matchDifficulty;
			}),
		[difficultyFilter, exerciseSearch, exercises, muscleFilter],
	);

	const openWorkoutModal = (record?: Workout) => {
		setEditingWorkout(record);
		workoutForm.resetFields();
		if (record) {
			workoutForm.setFieldsValue({ ...record, date: toMoment(record.date) });
		}
		setWorkoutModalOpen(true);
	};

	const saveWorkout = (values: WorkoutFormValues) => {
		const payload: Workout = {
			id: editingWorkout?.id ?? Date.now(),
			date: values.date.format('YYYY-MM-DD'),
			name: values.name,
			type: values.type,
			duration: values.duration,
			calories: values.calories,
			note: values.note ?? '',
			status: values.status,
		};

		setWorkouts((prev) =>
			editingWorkout ? prev.map((item) => (item.id === editingWorkout.id ? payload : item)) : [payload, ...prev],
		);
		setWorkoutModalOpen(false);
		setEditingWorkout(undefined);
		workoutForm.resetFields();
		message.success(editingWorkout ? 'Đã cập nhật buổi tập' : 'Đã thêm buổi tập');
	};

	const openHealthModal = (record?: HealthLog) => {
		setEditingHealthLog(record);
		healthForm.resetFields();
		if (record) {
			healthForm.setFieldsValue({ ...record, date: toMoment(record.date) });
		}
		setHealthModalOpen(true);
	};

	const saveHealthLog = (values: HealthFormValues) => {
		const payload: HealthLog = {
			id: editingHealthLog?.id ?? Date.now(),
			date: values.date.format('YYYY-MM-DD'),
			weight: values.weight,
			height: values.height,
			restingHeartRate: values.restingHeartRate,
			sleepHours: values.sleepHours,
		};

		setHealthLogs((prev) =>
			editingHealthLog ? prev.map((item) => (item.id === editingHealthLog.id ? payload : item)) : [payload, ...prev],
		);
		setHealthModalOpen(false);
		setEditingHealthLog(undefined);
		healthForm.resetFields();
		message.success(editingHealthLog ? 'Đã cập nhật chỉ số' : 'Đã thêm chỉ số');
	};

	const openGoalDrawer = () => {
		goalForm.resetFields();
		setGoalDrawerOpen(true);
	};

	const saveGoal = (values: GoalFormValues) => {
		const payload: Goal = {
			id: Date.now(),
			name: values.name,
			type: values.type,
			targetValue: values.targetValue,
			currentValue: values.currentValue,
			unit: values.unit,
			deadline: values.deadline.format('YYYY-MM-DD'),
			status: values.status,
		};

		setGoals((prev) => [payload, ...prev]);
		setGoalDrawerOpen(false);
		goalForm.resetFields();
		message.success('Đã thêm mục tiêu');
	};

	const openExerciseModal = (record?: Exercise) => {
		setEditingExercise(record);
		exerciseForm.resetFields();
		if (record) {
			exerciseForm.setFieldsValue(record);
		}
		setExerciseModalOpen(true);
	};

	const saveExercise = (values: ExerciseFormValues) => {
		const payload: Exercise = {
			...values,
			id: editingExercise?.id ?? Date.now(),
		};

		setExercises((prev) =>
			editingExercise ? prev.map((item) => (item.id === editingExercise.id ? payload : item)) : [payload, ...prev],
		);
		setExerciseModalOpen(false);
		setEditingExercise(undefined);
		exerciseForm.resetFields();
		message.success(editingExercise ? 'Đã cập nhật bài tập' : 'Đã thêm bài tập');
	};

	return (
		<div style={{ padding: 24 }}>
			<Title level={3}>Ứng dụng thể dục, theo dõi sức khỏe</Title>
			<Tabs defaultActiveKey='dashboard'>
				<TabPane tab='Dashboard' key='dashboard'>
					<Dashboard
						workouts={workouts}
						healthLogs={healthLogs}
						monthWorkoutCount={monthWorkouts.length}
						totalCalories={totalCalories}
						streak={streak}
						completedGoalRate={completedGoalRate}
						weeklyWorkoutCount={weeklyWorkoutCount}
					/>
				</TabPane>

				<TabPane tab='Nhật ký tập luyện' key='workouts'>
					<WorkoutLog
						data={filteredWorkouts}
						onSearchChange={setWorkoutSearch}
						onTypeChange={setWorkoutTypeFilter}
						onDateRangeChange={setWorkoutDateRange}
						onAdd={() => openWorkoutModal()}
						onEdit={openWorkoutModal}
						onDelete={(id) => setWorkouts((prev) => prev.filter((item) => item.id !== id))}
					/>
				</TabPane>

				<TabPane tab='Nhật ký chỉ số sức khỏe' key='health'>
					<HealthLogTable
						data={healthLogs}
						onAdd={() => openHealthModal()}
						onEdit={openHealthModal}
						onDelete={(id) => setHealthLogs((prev) => prev.filter((item) => item.id !== id))}
					/>
				</TabPane>

				<TabPane tab='Quản lý mục tiêu' key='goals'>
					<GoalManager
						data={filteredGoals}
						statusFilter={goalStatusFilter}
						onStatusFilterChange={setGoalStatusFilter}
						onAdd={openGoalDrawer}
						onCurrentValueChange={(id, value) =>
							setGoals((prev) => prev.map((item) => (item.id === id ? { ...item, currentValue: value } : item)))
						}
						onDelete={(id) => setGoals((prev) => prev.filter((item) => item.id !== id))}
					/>
				</TabPane>

				<TabPane tab='Thư viện bài tập' key='library'>
					<ExerciseLibrary
						data={filteredExercises}
						onSearchChange={setExerciseSearch}
						onMuscleFilterChange={setMuscleFilter}
						onDifficultyFilterChange={setDifficultyFilter}
						onAdd={() => openExerciseModal()}
						onEdit={openExerciseModal}
						onDelete={(id) => setExercises((prev) => prev.filter((item) => item.id !== id))}
						onView={setViewingExercise}
					/>
				</TabPane>
			</Tabs>

			<WorkoutModal
				open={workoutModalOpen}
				editingRecord={editingWorkout}
				form={workoutForm}
				onCancel={() => setWorkoutModalOpen(false)}
				onSubmit={saveWorkout}
			/>
			<HealthModal
				open={healthModalOpen}
				editingRecord={editingHealthLog}
				form={healthForm}
				onCancel={() => setHealthModalOpen(false)}
				onSubmit={saveHealthLog}
			/>
			<GoalDrawer open={goalDrawerOpen} form={goalForm} onClose={() => setGoalDrawerOpen(false)} onSubmit={saveGoal} />
			<ExerciseModal
				open={exerciseModalOpen}
				editingRecord={editingExercise}
				form={exerciseForm}
				onCancel={() => setExerciseModalOpen(false)}
				onSubmit={saveExercise}
			/>
			<ExerciseDetailModal exercise={viewingExercise} onClose={() => setViewingExercise(undefined)} />
		</div>
	);
}
