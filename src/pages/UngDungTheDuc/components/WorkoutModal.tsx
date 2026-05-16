import { DatePicker, Form, Input, InputNumber, Modal, Select } from 'antd';
import type { FormInstance } from 'antd/es/form';
import type { Moment } from 'moment';
import { WORKOUT_STATUSES, WORKOUT_TYPES } from '../constants';
import type { Workout, WorkoutStatus, WorkoutType } from '../types';

const { Option } = Select;

export type WorkoutFormValues = {
	date: Moment;
	name: string;
	type: WorkoutType;
	duration: number;
	calories: number;
	note?: string;
	status: WorkoutStatus;
};

type Props = {
	open: boolean;
	editingRecord?: Workout;
	form: FormInstance;
	onCancel: () => void;
	onSubmit: (values: WorkoutFormValues) => void;
};

const WorkoutModal = ({ open, editingRecord, form, onCancel, onSubmit }: Props) => (
	<Modal
		title={editingRecord ? 'Sửa buổi tập' : 'Thêm buổi tập'}
		visible={open}
		onCancel={onCancel}
		onOk={() => form.submit()}
		destroyOnClose
	>
		<Form form={form} layout='vertical' onFinish={onSubmit}>
			<Form.Item name='date' label='Ngày tập' rules={[{ required: true, message: 'Vui lòng chọn ngày tập' }]}>
				<DatePicker style={{ width: '100%' }} />
			</Form.Item>
			<Form.Item name='name' label='Tên bài tập' rules={[{ required: true, message: 'Vui lòng nhập tên bài tập' }]}>
				<Input />
			</Form.Item>
			<Form.Item name='type' label='Loại bài tập' rules={[{ required: true, message: 'Vui lòng chọn loại bài tập' }]}>
				<Select>
					{WORKOUT_TYPES.map((item) => (
						<Option key={item} value={item}>
							{item}
						</Option>
					))}
				</Select>
			</Form.Item>
			<Form.Item name='duration' label='Thời lượng (phút)' rules={[{ required: true, message: 'Vui lòng nhập thời lượng' }]}>
				<InputNumber min={1} style={{ width: '100%' }} />
			</Form.Item>
			<Form.Item name='calories' label='Calo' rules={[{ required: true, message: 'Vui lòng nhập calo' }]}>
				<InputNumber min={0} style={{ width: '100%' }} />
			</Form.Item>
			<Form.Item name='note' label='Ghi chú'>
				<Input.TextArea rows={3} />
			</Form.Item>
			<Form.Item name='status' label='Trạng thái' rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}>
				<Select>
					{WORKOUT_STATUSES.map((item) => (
						<Option key={item} value={item}>
							{item}
						</Option>
					))}
				</Select>
			</Form.Item>
		</Form>
	</Modal>
);

export default WorkoutModal;
