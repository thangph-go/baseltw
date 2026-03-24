import React from 'react';
import { Table, Form, Input, Select, Button } from 'antd';
import { FieldType, FieldConfig } from '../types';
import { generateId } from '../utils/helpers';

interface Props {
  fieldConfigs: FieldConfig[];
  setFieldConfigs: React.Dispatch<React.SetStateAction<FieldConfig[]>>;
}

const ConfigPage: React.FC<Props> = ({ fieldConfigs, setFieldConfigs }) => {
  const [form] = Form.useForm();

  const onFinish = (values: { name: string; type: FieldType }) => {
    const newConfig = {
      id: generateId(),
      name: values.name,
      type: values.type,
    };
    setFieldConfigs([...fieldConfigs, newConfig]);
    form.resetFields();
  };

  const columns = [
    { title: 'Tên trường', dataIndex: 'name', key: 'name' },
    { title: 'Kiểu dữ liệu', dataIndex: 'type', key: 'type' },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: FieldConfig) => (
        <Button danger onClick={() => setFieldConfigs(fieldConfigs.filter(f => f.id !== record.id))}>
          Xóa
        </Button>
      ),
    },
  ];

  return (
    <div>
      <Form form={form} layout="inline" onFinish={onFinish} style={{ marginBottom: 20 }}>
        <Form.Item name="name" rules={[{ required: true }]}>
          <Input placeholder="Tên trường thông tin" />
        </Form.Item>
        <Form.Item name="type" rules={[{ required: true }]}>
          <Select placeholder="Kiểu dữ liệu" style={{ width: 150 }}>
            <Select.Option value="string">String</Select.Option>
            <Select.Option value="number">Number</Select.Option>
            <Select.Option value="date">Date</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">Thêm trường</Button>
        </Form.Item>
      </Form>
      <Table dataSource={fieldConfigs} columns={columns} rowKey="id" />
    </div>
  );
};

export default ConfigPage;