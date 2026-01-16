import { Member, Department } from './types';

export const INITIAL_PASSWORD = "KM78420";

export const INITIAL_MEMBERS: Member[] = [
  // CORE
  { id: 1, prefix: "นาย", name: "ชนะศักดิ์", surname: "โสธิธรรม", classRoom: "4/3", position: "ประธานนักเรียน", nickname: "ภูมิ", department: Department.CORE },
  { id: 2, prefix: "นาย", name: "ภูธนากร", surname: "หงษ์ทอง", classRoom: "4/4", position: "เลขานุการ", nickname: "ภีม", department: Department.CORE },
  
  // ACADEMIC
  { id: 3, prefix: "นางสาว", name: "พิมชญา", surname: "งามเลิศ", classRoom: "4/1", position: "รองประธานฝ่ายวิชาการ", nickname: "แก้ม", department: Department.ACADEMIC },
  { id: 9, prefix: "นางสาว", name: "สุประภา", surname: "วรรณศิลป์", classRoom: "4/1", position: "สมาชิกฝ่ายวิชาการ", nickname: "ใบหม่อน", department: Department.ACADEMIC },
  { id: 10, prefix: "นางสาว", name: "ธนาพร", surname: "จันทร์วิมล", classRoom: "4/7", position: "สมาชิกฝ่ายวิชาการ", nickname: "อาหยี", department: Department.ACADEMIC },
  { id: 11, prefix: "นาย", name: "พุฒิกร", surname: "บัวบุญ", classRoom: "4/3", position: "สมาชิกฝ่ายวิชาการ", nickname: "แบงค์", department: Department.ACADEMIC },
  { id: 12, prefix: "นาย", name: "ณัฐพล", surname: "ศรีสวัสดิ์", classRoom: "4/3", position: "สมาชิกฝ่ายวิชาการ", nickname: "เหินฟ้า", department: Department.ACADEMIC },
  { id: 13, prefix: "นาย", name: "ภูวนาถ", surname: "อร่ามเรือง", classRoom: "4/3", position: "สมาชิกฝ่ายวิชาการ", nickname: "โอมเพี้ยง", department: Department.ACADEMIC },

  // RECEPTION (Patikom)
  { id: 4, prefix: "นางสาว", name: "พัชรธิดา", surname: "คำอุ่น", classRoom: "4/3", position: "รองประธานฝ่ายปฏิคม", nickname: "นัตตี้", department: Department.RECEPTION },
  { id: 14, prefix: "นางสาว", name: "แก้วกัลยา", surname: "หงษ์ภู", classRoom: "4/2", position: "สมาชิกฝ่ายปฏิคม", nickname: "วุ้น", department: Department.RECEPTION },
  { id: 15, prefix: "นางสาว", name: "วิลาสินี", surname: "แสงกล้า", classRoom: "4/2", position: "สมาชิกฝ่ายปฏิคม", nickname: "ปอย", department: Department.RECEPTION },
  { id: 16, prefix: "นางสาว", name: "กฤตภรณ์", surname: "นธีนาม", classRoom: "4/3", position: "สมาชิกฝ่ายปฏิคม", nickname: "แพน", department: Department.RECEPTION },
  { id: 17, prefix: "นางสาว", name: "ศุภานิช", surname: "อัยวรรณ", classRoom: "4/3", position: "สมาชิกฝ่ายปฏิคม", nickname: "ข้าวทิพย์", department: Department.RECEPTION },

  // ACTIVITY
  { id: 5, prefix: "นางสาว", name: "อริยา", surname: "บุญมีศรี", classRoom: "4/2", position: "รองประธานฝ่ายกิจกรรม", nickname: "น้ำอิง", department: Department.ACTIVITY },
  { id: 18, prefix: "นางสาว", name: "นันท์นภัส", surname: "แสงทอง", classRoom: "4/2", position: "สมาชิกฝ่ายกิจกรรม", nickname: "โมเม", department: Department.ACTIVITY },
  { id: 19, prefix: "นางสาว", name: "ศรสวรรค์", surname: "มิ่งสูงเนิน", classRoom: "4/2", position: "สมาชิกฝ่ายกิจกรรม", nickname: "มีโอ", department: Department.ACTIVITY },
  { id: 20, prefix: "นางสาว", name: "ภารวี", surname: "นนทะมาตร", classRoom: "4/SM", position: "สมาชิกฝ่ายกิจกรรม", nickname: "โม", department: Department.ACTIVITY },
  { id: 21, prefix: "นางสาว", name: "อัจฉรา", surname: "คอยคำ", classRoom: "4/3", position: "สมาชิกฝ่ายกิจกรรม", nickname: "ฝ้าย", department: Department.ACTIVITY },
  { id: 22, prefix: "นางสาว", name: "ชนิกานติ์", surname: "ก้อนคำ", classRoom: "4/SM", position: "สมาชิกฝ่ายกิจกรรม", nickname: "น้ำ", department: Department.ACTIVITY },
  { id: 23, prefix: "นางสาว", name: "รัตนาภรณ์", surname: "มะโนขันธ์", classRoom: "4/SM", position: "สมาชิกฝ่ายกิจกรรม", nickname: "ลิลลี่", department: Department.ACTIVITY },

  // ENVIRONMENT
  { id: 6, prefix: "นาย", name: "ภานุพงศ์", surname: "ไชยทองศรี", classRoom: "4/SP", position: "รองประธานฝ่ายสิ่งแวดล้อม", nickname: "เบียร์", department: Department.ENVIRONMENT },
  { id: 24, prefix: "นาย", name: "จอมพล", surname: "สารจันทร์", classRoom: "4/SM", position: "สมาชิกฝ่ายสิ่งแวดล้อม", nickname: "ตะวัน", department: Department.ENVIRONMENT },
  { id: 25, prefix: "นาย", name: "ฐิติวัฒน์", surname: "มงคลเคหา", classRoom: "4/SP", position: "สมาชิกฝ่ายสิ่งแวดล้อม", nickname: "ตาล", department: Department.ENVIRONMENT },
  { id: 26, prefix: "นาย", name: "นวมินทร์", surname: "พันธ์ทอง", classRoom: "4/2", position: "สมาชิกฝ่ายสิ่งแวดล้อม", nickname: "ซิม", department: Department.ENVIRONMENT },
  { id: 27, prefix: "นาย", name: "ฌัฐวุฒิ", surname: "จันทะมาตร", classRoom: "4/4", position: "สมาชิกฝ่ายสิ่งแวดล้อม", nickname: "เอ็กซ์", department: Department.ENVIRONMENT },
  { id: 28, prefix: "นาย", name: "พงศกร", surname: "อินต๊ะแก้ว", classRoom: "4/4", position: "สมาชิกฝ่ายสิ่งแวดล้อม", nickname: "เจเจ", department: Department.ENVIRONMENT },

  // TREASURER
  { id: 7, prefix: "นาย", name: "พีรภาส", surname: "พลไสย", classRoom: "4/3", position: "หัวหน้าฝ่ายเหรัญญิก", nickname: "ฟิว", department: Department.TREASURER },
  { id: 29, prefix: "นางสาว", name: "เยาวภา", surname: "แดนไธสง", classRoom: "4/4", position: "สมาชิกฝ่ายเหรัญญิก", nickname: "ไอซ์", department: Department.TREASURER },

  // PR
  { id: 8, prefix: "นางสาว", name: "กัญญาพัชร", surname: "อรรถประจง", classRoom: "4/4", position: "หัวหน้าฝ่ายประชาสัมพันธ์", nickname: "เบล", department: Department.PR },
  { id: 30, prefix: "นางสาว", name: "กมลชนก", surname: "พะทำโล", classRoom: "4/4", position: "สมาชิกฝ่ายประชาสัมพันธ์", nickname: "ปาล์มมี่", department: Department.PR },
];