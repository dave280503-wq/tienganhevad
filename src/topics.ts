// Chủ đề blog (trang tổng hợp /blog/chu-de/<slug>). Tên phải khớp với tags trong bài viết.
export type Topic = { slug: string; tag: string; title: string; intro: string; cta: { href: string; label: string } };

export const topics: Topic[] = [
  {
    slug: 'cau-nay-tieng-anh-noi-sao',
    tag: 'Câu này tiếng Anh nói sao?',
    title: 'Câu này tiếng Anh nói sao? Cách nói tự nhiên như người bản xứ',
    intro: 'Những câu người Việt dùng hằng ngày mà dịch sát chữ sang tiếng Anh thì nghe rất lạ. Mỗi bài gom các cách nói người Mỹ thật sự dùng, chia theo tình huống, kèm hội thoại mẫu để bạn dùng được ngay.',
    cta: { href: '/quatang/?src=chu-de-cau-noi-sao', label: 'Nhận cẩm nang ngữ điệu free' },
  },
  {
    slug: 'ngu-dieu-phat-am',
    tag: 'Ngữ điệu & phát âm',
    title: 'Ngữ điệu và phát âm tiếng Anh cho người Việt',
    intro: 'Trọng âm, âm cuối, nối âm, lên xuống giọng: những lỗi khiến người Việt nói tiếng Anh nghe cứng hoặc khó hiểu, và cách sửa từng lỗi bằng bài luyện ngắn mỗi ngày.',
    cta: { href: '/quatang/?src=chu-de-phat-am', label: 'Nhận cẩm nang ngữ điệu free' },
  },
  {
    slug: 'tieng-anh-cong-so',
    tag: 'Tiếng Anh công sở',
    title: 'Tiếng Anh công sở: họp, email, gặp khách, phỏng vấn',
    intro: 'Mẫu câu và cách diễn đạt dùng được ngay ở chỗ làm: mở đầu cuộc họp, nhắc deadline, viết email, nói chuyện với sếp và khách nước ngoài, trả lời phỏng vấn.',
    cta: { href: '/khoa-hoc/cong-viec', label: 'Xem khóa Tiếng Anh chốn công sở' },
  },
  {
    slug: 'di-nuoc-ngoai',
    tag: 'Đi nước ngoài',
    title: 'Tiếng Anh khi đi nước ngoài: du lịch, định cư, du học',
    intro: 'Sân bay, khách sạn, nhà hàng, hỏi đường, những tuần đầu ở Mỹ: các câu cần nói và cần nghe hiểu khi bạn ra nước ngoài, viết từ kinh nghiệm 6 năm sống ở Mỹ.',
    cta: { href: '/khoa-hoc/ca-nhan-hoa', label: 'Xem chương trình học cá nhân hóa' },
  },
  {
    slug: 'tieng-anh-theo-nganh',
    tag: 'Tiếng Anh theo ngành',
    title: 'Tiếng Anh theo ngành nghề',
    intro: 'Mẫu câu tiếng Anh cho từng nghề: nhà hàng khách sạn, môi giới bất động sản, sales, nail, spa và nhiều ngành khác. Học đúng những câu bạn sẽ nói mỗi ngày với khách.',
    cta: { href: '/khoa-hoc/ca-nhan-hoa', label: 'Xem chương trình học cá nhân hóa' },
  },
  {
    slug: 'phu-huynh',
    tag: 'Phụ huynh',
    title: 'Tiếng Anh cho con: góc dành cho phụ huynh',
    intro: 'Con mất gốc, con ngại nói, chọn gia sư hay học online: những câu hỏi ba mẹ hay gặp khi lo chuyện tiếng Anh cho con, và cách làm cụ thể tại nhà.',
    cta: { href: '/testdauvao/', label: 'Cho con làm bài test free' },
  },
  {
    slug: 'giao-vien-gia-su',
    tag: 'Giáo viên & gia sư',
    title: 'Dành cho giáo viên và gia sư: tìm học viên, định giá, làm nghề bài bản',
    intro: 'Kinh nghiệm thực tế cho gia sư và giáo viên dạy riêng: tìm học viên, báo giá không bị seen, chốt học viên, giữ chân học viên lâu dài và xây kênh nội dung.',
    cta: { href: '/coaching-giao-vien', label: 'Xem dịch vụ coaching giáo viên' },
  },
];

export const topicByTag = (tag: string) => topics.find((t) => t.tag === tag);
