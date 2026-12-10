import type { CollectionEntry } from 'astro:content';
import site from './content/site.json';

type Course = CollectionEntry<'courses'>['data'];

export const ctaHref = site.zaloUrl || '/lien-he';
export const ctaExternal = Boolean(site.zaloUrl);

export const vnd = (n: number) => n.toLocaleString('vi-VN') + 'đ';

type PriceLabel = { main: string; note?: string; was?: string; off?: number };

/** Giá gốc gạch đi và % giảm, chỉ khi giá gốc cao hơn giá hiện tại. */
function discount(c: Course, unit: string): Pick<PriceLabel, 'was' | 'off'> {
  if (!c.originalPrice || !c.price || c.originalPrice <= c.price) return {};
  return { was: `${vnd(c.originalPrice)}${unit}`, off: Math.round((1 - c.price / c.originalPrice) * 100) };
}

export function priceLabel(c: Course): PriceLabel {
  if (c.priceType === 'session' && c.price) {
    const parts = [
      c.sessionMinutes && `${c.sessionMinutes} phút/buổi`,
      c.sessionsPerWeek && `${c.sessionsPerWeek} buổi/tuần`,
      c.billing && `đóng học phí theo ${c.billing}`,
    ].filter(Boolean);
    return { main: `${vnd(c.price)}/buổi`, note: parts.length ? parts.join(' · ') : undefined, ...discount(c, '/buổi') };
  }
  if (c.priceType === 'week' && c.price) return { main: `${vnd(c.price)}/tuần`, ...discount(c, '/tuần') };
  return {
    main: 'Liên hệ để biết giá',
    note: c.budgetMin && c.budgetMax ? `Tham khảo ${c.budgetMin / 1000}–${c.budgetMax / 1000}k/buổi` : undefined,
  };
}

/** Khoảng giá dùng để xếp khóa vào mức ngân sách ở tab 5. */
export function priceRange(c: Course): [number, number] {
  if (c.priceType === 'contact') return [c.budgetMin ?? 0, c.budgetMax ?? 0];
  return [c.price ?? 0, c.price ?? 0];
}

export type Tier = (typeof site.budgetTiers)[number];
export const inTier = (c: Course, t: Tier) => {
  const [lo, hi] = priceRange(c);
  return lo <= t.max && hi >= t.min;
};

export const nav = [
  { href: '/', label: 'Giới thiệu' },
  { href: '/khoa-hoc', label: 'Các lớp học' },
  { href: '/uudai', label: 'Ưu đãi 500k' },
  { href: '/doi-ngu-giao-vien', label: 'Đội ngũ giáo viên' },
  { href: '/coaching-giao-vien', label: 'Coaching giáo viên' },
  { href: '/blog', label: 'Blog' },
];

/** Trang đăng ký (/uudai và phần Học phí ở trang từng khóa) */
// Tự học có hướng dẫn: giá theo số tuần
export const selfStudy = [
  { weeks: 5, price: 168000 },
  { weeks: 10, price: 129000 },
  { weeks: 20, price: 99000 },
];
// Tài khoản nhận chuyển khoản (ảnh QR ở src/assets/bank-qr.jpg)
export const bank = { name: 'VIB', owner: 'NGUYỄN NGỌC HOÀNG DUY', number: '985946824' };
/** Lớp 1-1 đóng theo tháng: số buổi một tháng = số buổi/tuần x 4 */
export function monthlyFee(id: string, c: Course) {
  if (c.priceType !== 'session' || !c.price) return undefined;
  const perMonth = (c.sessionsPerWeek ?? 2) * 4;
  const was = c.originalPrice ? c.originalPrice * perMonth : undefined;
  return { id, title: c.title, price: c.price, original: c.originalPrice, perMonth, total: c.price * perMonth, was, promo: c.promo };
}
