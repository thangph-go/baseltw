import { DatePicker, Form, InputNumber, Modal } from 'antd';
import type { FormInstance } from 'antd/es/form';
import type { Moment } from 'moment';
import type { HealthLog } from '../types';

export type HealthFormValues = {
	date: Moment;
	weight: number;
	height: number;
	restingHeartRate: number;
	sleepHours: number;
};

type Props = {
	open: boolean;
	editingRecord?: HealthLog;
	form: FormInstance;
	onCancel: () => void;
	onSubmit: (values: HealthFormValues) => void;
};

const HealthModal = ({ open, editingRecord, form, onCancel, onSubmit }: Props) => (
	<Modal
		title={editingRecord ? 'Sửa chỉ số sức khỏe' : 'Thêm chỉ số sức khỏe'}
		visible={open}
		onCancel={onCancel}
		onOk={() => form.submit()}
		destroyOnClose
	>
		<Form form={form} layout='vertical' onFinish={onSubmit}>
			<Form.Item name='date' label='Ngày' rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}>
				<DatePicker style={{ width: '100%' }} />
			</Form.Item>
			<Form.Item name='weight' label='Cân nặng (kg)' rules={[{ required: true, message: 'Vui lòng nhập cân nặng' }]}>
				<InputNumber min={1} step={0.1} style={{ width: '100%' }} />
			</Form.Item>
			<Form.Item name='height' label='Chiều cao (cm)' rules={[{ required: true, message: 'Vui lòng nhập chiều cao' }]}>
				<InputNumber min={1} style={{ width: '100%' }} />
			</Form.Item>
			<Form.Item
				name='restingHeartRate'
				label='Nhịp tim lúc nghỉ (bpm)'
				rules={[{ required: true, message: 'Vui lòng nhập nhịp tim' }]}
			>
				<InputNumber min={1} style={{ width: '100%' }} />
			</Form.Item>
			<Form.Item name='sleepHours' label='Giờ ngủ' rules={[{ required: true, message: 'Vui lòng nhập giờ ngủ' }]}>
				<InputNumber min={0} max={24} step={0.5} style={{ width: '100%' }} />
			</Form.Item>
		</Form>
	</Modal>
);

export default HealthModal;
