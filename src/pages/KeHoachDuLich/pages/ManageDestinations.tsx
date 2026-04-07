import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Select, Popconfirm } from 'antd';
import { getDestinations, saveDestinations } from '../utils/localStorage';
import type { Destination } from '../types';

const { Option } = Select;

const ManageDestinations: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    setDestinations(getDestinations());
  }, []);

  const handleDelete = (id: string) => {
    const newData = destinations.filter(item => item.id !== id);
    setDestinations(newData);
    saveDestinations(newData);
  };

  const handleFinish = (values: any) => {
    const newDest: Destination = {
      id: values.id || Date.now().toString(),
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
      }
    };

    const isUpdate = destinations.some(d => d.id === newDest.id);
    const newData = isUpdate
      ? destinations.map(d => d.id === newDest.id ? newDest : d)
      : [...destinations, newDest];

    setDestinations(newData);
    saveDestinations(newData);
    setIsModalVisible(false);
    form.resetFields();
  };

  const columns = [
    { title: 'Tên', dataIndex: 'name', key: 'name' },
    { title: 'Địa điểm', dataIndex: 'location', key: 'location' },
    { title: 'Loại hình', dataIndex: 'type', key: 'type' },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: Destination) => (
        <Popconfirm title="Chắc chắn xóa?" onConfirm={() => handleDelete(record.id)}>
          <Button danger type="link">Xóa</Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <div>
      <Button type="primary" onClick={() => setIsModalVisible(true)} style={{ marginBottom: 16 }}>
        Thêm điểm đến
      </Button>
      <Table dataSource={destinations} columns={columns} rowKey="id" />

      <Modal 
          title="Thêm/Sửa điểm đến" 
          visible={isModalVisible} 
          onCancel={() => setIsModalVisible(false)} 
          onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item name="name" label="Tên điểm đến" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="location" label="Địa điểm" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="imageUrl" label="URL Hình ảnh" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="type" label="Loại hình" rules={[{ required: true }]}>
            <Select>
              <Option value="beach">Biển</Option>
              <Option value="mountain">Núi</Option>
              <Option value="city">Thành phố</Option>
            </Select>
          </Form.Item>
          <Form.Item name="rating" label="Rating (1-5)"><InputNumber min={1} max={5} step={0.1} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="visitDuration" label="Thời gian tham quan (phút)"><InputNumber min={0} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="foodCost" label="Phí ăn uống"><InputNumber min={0} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="accommodationCost" label="Phí lưu trú"><InputNumber min={0} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="transportCost" label="Phí di chuyển"><InputNumber min={0} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="description" label="Mô tả"><Input.TextArea /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ManageDestinations;