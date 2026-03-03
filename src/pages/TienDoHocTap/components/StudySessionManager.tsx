import { StudySession, Subject } from "@/services/TienDoHocTap";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import dayjs from "dayjs";
import { useState } from "react";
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

interface Props {
  subjects: Subject[];
}

const StudySessionManager = () => {
    const [sessions, setSessions] = useLocalStorage<any[]>("sessions", []);
    const [subjects] = useLocalStorage<any[]>("subjects", []);
    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();

    const addSession = (values: any) => {
            const newSession = {
            id: Date.now().toString(),
            ...values,
            date: values.date.format("YYYY-MM-DD"),
            };

            setSessions([...sessions, newSession]);
            setOpen(false);
            form.resetFields();
    };

  return (
    <Card
      title="Lịch học"
      extra={<Button type="primary" onClick={() => setOpen(true)}>Thêm lịch</Button>}
    >
      <Table
        rowKey="id"
        dataSource={sessions}
        columns={[
          { title: "Môn", dataIndex: "subjectId" },
          { title: "Ngày", dataIndex: "date" },
          { title: "Thời lượng (phút)", dataIndex: "duration" },
          { title: "Nội dung", dataIndex: "content" },
        ]}
      />

      <Modal visible={open} onCancel={() => setOpen(false)} footer={null}>
        <Form form={form} onFinish={addSession} layout="vertical">
          <Form.Item name="subjectId" label="Môn" rules={[{ required: true }]}>
            <Select>
              {subjects.map(s => (
                <Select.Option key={s.id} value={s.name}>
                  {s.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="date" label="Ngày" rules={[{ required: true }]}>
            <DatePicker />
          </Form.Item>

          <Form.Item name="duration" label="Thời lượng">
            <InputNumber min={1} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="content" label="Nội dung">
            <Input />
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            Lưu
          </Button>
        </Form>
      </Modal>
    </Card>
  );
}

export default StudySessionManager;