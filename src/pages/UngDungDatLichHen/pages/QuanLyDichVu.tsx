import { Button, Form, Input, InputNumber, Modal, Table, Popconfirm } from "antd";
import { useState } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { DichVu } from "../types";

export default function QuanLyDichVu() {
  const [danhSachDichVu, setDanhSachDichVu] = useLocalStorage<DichVu[]>("dichVu", []);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  const them = (values: any) => {
    setDanhSachDichVu([
      ...danhSachDichVu,
      { id: crypto.randomUUID(), ...values }
    ]);
    setOpen(false);
    form.resetFields();
  };

  const xoa = (id: string) => {
    setDanhSachDichVu(danhSachDichVu.filter(d => d.id !== id));
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>Thêm</Button>

      <Table
        dataSource={danhSachDichVu}
        rowKey="id"
        columns={[
          { title: "Tên", dataIndex: "ten" },
          { title: "Giá", dataIndex: "gia" },
          { title: "Thời lượng", dataIndex: "thoiLuong" },
          {
            title: "Hành động",
            render: (_, record) => (
              <Popconfirm
                title="Bạn chắc chắn muốn xoá?"
                onConfirm={() => xoa(record.id)}
              >
                <Button danger>Xoá</Button>
              </Popconfirm>
            ),
          },
        ]}
      />

      <Modal
        visible={open}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} onFinish={them} layout="vertical">
          <Form.Item
            name="ten"
            label="Tên dịch vụ"
            rules={[{ required: true, message: "Vui lòng nhập tên dịch vụ" }]}
          >
            <Input placeholder="Nhập tên dịch vụ" />
          </Form.Item>

          <Form.Item
            name="gia"
            label="Giá (VNĐ)"
            rules={[{ required: true, message: "Vui lòng nhập giá" }]}
          >
            <InputNumber
              style={{ width: "100%" }}
              min={0}
              placeholder="Nhập giá"
            />
          </Form.Item>

          <Form.Item
            name="thoiLuong"
            label="Thời lượng (phút)"
            rules={[{ required: true, message: "Vui lòng nhập thời lượng" }]}
          >
            <InputNumber
              style={{ width: "100%" }}
              min={1}
              placeholder="Nhập thời gian thực hiện"
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}