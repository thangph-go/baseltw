import { Form, Input, InputNumber, Modal, Select } from 'antd';
import type { FormInstance } from 'antd/es/form';
import { DIFFICULTIES, MUSCLE_GROUPS } from '../constants';
import type { Exercise } from '../types';

const { Option } = Select;

export type ExerciseFormValues = Omit<Exercise, 'id'>;

type Props = {
	open: boolean;
	editingRecord?: Exercise;
	form: FormInstance;
	onCancel: () => void;
	onSubmit: (values: ExerciseFormValues) => void;
};

const ExerciseModal = ({ open, editingRecord, form, onCancel, onSubmit }: Props) => (
	<Modal
		title={editingRecord ? 'Sửa bài tập' : 'Thêm bài tập'}
		visible={open}
		onCancel={onCancel}
		onOk={() => form.submit()}
		destroyOnClose
	>
		<Form form={form} layout='vertical' onFinish={onSubmit}>
			<Form.Item name='name' label='Tên bài tập' rules={[{ required: true, message: 'Vui lòng nhập tên bài tập' }]}>
				<Input />
			</Form.Item>
			<Form.Item name='muscleGroup' label='Nhóm cơ tác động' rules={[{ required: true, message: 'Vui lòng chọn nhóm cơ' }]}>
				<Select>
					{MUSCLE_GROUPS.map((item) => (
						<Option key={item} value={item}>
							{item}
						</Option>
					))}
				</Select>
			</Form.Item>
			<Form.Item name='difficulty' label='Mức độ khó' rules={[{ required: true, message: 'Vui lòng chọn mức độ' }]}>
				<Select>
					{DIFFICULTIES.map((item) => (
						<Option key={item} value={item}>
							{item}
						</Option>
					))}
				</Select>
			</Form.Item>
			<Form.Item name='description' label='Mô tả ngắn' rules={[{ required: true, message: 'Vui lòng nhập mô tả' }]}>
				<Input.TextArea rows={2} />
			</Form.Item>
			<Form.Item
				name='caloriesPerHour'
				label='Calo đốt trung bình/giờ'
				rules={[{ required: true, message: 'Vui lòng nhập calo' }]}
			>
				<InputNumber min={0} style={{ width: '100%' }} />
			</Form.Item>
			<Form.Item name='instruction' label='Hướng dẫn thực hiện' rules={[{ required: true, message: 'Vui lòng nhập hướng dẫn' }]}>
				<Input.TextArea rows={4} />
			</Form.Item>
		</Form>
	</Modal>
);

export default ExerciseModal;
