// 4 món quà của trang /grow. Từ khoá trùng với CTA cuối các video hoạt hình Coaching.
export const gifts = [
  { id: 'marketing', key: 'Marketing', title: 'Cách viết bài quảng cáo khoá học', text: 'Khung 3 dòng để điền, 3 bài mẫu, câu đáp khi có người nhắn.' },
  { id: 'prompt', key: 'Prompt', title: 'Prompt tạo video cho lớp của bạn', text: '2 prompt chép là dùng: ra kịch bản, rồi ra hoạt hình để quay lại.' },
  { id: 'sale', key: 'Sale', title: 'Kịch bản chốt sale bằng tin nhắn', text: 'Tin mẫu cho 6 lúc hay kẹt: hỏi giá, chê mắc, học thử xong im...' },
  { id: 'trial', key: 'Trial', title: 'Buổi trial coaching với Duy', text: 'Định hướng lớp của bạn 3-6 tháng tới. Có bảng tự làm trước.' },
] as const;
export type GiftId = (typeof gifts)[number]['id'];
