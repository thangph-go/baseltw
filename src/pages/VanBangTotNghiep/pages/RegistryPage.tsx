import React from 'react';
import { Form, Input, InputNumber, Button, Table } from 'antd';
import { Registry } from '../types';
import { generateId } from '../utils/helpers';

interface Props {
  registries: Registry[];
  setRegistries: React.Dispatch<React.SetStateAction<Registry[]>>;
}

const RegistryPage: React.FC<Props> = ({ registries, setRegistries }) => {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    const newRegistry = {
      id: generateId(),
      name: values.name,
      year: values.year,
    };
    setRegistries([...registries, newRegistry]);
    form.resetFields();
  };

  const columns = [
    { title: 'Tên Sổ', dataIndex: 'name', key: 'name' },
    { title: 'Năm áp dụng', dataIndex: 'year', key: 'year' },
  ];

  return (
    <div>
      <Form form={form} layout="inline" onFinish={onFinish} style={{ marginBottom: 20 }}>
        <Form.Item name="name" rules={[{ required: true, message: 'Vui lòng nhập tên sổ' }]}>
          <Input placeholder="Tên sổ (VD: Sổ gốc 2026)" />
        </Form.Item>
        <Form.Item name="year" rules={[{ required: true, message: 'Vui lòng nhập năm' }]}>
          <InputNumber placeholder="Năm áp dụng" style={{ width: 150 }} />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">Thêm Sổ</Button>
        </Form.Item>
      </Form>
      <Table 
        dataSource={registries} 
        rowKey="id" 
        columns={columns} 
      />
    </div>
  );
};

export default RegistryPage;