import { Button, DatePicker, Drawer, Form, Input, InputNumber, Select, Space } from 'antd';
import type { FormInstance } from 'antd/es/form';
import type { Moment } from 'moment';
import { GOAL_STATUSES, GOAL_TYPES } from '../constants';
import type { GoalStatus, GoalType } from '../types';

const { Option } = Select;

export type GoalFormValues = {
	name: string;
	type: GoalType;
	targetValue: number;
	currentValue: number;
	unit: string;
	deadline: Moment;
	status: GoalStatus;
};

type Props = {
	open: boolean;
	form: FormInstance;
	onClose: () => void;
	onSubmit: (values: GoalFormValues) => void;
};

const GoalDrawer = ({ open, form, onClose, onSubmit }: Props) => (
	<Drawer
		title='Thêm mục tiêu mới'
		width={420}
		visible={open}
		onClose={onClose}
		footer={
			<Space>
				<Button onClick={onClose}>Hủy</Button>
				<Button type='primary' onClick={() => form.submit()}>
					Lưu
				</Button>
			</Space>
		}
	>
		<Form form={form} layout='vertical' onFinish={onSubmit} initialValues={{ status: 'Đang thực hiện' }}>
			<Form.Item name='name' label='Tên mục tiêu' rules={[{ required: true, message: 'Vui lòng nhập tên mục tiêu' }]}>
				<Input />
			</Form.Item>
			<Form.Item name='type' label='Loại' rules={[{ required: true, message: 'Vui lòng chọn loại' }]}>
				<Select>
					{GOAL_TYPES.map((item) => (
						<Option key={item} value={item}>
							{item}
						</Option>
					))}
				</Select>
			</Form.Item>
			<Form.Item name='targetValue' label='Giá trị mục tiêu' rules={[{ required: true, message: 'Vui lòng nhập giá trị' }]}>
				<InputNumber min={1} style={{ width: '100%' }} />
			</Form.Item>
			<Form.Item name='currentValue' label='Giá trị hiện tại' rules={[{ required: true, message: 'Vui lòng nhập giá trị hiện tại' }]}>
				<InputNumber min={0} style={{ width: '100%' }} />
			</Form.Item>
			<Form.Item name='unit' label='Đơn vị' rules={[{ required: true, message: 'Vui lòng nhập đơn vị' }]}>
				<Input placeholder='kg, calo, buổi...' />
			</Form.Item>
			<Form.Item name='deadline' label='Deadline' rules={[{ required: true, message: 'Vui lòng chọn deadline' }]}>
				<DatePicker style={{ width: '100%' }} />
			</Form.Item>
			<Form.Item name='status' label='Trạng thái' rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}>
				<Select>
					{GOAL_STATUSES.map((item) => (
						<Option key={item} value={item}>
							{item}
						</Option>
					))}
				</Select>
			</Form.Item>
		</Form>
	</Drawer>
);

export default GoalDrawer;
