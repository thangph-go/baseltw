import { Subject } from "@/services/TienDoHocTap";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  Modal,
  Table,
  Space,
} from "antd";

const SubjectManager = () => {
    const [subjects, setSubjects] =
        useLocalStorage<Subject[]>("subjects", []);
    const [open, setOpen] = useState(false);
    const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
    const [form] = Form.useForm();

    const handleSubmit = (values: { name: string }) => {
        if (editingSubject) {
            const updated = subjects.map((s) =>
                s.id === editingSubject.id ? { ...s, name: values.name } : s
            );

            setSubjects(updated);
        } else {
            const newSubject: Subject = {
                id: Date.now().toString(),
                name: values.name,
            };

            setSubjects([...subjects, newSubject]);
        }

        setOpen(false);
        setEditingSubject(null);
        form.resetFields();
    };

    const handleDelete = (id: string) => {
        setSubjects(subjects.filter((s) => s.id !== id));
    };

    const handleEdit = (record: Subject) => {
        setEditingSubject(record);
        form.setFieldsValue({ name: record.name });
        setOpen(true);
    };

  return (
    <Card
      title="Danh sách môn học"
      extra={
        <Button
          type="primary"
          onClick={() => {
            setEditingSubject(null);
            form.resetFields();
            setOpen(true);
          }}
        >
          Thêm môn
        </Button>
      }
    >
      <Table
        rowKey="id"
        dataSource={subjects}
        columns={[
          {
            title: "Tên môn",
            dataIndex: "name",
          },
          {
            title: "Hành động",
            render: (_, record: Subject) => (
              <Space>
                <Button onClick={() => handleEdit(record)}>
                  Sửa
                </Button>
                <Button
                  danger
                  onClick={() => handleDelete(record.id)}
                >
                  Xóa
                </Button>
              </Space>
            ),
          },
        ]}
      />

      <Modal
        visible={open}
        title={editingSubject ? "Sửa môn học" : "Thêm môn học"}
        onCancel={() => {
          setOpen(false);
          setEditingSubject(null);
          form.resetFields();
        }}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="name"
            label="Tên môn"
            rules={[{ required: true, message: "Nhập tên môn" }]}
          >
            <Input />
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            {editingSubject ? "Cập nhật" : "Thêm mới"}
          </Button>
        </Form>
      </Modal>
    </Card>
  );
};

export default SubjectManager;