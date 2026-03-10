export interface KhoiKienThuc {
  id: number;
  name: string;
}

export interface MonHoc {
  id: number;
  maMon: string;
  tenMon: string;
  tinChi: number;
}

export interface CauHoi {
  id: number;
  monHocId: number;
  noiDung: string;
  mucDo: "Dễ" | "Trung bình" | "Khó" | "Rất khó";
  khoiKienThucId: number;
}

export interface CauTrucDe {
  id: number;
  monHocId: number;
  mucDo: string;
  khoiKienThucId: number;
  soCau: number;
}

export interface DeThi {
  id: number;
  monHocId: number;
  questions: CauHoi[];
}