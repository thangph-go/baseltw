import {
  Button,
  Form,
  Input,
  InputNumber,
  Modal,
  Table,
  Select,
  TimePicker,
  Space,
  Popconfirm,
  Tag,
} from "antd";
import { useState } from "react";
import dayjs from "dayjs";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { NhanVien, LichLamViec } from "../types";

export default function QuanLyNhanVien() {
  const [danhSachNhanVien, setDanhSachNhanVien] =
    useLocalStorage<NhanVien[]>("nhanVien", []);
  const [danhSachLichLamViec, setDanhSachLichLamViec] =
    useLocalStorage<LichLamViec[]>("lichLamViec", []);

  const [open, setOpen] = useState(false);
  const [openLich, setOpenLich] = useState(false);

  const [editing, setEditing] = useState<NhanVien | null>(null);
  const [editingLich, setEditingLich] = useState<LichLamViec | null>(null);

  const [form] = Form.useForm();
  const [formLich] = Form.useForm();

  const themHoacSua = (values: any) => {
    if (editing) {
      setDanhSachNhanVien(
        danhSachNhanVien.map((n) =>
          n.id === editing.id ? { ...n, ...values } : n
        )
      );
    } else {
      setDanhSachNhanVien([
        ...danhSachNhanVien,
        { id: crypto.randomUUID(), ...values },
      ]);
    }

    setOpen(false);
    setEditing(null);
    form.resetFields();
  };

  const sua = (nv: NhanVien) => {
    setEditing(nv);
    form.setFieldsValue(nv);
    setOpen(true);
  };

  const xoa = (id: string) => {
    setDanhSachNhanVien(danhSachNhanVien.filter((n) => n.id !== id));
    setDanhSachLichLamViec(
      danhSachLichLamViec.filter((l) => l.nhanVienId !== id)
    );
  };

  const themHoacSuaLich = (values: any) => {
    if (editingLich) {
      setDanhSachLichLamViec(
        danhSachLichLamViec.map((l) =>
          l.id === editingLich.id
            ? {
                ...l,
                nhanVienId: values.nhanVienId,
                thu: values.thu,
                gioBatDau: values.gioBatDau.format("HH:mm"),
                gioKetThuc: values.gioKetThuc.format("HH:mm"),
              }
            : l
        )
      );
    } else {
      setDanhSachLichLamViec([
        ...danhSachLichLamViec,
        {
          id: crypto.randomUUID(),
          nhanVienId: values.nhanVienId,
          thu: values.thu,
          gioBatDau: values.gioBatDau.format("HH:mm"),
          gioKetThuc: values.gioKetThuc.format("HH:mm"),
        },
      ]);
    }

    setOpenLich(false);
    setEditingLich(null);
    formLich.resetFields();
  };

  const suaLich = (lich: LichLamViec) => {
    setEditingLich(lich);

    formLich.setFieldsValue({
      nhanVienId: lich.nhanVienId,
      thu: lich.thu,
      gioBatDau: dayjs(lich.gioBatDau, "HH:mm"),
      gioKetThuc: dayjs(lich.gioKetThuc, "HH:mm"),
    });

    setOpenLich(true);
  };

  const xoaLich = (id: string) => {
    setDanhSachLichLamViec(
      danhSachLichLamViec.filter((l) => l.id !== id)
    );
  };

  const renderLich = (nhanVienId: string) => {
    const lich = danhSachLichLamViec.filter(
      (l) => l.nhanVienId === nhanVienId
    );

    return (
      <Space direction="vertical">
        {lich.map((l) => (
          <Space key={l.id}>
            <Tag>
              Thứ {l.thu}: {l.gioBatDau}-{l.gioKetThuc}
            </Tag>

            <Button size="small" onClick={() => suaLich(l)}>
              Sửa
            </Button>

            <Popconfirm title="Xoá?" onConfirm={() => xoaLich(l.id)}>
              <Button size="small" danger>
                Xoá
              </Button>
            </Popconfirm>
          </Space>
        ))}
      </Space>
    );
  };

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Button onClick={() => setOpen(true)}>Thêm NV</Button>
        <Button onClick={() => setOpenLich(true)}>Thêm lịch</Button>
      </Space>

      <Table
        rowKey="id"
        dataSource={danhSachNhanVien}
        columns={[
          { title: "Tên", dataIndex: "ten" },
          { title: "Giới hạn", dataIndex: "gioiHanKhachMoiNgay" },
          {
            title: "Lịch làm việc",
            render: (_, record) => renderLich(record.id),
          },
          {
            title: "Hành động",
            render: (_, record) => (
              <Space>
                <Button onClick={() => sua(record)}>Sửa</Button>
                <Popconfirm title="Xoá?" onConfirm={() => xoa(record.id)}>
                  <Button danger>Xoá</Button>
                </Popconfirm>
              </Space>
            ),
          },
        ]}
      />

      <Modal
        visible={open}
        onCancel={() => {
          setOpen(false);
          setEditing(null);
        }}
        onOk={() => form.submit()}
        title={editing ? "Sửa nhân viên" : "Thêm nhân viên"}
      >
        <Form form={form} onFinish={themHoacSua} layout="vertical">
          <Form.Item
            name="ten"
            label="Tên"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="gioiHanKhachMoiNgay"
            label="Giới hạn khách/ngày"
            rules={[{ required: true }]}
          >
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        visible={openLich}
        onCancel={() => {
          setOpenLich(false);
          setEditingLich(null);
        }}
        onOk={() => formLich.submit()}
        title={editingLich ? "Sửa lịch" : "Thêm lịch"}
      >
        <Form form={formLich} onFinish={themHoacSuaLich} layout="vertical">
          <Form.Item
            name="nhanVienId"
            label="Nhân viên"
            rules={[{ required: true }]}
          >
            <Select
              options={danhSachNhanVien.map((n) => ({
                label: n.ten,
                value: n.id,
              }))}
            />
          </Form.Item>

          <Form.Item
            name="thu"
            label="Thứ"
            rules={[{ required: true }]}
          >
            <Select
              options={[0, 1, 2, 3, 4, 5, 6].map((t) => ({
                label: `Thứ ${t}`,
                value: t,
              }))}
            />
          </Form.Item>

          <Form.Item
            name="gioBatDau"
            label="Giờ bắt đầu"
            rules={[{ required: true }]}
          >
            <TimePicker format="HH:mm" style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            name="gioKetThuc"
            label="Giờ kết thúc"
            rules={[{ required: true }]}
          >
            <TimePicker format="HH:mm" style={{ width: "100%" }} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}