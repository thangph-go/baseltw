import { Tabs } from "antd";
import QuanLyDichVu from "./pages/QuanLyDichVu";
import QuanLyNhanVien from "./pages/QuanLyNhanVien";
import QuanLyLichHen from "./pages/QuanLyLichHen";
import QuanLyDanhGia from "./pages/QuanLyDanhGia";
import BaoCaoThongKe from "./pages/BaoCaoThongKe";

const { TabPane } = Tabs;

export default function App() {
  return (
    <Tabs defaultActiveKey="1">
      <TabPane tab="Dịch vụ" key="1">
        <QuanLyDichVu />
      </TabPane>

      <TabPane tab="Nhân viên" key="2">
        <QuanLyNhanVien />
      </TabPane>

      <TabPane tab="Lịch hẹn" key="3">
        <QuanLyLichHen />
      </TabPane>

      <TabPane tab="Đánh giá" key="4">
        <QuanLyDanhGia />
      </TabPane>

      <TabPane tab="Thống kê" key="5">
        <BaoCaoThongKe />
      </TabPane>
    </Tabs>
  );
}