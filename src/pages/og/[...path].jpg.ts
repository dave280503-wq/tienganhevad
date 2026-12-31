// Tạo /og/<đường dẫn trang>.jpg cho từng trang. Bài blog mới tự có ảnh, không cần làm gì thêm.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { ogImage } from '../../og';
import { topics } from '../../topics';
import site from '../../content/site.json';
import coaching from '../../content/coaching.json';

export async function getStaticPaths() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const courses = await getCollection('courses');
  const pages = [
    { path: 'default', title: site.tagline, label: 'Evad English' },
    { path: 'blog', title: 'Blog học tiếng Anh giao tiếp', label: 'Blog' },
    { path: 'khoa-hoc', title: 'Khóa học tiếng Anh giao tiếp online 1-1', label: 'Khóa học' },
    { path: 'coaching-giao-vien', title: `${coaching.headline} ${coaching.headlineAccent}`, label: coaching.title },
    { path: 'grow', title: '4 bộ tài liệu giúp gia sư tìm và giữ học viên', label: 'Quà cho gia sư' },
    // Hai trang này nằm ở project Vercel riêng nhưng dùng chung ảnh từ đây
    { path: 'quatang', title: 'Cẩm nang cải thiện ngữ điệu tiếng Anh cho người Việt', label: 'Quà tặng miễn phí' },
    { path: 'testdauvao', title: 'Test trình độ nói tiếng Anh online', label: 'Miễn phí' },
    ...courses.map((c) => ({ path: `khoa-hoc/${c.id}`, title: c.data.seoTitle ?? c.data.title, label: 'Khóa học' })),
    ...topics.map((t) => ({ path: `blog/chu-de/${t.slug}`, title: t.title, label: 'Blog' })),
    ...posts.map((p) => ({ path: `blog/${p.id}`, title: p.data.title, label: p.data.tags[0] ?? 'Blog' })),
  ];
  return pages.map(({ path, ...props }) => ({ params: { path }, props }));
}

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await ogImage(props.title, props.label)), { headers: { 'Content-Type': 'image/jpeg' } });
