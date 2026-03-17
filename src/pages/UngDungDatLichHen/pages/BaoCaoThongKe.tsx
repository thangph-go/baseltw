import { useLocalStorage } from "@/hooks/useLocalStorage";
import { LichHen, DichVu } from "../types";
import { tinhDoanhThu } from "../utils/thongKe";

export default function BaoCaoThongKe() {
  const [danhSachLichHen] = useLocalStorage<LichHen[]>("lichHen", []);
  const [danhSachDichVu] = useLocalStorage<DichVu[]>("dichVu", []);

  const doanhThu = tinhDoanhThu(danhSachLichHen, danhSachDichVu);

  return <h2>Doanh thu: {doanhThu}</h2>;
}