import ColumnChart from '@/components/Chart/ColumnChart';
import LineChart from '@/components/Chart/LineChart';
import { Card, Col, Row, Statistic, Timeline, Typography } from 'antd';
import moment from 'moment';
import type { HealthLog, Workout } from '../types';

const { Text } = Typography;

type Props = {
	workouts: Workout[];
	healthLogs: HealthLog[];
	monthWorkoutCount: number;
	totalCalories: number;
	streak: number;
	completedGoalRate: number;
	weeklyWorkoutCount: number[];
};

const Dashboard = ({
	workouts,
	healthLogs,
	monthWorkoutCount,
	totalCalories,
	streak,
	completedGoalRate,
	weeklyWorkoutCount,
}: Props) => (
	<Row gutter={[16, 16]}>
		<Col xs={24} md={12} xl={6}>
			<Card>
				<Statistic title='Tổng buổi tập trong tháng' value={monthWorkoutCount} suffix='buổi' />
			</Card>
		</Col>
		<Col xs={24} md={12} xl={6}>
			<Card>
				<Statistic title='Tổng calo đã đốt' value={totalCalories} suffix='calo' />
			</Card>
		</Col>
		<Col xs={24} md={12} xl={6}>
			<Card>
				<Statistic title='Số ngày tập liên tiếp' value={streak} suffix='ngày' />
			</Card>
		</Col>
		<Col xs={24} md={12} xl={6}>
			<Card>
				<Statistic title='Mục tiêu hoàn thành' value={completedGoalRate} suffix='%' />
			</Card>
		</Col>
		<Col xs={24} xl={12}>
			<Card>
				<ColumnChart
					title='Số buổi tập theo tuần trong tháng'
					xAxis={['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4', 'Tuần 5']}
					yAxis={[weeklyWorkoutCount]}
					yLabel={['Buổi tập']}
					formatY={(value) => `${value} buổi`}
					height={320}
					colors={['#1677ff']}
				/>
			</Card>
		</Col>
		<Col xs={24} xl={12}>
			<Card>
				<LineChart
					title='Thay đổi cân nặng theo thời gian'
					xAxis={healthLogs.map((item) => moment(item.date).format('DD/MM'))}
					yAxis={[healthLogs.map((item) => item.weight)]}
					yLabel={['Cân nặng']}
					formatY={(value) => `${value} kg`}
					height={320}
					colors={['#52c41a']}
				/>
			</Card>
		</Col>
		<Col span={24}>
			<Card title='5 buổi tập gần nhất'>
				<Timeline>
					{[...workouts]
						.sort((a, b) => moment(b.date).unix() - moment(a.date).unix())
						.slice(0, 5)
						.map((item) => (
							<Timeline.Item key={item.id} color={item.status === 'Hoàn thành' ? 'green' : 'red'}>
								<Text strong>{item.name}</Text> - {item.type} - {moment(item.date).format('DD/MM/YYYY')} -{' '}
								{item.duration} phút - {item.calories} calo
							</Timeline.Item>
						))}
				</Timeline>
			</Card>
		</Col>
	</Row>
);

export default Dashboard;
