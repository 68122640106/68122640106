
import { Shift, RequestItem, Nurse } from './types';

export const HOSPITAL_LOGO = "https://lh3.googleusercontent.com/aida-public/AB6AXuCke0zy3KtT_ZTG7YpQSvgnEIuX3m8etV74BDQkNhxOkInso3LAEP-TXhuHHoytW7STOG28-MzDRzKn2aDSAOcMWxpctiwLf7S1PAOPKmTMu0JCxUE8RN7S_SpGR-R5GmDyKTgaR0JuV7XtVcNvXipvA3fsoy3z6EDhDEp4YKoEX547fNYtQdsaAUQanxPxHO2JiZ0TCisHzF97LvldBZx5ki-PNlbF2jXdSq9syOFBRGTCKiQRWTylidPZ7kUj9rSLCHAzr3KXIpc";
export const USER_AVATAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuDFhoxXgzjHo9q0CwhyC9uL2I-IJOjnNh_7xkUxE_iP-b4CrFTpf9ODdp1EZmRvsYjvk5MGh9bpeDhBf7iZRpmZMu0WRdqhEF79en9RGEHyCoa8tLS9x0a7T1Xcf1uWeqckSt45P6rSw5hQ4LVHkBE6jhvtIgI0yPSeZzxEnV6g-okSGIcoATMFedtWdK8w8PE40jYRWpQAPAshzLc-dOz0MvrVrdw0tBL7MrUzQ0OvzqT3b2lzA-OugPn4rZlB5yGeElQL7THuXJE";

export const THAI_MONTHS = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
];

export const MOCK_SHIFTS: Shift[] = [
  { id: '1', day: 1, timeRange: '07:00 - 15:00', location: 'ICU วอร์ด A', type: 'morning' },
  { id: '2', day: 2, timeRange: '07:00 - 15:00', location: 'ICU วอร์ด A', type: 'morning' },
  { id: '3', day: 3, timeRange: '15:00 - 23:00', location: 'พยาบาลหมุนเวียน', type: 'float' },
  { id: '4', day: 5, timeRange: '23:00 - 07:00', location: 'เวรดึก', type: 'night' },
  { id: '5', day: 7, timeRange: '07:00 - 15:00', location: 'ICU วอร์ด A', type: 'morning' },
  { id: '6', day: 8, timeRange: '07:00 - 15:00', location: 'ICU วอร์ด A', type: 'morning', confirmed: true },
  { id: '7', day: 9, timeRange: '07:00 - 15:00', location: 'ICU วอร์ด A', type: 'morning' },
  { id: '8', day: 10, timeRange: 'หยุดปฏิบัติงาน', location: 'ลาพักร้อน (อนุมัติแล้ว)', type: 'leave' },
];

export const MOCK_REQUESTS: RequestItem[] = [
  { id: 'r1', type: 'ขอลาหยุด', status: 'Pending', dateRange: '24 ต.ค. - 25 ต.ค.', description: 'ธุระส่วนตัว' },
  { id: 'r2', type: 'ขอแลกเวร', status: 'Approved', dateRange: '12 ต.ค. กับ พยาบาลสมชาย', opacity: 0.7 },
];

export const MOCK_NURSES: Nurse[] = [
  {
    id: 'n1',
    name: 'พยาบาลศิริพร ใจดี',
    department: 'ICU วอร์ด A',
    phone: '081-234-5678',
    avatar: USER_AVATAR,
    unavailableDays: [0, 6], // ไม่ว่าง เสาร์-อาทิตย์
    availableDates: [1, 2, 3, 4, 5, 8, 9, 10, 11, 12]
  },
  {
    id: 'n2',
    name: 'พยาบาลสมชาย รักษาดี',
    department: 'แผนกฉุกเฉิน (ER)',
    phone: '089-876-5432',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=150&h=150&auto=format&fit=crop',
    unavailableDays: [1, 2], // ไม่ว่าง จันทร์-อังคาร
    availableDates: [15, 16, 17, 18, 19, 20]
  }
];
