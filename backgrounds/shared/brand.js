// STARCORE background demos — shared brand tokens, masks, loop, pointer and preview chrome.

export const C = {
  white: '#FFFFFF',
  paper: '#F4FAFA',
  pale: '#DDF3F2',
  light: '#9FDEDC',
  mint: '#1AB1B1', // starcore.team key color
  deep: '#0B7E83',
  ink: '#0F2B2E',
};

const params = new URLSearchParams(location.search);
export const EMBED = params.has('embed');
const FRAMED = params.has('frame'); // opened inside the selector's full-screen viewer
export const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const DPR = Math.min(window.devicePixelRatio || 1, EMBED ? 1 : 2);

export const asset = (name) => new URL(`../../assets/${name}`, import.meta.url).href;

export function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

// ---------- pointer / scroll ----------
export const pointer = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0, active: false, down: false, clicks: [] };
addEventListener('pointermove', (e) => {
  pointer.x = e.clientX; pointer.y = e.clientY;
  pointer.nx = (e.clientX / innerWidth) * 2 - 1;
  pointer.ny = -((e.clientY / innerHeight) * 2 - 1);
  pointer.active = true;
});
addEventListener('pointerdown', (e) => {
  pointer.down = true;
  pointer.clicks.push({ x: e.clientX, y: e.clientY, t: performance.now() / 1000 });
  if (pointer.clicks.length > 8) pointer.clicks.shift();
});
addEventListener('pointerup', () => { pointer.down = false; });
document.documentElement.addEventListener('pointerleave', () => { pointer.active = false; });

export function scrollProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
}

// ---------- animation loop (pauses when tab hidden, respects reduced motion) ----------
export function loop(fn, { fps = 60 } = {}) {
  const t0 = performance.now();
  let last = 0;
  if (REDUCED) { requestAnimationFrame(() => fn(2.5, 0)); return; }
  const tick = (now) => {
    requestAnimationFrame(tick);
    if (document.hidden) return;
    if (now - last < 1000 / fps - 2) return;
    const dt = Math.min(0.1, (now - (last || now)) / 1000);
    last = now;
    fn((now - t0) / 1000, dt);
  };
  requestAnimationFrame(tick);
}

// ---------- shape masks ----------
// Procedural otter (placeholder brand icon). Drop assets/otter.png to replace it.
function drawOtter(ctx, x, y, s, { blink = false } = {}) {
  const P = (v) => v * s;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#000';
  // ears
  for (const ex of [22, 78]) { ctx.beginPath(); ctx.arc(P(ex), P(34), P(10), 0, Math.PI * 2); ctx.fill(); }
  // head
  ctx.beginPath(); ctx.ellipse(P(50), P(57), P(35), P(31), 0, 0, Math.PI * 2); ctx.fill();
  // little star the otter is holding up (K-POP star)
  star(ctx, P(86), P(14), P(11), P(4.6)); ctx.fill();
  ctx.globalCompositeOperation = 'destination-out';
  for (const ex of [22, 78]) { ctx.beginPath(); ctx.arc(P(ex), P(34), P(4.2), 0, Math.PI * 2); ctx.fill(); }
  // eyes
  for (const ex of [36, 64]) {
    ctx.beginPath();
    if (blink) ctx.ellipse(P(ex), P(51), P(5), P(1.3), 0, 0, Math.PI * 2);
    else ctx.arc(P(ex), P(51), P(4.8), 0, Math.PI * 2);
    ctx.fill();
  }
  // muzzle ring + nose + mouth
  ctx.lineWidth = P(2.4);
  ctx.strokeStyle = '#000';
  ctx.beginPath(); ctx.ellipse(P(50), P(68), P(15), P(10.5), 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(P(50), P(63), P(5.2), P(3.6), 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(P(44), P(71)); ctx.quadraticCurveTo(P(47), P(74), P(50), P(70.5)); ctx.quadraticCurveTo(P(53), P(74), P(56), P(71)); ctx.stroke();
  ctx.restore();
}

export function star(ctx, cx, cy, ro, ri, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 ? ri : ro;
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    ctx[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  }
  ctx.closePath();
}

const imageCache = {};
async function sourceFor(kind) {
  if (!(kind in imageCache)) {
    const file = { otter: 'otter.png', logo: 'logo.png', symbol: 'symbol.png' }[kind];
    imageCache[kind] = file ? await loadImage(asset(file)) : null;
  }
  return imageCache[kind];
}

/**
 * Rasterise a brand shape into a cols×rows grid.
 * aspect = cell height / cell width (ASCII cells are taller than wide).
 * Returns { cols, rows, cover: Float32Array (0..1), mint: Uint8Array (1 where source pixel is mint) }.
 */
export async function shapeMask(kind, cols, rows, { pad = 0.08, aspect = 1, blink = false } = {}) {
  const W = cols, H = Math.max(1, Math.round(rows * aspect));
  const cv = document.createElement('canvas');
  cv.width = W * 4; cv.height = H * 4; // supersample
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  const img = await sourceFor(kind);
  const bw = cv.width * (1 - pad * 2), bh = cv.height * (1 - pad * 2);
  if (img) {
    const s = Math.min(bw / img.width, bh / img.height);
    ctx.drawImage(img, (cv.width - img.width * s) / 2, (cv.height - img.height * s) / 2, img.width * s, img.height * s);
  } else {
    const s = Math.min(bw, bh) / 100;
    drawOtter(ctx, (cv.width - 100 * s) / 2, (cv.height - 100 * s) / 2, s, { blink });
  }
  const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
  const cover = new Float32Array(cols * rows);
  const mint = new Uint8Array(cols * rows);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let sum = 0, mintSum = 0, n = 0;
      const y0 = Math.floor((y / rows) * cv.height), y1 = Math.floor(((y + 1) / rows) * cv.height);
      for (let py = y0; py < y1; py += 2) {
        for (let px = x * 4; px < x * 4 + 4; px += 2) {
          const i = (py * cv.width + px) * 4;
          const a = d[i + 3] / 255;
          const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
          const on = a > 0.4 && lum < 0.88 ? 1 : 0;
          sum += on;
          if (on && d[i + 2] > 120 && d[i + 1] > 120 && d[i] < 90) mintSum++;
          n++;
        }
      }
      cover[y * cols + x] = n ? sum / n : 0;
      mint[y * cols + x] = mintSum > sum * 0.4 ? 1 : 0;
    }
  }
  return { cols, rows, cover, mint };
}

// ---------- preview chrome: info card + mock STARCORE hero overlay ----------
export function mountChrome({ code, name, tech, hint, family }) {
  document.title = `${code} ${name} · STARCORE BG`;
  if (EMBED) { document.documentElement.classList.add('embed'); return; }

  const ui = document.createElement('div');
  ui.className = 'sc-ui';
  ui.innerHTML = `
    <header class="sc-header">
      <a class="sc-logo" href="https://starcore.team/" target="_blank" rel="noopener"><img src="${asset('logo.png')}" alt="STARCORE"></a>
      <nav class="sc-nav"><a>스타코어 소개</a><a>커리큘럼</a><a>연합오디션</a><a>페스티벌</a><a>캠프</a><a>합격자</a></nav>
      <a class="sc-cta">상담 예약</a>
    </header>
    <section class="sc-hero">
      <p class="sc-eyebrow">K-POP IDOL AUDITION ACADEMY · SINCE 2013</p>
      <h1>별이 되는<br>지름길</h1>
      <p class="sc-sub">잠실 K-POP 아이돌 오디션 전문 아카데미 스타코어.<br>오디션 클래스부터 연합오디션, 글로벌 캠프까지.</p>
      <div class="sc-actions"><a class="sc-btn sc-btn--fill">오디션 클래스 보기</a><a class="sc-btn">연합오디션 일정</a></div>
    </section>
    <section class="sc-cards">
      <article><b>오디션 클래스</b><span>보컬 · 댄스 · 랩 · 연기</span></article>
      <article><b>연합오디션</b><span>매월 기획사 합동 오디션</span></article>
      <article><b>스타코어 페스티벌</b><span>무대 경험 & 기획사 캐스팅</span></article>
    </section>`;
  document.body.appendChild(ui);

  const panel = document.createElement('aside');
  panel.className = 'sc-panel';
  panel.innerHTML = `
    ${FRAMED ? '' : '<a class="sc-back" href="../index.html">← 시안 목록</a>'}
    <div class="sc-code ${family}">${code}</div>
    <div><strong>${name}</strong><p>${tech}</p><p class="sc-hint">${hint}</p></div>
    <button type="button" class="sc-toggle" aria-pressed="true">사이트 UI 숨기기</button>`;
  document.body.appendChild(panel);
  const btn = panel.querySelector('.sc-toggle');
  btn.addEventListener('click', () => {
    const hidden = document.documentElement.classList.toggle('ui-off');
    btn.textContent = hidden ? '사이트 UI 보기' : '사이트 UI 숨기기';
    btn.setAttribute('aria-pressed', String(!hidden));
  });
  addEventListener('keydown', (e) => { if (e.key === 'u' || e.key === 'U') btn.click(); });
}
