import { Button, Card, Col, InputNumber, Popconfirm, Progress, Row, Segmented, Space, Tag, Typography } from 'antd';
import moment from 'moment';
import { ALL_STATUSES, GOAL_STATUSES } from '../constants';
import type { Goal } from '../types';
import { getStatusTag } from '../utils';

const { Text } = Typography;

type Props = {
	data: Goal[];
	statusFilter: string;
	onStatusFilterChange: (value: string) => void;
	onAdd: () => void;
	onCurrentValueChange: (id: number, value: number) => void;
	onDelete: (id: number) => void;
};

const GoalManager = ({
	data,
	statusFilter,
	onStatusFilterChange,
	onAdd,
	onCurrentValueChange,
	onDelete,
}: Props) => (
	<>
		<Space style={{ marginBottom: 16, flexWrap: 'wrap' }}>
			<Segmented
				value={statusFilter}
				options={[ALL_STATUSES, ...GOAL_STATUSES]}
				onChange={(value) => onStatusFilterChange(String(value))}
			/>
			<Button type='primary' onClick={onAdd}>
				Thêm mục tiêu
			</Button>
		</Space>
		<Row gutter={[16, 16]}>
			{data.map((goal) => {
				const percent = Math.min(Math.round((goal.currentValue / goal.targetValue) * 100), 100);
				return (
					<Col xs={24} md={12} xl={8} key={goal.id}>
						<Card
							title={goal.name}
							extra={
								<Popconfirm title='Xóa mục tiêu này?' onConfirm={() => onDelete(goal.id)}>
									<Button danger size='small'>
										Xóa
									</Button>
								</Popconfirm>
							}
						>
							<Space direction='vertical' style={{ width: '100%' }}>
								<Space>
									<Tag color='blue'>{goal.type}</Tag>
									{getStatusTag(goal.status)}
								</Space>
								<Text>
									Mục tiêu: {goal.targetValue} {goal.unit}
								</Text>
								<Space>
									<Text>Hiện tại:</Text>
									<InputNumber
										min={0}
										value={goal.currentValue}
										onChange={(value) => onCurrentValueChange(goal.id, Number(value ?? 0))}
									/>
									<Text>{goal.unit}</Text>
								</Space>
								<Progress percent={percent} />
								<Text>Deadline: {moment(goal.deadline).format('DD/MM/YYYY')}</Text>
							</Space>
						</Card>
					</Col>
				);
			})}
		</Row>
	</>
);

export default GoalManager;
