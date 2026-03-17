import {
  Button,
  Form,
  Input,
  Modal,
  Table,
  Select,
  DatePicker,
  TimePicker,
  message,
} from "antd";
import { Popconfirm, Tag, Space } from "antd";
import { useState } from "react";
import dayjs from "dayjs";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { LichHen, NhanVien, DichVu, LichLamViec } from "../types";
import { TrangThaiLich } from "../types";

export default function QuanLyLichHen() {
  const [danhSachLichHen, setDanhSachLichHen] =
    useLocalStorage<LichHen[]>("lichHen", []);
  const [danhSachNhanVien] =
    useLocalStorage<NhanVien[]>("nhanVien", []);
  const [danhSachDichVu] =
    useLocalStorage<DichVu[]>("dichVu", []);
  const [danhSachLichLamViec] =
    useLocalStorage<LichLamViec[]>("lichLamViec", []);

  const trangThaiLabel = {
    [TrangThaiLich.CHO_DUYET]: "Chờ duyệt",
    [TrangThaiLich.XAC_NHAN]: "Xác nhận",
    [TrangThaiLich.HOAN_THANH]: "Hoàn thành",
    [TrangThaiLich.HUY]: "Huỷ",
  };

  const trangThaiColor = {
    [TrangThaiLich.CHO_DUYET]: "orange",
    [TrangThaiLich.XAC_NHAN]: "blue",
    [TrangThaiLich.HOAN_THANH]: "green",
    [TrangThaiLich.HUY]: "red",
  };

  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  const datLich = (values: any) => {
    const { nhanVienId, dichVuId, ngay, gioBatDau } = values;

    const nv = danhSachNhanVien.find(n => n.id === nhanVienId);
    const dv = danhSachDichVu.find(d => d.id === dichVuId);

    if (!nv || !dv) return;

    const thu = dayjs(ngay).day();

    const lichLam = danhSachLichLamViec.find(
      l => l.nhanVienId === nhanVienId && l.thu === thu
    );

    if (!lichLam) {
      message.error("Nhân viên không làm việc ngày này");
      return;
    }

    const start = dayjs(gioBatDau);
    const end = start.add(dv.thoiLuong, "minute");

    const gioBatDauLam = dayjs(lichLam.gioBatDau, "HH:mm");
    const gioKetThucLam = dayjs(lichLam.gioKetThuc, "HH:mm");

    if (
      start.isBefore(gioBatDauLam) ||
      end.isAfter(gioKetThucLam)
    ) {
      message.error("Không nằm trong giờ làm việc");
      return;
    }

    const biTrung = danhSachLichHen.some(l => {
      if (l.nhanVienId !== nhanVienId) return false;

      const start2 = dayjs(l.gioBatDau, "HH:mm");
      const dv2 = danhSachDichVu.find(d => d.id === l.dichVuId);
      if (!dv2) return false;

      const end2 = start2.add(dv2.thoiLuong, "minute");

      return start.isBefore(end2) && end.isAfter(start2);
    });

    if (biTrung) {
      message.error("Trùng lịch với lịch đã có");
      return;
    }

    setDanhSachLichHen([
      ...danhSachLichHen,
      {
        id: crypto.randomUUID(),
        tenKhach: values.tenKhach,
        nhanVienId,
        dichVuId,
        ngay: ngay.format("YYYY-MM-DD"),
        gioBatDau: gioBatDau.format("HH:mm"),
        gioKetThuc: end.format("HH:mm"),
        trangThai: TrangThaiLich.CHO_DUYET,
      },
    ]);

    message.success("Đặt lịch thành công");
    setOpen(false);
    form.resetFields();
  };

  const xoa = (id: string) => {
    setDanhSachLichHen(danhSachLichHen.filter(l => l.id !== id));
  };

  const capNhatTrangThai = (id: string, trangThai: TrangThaiLich) => {
    setDanhSachLichHen(
      danhSachLichHen.map(l =>
        l.id === id ? { ...l, trangThai } : l
      )
    );
  };

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        Đặt lịch
      </Button>

      <Table
        rowKey="id"
        dataSource={danhSachLichHen}
        columns={[
          { title: "Khách", dataIndex: "tenKhach" },

          {
            title: "Nhân viên",
            render: (_, record) =>
              danhSachNhanVien.find(n => n.id === record.nhanVienId)?.ten,
          },

          {
            title: "Dịch vụ",
            render: (_, record) =>
              danhSachDichVu.find(d => d.id === record.dichVuId)?.ten,
          },

          { title: "Ngày", dataIndex: "ngay" },
          {
            title: "Giờ",
            render: (_, record) =>
              `${record.gioBatDau} - ${record.gioKetThuc}`,
          },

          {
            title: "Trạng thái",
            render: (_, record) => (
              <Select
                value={record.trangThai}
                style={{ width: 140 }}
                onChange={(value) =>
                  capNhatTrangThai(record.id, value)
                }
                options={Object.values(TrangThaiLich).map(v => ({
                  label: trangThaiLabel[v],
                  value: v,
                }))}
              />
            ),
          },

          {
            title: "Hiển thị",
            render: (_, record) => (
              <Tag color={trangThaiColor[record.trangThai]}>
                {trangThaiLabel[record.trangThai]}
              </Tag>
            ),
          },

          {
            title: "Hành động",
            render: (_, record) => (
              <Popconfirm
                title="Xoá lịch hẹn?"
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
        title="Đặt lịch"
      >
        <Form form={form} onFinish={datLich} layout="vertical">
          <Form.Item
            name="tenKhach"
            label="Tên khách"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="nhanVienId"
            label="Nhân viên"
            rules={[{ required: true }]}
          >
            <Select
              options={danhSachNhanVien.map(n => ({
                label: n.ten,
                value: n.id,
              }))}
            />
          </Form.Item>

          <Form.Item
            name="dichVuId"
            label="Dịch vụ"
            rules={[{ required: true }]}
          >
            <Select
              options={danhSachDichVu.map(d => ({
                label: d.ten,
                value: d.id,
              }))}
            />
          </Form.Item>

          <Form.Item
            name="ngay"
            label="Ngày"
            rules={[{ required: true }]}
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            name="gioBatDau"
            label="Giờ bắt đầu"
            rules={[{ required: true }]}
          >
            <TimePicker format="HH:mm" style={{ width: "100%" }} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}