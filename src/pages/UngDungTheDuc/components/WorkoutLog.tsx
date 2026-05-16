import { Button, Card, DatePicker, Input, Popconfirm, Select, Space, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import moment, { type Moment } from 'moment';
import { WORKOUT_TYPES } from '../constants';
import type { Workout, WorkoutType } from '../types';
import { getStatusTag } from '../utils';

const { RangePicker } = DatePicker;
const { Option } = Select;

type Props = {
	data: Workout[];
	onSearchChange: (value: string) => void;
	onTypeChange: (value?: WorkoutType) => void;
	onDateRangeChange: (value?: [Moment, Moment]) => void;
	onAdd: () => void;
	onEdit: (record: Workout) => void;
	onDelete: (id: number) => void;
};

const WorkoutLog = ({ data, onSearchChange, onTypeChange, onDateRangeChange, onAdd, onEdit, onDelete }: Props) => {
	const columns: ColumnsType<Workout> = [
		{
			title: 'Ngày',
			dataIndex: 'date',
			sorter: (a, b) => moment(a.date).unix() - moment(b.date).unix(),
			render: (value: string) => moment(value).format('DD/MM/YYYY'),
		},
		{ title: 'Loại bài tập', dataIndex: 'type' },
		{ title: 'Tên bài tập', dataIndex: 'name' },
		{ title: 'Thời lượng (phút)', dataIndex: 'duration' },
		{ title: 'Calo đốt', dataIndex: 'calories' },
		{ title: 'Ghi chú', dataIndex: 'note' },
		{ title: 'Trạng thái', dataIndex: 'status', render: getStatusTag },
		{
			title: 'Thao tác',
			render: (_, record) => (
				<Space>
					<Button size='small' onClick={() => onEdit(record)}>
						Sửa
					</Button>
					<Popconfirm title='Xóa buổi tập này?' onConfirm={() => onDelete(record.id)}>
						<Button danger size='small'>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<Card>
			<Space style={{ marginBottom: 16, flexWrap: 'wrap' }}>
				<Input.Search
					allowClear
					placeholder='Tìm theo tên bài tập'
					style={{ width: 260 }}
					onChange={(event) => onSearchChange(event.target.value)}
				/>
				<Select allowClear placeholder='Lọc loại bài tập' style={{ width: 180 }} onChange={onTypeChange}>
					{WORKOUT_TYPES.map((item) => (
						<Option key={item} value={item}>
							{item}
						</Option>
					))}
				</Select>
				<RangePicker onChange={(value) => onDateRangeChange(value as [Moment, Moment] | undefined)} />
				<Button type='primary' onClick={onAdd}>
					Thêm buổi tập
				</Button>
			</Space>
			<Table rowKey='id' columns={columns} dataSource={data} pagination={{ pageSize: 6 }} />
		</Card>
	);
};

export default WorkoutLog;
