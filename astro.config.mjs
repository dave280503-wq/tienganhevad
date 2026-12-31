import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Địa chỉ web chính thức, dùng cho ảnh chia sẻ (og:image).
  site: 'https://tienganhevad.com',
  vite: { plugins: [tailwindcss()] },
  // Sitemap cho Google. /quatang và /testdauvao chạy ở project Vercel riêng nên thêm tay.
  integrations: [sitemap({
    customPages: ['https://tienganhevad.com/quatang/', 'https://tienganhevad.com/testdauvao/'],
    filter: (page) => !page.includes('/404') && !page.includes('/coaching-giao-vien/dang-ky') && !page.includes('/grow'),
  })],
  // Giới thiệu đã gộp vào trang chủ; giữ link cũ không bị lỗi
  redirects: { '/gioi-thieu': '/' },
});
