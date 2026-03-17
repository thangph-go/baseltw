import { LichHen, DichVu } from "../types";

export const demLichTheoNgay = (danhSach: LichHen[]) => {
  const result: Record<string, number> = {};

  danhSach.forEach((lich) => {
    if (!result[lich.ngay]) {
      result[lich.ngay] = 0;
    }
    result[lich.ngay]++;
  });

  return result;
};

export const tinhDoanhThu = (
  danhSachLich: LichHen[],
  danhSachDichVu: DichVu[]
): number => {
  return danhSachLich
    .filter((l) => l.trangThai === "HOAN_THANH")
    .reduce((tong, lich) => {
      const dv = danhSachDichVu.find(
        (d) => d.id === lich.dichVuId
      );
      return tong + (dv?.gia || 0);
    }, 0);
};