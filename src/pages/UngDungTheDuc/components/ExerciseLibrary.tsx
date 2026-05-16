import { Button, Card, Col, Input, Popconfirm, Row, Select, Space, Tag, Typography } from 'antd';
import { DIFFICULTIES, MUSCLE_GROUPS } from '../constants';
import type { Difficulty, Exercise, MuscleGroup } from '../types';
import { getDifficultyTag } from '../utils';

const { Option } = Select;
const { Paragraph, Text } = Typography;

type Props = {
	data: Exercise[];
	onSearchChange: (value: string) => void;
	onMuscleFilterChange: (value?: MuscleGroup) => void;
	onDifficultyFilterChange: (value?: Difficulty) => void;
	onAdd: () => void;
	onEdit: (record: Exercise) => void;
	onDelete: (id: number) => void;
	onView: (record: Exercise) => void;
};

const ExerciseLibrary = ({
	data,
	onSearchChange,
	onMuscleFilterChange,
	onDifficultyFilterChange,
	onAdd,
	onEdit,
	onDelete,
	onView,
}: Props) => (
	<>
		<Space style={{ marginBottom: 16, flexWrap: 'wrap' }}>
			<Input.Search
				allowClear
				placeholder='Tìm theo tên bài tập'
				style={{ width: 260 }}
				onChange={(event) => onSearchChange(event.target.value)}
			/>
			<Select allowClear placeholder='Lọc nhóm cơ' style={{ width: 180 }} onChange={onMuscleFilterChange}>
				{MUSCLE_GROUPS.map((item) => (
					<Option key={item} value={item}>
						{item}
					</Option>
				))}
			</Select>
			<Select allowClear placeholder='Lọc mức độ' style={{ width: 160 }} onChange={onDifficultyFilterChange}>
				{DIFFICULTIES.map((item) => (
					<Option key={item} value={item}>
						{item}
					</Option>
				))}
			</Select>
			<Button type='primary' onClick={onAdd}>
				Thêm bài tập
			</Button>
		</Space>
		<Row gutter={[16, 16]}>
			{data.map((exercise) => (
				<Col xs={24} md={12} xl={8} key={exercise.id}>
					<Card
						hoverable
						title={exercise.name}
						onClick={() => onView(exercise)}
						actions={[
							<Button
								key='edit'
								type='link'
								onClick={(event) => {
									event.stopPropagation();
									onEdit(exercise);
								}}
							>
								Sửa
							</Button>,
							<Popconfirm
								key='delete'
								title='Xóa bài tập này?'
								onConfirm={(event) => {
									event?.stopPropagation();
									onDelete(exercise.id);
								}}
							>
								<Button danger type='link' onClick={(event) => event.stopPropagation()}>
									Xóa
								</Button>
							</Popconfirm>,
						]}
					>
						<Space direction='vertical'>
							<Space>
								<Tag color='purple'>{exercise.muscleGroup}</Tag>
								{getDifficultyTag(exercise.difficulty)}
							</Space>
							<Paragraph ellipsis={{ rows: 2 }}>{exercise.description}</Paragraph>
							<Text strong>{exercise.caloriesPerHour} calo/giờ</Text>
						</Space>
					</Card>
				</Col>
			))}
		</Row>
	</>
);

export default ExerciseLibrary;
