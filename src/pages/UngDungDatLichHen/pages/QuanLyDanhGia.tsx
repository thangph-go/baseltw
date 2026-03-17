import { Button, Form, Input, Select } from "antd";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { DanhGia, LichHen } from "../types";

export default function QuanLyDanhGia() {
  const [danhSachDanhGia, setDanhSachDanhGia] = useLocalStorage<DanhGia[]>("danhGia", []);
  const [danhSachLichHen] = useLocalStorage<LichHen[]>("lichHen", []);

  const lichHoanThanh = danhSachLichHen.filter(l => l.trangThai === "HOAN_THANH");

  const them = (values: any) => {
    setDanhSachDanhGia([...danhSachDanhGia, { id: crypto.randomUUID(), ...values }]);
  };

  return (
    <Form onFinish={them} layout="vertical">
      <Form.Item
        name="lichHenId"
        label="Lịch hẹn"
        rules={[{ required: true, message: "Vui lòng chọn lịch hẹn" }]}
      >
        <Select
          placeholder="Chọn lịch đã hoàn thành"
          options={lichHoanThanh.map(l => ({
            label: l.tenKhach,
            value: l.id,
          }))}
        />
      </Form.Item>

      <Form.Item
        name="soSao"
        label="Số sao (1-5)"
        rules={[{ required: true, message: "Vui lòng nhập số sao" }]}
      >
        <Input type="number" min={1} max={5} placeholder="Nhập số sao" />
      </Form.Item>

      <Form.Item
        name="binhLuan"
        label="Bình luận"
      >
        <Input.TextArea rows={3} placeholder="Nhập nhận xét..." />
      </Form.Item>

      <Button type="primary" htmlType="submit">
        Gửi đánh giá
      </Button>
    </Form>
  );
}