// Ảnh phần mềm học viên, dùng chung cho trang khóa học và trang Coaching.
// Ảnh đầu tiên nằm ngang, chiếm cả hàng; các ảnh sau xếp 2 cột.
import homework from './assets/software/bai-tap.png';
import sessions from './assets/software/buoi-hoc.png';
import vocab from './assets/software/tu-vung.png';
import ranking from './assets/software/xep-hang.png';
import journey from './assets/software/hanh-trinh.png';

export const appShots = [
  { src: homework, alt: 'Trang Homework: mở file bài tập, bấm Do homework để làm bài và View feedback để xem nhận xét' },
  { src: sessions, alt: 'Tổng quan buổi học: số buổi đã học, buổi tiếp theo và nút vào lớp Teams' },
  { src: vocab, alt: 'Sổ từ vựng My vocabulary: số từ đã lưu, đã ôn và nút Review now' },
  { src: ranking, alt: 'Bảng xếp hạng ôn từ vựng trong tháng của các học viên' },
  { src: journey, alt: 'Your journey: chuỗi ngày học, huy hiệu và biểu đồ buổi học, từ vựng, bài tập' },
];
