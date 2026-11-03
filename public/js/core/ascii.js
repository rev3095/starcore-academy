/* ==========================================================================
   ASCII 3D background
   3D point clouds (star · galaxy · music note · extruded words) are rotated,
   projected and rasterised into a monospace character grid, then slowly
   morphed into one another. Low-contrast pastel mint so it stays a backdrop.
   ========================================================================== */
const RAMP = ' .·:-=+*#%@';
const TAU = Math.PI * 2;
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); };
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/* ---------------- shape generators (unit space, y points down) ---------------- */
function starShape(N) {
  const poly = [];
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 5;
    const r = k % 2 ? 0.43 : 1;
    poly.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const inside = (x, y) => {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  const pts = [];
  while (pts.length < N * 0.74) {
    const x = rand(-1, 1), y = rand(-1, 1);
    if (!inside(x, y)) continue;
    const d = Math.hypot(x, y);
    const th = 0.36 * (1 - d) + 0.03;               // bevelled, gem-like thickness
    pts.push([x, y + 0.06, (Math.random() < 0.5 ? -1 : 1) * th * rand(0.86, 1)]);
  }
  while (pts.length < N) {                           // crisp outline
    const k = Math.floor(rand(0, 10));
    const [a, b] = [poly[k], poly[(k + 1) % 10]];
    const tt = Math.random();
    pts.push([a[0] + (b[0] - a[0]) * tt, a[1] + (b[1] - a[1]) * tt + 0.06, rand(-0.03, 0.03)]);
  }
  return pts;
}

function galaxyShape(N) {
  const pts = [];
  const arms = 3;
  for (let i = 0; i < N * 0.84; i++) {
    const arm = i % arms;
    const r = Math.pow(Math.random(), 0.55);
    const th = (arm * TAU) / arms + r * 4.6 + gauss() * 0.26 * (1.25 - r);
    pts.push([Math.cos(th) * r, gauss() * 0.035 * (1 - r * 0.6), Math.sin(th) * r]);
  }
  while (pts.length < N) {
    const r = Math.abs(gauss()) * 0.12;
    const a = rand(0, TAU), b = Math.acos(rand(-1, 1));
    pts.push([r * Math.sin(b) * Math.cos(a), r * Math.cos(b) * 0.6, r * Math.sin(b) * Math.sin(a)]);
  }
  return pts;
}

function textShape(str, N, font) {
  const c = document.createElement('canvas');
  const w = 1200, h = 320;
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = '#000';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = font;
  const m = g.measureText(str);
  const size = Math.min(1, (w * 0.92) / m.width);
  g.font = font.replace(/(\d+)px/, (_, p) => `${Math.floor(p * size)}px`);
  g.fillText(str, w / 2, h / 2);
  const data = g.getImageData(0, 0, w, h).data;
  const cand = [];
  let minX = w, maxX = 0, minY = h, maxY = 0;
  for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) {
    if (data[(y * w + x) * 4 + 3] > 140) {
      cand.push([x, y]);
      if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
  }
  if (!cand.length) return starShape(N);
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
  const half = Math.max(maxX - minX, maxY - minY) / 2;
  const pts = [];
  for (let i = 0; i < N; i++) {
    const [x, y] = cand[Math.floor(Math.random() * cand.length)];
    pts.push([(x - cx + rand(-1, 1)) / half, (y - cy + rand(-1, 1)) / half, (Math.random() < 0.5 ? -1 : 1) * rand(0.05, 0.11)]);
  }
  return pts;
}

/* sort so that morph pairs flow left → right */
const sortPts = (pts) => pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

/* ---------------- renderer ---------------- */
export function mountAscii(canvas, { mode = 'hero' } = {}) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = mode === 'hero';
  const N = hero ? (innerWidth < 700 ? 1500 : 2600) : 1300;
  const seq = hero ? ['star', 'STARCORE', 'galaxy', 'AUDITION', 'note', 'IDOL'] : ['star', 'galaxy', 'note'];
  const HOLD = 5600, MORPH = 2600;

  const shapes = {};
  const build = () => {
    const disp = '600 220px Outfit, "Pretendard Variable", sans-serif';
    for (const s of seq) {
      if (s === 'star') shapes[s] = { pts: sortPts(starShape(N)), kind: 'solid' };
      else if (s === 'galaxy') shapes[s] = { pts: sortPts(galaxyShape(N)), kind: 'galaxy' };
      else if (s === 'note') shapes[s] = { pts: sortPts(textShape('♫', N, '400 260px "Segoe UI Symbol", "Apple Symbols", "Noto Sans Symbols 2", serif')), kind: 'glyph' };
      else shapes[s] = { pts: sortPts(textShape(s, N, disp)), kind: 'text' };
    }
  };

  let W = 0, H = 0, dpr = 1, fontPx = 12, cw = 7, chh = 14, cols = 0, rows = 0;
  let dens = new Float32Array(0), stars = [];
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fontPx = hero ? Math.max(9, Math.min(13, W / 130)) : 10;
    cw = fontPx * 0.62; chh = fontPx * 1.18;
    cols = Math.ceil(W / cw); rows = Math.ceil(H / chh);
    dens = new Float32Array(cols * rows);
    const ns = Math.floor(cols * rows * (hero ? 0.010 : 0.006));
    stars = Array.from({ length: ns }, () => ({ c: Math.floor(rand(0, cols)), r: Math.floor(rand(0, rows)), p: rand(0, TAU), s: rand(0.4, 1.4), ch: '.·+*'[Math.floor(rand(0, 4))] }));
  };

  // per-shape transform → screen position
  const place = (shape, i, t, out) => {
    const [x0, y0, z0] = shape.pts[i];
    let x = x0, y = y0, z = z0, scale, cx, cy;
    const base = hero ? Math.min(W, H) * 0.4 : Math.min(W * 0.2, H * 0.4);
    cx = hero ? W / 2 + mx * 14 : W * 0.78; cy = hero ? H / 2 + my * 10 : H * 0.52;
    if (shape.kind === 'galaxy') {
      const a = t * 0.00018 + 0.6;                  // spin in-plane
      const ca = Math.cos(a), sa = Math.sin(a);
      [x, z] = [x * ca - z * sa, x * sa + z * ca];
      const tilt = 1.08 + my * 0.12;                 // view from above
      const ct = Math.cos(tilt), st = Math.sin(tilt);
      [y, z] = [y * ct - z * st, y * st + z * ct];
      const rz = 0.35 + mx * 0.1, cz = Math.cos(rz), sz = Math.sin(rz);
      [x, y] = [x * cz - y * sz, x * sz + y * cz];
      scale = base * 1.25;
    } else {
      const ry = shape.kind === 'solid' ? t * 0.00034 + mx * 0.3 : Math.sin(t * 0.0005) * 0.42 + mx * 0.25;
      const rx = (shape.kind === 'solid' ? 0.22 : Math.sin(t * 0.00037) * 0.12) + my * 0.15;
      const cy_ = Math.cos(ry), sy_ = Math.sin(ry);
      [x, z] = [x * cy_ + z * sy_, -x * sy_ + z * cy_];
      const cx_ = Math.cos(rx), sx_ = Math.sin(rx);
      [y, z] = [y * cx_ - z * sx_, y * sx_ + z * cx_];
      scale = shape.kind === 'text' ? Math.min(W * (hero ? 0.46 : 0.2), base * 2.6) : base;
    }
    const persp = 1 / (1 - z * 0.3);
    out[0] = cx + x * scale * persp;
    out[1] = cy + y * scale * persp;
    out[2] = z;
  };

  // pointer parallax
  let mx = 0, my = 0, tmx = 0, tmy = 0;
  const onMove = (e) => { tmx = (e.clientX / innerWidth - 0.5) * 2; tmy = (e.clientY / innerHeight - 0.5) * 2; };
  if (hero && !reduce) addEventListener('pointermove', onMove, { passive: true });

  const pal = [];
  const mkPal = () => {
    pal.length = 0;
    for (let k = 0; k < RAMP.length; k++) {
      const f = k / (RAMP.length - 1);
      // pastel mint (#9adcc8) → deep mint (#238a70), low alpha for a calm backdrop
      const r = Math.round(154 + (35 - 154) * f), g = Math.round(220 + (138 - 220) * f), b = Math.round(200 + (112 - 200) * f);
      const a = (hero ? 0.38 : 0.32) + f * (hero ? 0.42 : 0.3);
      pal.push(`rgba(${r},${g},${b},${a.toFixed(3)})`);
    }
  };
  mkPal();

  const A = [0, 0, 0], B = [0, 0, 0];
  let start = performance.now(), last = 0, running = true, raf = 0;

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!running) return;
    if (now - last < 33) return;                     // ~30 fps is plenty for ASCII
    last = now;
    mx += (tmx - mx) * 0.04; my += (tmy - my) * 0.04;
    const t = reduce ? 1300 : now - start;
    const cycle = HOLD + MORPH;
    const k = Math.floor(t / cycle) % seq.length;
    const local = t % cycle;
    const m = local < HOLD ? 0 : ease((local - HOLD) / MORPH);
    const sa = shapes[seq[k]], sb = shapes[seq[(k + 1) % seq.length]];

    dens.fill(0);
    const jitter = Math.sin(Math.PI * m) * 0.9;
    for (let i = 0; i < N; i++) {
      place(sa, i, t, A);
      let x = A[0], y = A[1], z = A[2];
      if (m > 0) {
        place(sb, i, t, B);
        x += (B[0] - x) * m + gauss() * jitter * cw;
        y += (B[1] - y) * m + gauss() * jitter * chh * 0.5;
        z += (B[2] - z) * m;
      }
      const c = (x / cw) | 0, r = (y / chh) | 0;
      if (c < 0 || r < 0 || c >= cols || r >= rows) continue;
      dens[r * cols + c] += 0.34 + Math.max(0, Math.min(1, (z + 0.6) / 1.2)) * 0.66;
    }

    ctx.clearRect(0, 0, W, H);
    ctx.font = `${fontPx}px "JetBrains Mono", ui-monospace, monospace`;
    ctx.textBaseline = 'top';

    // twinkling background stars
    for (const s of stars) {
      const a = Math.pow(Math.max(0, Math.sin(t * 0.0011 * s.s + s.p)), 3);
      if (a < 0.05) continue;
      ctx.fillStyle = `rgba(120, 170, 158, ${(0.08 + a * 0.32).toFixed(3)})`;
      ctx.fillText(s.ch, s.c * cw, s.r * chh);
    }
    // shape, bucketed by brightness level to minimise style changes
    for (let lvl = 1; lvl < RAMP.length; lvl++) {
      ctx.fillStyle = pal[lvl];
      const ch = RAMP[lvl];
      for (let idx = 0; idx < dens.length; idx++) {
        const d = dens[idx];
        if (!d) continue;
        const l = Math.min(RAMP.length - 1, 1 + Math.floor(d * 1.9));
        if (l !== lvl) continue;
        ctx.fillText(ch, (idx % cols) * cw, ((idx / cols) | 0) * chh);
      }
    }
    if (reduce) { cancelAnimationFrame(raf); }
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(canvas);
  const vis = new IntersectionObserver(([e]) => { running = e.isIntersecting && !document.hidden; }, { threshold: 0 });
  vis.observe(canvas);
  document.addEventListener('visibilitychange', () => { running = !document.hidden; });

  const go = () => { build(); resize(); raf = requestAnimationFrame(frame); };
  (document.fonts?.ready || Promise.resolve()).then(go, go);

  return () => { cancelAnimationFrame(raf); ro.disconnect(); vis.disconnect(); removeEventListener('pointermove', onMove); };
}
