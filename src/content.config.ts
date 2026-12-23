import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const courses = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/courses' }),
  schema: ({ image }) => z.object({
    order: z.number(),
    title: z.string(),
    // Tiêu đề hiện trên Google (có từ khóa người ta hay tìm); trên trang vẫn hiện title
    seoTitle: z.string().optional(),
    summary: z.string(),
    audience: z.string(),
    // Ảnh chìm ở phần tiêu đề trang chi tiết; coverPosition chỉnh phần ảnh được giữ lại (CSS object-position)
    cover: image().optional(),
    coverPosition: z.string().default('center 30%'),
    // Ảnh riêng cho thẻ khóa học (danh sách lớp, trang chủ, Các khóa khác); không có thì dùng cover
    card: image().optional(),
    // Các ô bo tròn trên thẻ khóa học: khóa này dành cho ai
    cardPoints: z.array(z.string()).default([]),
    // Mũi tên thời gian ở phần Lộ trình học: đầu vào -> các chặng (thời gian + tên) -> đầu ra
    journey: z.object({
      start: z.string(),
      end: z.string(),
      steps: z.array(z.object({ time: z.string(), label: z.string() })),
    }).optional(),
    cardPosition: z.string().default('center'),
    // Video giới thiệu ở đầu trang chi tiết (file trong public/videos)
    video: z.object({ src: z.string(), poster: z.string(), caption: z.string().default('') }).optional(),
    // true: học trực tiếp 1-1 với giáo viên (phần mềm chỉ hỗ trợ). false: khóa tự học
    live: z.boolean().default(true),
    // Vài điểm nổi bật hiện dưới tiêu đề (không ghi giá ở đây)
    highlights: z.array(z.string()).default([]),
    // session: giá/buổi · week: giá/tuần · contact: liên hệ để biết giá
    priceType: z.enum(['session', 'week', 'contact']),
    price: z.number().optional(),
    // Giá gốc (cùng đơn vị với price): có thì hiện gạch đi và nhãn % giảm
    originalPrice: z.number().optional(),
    // Ưu đãi đang chạy: hiện ở thẻ khóa học và phần Học phí
    sessionsPerWeek: z.number().optional(),
    // chỉ dùng khi priceType = contact, để tab 5 xếp vào đúng mức ngân sách
    budgetMin: z.number().optional(),
    budgetMax: z.number().optional(),
    billing: z.string().optional(),
    sessionMinutes: z.number().optional(),
    // Nội dung trang chi tiết. Để trống thì trang hiện "đang cập nhật".
    // 1. Đầu vào: entryLevel là dòng tóm tắt (vd. trình độ), entry là các ý chi tiết
    entryLevel: z.string().default(''),
    entry: z.array(z.string()).default([]),
    // 2. Đầu ra
    outcome: z.array(z.string()).default([]),
    // 3. Lộ trình: mỗi giai đoạn có tên, mô tả ngắn (tùy chọn), các ý và ảnh minh họa bài học (tùy chọn)
    roadmap: z
      .array(z.object({
        title: z.string(),
        text: z.string().default(''),
        items: z.array(z.string()).default([]),
        // caption: dòng ghi chú hiện ngay dưới ảnh
        images: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().default('') })).default([]),
      }))
      .default([]),
    // Dòng nổi bật hiện ngay sau lộ trình
    callout: z.string().default(''),
    // 4. Học phí: các ý đi kèm giá
    feeNotes: z.array(z.string()).default([]),
  }),
});

const reviews = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/reviews' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      quote: z.string(),
      author: z.string(),
      screenshot: image(),
    }),
});

// Bài viết blog (SEO): file .md trong src/content/blog. Tên file = đường dẫn /blog/<tên-file>.
const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    // Mô tả hiện trên Google (khoảng 140–160 ký tự)
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // Từ khóa chính của bài, dùng để theo dõi
    keyword: z.string().default(''),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { courses, reviews, blog };
