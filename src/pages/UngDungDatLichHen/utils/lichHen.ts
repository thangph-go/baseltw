import dayjs from "dayjs";
import { LichHen, LichLamViec } from "../types";

export const tinhGioKetThuc = (
  gioBatDau: string,
  thoiLuong: number
): string => {
  return dayjs(gioBatDau, "HH:mm")
    .add(thoiLuong, "minute")
    .format("HH:mm");
};

export const kiemTraTrungLich = (
  danhSachLich: LichHen[],
  nhanVienId: string,
  ngay: string,
  gioBatDauMoi: string,
  gioKetThucMoi: string
): boolean => {
  return danhSachLich.some((lich) => {
    if (
      lich.nhanVienId !== nhanVienId ||
      lich.ngay !== ngay ||
      lich.trangThai === "DA_HUY"
    ) {
      return false;
    }

    return (
      gioBatDauMoi < lich.gioKetThuc &&
      gioKetThucMoi > lich.gioBatDau
    );
  });
};

export const kiemTraLichLamViec = (
  danhSachLichLamViec: LichLamViec[],
  nhanVienId: string,
  ngay: string,
  gioBatDau: string,
  gioKetThuc: string
): boolean => {
  const thu = dayjs(ngay).day();

  const lichTrongNgay = danhSachLichLamViec.filter(
    (l) => l.nhanVienId === nhanVienId && l.thu === thu
  );

  if (lichTrongNgay.length === 0) return false;

  return lichTrongNgay.some((l) => {
    return (
      gioBatDau >= l.gioBatDau &&
      gioKetThuc <= l.gioKetThuc
    );
  });
};

export const kiemTraGioiHanKhach = (
  danhSachLich: LichHen[],
  nhanVienId: string,
  ngay: string,
  gioiHan: number
): boolean => {
  const soLuong = danhSachLich.filter(
    (l) =>
      l.nhanVienId === nhanVienId &&
      l.ngay === ngay &&
      l.trangThai !== "DA_HUY"
  ).length;

  return soLuong < gioiHan;
};

export const coTheDatLich = (
  danhSachLich: LichHen[],
  danhSachLichLamViec: LichLamViec[],
  nhanVienId: string,
  ngay: string,
  gioBatDau: string,
  gioKetThuc: string,
  gioiHanKhach: number
): { hopLe: boolean; lyDo?: string } => {
  const hopLeLichLamViec = kiemTraLichLamViec(
    danhSachLichLamViec,
    nhanVienId,
    ngay,
    gioBatDau,
    gioKetThuc
  );

  if (!hopLeLichLamViec) {
    return { hopLe: false, lyDo: "Ngoai gio lam viec" };
  }

  const biTrung = kiemTraTrungLich(
    danhSachLich,
    nhanVienId,
    ngay,
    gioBatDau,
    gioKetThuc
  );

  if (biTrung) {
    return { hopLe: false, lyDo: "Trung lich" };
  }

  const conSlot = kiemTraGioiHanKhach(
    danhSachLich,
    nhanVienId,
    ngay,
    gioiHanKhach
  );

  if (!conSlot) {
    return { hopLe: false, lyDo: "Vuot gioi han khach" };
  }

  return { hopLe: true };
};