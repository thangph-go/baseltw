import React, { useState } from 'react';
import { Form, Input, Button, Select, DatePicker, InputNumber, Modal, Table, message } from 'antd';
import { Diploma, Decision, FieldConfig } from '../types';
import { generateId } from '../utils/helpers';

interface Props {
  diplomas: Diploma[];
  setDiplomas: React.Dispatch<React.SetStateAction<Diploma[]>>;
  decisions: Decision[];
  fieldConfigs: FieldConfig[];
}

const DiplomaPage: React.FC<Props> = ({ diplomas, setDiplomas, decisions, fieldConfigs }) => {
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDecisionChange = (decisionId: string) => {
    const decision = decisions.find(d => d.id === decisionId);
    if (decision) {
      const relatedDiplomas = diplomas.filter(dip => dip.registryId === decision.registryId);
      const currentMax = relatedDiplomas.reduce((max, dip) => Math.max(max, dip.soVaoSo), 0);
      form.setFieldsValue({ soVaoSo: currentMax + 1 });
    }
  };

  const onFinish = (values: any) => {

    const isDuplicateSoHieu = diplomas.some(dip => dip.soHieu === values.soHieu);
    const isDuplicateMSV = diplomas.some(dip => dip.studentId === values.studentId);

    if (isDuplicateSoHieu) {
      message.error(`Lỗi: Số hiệu văn bằng "${values.soHieu}" đã tồn tại trong hệ thống!`);
      return;
    }

    if (isDuplicateMSV) {
      message.error(`Lỗi: Mã sinh viên "${values.studentId}" đã được cấp bằng trước đó!`);
      return;
    }

    const decision = decisions.find(d => d.id === values.decisionId);
    if (!decision) return;

    const dynamicData: Record<string, any> = {};
    fieldConfigs.forEach(field => {
      dynamicData[field.id] = values[`dynamic_${field.id}`];
    });

    const newDiploma = {
      id: generateId(),
      decisionId: values.decisionId,
      registryId: decision.registryId,
      soVaoSo: values.soVaoSo,
      soHieu: values.soHieu,
      studentId: values.studentId,
      fullName: values.fullName,
      dob: values.dob.format('DD/MM/YYYY'),
      dynamicData,
    };

    setDiplomas([...diplomas, newDiploma]);
    message.success('Thêm văn bằng thành công!');
    setIsModalOpen(false);
    form.resetFields();
  };

  const renderDynamicField = (field: FieldConfig) => {
    switch (field.type) {
      case 'number':
        return <InputNumber style={{ width: '100%' }} />;
      case 'date':
        return <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />;
      default:
        return <Input />;
    }
  };

  const columns = [
    { title: 'Số vào sổ', dataIndex: 'soVaoSo', key: 'soVaoSo' },
    { title: 'Số hiệu', dataIndex: 'soHieu', key: 'soHieu' },
    { title: 'MSV', dataIndex: 'studentId', key: 'studentId' },
    { title: 'Họ tên', dataIndex: 'fullName', key: 'fullName' },
  ];

  return (
    <div>
      <Button type="primary" onClick={() => setIsModalOpen(true)} style={{ marginBottom: 20 }}>
        Thêm Văn Bằng
      </Button>
      <Table dataSource={diplomas} columns={columns} rowKey="id" />

      <Modal 
        title="Thêm Văn Bằng Mới" 
        visible={isModalOpen} 
        onCancel={() => setIsModalOpen(false)} 
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="decisionId" label="Quyết định tốt nghiệp" rules={[{ required: true, message: 'Vui lòng chọn quyết định' }]}>
            <Select onChange={handleDecisionChange}>
              {decisions.map(d => (
                <Select.Option key={d.id} value={d.id}>{d.decisionNumber}</Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="soVaoSo" label="Số vào sổ">
            <InputNumber disabled style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="soHieu" label="Số hiệu văn bằng" rules={[{ required: true, message: 'Vui lòng nhập số hiệu' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="studentId" label="Mã sinh viên" rules={[{ required: true, message: 'Vui lòng nhập MSV' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="fullName" label="Họ tên" rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="dob" label="Ngày sinh" rules={[{ required: true, message: 'Vui lòng chọn ngày sinh' }]}>
            <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
          </Form.Item>

          {fieldConfigs.map(field => (
            <Form.Item key={field.id} name={`dynamic_${field.id}`} label={field.name}>
              {renderDynamicField(field)}
            </Form.Item>
          ))}

          <Form.Item>
            <Button type="primary" htmlType="submit" block>Lưu Văn Bằng</Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default DiplomaPage;