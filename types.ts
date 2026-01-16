export enum Department {
  CORE = "คณะกรรมการบริหาร",
  ACADEMIC = "ฝ่ายวิชาการ",
  RECEPTION = "ฝ่ายปฏิคม",
  ACTIVITY = "ฝ่ายกิจกรรม",
  ENVIRONMENT = "ฝ่ายสิ่งแวดล้อม",
  TREASURER = "ฝ่ายเหรัญญิก",
  PR = "ฝ่ายประชาสัมพันธ์"
}

export interface Member {
  id: number;
  prefix: string;
  name: string;
  surname: string;
  classRoom: string; // "4/3", "4/SP", etc.
  position: string;
  nickname: string;
  department: Department;
  image?: string; // Base64 or URL
}

export interface AdminState {
  isAuthenticated: boolean;
}