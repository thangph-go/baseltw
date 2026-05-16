import React, { useEffect, useMemo, useState } from 'react';
import {
	Button,
	Card,
	Col,
	DatePicker,
	Form,
	Input,
	Modal,
	Popconfirm,
	Row,
	Select,
	Space,
	Statistic,
	Table,
	Tabs,
	Tag,
	Typography,
	message,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import moment, { type Moment } from 'moment';
import { DragDropContext, Draggable, Droppable, type DropResult } from 'react-beautiful-dnd';
import { PRIORITY_COLORS, PRIORITY_OPTIONS, STATUS_COLORS, STATUS_LABELS, STATUS_OPTIONS } from './constants';
import { getStoredTasks, saveStoredTasks } from './storage';
import type { Task, TaskPriority, TaskStatus } from './types';

const { TabPane } = Tabs;
const { Option } = Select;
const { Paragraph, Text, Title } = Typography;

type TaskFormValues = {
	title: string;
	description: string;
	deadline: Moment;
	priority: TaskPriority;
	tag: string;
	status: TaskStatus;
};

const isOverdue = (task: Task) => task.status !== 'done' && moment(task.deadline).endOf('day').isBefore(moment());

const TheoDoiCongViec: React.FC = () => {
	const [tasks, setTasks] = useState<Task[]>([]);
	const [keyword, setKeyword] = useState('');
	const [statusFilter, setStatusFilter] = useState<TaskStatus | undefined>();
	const [modalOpen, setModalOpen] = useState(false);
	const [editingTask, setEditingTask] = useState<Task | undefined>();
	const [form] = Form.useForm();

	useEffect(() => {
		setTasks(getStoredTasks());
	}, []);

	const updateTasks = (nextTasks: Task[]) => {
		setTasks(nextTasks);
		saveStoredTasks(nextTasks);
	};

	const taskStats = useMemo(
		() => ({
			total: tasks.length,
			done: tasks.filter((task) => task.status === 'done').length,
			overdue: tasks.filter(isOverdue).length,
		}),
		[tasks],
	);

	const filteredTasks = useMemo(
		() =>
			tasks.filter((task) => {
				const matchKeyword = task.title.toLowerCase().includes(keyword.trim().toLowerCase());
				const matchStatus = !statusFilter || task.status === statusFilter;
				return matchKeyword && matchStatus;
			}),
		[keyword, statusFilter, tasks],
	);

	const tasksByStatus = useMemo(
		() =>
			STATUS_OPTIONS.reduce<Record<TaskStatus, Task[]>>(
				(result, status) => ({
					...result,
					[status]: tasks.filter((task) => task.status === status),
				}),
				{ todo: [], doing: [], done: [] },
			),
		[tasks],
	);

	const openTaskModal = (record?: Task) => {
		setEditingTask(record);
		form.resetFields();
		form.setFieldsValue(
			record
				? { ...record, deadline: moment(record.deadline, 'YYYY-MM-DD') }
				: { status: 'todo', priority: 'Trung bình' },
		);
		setModalOpen(true);
	};

	const handleSaveTask = (values: TaskFormValues) => {
		const payload: Task = {
			id: editingTask?.id ?? `task-${Date.now()}`,
			title: values.title,
			description: values.description,
			deadline: values.deadline.format('YYYY-MM-DD'),
			priority: values.priority,
			tag: values.tag,
			status: values.status,
			createdAt: editingTask?.createdAt ?? moment().toISOString(),
		};

		const nextTasks = editingTask
			? tasks.map((task) => (task.id === editingTask.id ? payload : task))
			: [payload, ...tasks];

		updateTasks(nextTasks);
		setModalOpen(false);
		setEditingTask(undefined);
		form.resetFields();
		message.success(editingTask ? 'Đã cập nhật task' : 'Đã thêm task');
	};

	const handleDeleteTask = (id: string) => {
		updateTasks(tasks.filter((task) => task.id !== id));
		message.success('Đã xóa task');
	};

	const handleDragEnd = (result: DropResult) => {
		const { destination, draggableId, source } = result;
		if (!destination) return;
		if (destination.droppableId === source.droppableId && destination.index === source.index) return;

		const sourceStatus = source.droppableId as TaskStatus;
		const destinationStatus = destination.droppableId as TaskStatus;
		const sourceTasks = [...tasksByStatus[sourceStatus]];
		const [movedTask] = sourceTasks.splice(source.index, 1);
		if (!movedTask || movedTask.id !== draggableId) return;

		const destinationTasks = sourceStatus === destinationStatus ? sourceTasks : [...tasksByStatus[destinationStatus]];
		destinationTasks.splice(destination.index, 0, { ...movedTask, status: destinationStatus });

		const orderedIds = new Set([...sourceTasks, ...destinationTasks].map((task) => task.id));
		const untouchedTasks = tasks.filter((task) => !orderedIds.has(task.id) && task.id !== movedTask.id);
		const nextTasks = STATUS_OPTIONS.flatMap((status) => {
			if (status === sourceStatus) return sourceTasks;
			if (status === destinationStatus) return destinationTasks;
			return tasksByStatus[status];
		});

		updateTasks([...nextTasks, ...untouchedTasks.filter((task) => !nextTasks.some((item) => item.id === task.id))]);
	};

	const columns: ColumnsType<Task> = [
		{
			title: 'Tên task',
			dataIndex: 'title',
			render: (value: string, record) => (
				<Space direction='vertical' size={0}>
					<Text strong>{value}</Text>
					<Text type='secondary'>{record.description}</Text>
				</Space>
			),
		},
		{
			title: 'Deadline',
			dataIndex: 'deadline',
			sorter: (a, b) => moment(a.deadline).unix() - moment(b.deadline).unix(),
			render: (value: string, record) => (
				<Text type={isOverdue(record) ? 'danger' : undefined}>{moment(value).format('DD/MM/YYYY')}</Text>
			),
		},
		{
			title: 'Ưu tiên',
			dataIndex: 'priority',
			render: (value: TaskPriority) => <Tag color={PRIORITY_COLORS[value]}>{value}</Tag>,
		},
		{ title: 'Tag', dataIndex: 'tag', render: (value: string) => <Tag>{value}</Tag> },
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			render: (value: TaskStatus) => <Tag color={STATUS_COLORS[value]}>{STATUS_LABELS[value]}</Tag>,
		},
		{
			title: 'Thao tác',
			render: (_, record) => (
				<Space>
					<Button size='small' onClick={() => openTaskModal(record)}>
						Sửa
					</Button>
					<Popconfirm title='Xóa task này?' onConfirm={() => handleDeleteTask(record.id)}>
						<Button danger size='small'>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: 24 }}>
			<Space style={{ width: '100%', justifyContent: 'space-between', marginBottom: 12 }} align='center'>
				<Title level={3} style={{ marginBottom: 0 }}>
					Theo dõi công việc cá nhân
				</Title>
				<Button type='primary' onClick={() => openTaskModal()}>
					Thêm task
				</Button>
			</Space>

			<Tabs defaultActiveKey='dashboard'>
				<TabPane tab='Dashboard' key='dashboard'>
					<Row gutter={[16, 16]}>
						<Col xs={24} md={8}>
							<Card>
								<Statistic title='Tổng số task' value={taskStats.total} />
							</Card>
						</Col>
						<Col xs={24} md={8}>
							<Card>
								<Statistic title='Task hoàn thành' value={taskStats.done} valueStyle={{ color: '#3f8600' }} />
							</Card>
						</Col>
						<Col xs={24} md={8}>
							<Card>
								<Statistic title='Task quá hạn' value={taskStats.overdue} valueStyle={{ color: '#cf1322' }} />
							</Card>
						</Col>
					</Row>
				</TabPane>

				<TabPane tab='Kanban Board' key='kanban'>
					<DragDropContext onDragEnd={handleDragEnd}>
						<Row gutter={[16, 16]}>
							{STATUS_OPTIONS.map((status) => (
								<Col xs={24} lg={8} key={status}>
									<Card
										title={
											<Space>
												<Tag color={STATUS_COLORS[status]}>{STATUS_LABELS[status]}</Tag>
												<Text type='secondary'>{tasksByStatus[status].length}</Text>
											</Space>
										}
										bodyStyle={{ minHeight: 420, background: '#fafafa' }}
									>
										<Droppable droppableId={status}>
											{(provided) => (
												<div ref={provided.innerRef} {...provided.droppableProps} style={{ minHeight: 360 }}>
													{tasksByStatus[status].map((task, index) => (
														<Draggable draggableId={task.id} index={index} key={task.id}>
															{(dragProvided, snapshot) => (
																<Card
																	size='small'
																	ref={dragProvided.innerRef}
																	{...dragProvided.draggableProps}
																	{...dragProvided.dragHandleProps}
																	style={{
																		marginBottom: 12,
																		boxShadow: snapshot.isDragging ? '0 6px 16px rgba(0,0,0,0.16)' : undefined,
																		...dragProvided.draggableProps.style,
																	}}
																>
																	<Space direction='vertical' size={8} style={{ width: '100%' }}>
																		<Space style={{ width: '100%', justifyContent: 'space-between' }}>
																			<Text strong>{task.title}</Text>
																			<Tag color={PRIORITY_COLORS[task.priority]}>{task.priority}</Tag>
																		</Space>
																		<Paragraph ellipsis={{ rows: 2 }} style={{ marginBottom: 0 }}>
																			{task.description}
																		</Paragraph>
																		<Space wrap>
																			<Tag>{task.tag}</Tag>
																			<Text type={isOverdue(task) ? 'danger' : 'secondary'}>
																				{moment(task.deadline).format('DD/MM/YYYY')}
																			</Text>
																		</Space>
																	</Space>
																</Card>
															)}
														</Draggable>
													))}
													{provided.placeholder}
												</div>
											)}
										</Droppable>
									</Card>
								</Col>
							))}
						</Row>
					</DragDropContext>
				</TabPane>

				<TabPane tab='Danh sách task' key='list'>
					<Card>
						<Space style={{ marginBottom: 16, flexWrap: 'wrap' }}>
							<Input.Search
								allowClear
								placeholder='Tìm kiếm theo tên task'
								style={{ width: 280 }}
								onChange={(event) => setKeyword(event.target.value)}
							/>
							<Select
								allowClear
								placeholder='Lọc theo trạng thái'
								style={{ width: 200 }}
								onChange={(value: TaskStatus | undefined) => setStatusFilter(value)}
							>
								{STATUS_OPTIONS.map((status) => (
									<Option key={status} value={status}>
										{STATUS_LABELS[status]}
									</Option>
								))}
							</Select>
						</Space>
						<Table rowKey='id' columns={columns} dataSource={filteredTasks} pagination={{ pageSize: 8 }} />
					</Card>
				</TabPane>
			</Tabs>

			<Modal
				title={editingTask ? 'Chỉnh sửa task' : 'Thêm task'}
				visible={modalOpen}
				onCancel={() => setModalOpen(false)}
				onOk={() => form.submit()}
				destroyOnClose
			>
				<Form form={form} layout='vertical' onFinish={handleSaveTask}>
					<Form.Item name='title' label='Tên task' rules={[{ required: true, message: 'Vui lòng nhập tên task' }]}>
						<Input />
					</Form.Item>
					<Form.Item name='description' label='Mô tả' rules={[{ required: true, message: 'Vui lòng nhập mô tả' }]}>
						<Input.TextArea rows={3} />
					</Form.Item>
					<Form.Item name='deadline' label='Deadline' rules={[{ required: true, message: 'Vui lòng chọn deadline' }]}>
						<DatePicker style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='priority' label='Mức độ ưu tiên' rules={[{ required: true, message: 'Vui lòng chọn ưu tiên' }]}>
						<Select>
							{PRIORITY_OPTIONS.map((priority) => (
								<Option key={priority} value={priority}>
									{priority}
								</Option>
							))}
						</Select>
					</Form.Item>
					<Form.Item name='tag' label='Tag' rules={[{ required: true, message: 'Vui lòng nhập tag' }]}>
						<Input />
					</Form.Item>
					<Form.Item name='status' label='Trạng thái' rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}>
						<Select>
							{STATUS_OPTIONS.map((status) => (
								<Option key={status} value={status}>
									{STATUS_LABELS[status]}
								</Option>
							))}
						</Select>
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default TheoDoiCongViec;
