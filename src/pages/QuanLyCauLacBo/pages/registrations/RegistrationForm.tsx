import React, { useEffect } from 'react';
import {
  Modal, Form, Input, Select, message,
} from 'antd';
import { Registration, Club } from '../../types';
import { registrationService } from '../../services/registrationService';

interface Props {
  visible: boolean;
  registration: Registration | null;
  clubs: Club[];
  onClose: () => void;
  onSuccess: () => void;
}

const GENDER_OPTIONS = [
  { label: 'Nam', value: 'Male' },
  { label: 'Nữ', value: 'Female' },
  { label: 'Khác', value: 'Other' },
];

const RegistrationForm: React.FC<Props> = ({
  visible, registration, clubs, onClose, onSuccess,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      if (registration) {
        form.setFieldsValue(registration);
      } else {
        form.resetFields();
      }
    }
  }, [visible, registration, form]);

  const handleSubmit = () => {
    form.validateFields().then(values => {
      if (registration) {
        registrationService.update(registration.id, values);
        message.success('Cập nhật đơn đăng ký thành công');
      } else {
        registrationService.create(values);
        message.success('Thêm đơn đăng ký thành công');
      }
      onSuccess();
    });
  };

  return (
    <Modal
      title={registration ? 'Chỉnh sửa đơn đăng ký' : 'Thêm đơn đăng ký mới'}
      visible={visible}
      onCancel={onClose}
      onOk={handleSubmit}
      okText={registration ? 'Cập nhật' : 'Tạo mới'}
      cancelText="Hủy"
      width={640}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="fullName"
          label="Họ tên"
          rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}
        >
          <Input placeholder="Nguyễn Văn A" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Vui lòng nhập email' },
            { type: 'email', message: 'Email không hợp lệ' },
          ]}
        >
          <Input placeholder="example@email.com" />
        </Form.Item>

        <Form.Item
          name="phone"
          label="Số điện thoại"
          rules={[
            { required: true, message: 'Vui lòng nhập số điện thoại' },
            { pattern: /^[0-9]{9,11}$/, message: 'Số điện thoại không hợp lệ' },
          ]}
        >
          <Input placeholder="0901234567" />
        </Form.Item>

        <Form.Item
          name="gender"
          label="Giới tính"
          rules={[{ required: true, message: 'Vui lòng chọn giới tính' }]}
        >
          <Select placeholder="Chọn giới tính" options={GENDER_OPTIONS} />
        </Form.Item>

        <Form.Item
          name="address"
          label="Địa chỉ"
          rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}
        >
          <Input placeholder="Số nhà, đường, quận, thành phố..." />
        </Form.Item>

        <Form.Item
          name="skills"
          label="Sở trường"
          rules={[{ required: true, message: 'Vui lòng nhập sở trường' }]}
        >
          <Input.TextArea
            rows={2}
            placeholder="VD: Lập trình, thiết kế đồ họa, âm nhạc..."
          />
        </Form.Item>

        <Form.Item
          name="clubId"
          label="Câu lạc bộ"
          rules={[{ required: true, message: 'Vui lòng chọn câu lạc bộ' }]}
        >
          <Select placeholder="Chọn câu lạc bộ">
            {clubs.map(c => (
              <Select.Option key={c.id} value={c.id}>
                {c.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="reason"
          label="Lý do đăng ký"
          rules={[{ required: true, message: 'Vui lòng nhập lý do đăng ký' }]}
        >
          <Input.TextArea
            rows={3}
            placeholder="Lý do bạn muốn tham gia câu lạc bộ này..."
          />
        </Form.Item>

        {/* Chỉ hiển thị khi chỉnh sửa */}
        {registration && (
          <Form.Item name="rejectNote" label="Ghi chú (lý do từ chối)">
            <Input.TextArea rows={2} placeholder="Ghi chú nếu có..." />
          </Form.Item>
        )}
      </Form>
    </Modal>
  );
};

export default RegistrationForm;