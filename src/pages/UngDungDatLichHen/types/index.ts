export interface NhanVien {
  id: string;
  ten: string;
  gioiHanKhachMoiNgay: number;
}

export interface LichLamViec {
  id: string;
  nhanVienId: string;
  thu: number;
  gioBatDau: string;
  gioKetThuc: string;
}

export interface DichVu {
  id: string;
  ten: string;
  gia: number;
  thoiLuong: number;
}

export enum TrangThaiLich {
  CHO_DUYET = "CHO_DUYET",
  XAC_NHAN = "XAC_NHAN",
  HOAN_THANH = "HOAN_THANH",
  HUY = "HUY",
}

export interface LichHen {
  id: string;
  tenKhach: string;
  nhanVienId: string;
  dichVuId: string;
  ngay: string;
  gioBatDau: string;
  gioKetThuc: string;
  trangThai: TrangThaiLich;
}

export interface DanhGia {
  id: string;
  lichHenId: string;
  soSao: number;
  binhLuan: string;
  phanHoi?: string;
}