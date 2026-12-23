// Ảnh chia sẻ link (og:image) 1200x630, tạo tự động lúc build từ tiêu đề trang.
// Chữ được vẽ thành nét nên máy build không cần cài font.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

const root = process.cwd();
// Noto Sans chỉ dùng cho ký hiệu phiên âm (/ɪ/, /θ/...) mà Plus Jakarta Sans không có
const families = [
  { id: 'plus-jakarta-sans', subsets: ['latin', 'latin-ext', 'vietnamese'] },
  { id: 'noto-sans', subsets: ['latin-ext', 'greek'] },
].flatMap(({ id, subsets }) => subsets.map((s) => ({ name: `${id}-${s}`, dir: join(root, 'node_modules/@fontsource', id, 'files') })));
const weights = [600, 800] as const;

const fonts = Promise.all(
  weights.flatMap((weight) => families.map(async ({ name, dir }) => ({
    name,
    data: await readFile(join(dir, `${name}-${weight}-normal.woff`)),
    weight,
    style: 'normal' as const,
  }))),
);
const logo = readFile(join(root, 'src/assets/evad-logo-dark.png'))
  .then((buf) => sharp(buf).resize({ width: 600 }).png().toBuffer())
  .then((buf) => `data:image/png;base64,${buf.toString('base64')}`);

const el = (type: string, style: object, children?: unknown, props: object = {}) => ({ type, props: { style, children, ...props } });

export async function ogImage(title: string, label: string) {
  const size = title.length > 60 ? 58 : title.length > 36 ? 66 : 78;
  const tree = el('div', {
    width: 1200, height: 630, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    padding: '64px 72px', backgroundColor: '#091a3d', backgroundImage: 'linear-gradient(120deg, #091a3d 35%, #1d4fae 100%)',
    fontFamily: families.map((f) => f.name).join(', '), color: '#f5f9ff',
  }, [
    el('div', { display: 'flex' }, el('div', { display: 'flex', backgroundColor: '#fbcf6e', color: '#061330', fontSize: 30, fontWeight: 800, borderRadius: 999, padding: '12px 28px' }, label)),
    el('div', { display: 'flex', fontSize: size, fontWeight: 800, lineHeight: 1.25, maxWidth: 1040 }, title),
    el('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between' }, [
      el('img', {}, undefined, { src: await logo, width: 300, height: 69 }),
      el('div', { display: 'flex', fontSize: 30, fontWeight: 600, color: '#9ac5ff' }, 'tienganhevad.com'),
    ]),
  ]);
  const svg = await satori(tree as any, { width: 1200, height: 630, fonts: await fonts });
  return sharp(Buffer.from(svg)).jpeg({ quality: 86 }).toBuffer();
}
