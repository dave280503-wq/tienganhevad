// Vạch sóng âm (components/Wave.astro và thanh dưới mỗi video).
// Hình dạng lấy từ âm thanh thật của video; khi video phát, phần đã nghe chuyển sang màu nhấn
// và các vạch quanh vị trí đang phát nhảy theo độ to của giọng nói.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

type Data = { d: number; v: Uint8Array };
const cache = new Map<string, Promise<Data | null>>();

function fetchData(videoSrc: string) {
  const url = videoSrc.replace(/\.mp4(\?.*)?$/, '.wave.json');
  if (!cache.has(url)) {
    cache.set(url, fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => (j ? { d: j.d, v: Uint8Array.from(atob(j.v), (c) => c.charCodeAt(0)) } : null))
      .catch(() => null));
  }
  return cache.get(url)!;
}

// Không có dữ liệu thật: tạo một đoạn "giọng nói" giả, cố định theo seed
function fake(seed: string): Data {
  let s = [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) || 1;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32;
  const a = rnd() * 6, b = rnd() * 6;
  const v = new Uint8Array(480);
  for (let i = 0; i < v.length; i++) {
    const phrase = 0.35 + 0.65 * Math.abs(Math.sin(i * 0.043 + b));
    const syllable = Math.abs(Math.sin(i * 0.23 + a));
    v[i] = 255 * Math.min(1, 0.1 + 0.9 * phrase * syllable * (0.55 + 0.45 * rnd()));
  }
  return { d: 0, v };
}

const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;

function mount(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const band = canvas.dataset.wave === 'band';
  const scope = canvas.closest<HTMLElement>(band ? '.hero-bg, .page-hero, [data-wave-scope], section, header' : '.video-card') ?? canvas.parentElement!;
  const video = scope.querySelector<HTMLVideoElement>('video[data-intro-video]');
  const label = band ? null : scope.querySelector<HTMLElement>('[data-wave-time]');
  const css = getComputedStyle(canvas);
  const rest = css.getPropertyValue('--wave-rest').trim() || 'rgb(168 204 255 / .5)';
  const on = css.getPropertyValue('--wave-on').trim() || '#ffc94a';

  let data = fake(canvas.dataset.seed || 'evad');
  let bars = new Float32Array(0);
  let w = 0, h = 0, barW = 3, gap = 3, n = 0;
  let raf = 0, visible = false, born = 0, alive = true;
  let px = 0.5, hovering = 0, hov = 0, lvl = 0, shown = '';

  const resample = () => {
    const len = data.v.length;
    bars = new Float32Array(n);
    let top = 0;
    for (let i = 0; i < n; i++) {
      const lo = Math.floor((i * len) / n), hi = Math.max(lo + 1, Math.floor(((i + 1) * len) / n));
      let max = 0, sum = 0;
      for (let k = lo; k < hi; k++) { max = Math.max(max, data.v[k]); sum += data.v[k]; }
      bars[i] = max * 0.25 + (sum / (hi - lo)) * 0.75;
      top = Math.max(top, bars[i]);
    }
    // Kéo giãn độ tương phản để nhịp nói (to, nhỏ, ngắt nghỉ) hiện rõ kể cả khi mỗi vạch gộp nhiều mẫu
    let low = top;
    for (let i = 0; i < n; i++) low = Math.min(low, bars[i]);
    low *= 0.9;
    // Trộn thêm thứ hạng của từng vạch (cân bằng biểu đồ) để video nào cũng có đủ vạch cao, vạch thấp
    const order = Array.from(bars).sort((x, y) => x - y);
    const rank = (v: number) => { let lo = 0, hi = n; while (lo < hi) { const m = (lo + hi) >> 1; if (order[m] < v) lo = m + 1; else hi = m; } return lo / Math.max(1, n - 1); };
    for (let i = 0; i < n; i++) {
      const st = Math.max(0, (bars[i] - low) / (top - low || 1));
      bars[i] = 0.08 + 0.92 * (0.4 * st + 0.6 * rank(bars[i])) ** 1.35;
    }
  };
  const layout = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    barW = band ? Math.max(3, Math.min(6, w / 230)) : 3;
    gap = band ? barW * 1.35 : 3;
    n = Math.max(8, Math.floor((w + gap) / (barW + gap)));
    resample();
    kick();
  };
  const level = (time: number) => {
    const i = Math.floor((time / (data.d || 1)) * data.v.length);
    return (data.v[Math.max(0, Math.min(data.v.length - 1, i))] || 0) / 255;
  };
  const bar = (x: number, bh: number) => {
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, (h - bh) / 2, barW, bh, barW / 2);
    else ctx.rect(x, (h - bh) / 2, barW, bh);
    ctx.fill();
  };

  const draw = (now: number) => {
    const t = now / 1000;
    const dur = data.d || video?.duration || 0;
    const active = !!video && dur > 0 && (!video.paused || video.currentTime > 0.05);
    const playing = active && !video!.paused;
    const prog = active ? video!.currentTime / dur : -1;
    lvl += ((playing ? level(video!.currentTime) : 0) - lvl) * 0.3;
    hov += (hovering - hov) * 0.14;
    // Lúc mới hiện: các vạch mọc dần từ trái sang phải
    const grow = still ? 2 : Math.max(0, now - born) / (band ? 1500 : 700) * 1.7;
    // Lúc chưa phát: một quầng màu nhấn trôi chậm qua dải sóng
    const scan = band && !active && !still ? ((t * 0.085) % 1.3) - 0.15 : -9;
    const maxH = h - 2;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n;
      let a = bars[i], tint = 0;
      if (band && !still) a *= 0.8 + 0.2 * Math.sin(t * 2 + i * 0.6);
      if (scan > -1) {
        const g = Math.exp(-(((u - scan) * 8) ** 2));
        a *= 1 + 0.3 * g; tint = g;
      }
      if (hov > 0.01) {
        const g = hov * Math.exp(-((((u - px) * w) / (band ? 110 : 34)) ** 2));
        a += g * (band ? 0.5 : 0.25) * (1.15 - a); tint = Math.max(tint, band ? g : g * 0.6);
      }
      if (active) {
        if (u <= prog) tint = 1;
        const d = Math.abs(u - prog) * n;
        if (d < 6) a *= 1 + lvl * (1 - d / 6) * (band ? 1.1 : 0.7);
        if (band) a *= 0.85 + lvl * 0.3;
      }
      a *= Math.min(1, Math.max(0, (grow - u) / 0.5)) ** 0.6;
      const bh = Math.max(barW, Math.min(1, a) * maxH);
      const x = i * (barW + gap);
      ctx.fillStyle = rest;
      bar(x, bh);
      if (tint > 0.02) { ctx.globalAlpha = Math.min(1, tint); ctx.fillStyle = on; bar(x, bh); ctx.globalAlpha = 1; }
    }
    if (label) {
      const text = active ? `${clock(video!.currentTime)} / ${clock(dur)}` : dur ? clock(dur) : '';
      if (text !== shown) label.textContent = shown = text;
    }
    return playing || hov > 0.01 || hovering > 0 || (band && !still) || grow < 1.6;
  };
  const loop = (now: number) => {
    raf = 0;
    if (!alive || !canvas.isConnected) return;
    if (draw(now) && visible && !document.hidden) raf = requestAnimationFrame(loop);
  };
  function kick() { if (alive && !raf && w) raf = requestAnimationFrame(loop); }

  // Con trỏ: dải lớn phản ứng khi chuột ở gần, thanh nhỏ dưới video thì rê để xem trước, bấm để tua
  const host = band ? scope : canvas;
  const move = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const r = canvas.getBoundingClientRect();
    px = (e.clientX - r.left) / r.width;
    const dy = Math.max(r.top - e.clientY, e.clientY - r.bottom, 0);
    hovering = band ? Math.max(0, 1 - dy / 280) : 1;
    kick();
  };
  const leave = () => { hovering = 0; kick(); };
  const seek = (e: MouseEvent) => {
    if (!video) return;
    const r = canvas.getBoundingClientRect();
    const u = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    const btn = scope.querySelector<HTMLButtonElement>('[data-video-play]');
    if (btn && !btn.hidden) btn.click();
    else if (video.paused) video.play().catch(() => {});
    const go = () => { video.currentTime = u * (video.duration || data.d || 0); kick(); };
    if (video.readyState >= 1) go(); else video.addEventListener('loadedmetadata', go, { once: true });
  };

  const ro = new ResizeObserver(layout);
  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible) { born ||= performance.now(); kick(); }
  }, { rootMargin: '80px' });
  const events = ['play', 'pause', 'seeked', 'timeupdate', 'loadedmetadata'];
  ro.observe(canvas);
  io.observe(canvas);
  host.addEventListener('pointermove', move as EventListener, { passive: true });
  host.addEventListener('pointerleave', leave);
  if (!band) canvas.addEventListener('click', seek);
  events.forEach((ev) => video?.addEventListener(ev, kick));
  document.addEventListener('visibilitychange', kick);

  const src = video && (video.dataset.full || video.getAttribute('src') || video.querySelector('source')?.getAttribute('src'));
  if (src) fetchData(src).then((d) => { if (d && alive) { data = d; if (n) resample(); kick(); } });

  document.addEventListener('astro:before-swap', () => {
    alive = false;
    cancelAnimationFrame(raf);
    ro.disconnect(); io.disconnect();
    document.removeEventListener('visibilitychange', kick);
  }, { once: true });
}

document.addEventListener('astro:page-load', () => {
  document.querySelectorAll<HTMLCanvasElement>('canvas[data-wave]').forEach((c) => {
    if (c.dataset.on) return;
    c.dataset.on = '1';
    mount(c);
  });
});
