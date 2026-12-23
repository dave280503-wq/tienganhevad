// Tạo dữ liệu sóng âm cho từng video trong public/videos (file <tên>.wave.json đặt cạnh video).
// Trang web dùng dữ liệu này để vẽ các vạch sóng âm theo đúng giọng nói trong video (src/scripts/wave.ts).
// Chạy lại mỗi khi thêm hoặc đổi video:  node scripts/make-waveforms.mjs   (máy cần cài ffmpeg)
// Video chưa có file .wave.json vẫn chạy bình thường, chỉ là sóng âm được vẽ ngẫu nhiên.
import { execFileSync } from 'node:child_process';
import { readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'public/videos';
const RATE = 8000;     // mẫu âm thanh mỗi giây
const PER_SEC = 20;    // số vạch mỗi giây
const win = RATE / PER_SEC;

for (const file of readdirSync(dir)) {
  if (!file.endsWith('.mp4') || file.endsWith('-preview.mp4')) continue; // bản preview không có tiếng
  const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', join(dir, file), '-ac', '1', '-ar', String(RATE), '-f', 's16le', '-'], { maxBuffer: 1 << 28 });
  const samples = new Int16Array(pcm.buffer, pcm.byteOffset, pcm.length >> 1);
  const rms = [];
  for (let i = 0; i + win <= samples.length; i += win) {
    let sum = 0;
    for (let k = i; k < i + win; k++) sum += samples[k] * samples[k];
    rms.push(Math.sqrt(sum / win));
  }
  // Lấy mức gần lớn nhất làm chuẩn để vài tiếng động to không đè hết phần còn lại
  const top = [...rms].sort((a, b) => a - b)[Math.floor(rms.length * 0.98)] || 1;
  const bytes = Uint8Array.from(rms, (v) => Math.round(Math.min(1, v / top) ** 0.7 * 255));
  const out = { d: +(samples.length / RATE).toFixed(2), r: PER_SEC, v: Buffer.from(bytes).toString('base64') };
  writeFileSync(join(dir, file.replace(/\.mp4$/, '.wave.json')), JSON.stringify(out));
  console.log(file, out.d + 's', bytes.length, 'vạch');
}
