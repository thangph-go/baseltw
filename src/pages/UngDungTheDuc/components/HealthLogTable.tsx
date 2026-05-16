import { Button, Card, Popconfirm, Space, Table, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import moment from 'moment';
import type { HealthLog } from '../types';
import { getBmi, getBmiTag } from '../utils';

const { Text } = Typography;

type Props = {
	data: HealthLog[];
	onAdd: () => void;
	onEdit: (record: HealthLog) => void;
	onDelete: (id: number) => void;
};

const HealthLogTable = ({ data, onAdd, onEdit, onDelete }: Props) => {
	const columns: ColumnsType<HealthLog> = [
		{ title: 'Ngày', dataIndex: 'date', render: (value: string) => moment(value).format('DD/MM/YYYY') },
		{ title: 'Cân nặng (kg)', dataIndex: 'weight' },
		{ title: 'Chiều cao (cm)', dataIndex: 'height' },
		{
			title: 'BMI',
			render: (_, record) => {
				const bmi = getBmi(record.weight, record.height);
				return (
					<Space>
						<Text strong>{bmi}</Text>
						{getBmiTag(bmi)}
					</Space>
				);
			},
		},
		{ title: 'Nhịp tim nghỉ (bpm)', dataIndex: 'restingHeartRate' },
		{ title: 'Giờ ngủ', dataIndex: 'sleepHours' },
		{
			title: 'Thao tác',
			render: (_, record) => (
				<Space>
					<Button size='small' onClick={() => onEdit(record)}>
						Sửa
					</Button>
					<Popconfirm title='Xóa chỉ số này?' onConfirm={() => onDelete(record.id)}>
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
			<Button type='primary' style={{ marginBottom: 16 }} onClick={onAdd}>
				Thêm chỉ số
			</Button>
			<Table rowKey='id' columns={columns} dataSource={data} pagination={{ pageSize: 6 }} />
		</Card>
	);
};

export default HealthLogTable;
