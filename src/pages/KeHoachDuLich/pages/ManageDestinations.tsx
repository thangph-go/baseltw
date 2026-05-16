import React, { useEffect, useState } from 'react';
import { Button, Card, Form, Input, InputNumber, Modal, Popconfirm, Select, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { DESTINATION_TYPE_COLORS, DESTINATION_TYPE_LABELS } from '../constants';
import type { Destination } from '../types';
import { formatVND } from '../utils/formatters';
import { getDestinations, saveDestinations } from '../utils/localStorage';

const { Option } = Select;

const ManageDestinations: React.FC = () => {
	const [destinations, setDestinations] = useState<Destination[]>([]);
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [editingDestination, setEditingDestination] = useState<Destination | undefined>();
	const [form] = Form.useForm();

	useEffect(() => {
		setDestinations(getDestinations());
	}, []);

	const openModal = (record?: Destination) => {
		setEditingDestination(record);
		form.resetFields();
		if (record) {
			form.setFieldsValue({
				...record,
				foodCost: record.costs.food,
				accommodationCost: record.costs.accommodation,
				transportCost: record.costs.transport,
			});
		}
		setIsModalVisible(true);
	};

	const handleDelete = (id: string) => {
		const nextData = destinations.filter((item) => item.id !== id);
		setDestinations(nextData);
		saveDestinations(nextData);
	};

	const handleFinish = (values: any) => {
		const payload: Destination = {
			id: editingDestination?.id || Date.now().toString(),
			name: values.name,
			imageUrl: values.imageUrl,
			location: values.location,
			type: values.type,
			priceLevel: values.priceLevel || 1,
			rating: values.rating,
			description: values.description,
			visitDuration: values.visitDuration,
			costs: {
				food: values.foodCost,
				accommodation: values.accommodationCost,
				transport: values.transportCost,
			},
		};

		const nextData = editingDestination
			? destinations.map((item) => (item.id === editingDestination.id ? payload : item))
			: [payload, ...destinations];

		setDestinations(nextData);
		saveDestinations(nextData);
		setIsModalVisible(false);
		setEditingDestination(undefined);
		form.resetFields();
	};

	const columns: ColumnsType<Destination> = [
		{
			title: 'Điểm đến',
			dataIndex: 'name',
			render: (value: string, record) => (
				<Space>
					<img
						alt={value}
						src={record.imageUrl}
						style={{ width: 56, height: 40, objectFit: 'cover', borderRadius: 4 }}
					/>
					<span>{value}</span>
				</Space>
			),
		},
		{ title: 'Địa điểm', dataIndex: 'location' },
		{
			title: 'Loại hình',
			dataIndex: 'type',
			render: (type) => <Tag color={DESTINATION_TYPE_COLORS[type]}>{DESTINATION_TYPE_LABELS[type]}</Tag>,
		},
		{ title: 'Rating', dataIndex: 'rating' },
		{
			title: 'Chi phí',
			render: (_, record) => formatVND(record.costs.food + record.costs.accommodation + record.costs.transport),
		},
		{
			title: 'Thao tác',
			render: (_, record) => (
				<Space>
					<Button size='small' onClick={() => openModal(record)}>
						Sửa
					</Button>
					<Popconfirm title='Chắc chắn xóa điểm đến này?' onConfirm={() => handleDelete(record.id)}>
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
			<Button type='primary' onClick={() => openModal()} style={{ marginBottom: 16 }}>
				Thêm điểm đến
			</Button>
			<Table dataSource={destinations} columns={columns} rowKey='id' scroll={{ x: 900 }} />

			<Modal
				title={editingDestination ? 'Sửa điểm đến' : 'Thêm điểm đến'}
				visible={isModalVisible}
				onCancel={() => setIsModalVisible(false)}
				onOk={() => form.submit()}
				destroyOnClose
			>
				<Form form={form} layout='vertical' onFinish={handleFinish}>
					<Form.Item name='name' label='Tên điểm đến' rules={[{ required: true, message: 'Vui lòng nhập tên điểm đến' }]}>
						<Input />
					</Form.Item>
					<Form.Item name='location' label='Địa điểm' rules={[{ required: true, message: 'Vui lòng nhập địa điểm' }]}>
						<Input />
					</Form.Item>
					<Form.Item name='imageUrl' label='URL hình ảnh' rules={[{ required: true, message: 'Vui lòng nhập URL hình ảnh' }]}>
						<Input />
					</Form.Item>
					<Form.Item name='type' label='Loại hình' rules={[{ required: true, message: 'Vui lòng chọn loại hình' }]}>
						<Select>
							<Option value='beach'>Biển</Option>
							<Option value='mountain'>Núi</Option>
							<Option value='city'>Thành phố</Option>
						</Select>
					</Form.Item>
					<Form.Item name='priceLevel' label='Mức giá (1-5)' initialValue={1}>
						<InputNumber min={1} max={5} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='rating' label='Rating (1-5)' rules={[{ required: true, message: 'Vui lòng nhập rating' }]}>
						<InputNumber min={1} max={5} step={0.1} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='visitDuration' label='Thời gian tham quan (phút)' rules={[{ required: true, message: 'Vui lòng nhập thời gian' }]}>
						<InputNumber min={0} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='foodCost' label='Chi phí ăn uống' rules={[{ required: true, message: 'Vui lòng nhập chi phí' }]}>
						<InputNumber min={0} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='accommodationCost' label='Chi phí lưu trú' rules={[{ required: true, message: 'Vui lòng nhập chi phí' }]}>
						<InputNumber min={0} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='transportCost' label='Chi phí di chuyển' rules={[{ required: true, message: 'Vui lòng nhập chi phí' }]}>
						<InputNumber min={0} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='description' label='Mô tả' rules={[{ required: true, message: 'Vui lòng nhập mô tả' }]}>
						<Input.TextArea rows={3} />
					</Form.Item>
				</Form>
			</Modal>
		</Card>
	);
};

export default ManageDestinations;
