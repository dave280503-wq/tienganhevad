// Hiệu ứng và tương tác dùng chung. Chạy lại sau mỗi lần chuyển trang (ClientRouter).
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));

/* ---------- Gắn một lần, dùng event delegation ---------- */
document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;

  const tier = t.closest<HTMLElement>('[data-tier]');
  if (tier) selectTier(tier.dataset.tier!);

  const go = t.closest<HTMLElement>('[data-go]');
  const rotator = go?.closest<HTMLElement>('[data-rotator]');
  if (go && rotator) {
    showSlide(rotator, Number(go.dataset.go));
    startRotator(); // bấm chọn thì đếm lại từ đầu
  }

  const zoom = t.closest<HTMLElement>('[data-zoom]');
  if (zoom) {
    const box = document.getElementById('lightbox') as HTMLDialogElement | null;
    const img = box?.querySelector('img');
    if (box && img) {
      img.src = zoom.dataset.zoom!;
      img.alt = zoom.dataset.alt ?? '';
      box.showModal();
      document.getElementById('cursor')?.classList.remove('on');
    }
  }
  if (t.id === 'lightbox' || t.closest('[data-close]')) (document.getElementById('lightbox') as HTMLDialogElement | null)?.close();

  const btn = t.closest<HTMLElement>('.btn');
  if (btn && !reduce) {
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height);
    const dot = document.createElement('span');
    dot.className = 'ripple';
    dot.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
    btn.append(dot);
    dot.addEventListener('animationend', () => dot.remove());
  }
});

/* ---------- Con trỏ chuột ---------- */
let cursorX = 0, cursorY = 0, cursorTX = 0, cursorTY = 0, cursorRaf = 0;
function cursorLoop() {
  cursorRaf = 0;
  const el = document.getElementById('cursor');
  if (!el) return;
  cursorX += (cursorTX - cursorX) * 0.22;
  cursorY += (cursorTY - cursorY) * 0.22;
  el.style.transform = `translate(${cursorX.toFixed(1)}px, ${cursorY.toFixed(1)}px)`;
  if (Math.abs(cursorTX - cursorX) + Math.abs(cursorTY - cursorY) > 0.4) cursorRaf = requestAnimationFrame(cursorLoop);
}

document.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  const t = e.target as HTMLElement;
  if (!t.closest) return;

  // Nút: màu loang ra từ chỗ con trỏ
  const btn = t.closest<HTMLElement>('.btn');
  if (btn) {
    const r = btn.getBoundingClientRect();
    btn.style.setProperty('--fx', `${e.clientX - r.left}px`);
    btn.style.setProperty('--fy', `${e.clientY - r.top}px`);
  }
  // Thẻ sáng lên theo con trỏ
  const spot = t.closest<HTMLElement>('.spot');
  if (spot) {
    const r = spot.getBoundingClientRect();
    spot.style.setProperty('--mx', `${e.clientX - r.left}px`);
    spot.style.setProperty('--my', `${e.clientY - r.top}px`);
  }
  if (reduce) return;
  // Nghiêng 3D theo con trỏ
  const tilt = t.closest<HTMLElement>('[data-tilt]');
  if (tilt) {
    const r = tilt.getBoundingClientRect();
    const max = Number(tilt.dataset.tilt) || 6;
    tilt.style.setProperty('--rx', `${(-((e.clientY - r.top) / r.height - 0.5) * max).toFixed(2)}deg`);
    tilt.style.setProperty('--ry', `${(((e.clientX - r.left) / r.width - 0.5) * max * 1.3).toFixed(2)}deg`);
  }
  // Nút hút nhẹ về phía con trỏ
  const mag = t.closest<HTMLElement>('[data-magnetic]');
  if (mag) {
    const r = mag.getBoundingClientRect();
    mag.style.translate = `${((e.clientX - r.left - r.width / 2) * 0.14).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * 0.22).toFixed(1)}px`;
  }
  // Nhãn tròn trên ảnh phóng to được, video, thẻ khóa học
  if (fine) {
    const el = document.getElementById('cursor');
    const hit = t.closest<HTMLElement>('[data-cursor], [data-zoom], [data-video-play]');
    const kind = hit ? hit.dataset.cursor || (hit.matches('[data-zoom]') ? 'zoom' : 'play') : '';
    cursorTX = e.clientX; cursorTY = e.clientY;
    if (el) {
      if (kind) el.dataset.kind = kind;
      if (kind && !el.classList.contains('on')) { cursorX = cursorTX; cursorY = cursorTY; }
      el.classList.toggle('on', Boolean(kind));
      if (!cursorRaf) cursorRaf = requestAnimationFrame(cursorLoop);
    }
  }
}, { passive: true });

document.addEventListener('pointerout', (e) => {
  const el = (e.target as HTMLElement).closest?.<HTMLElement>('[data-tilt], [data-magnetic]');
  if (!el || el.contains(e.relatedTarget as Node)) return;
  el.style.removeProperty('--rx');
  el.style.removeProperty('--ry');
  if (el.matches('[data-magnetic]')) el.style.translate = '';
});

/* ---------- Chọn mức học phí (trang tìm khóa theo ngân sách) ---------- */
function selectTier(id: string) {
  document.querySelectorAll<HTMLElement>('[data-tier]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tier === id)));
  document.querySelectorAll<HTMLElement>('[data-panel]').forEach((p) => {
    const show = p.dataset.panel === id;
    p.hidden = !show;
    p.classList.remove('panel-in');
    if (show && !reduce) {
      void p.offsetWidth; // chạy lại animation
      p.classList.add('panel-in');
    }
  });
}

/* ---------- Lời nhắn học viên tự chuyển ---------- */
const hiddenSlide = ['pointer-events-none', 'translate-y-3', 'opacity-0'];
let rotTimers: ReturnType<typeof setInterval>[] = [];

function showSlide(root: HTMLElement, index: number) {
  const slides = root.querySelectorAll<HTMLElement>('[data-slide]');
  const i = (index + slides.length) % slides.length;
  slides.forEach((s, n) => {
    s.classList.toggle('on', n === i);
    hiddenSlide.forEach((c) => s.classList.toggle(c, n !== i));
    if (n === i) s.removeAttribute('aria-hidden');
    else s.setAttribute('aria-hidden', 'true');
  });
  root.querySelectorAll<HTMLElement>('[data-go]').forEach((b) => b.setAttribute('aria-current', String(Number(b.dataset.go) === i)));
}

// Mỗi khối [data-rotator] tự chuyển theo data-interval (mặc định 6,5 giây), dừng khi rê chuột vào
function startRotator() {
  rotTimers.forEach(clearInterval);
  rotTimers = [];
  if (reduce) return;
  document.querySelectorAll<HTMLElement>('[data-rotator]').forEach((root) => {
    const every = Number(root.dataset.interval) || 6500;
    root.style.setProperty('--rot', `${every}ms`);
    rotTimers.push(setInterval(() => {
      if (root.matches(':hover, :focus-within') || !root.isConnected) return;
      const slides = [...root.querySelectorAll('[data-slide]')];
      showSlide(root, slides.findIndex((s) => s.classList.contains('on')) + 1);
    }, every));
  });

  // Đồng hồ buổi học chạy từng giây
  const clock = document.querySelector<HTMLElement>('[data-call-timer]');
  if (clock) {
    let [m, s] = clock.textContent!.split(':').map(Number);
    rotTimers.push(setInterval(() => {
      s = (s + 1) % 60;
      if (s === 0) m++;
      clock.textContent = `${m}:${String(s).padStart(2, '0')}`;
    }, 1000));
  }
}

/* ---------- Tiêu đề được "nói" ra khi cuộn tới ---------- */
function initSpeak() {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target);
    en.target.classList.remove('speak-wait');
  }), { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll<HTMLElement>('main h2').forEach((h) => {
    if (h.dataset.spoken || h.closest('a, [data-panel], dialog, .post, [data-hero]')) return;
    h.dataset.spoken = '1';
    if (h.getBoundingClientRect().top < innerHeight * 0.9) return; // đang thấy rồi thì để yên
    // Có dấu câu dính liền sau cụm tô màu thì bỏ qua, tránh dấu câu rớt xuống dòng
    if ([...h.childNodes].some((n) => n.nodeType === 3 && /^\S/.test(n.textContent!) && n.previousSibling)) return;
    const original = [...h.childNodes].map((n) => n.cloneNode(true));
    const walk = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
    const texts: Text[] = [];
    while (walk.nextNode()) texts.push(walk.currentNode as Text);
    let i = 0;
    texts.forEach((t) => {
      const frag = document.createDocumentFragment();
      t.data.split(/(\s+)/).forEach((part) => {
        if (!part.trim()) return frag.append(part && ' ');
        const w = document.createElement('span');
        w.className = 'word';
        w.dataset.w = part;
        w.style.setProperty('--i', String(i++));
        const inner = document.createElement('span');
        inner.textContent = part;
        w.append(inner);
        frag.append(w);
      });
      t.replaceWith(frag);
    });
    if (!i) return;
    h.classList.add('speaking', 'speak-wait');
    // Nói xong thì trả lại chữ nguyên bản
    let left = i;
    h.addEventListener('animationend', () => {
      if (--left > 0) return;
      h.classList.remove('speaking');
      h.replaceChildren(...original);
    });
    io.observe(h);
  });
}

/* ---------- Đoạn giới thiệu sáng dần theo nhịp cuộn ---------- */
let reading: { root: HTMLElement; words: HTMLElement[] }[] = [];
function initReading() {
  reading = [];
  if (reduce) return;
  document.querySelectorAll<HTMLElement>('[data-read]').forEach((root) => {
    if (!root.dataset.split) {
      root.dataset.split = '1';
      const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const texts: Text[] = [];
      while (walk.nextNode()) texts.push(walk.currentNode as Text);
      texts.forEach((t) => {
        const frag = document.createDocumentFragment();
        t.data.split(/(\s+)/).forEach((part) => {
          if (!part.trim()) return frag.append(part);
          const w = document.createElement('span');
          w.className = 'read-w';
          w.textContent = part;
          frag.append(w);
        });
        t.replaceWith(frag);
      });
    }
    reading.push({ root, words: [...root.querySelectorAll<HTMLElement>('.read-w')] });
  });
}
function updateReading() {
  reading = reading.filter(({ root, words }) => {
    const r = root.getBoundingClientRect();
    // Bắt đầu khi đoạn vừa vào màn hình, xong khi giữa đoạn tới giữa màn hình
    const p = (innerHeight * 0.92 - r.top) / (innerHeight * 0.42 + r.height * 0.5);
    const n = Math.ceil(clamp(p) * words.length);
    words.forEach((w, i) => { if (i < n) { w.classList.add('on'); w.closest('.mark')?.classList.add('on'); } });
    if (n < words.length) return true;
    setTimeout(() => root.classList.add('read-done'), 800);
    return false;
  });
}

/* ---------- Sợi chỉ nối các bước ---------- */
let threads: HTMLElement[] = [];
function initThread() {
  threads = reduce ? [] : [...document.querySelectorAll<HTMLElement>('.thread')];
  if (reduce) document.querySelectorAll('.thread li').forEach((li) => li.classList.add('on'));
}
function updateThreads() {
  threads.forEach((el) => {
    const r = el.getBoundingClientRect();
    const p = innerWidth >= 1024
      ? (innerHeight * 0.86 - r.top) / (innerHeight * 0.45)
      : (innerHeight * 0.7 - r.top) / r.height;
    const v = clamp(p);
    el.style.setProperty('--p', v.toFixed(3));
    const items = el.querySelectorAll('li');
    items.forEach((li, i) => li.classList.toggle('on', v > 0.02 && v >= (i / items.length) * 0.98));
  });
}

/* ---------- Thanh điều hướng: ẩn khi cuộn xuống, hiện khi cuộn lên ---------- */
let lastY = 0;
function updateHeader() {
  const header = document.querySelector('.site-header');
  if (!header || Math.abs(scrollY - lastY) < 6) return;
  header.classList.toggle('away', scrollY > lastY && scrollY > 500);
  lastY = scrollY;
}
function initNav() {
  lastY = scrollY;
  const row = document.querySelector<HTMLElement>('.nav-row > div');
  const pill = row?.querySelector<HTMLElement>('.nav-pill');
  if (!row || !pill) return;
  document.querySelector('.site-header')?.classList.remove('away');
  // Thanh này được giữ nguyên giữa các trang nên tự cập nhật mục đang mở
  const path = location.pathname.replace(/\/$/, '');
  const links = [...row.querySelectorAll<HTMLAnchorElement>('a')];
  links.forEach((a) => {
    const href = a.getAttribute('href')!;
    if (href === '/' ? path === '' : path === href || path.startsWith(`${href}/`)) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  const to = (a?: HTMLElement | null) => {
    if (!a) return pill.classList.remove('ready');
    pill.style.setProperty('--x', `${a.offsetLeft}px`);
    pill.style.setProperty('--w', `${a.offsetWidth}px`);
    requestAnimationFrame(() => pill.classList.add('ready'));
  };
  const current = () => row.querySelector<HTMLElement>('[aria-current="page"]');
  // Điện thoại: đưa mục đang mở vào giữa thanh vuốt ngang
  const here = current();
  const scroller = row.parentElement!;
  if (here) scroller.scrollLeft = here.offsetLeft - (scroller.clientWidth - here.offsetWidth) / 2;
  to(here);
  document.fonts?.ready.then(() => to(current()));
  if (row.dataset.ready) return;
  row.dataset.ready = '1';
  links.forEach((a) => a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') to(a); }));
  row.addEventListener('pointerleave', () => to(current()));
}

/* ---------- Theo nhịp cuộn ---------- */
function updateProgress() {
  const bar = document.getElementById('progress');
  if (!bar) return;
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
}
// Đầu trang lùi ra sau khi tờ giấy sáng trượt lên
function updateHero() {
  if (reduce || innerWidth < 768) return;
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;
  const height = hero.offsetHeight;
  const start = Math.max(0, hero.offsetTop + height - innerHeight);
  const p = clamp((scrollY - start) / (Math.min(innerHeight, height) * 0.85));
  hero.style.setProperty('--hp', p.toFixed(3));
}
// Ảnh trôi chậm hơn nội dung khi cuộn
function updateParallax() {
  if (reduce) return;
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) return;
    const offset = (r.top + r.height / 2 - innerHeight / 2) * Number(el.dataset.parallax);
    el.style.translate = `0 ${offset.toFixed(1)}px`;
  });
}
function onScroll() {
  updateProgress();
  updateHeader();
  updateHero();
  updateReading();
  updateThreads();
  updateParallax();
}
let queued = false;
addEventListener('scroll', () => {
  if (queued) return;
  queued = true;
  document.getElementById('cursor')?.classList.remove('on');
  requestAnimationFrame(() => { onScroll(); queued = false; });
}, { passive: true });
addEventListener('resize', () => requestAnimationFrame(onScroll), { passive: true });

/* ---------- Chạy mỗi lần vào trang ---------- */
function init() {
  document.documentElement.classList.add('js');
  startRotator();
  initNav();
  initReading();
  initThread();
  onScroll();

  // Gạch giá gốc khi khối giá cuộn vào màn hình
  document.querySelectorAll<HTMLElement>('[data-strike]').forEach((el) => {
    if (reduce || !('IntersectionObserver' in window)) return el.classList.add('struck');
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      el.classList.add('struck');
      io.disconnect();
    }, { threshold: 0.6 });
    io.observe(el);
  });

  const first = document.querySelector<HTMLElement>('[data-tier]');
  if (first) selectTier(first.dataset.tier!);

  // Hiện ra một lần khi cuộn tới: ảnh mọc lên, xấp tin nhắn xòe ra, biểu tượng tự vẽ
  document.querySelectorAll<SVGGeometryElement>('[data-draw] path, [data-draw] circle').forEach((p) => p.setAttribute('pathLength', '1'));
  const once = document.querySelectorAll<HTMLElement>('[data-wipe], .fan, [data-draw]');
  if (reduce || !('IntersectionObserver' in window)) return once.forEach((el) => el.classList.add('in'));
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in');
    io.unobserve(en.target);
  }), { threshold: 0.25 });
  once.forEach((el) => {
    if (!el.matches('[data-wipe]')) return io.observe(el);
    // Ảnh đang bị cắt hết nên trình duyệt coi là không thấy: theo dõi khung bao ngoài thay cho ảnh
    const wio = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      el.classList.add('in');
      wio.disconnect();
    }, { threshold: 0.2 });
    wio.observe(el.parentElement!);
  });

  // Thẻ, hình, mục trong lưới: mọc lên lần lượt
  const rio = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target as HTMLElement;
    el.classList.add('in');
    rio.unobserve(el);
    // Bỏ lớp reveal sau khi xong để hover của phần tử không bị trễ theo delay
    setTimeout(() => el.classList.remove('reveal', 'in'), 1000 + parseInt(el.style.getPropertyValue('--d') || '0'));
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll<HTMLElement>('[data-reveal], [data-stagger] > *, main figure, main .card, main .placeholder').forEach((el) => {
    if (el.classList.contains('reveal') || el.closest('[data-panel], .ticker, [data-rotator], [data-wipe], [data-hero], dialog') || el.querySelector('[data-wipe]')) return;
    if (el.getBoundingClientRect().top < innerHeight * 0.85) return; // đang thấy rồi thì để yên
    const i = [...(el.parentElement?.children ?? [])].indexOf(el);
    el.style.setProperty('--d', `${Math.min(i, 5) * 80}ms`);
    el.classList.add('reveal');
    rio.observe(el);
  });

  initSpeak();
}

document.addEventListener('astro:page-load', init);

// Đếm số khi cuộn tới
document.addEventListener('astro:page-load', () => {
  if (reduce) return;
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const suffix = el.dataset.suffix ?? '';
    el.textContent = `0${suffix}`;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min((t - t0) / 1400, 1);
        el.textContent = `${Math.round(end * (1 - (1 - p) ** 3))}${suffix}`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
  });
});
