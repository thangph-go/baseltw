import React, { useEffect } from 'react';
import { Modal, Form, Input, DatePicker, Switch } from 'antd';
import dayjs from 'dayjs';
import { Club } from '../../types';
import { clubService } from '../../services/clubService';

interface Props {
  visible: boolean;
  club: Club | null;
  onClose: () => void;
  onSuccess: () => void;
}

const ClubForm: React.FC<Props> = ({ visible, club, onClose, onSuccess }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (club) {
      form.setFieldsValue({
        ...club,
        foundedDate: dayjs(club.foundedDate),
      });
    } else {
      form.resetFields();
    }
  }, [club, form, visible]);

  const handleSubmit = () => {
    form.validateFields().then(values => {
      const data = {
        ...values,
        foundedDate: values.foundedDate.toISOString(),
        isActive: values.isActive ?? true,
        avatar: values.avatar || '',
      };
      if (club) {
        clubService.update(club.id, data);
      } else {
        clubService.create(data);
      }
      onSuccess();
    });
  };

  return (
    <Modal
      title={club ? 'Chỉnh sửa CLB' : 'Thêm CLB mới'}
      visible={visible}
      onCancel={onClose}
      onOk={handleSubmit}
      okText={club ? 'Cập nhật' : 'Tạo mới'}
      width={700}
    >
      <Form form={form} layout="vertical">
        <Form.Item name="avatar" label="URL ảnh đại diện">
          <Input placeholder="https://..." />
        </Form.Item>
        <Form.Item name="name" label="Tên CLB" rules={[{ required: true, message: 'Vui lòng nhập tên CLB' }]}>
          <Input />
        </Form.Item>
        <Form.Item name="foundedDate" label="Ngày thành lập" rules={[{ required: true, message: 'Vui lòng chọn ngày thành lập' }]}>
          <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item name="president" label="Chủ nhiệm CLB" rules={[{ required: true, message: 'Vui lòng nhập tên chủ nhiệm' }]}>
          <Input />
        </Form.Item>

        {/* ✅ Sửa lỗi lồng Form.Item 2 lần, dùng TextArea thay ReactQuill */}
        <Form.Item name="description" label="Mô tả (HTML)">
          <Input.TextArea
            rows={4}
            placeholder="Nhập mô tả, hỗ trợ HTML. VD: <b>CLB lập trình</b>"
          />
        </Form.Item>

        <Form.Item name="isActive" label="Hoạt động" valuePropName="checked" initialValue={true}>
          <Switch checkedChildren="Có" unCheckedChildren="Không" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ClubForm;