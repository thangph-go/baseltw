import {
  Card,
  Table,
  Button,
  Form,
  Input,
  Select,
  DatePicker,
  InputNumber,
  Modal,
} from "antd";
import dayjs from "dayjs";
import { useState } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Subject } from "@/services/TienDoHocTap";

export interface StudySessionType {
  id: string;
  subjectId: string;
  date: string;
  duration: number;
  content: string;
  completed: boolean;
}

const StudySession = () => {
  const [sessions, setSessions] = useLocalStorage<StudySessionType[]>("sessions", []);
  const [subjects] = useLocalStorage<Subject[]>("subjects", []);

  const [open, setOpen] = useState(false);
  const [editingSession, setEditingSession] =
    useState<StudySessionType | null>(null);

  const [form] = Form.useForm();

    const handleSubmit = (values: any) => {
    const formattedSession: StudySessionType = {
        id: editingSession
        ? editingSession.id
        : Date.now().toString(),
        subjectId: values.subjectId,
        date: values.date.format("YYYY-MM-DD"),
        duration: values.duration,
        content: values.content,
        completed: editingSession
        ? editingSession.completed
        : false,
    };

    if (editingSession) {
        const updated = sessions.map((s) =>
            s.id === editingSession.id ? formattedSession : s
        );
        setSessions(updated);
    } else {
        setSessions([...sessions, formattedSession]);
    }

    setOpen(false);
    setEditingSession(null);
    form.resetFields();
    };

    const handleDelete = (id: string) => {
        setSessions(sessions.filter((s) => s.id !== id));
    };

    const handleEdit = (record: StudySessionType) => {
        setEditingSession(record);

        form.setFieldsValue({
            subjectId: record.subjectId,
            date: dayjs(record.date),
            duration: record.duration,
            content: record.content,
        });

        setOpen(true);
    };

    const toggleComplete = (id: string) => {
    const updated = sessions.map((s) =>
        s.id === id
        ? { ...s, completed: !s.completed }
        : s
    );

    setSessions(updated);
    };

  return (
    <Card
      title="Lịch học"
      extra={
        <Button
          type="primary"
          onClick={() => {
            setEditingSession(null);
            form.resetFields();
            setOpen(true);
          }}
        >
          Thêm lịch
        </Button>
      }
    >
      <Table
        rowKey="id"
        dataSource={sessions}
        columns={[
          {
            title: "Môn",
            render: (_, record: StudySessionType) =>
              subjects.find((s) => s.id === record.subjectId)?.name,
          },
          {
            title: "Ngày",
            dataIndex: "date",
          },
          {
            title: "Thời lượng (phút)",
            dataIndex: "duration",
          },
          {
            title: "Nội dung",
            dataIndex: "content",
          },
          {
        title: "Trạng thái",
        render: (_, record: StudySessionType) =>
            record.completed ? "Đã hoàn thành" : "Chưa hoàn thành",
        },
        {
        title: "Hành động",
        render: (_, record: StudySessionType) => (
            <>
            <Button
                style={{ marginRight: 8 }}
                onClick={() => handleEdit(record)}
            >
                Sửa
            </Button>

            <Button
                type={record.completed ? "default" : "primary"}
                style={{ marginRight: 8 }}
                onClick={() => toggleComplete(record.id)}
            >
                {record.completed
                ? "Bỏ hoàn thành"
                : "Hoàn thành"}
            </Button>

            <Button
                danger
                onClick={() => handleDelete(record.id)}
            >
                Xóa
            </Button>
            </>
        ),
        },
        ]}
      />

      <Modal
        visible={open}
        title={editingSession ? "Sửa lịch học" : "Thêm lịch học"}
        onCancel={() => {
          setOpen(false);
          setEditingSession(null);
          form.resetFields();
        }}
        footer={null}
      >
        <Form
          form={form}
          onFinish={handleSubmit}
          layout="vertical"
        >
          <Form.Item
            name="subjectId"
            label="Môn học"
            rules={[{ required: true }]}
          >
            <Select>
              {subjects.map((s) => (
                <Select.Option
                  key={s.id}
                  value={s.id}
                >
                  {s.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="date"
            label="Ngày học"
            rules={[{ required: true }]}
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            name="duration"
            label="Thời lượng (phút)"
            rules={[{ required: true }]}
          >
            <InputNumber
              min={1}
              style={{ width: "100%" }}
            />
          </Form.Item>

          <Form.Item
            name="content"
            label="Nội dung"
          >
            <Input />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
          >
            {editingSession ? "Cập nhật" : "Lưu"}
          </Button>
        </Form>
      </Modal>
    </Card>
  );
};

export default StudySession;