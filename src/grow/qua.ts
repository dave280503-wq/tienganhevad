// 4 món quà của trang /grow. Từ khoá trùng với CTA cuối các video hoạt hình Coaching; hình cắt từ chính các video đó.
import type { ImageMetadata } from 'astro';
import marketing from '../assets/grow/marketing.jpg';
import prompt from '../assets/grow/prompt.jpg';
import sale from '../assets/grow/sale.jpg';
import trial from '../assets/grow/trial.jpg';

type Gift = { id: 'marketing' | 'prompt' | 'sale' | 'trial'; key: string; title: string; has: string[]; open: string; img: ImageMetadata; alt: string; tone: string; soft: string };
export type GiftId = Gift['id'];
// tone: màu riêng của mỗi quà (đủ đậm để đặt chữ trắng), soft: nền nhạt cùng màu
export const gifts: Gift[] = [
  { id: 'marketing', key: 'Marketing', title: 'Cách viết bài quảng cáo khoá học', open: 'Mở quà Marketing', img: marketing,
    alt: 'Duy ngồi trước bài đăng còn trống, chưa biết viết gì', has: ['Khung 3 dòng để điền', '3 bài mẫu', 'Câu đáp khi có người nhắn'], tone: '#b0481a', soft: '#fdeadc' },
  { id: 'prompt', key: 'Prompt', title: 'Prompt tạo video cho lớp của bạn', open: 'Mở quà Prompt', img: prompt,
    alt: 'Duy đưa 4 câu cho AI trên laptop', has: ['Prompt viết kịch bản', 'Prompt dựng hoạt hình', 'Cách lấy giọng đọc miễn phí'], tone: '#6f45b5', soft: '#eee6fb' },
  { id: 'sale', key: 'Sale', title: 'Kịch bản chốt sale bằng tin nhắn', open: 'Mở quà Sale', img: sale,
    alt: 'Duy giữa mười tin nhắn hỏi học phí', has: ['Đáp khi hỏi giá, chê mắc', 'Đáp khi học thử xong im', 'Tin xác nhận đăng ký'], tone: '#1b7553', soft: '#def3e7' },
  { id: 'trial', key: 'Trial', title: 'Buổi Trial Coaching 1:1 với Duy', open: 'Đăng kí Trial miễn phí', img: trial,
    alt: 'Chân dung Duy trước vầng trăng', has: ['Coach trực tiếp 1:1 qua Meet', 'Định hướng 3-6 tháng tới', 'Hoàn toàn miễn phí'], tone: '#1f5fd6', soft: '#e4eefe' },
];
export const trialCta = 'Đăng kí buổi Trial Coaching hoàn toàn MIỄN PHÍ';
// Lời của Duy, giữ nguyên
export const trialLine = 'Ở buổi này Duy sẽ trực tiếp Coach bạn 1:1 để định hướng việc kinh doanh ngoại ngữ của bạn trong 3-6 tháng tới, hoàn toàn miễn phí.';
