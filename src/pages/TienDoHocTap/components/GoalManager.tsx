import { Subject } from "@/services/TienDoHocTap";
import { StudySessionType } from "./StudySession";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useState } from "react";
import {
  Card,
  Button,
  Modal,
  Form,
  Select,
  InputNumber,
  DatePicker,
  Table,
  Progress,
  Popconfirm,
} from "antd";

interface Goal {
  id: string;
  type: "subject" | "monthly";
  subjectId?: string;
  month?: string;
  targetDuration?: number;
  createdAt: string;
}

const GoalManager = () => {
    const [goals, setGoals] =
        useLocalStorage<Goal[]>("goals", []);
    const [sessions] =
        useLocalStorage<StudySessionType[]>("sessions", []);
    const [subjects] =
        useLocalStorage<Subject[]>("subjects", []);

    const [open, setOpen] = useState(false);
    const [goalType, setGoalType] =
        useState<"subject" | "monthly">("subject");

    const [form] = Form.useForm();

    const handleAdd = (values: any) => {
        const newGoal: Goal = {
            id: Date.now().toString(),
            type: values.type,
            subjectId: values.subjectId,
            month: values.month?.format("YYYY-MM"),
            targetDuration: values.targetDuration,
            createdAt: new Date().toISOString(),
        };

        setGoals([...goals, newGoal]);
        setOpen(false);
        form.resetFields();
    };

    const calculateProgress = (goal: Goal): number => {
        if (goal.type === "subject") {
            const allSessions = sessions.filter(
                (s) => s.subjectId === goal.subjectId
            );

            if (allSessions.length === 0) return 0;

            const completedSessions = allSessions.filter(
                (s) => s.completed
            );

            return (
                (completedSessions.length /
                allSessions.length) *
                100
            );
        }

        if (goal.type === "monthly") {
            const monthlySessions = sessions.filter(
                (s) =>
                s.completed &&
                s.date.startsWith(goal.month || "")
            );

            const total = monthlySessions.reduce(
                (sum, s) => sum + s.duration,
                0
            );

            if (!goal.targetDuration) return 0;

            const percent =
                (total / goal.targetDuration) * 100;

            return percent > 100 ? 100 : percent;
            }

        return 0;
    };

    const handleDelete = (id: string) => {
        const updated = goals.filter(
            (g) => g.id !== id
        );

        setGoals(updated);
    };

  return (
    <Card
      title="Mục tiêu học tập"
      extra={
        <Button
          type="primary"
          onClick={() => setOpen(true)}
        >
          Thêm mục tiêu
        </Button>
      }
    >
      <Table
        rowKey="id"
        dataSource={goals}
        columns={[
          {
            title: "Loại",
            render: (_, record: Goal) =>
              record.type === "subject"
                ? "Theo môn"
                : "Theo tháng",
          },
          {
            title: "Chi tiết",
            render: (_, record: Goal) => {
              if (record.type === "subject") {
                return (
                  subjects.find(
                    (s) =>
                      s.id === record.subjectId
                  )?.name || "-"
                );
              }

              return `Tháng ${record.month} - ${record.targetDuration} phút`;
            },
          },
          {
            title: "Tiến độ",
            render: (_, record: Goal) => {
              const percent =
                calculateProgress(record);

              return (
                <Progress
                  percent={Math.round(percent)}
                  status={
                    percent >= 100
                      ? "success"
                      : "active"
                  }
                />
              );
            },
          },
          {
            title: "Hành động",
            render: (_, record: Goal) => (
                <Popconfirm
                title="Bạn có chắc muốn xóa mục tiêu này?"
                onConfirm={() => handleDelete(record.id)}
                okText="Xóa"
                cancelText="Hủy"
                >
                <Button danger>
                    Xóa
                </Button>
                </Popconfirm>
            ),
          },
        ]}
      />

      <Modal
        visible={open} 
        title="Thêm mục tiêu"
        onCancel={() => setOpen(false)}
        footer={null}
      >
        <Form
          layout="vertical"
          form={form}
          onFinish={handleAdd}
        >
          <Form.Item
            name="type"
            label="Loại mục tiêu"
            rules={[{ required: true }]}
          >
            <Select
              onChange={(value) =>
                setGoalType(value)
              }
            >
              <Select.Option value="subject">
                Theo môn học
              </Select.Option>
              <Select.Option value="monthly">
                Theo tháng
              </Select.Option>
            </Select>
          </Form.Item>

          {goalType === "subject" && (
            <Form.Item
              name="subjectId"
              label="Chọn môn"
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
          )}

          {goalType === "monthly" && (
            <>
              <Form.Item
                name="month"
                label="Chọn tháng"
                rules={[{ required: true }]}
              >
                <DatePicker picker="month" />
              </Form.Item>

              <Form.Item
                name="targetDuration"
                label="Tổng phút cần đạt"
                rules={[{ required: true }]}
              >
                <InputNumber
                  min={1}
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </>
          )}

          <Button
            type="primary"
            htmlType="submit"
            block
          >
            Lưu
          </Button>
        </Form>
      </Modal>
    </Card>
  );
};

export default GoalManager;