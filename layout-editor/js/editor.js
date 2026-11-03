/* ==========================================================================
   STARCORE Layout Studio — editor.
   State lives here; the preview iframes are dumb renderers (js/preview.js).
   Saves: localStorage (autosave) + POST /layout-editor/api/save → selected-layout.json
   (serve.py). Without serve.py it falls back to a JSON download.
   ========================================================================== */
import { TYPES, TYPE_ORDER, TONES, SPACING, COMMON_DEFAULTS, esc } from './sections.js';
import { LAYOUTS, materialise, uid, PAGES_ORDER, PAGE_LABEL, FONTS, HEADS, THEME_DEFAULTS, S as mkSection } from './layouts.js';
import { BG, src } from './content.js';
import { interpret, AI_EXAMPLES } from './ai.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LS_KEY = 'starcore-layout-editor-v1';
const SCHEMA = 'starcore.layout-editor/v1';
const DEVICES = { desktop: { w: 1440, vh: 900, label: 'Desktop · 1440' }, tablet: { w: 834, vh: 1112, label: 'Tablet · 834' }, mobile: { w: 390, vh: 844, label: 'Mobile · 390' } };
const ACCENTS = ['#1AB1B1', '#0B7E83', '#3FC6C2', '#3eb093', '#0F2B2E', '#5a5296'];
const DEFS = Object.fromEntries(LAYOUTS.map((l) => [l.id, l]));

/* ---------------- state ---------------- */
const st = {
  layouts: {}, cur: 'L01', page: 'home', sel: null, device: 'desktop', zoom: 'fit', liveBg: true,
  chosen: null, stars: {}, notes: {}, general: '', ai: [], savedAt: null, fileSavedAt: null,
};
const undo = [], redo = [];
let manifest = { groups: {} }, server = false, booted = false;

const L = () => st.layouts[st.cur];
const secs = () => L().pages[st.page];
const selSec = () => secs().find((s) => s.id === st.sel) || null;
const props = (s) => ({ ...COMMON_DEFAULTS, ...TYPES[s.type].defaults, ...s.props });

function freshAll() { for (const d of LAYOUTS) st.layouts[d.id] = materialise(d); }

/* ---------------- undo ---------------- */
function snapshot() { return JSON.stringify({ cur: st.cur, layout: L() }); }
function pushUndo() { L().edited = true; undo.push(snapshot()); if (undo.length > 80) undo.shift(); redo.length = 0; syncUndoBtns(); }
function restore(snap) { const { cur, layout } = JSON.parse(snap); st.layouts[cur] = layout; if (cur !== st.cur) st.cur = cur; }
function doUndo() { if (!undo.length) return; redo.push(snapshot()); restore(undo.pop()); afterChange({ thumbs: true }); }
function doRedo() { if (!redo.length) return; undo.push(snapshot()); restore(redo.pop()); afterChange({ thumbs: true }); }
function syncUndoBtns() { $('#undo').disabled = !undo.length; $('#redo').disabled = !redo.length; }

/* ---------------- frames ---------------- */
const frame = $('#frame'), thumbs = $('#thumbs'), lib = $('#lib');
const ready = { frame: false, thumbs: false, lib: false };
const win = (f) => f.contentWindow;

window.LXE = {
  onFrameReady(role) { ready[role] = true; if (!booted) return; if (role === 'frame') renderCanvas(); if (role === 'thumbs') renderThumbs(); if (role === 'lib') renderLib(); },
  onFrameHeight(h, role) {
    if (role === 'frame') { frame.style.height = `${h}px`; fitFrame(); }
    if (role === 'thumbs') { thumbs.style.height = `${h}px`; scaleBox(thumbs, $('#thumbs-box')); }
    if (role === 'lib') { lib.style.height = `${h}px`; scaleBox(lib, $('#lib-box')); }
  },
  onCanvasSelect(id) { select(id, { from: 'canvas' }); },
  onSheet(i, role) {
    if (role === 'thumbs') switchLayout(LAYOUTS[i].id);
    if (role === 'lib') applyVariant(libState.variants[i]);
  },
  scrollCanvasTo(top) { const z = zoomVal(); $('#stage').scrollTo({ top: Math.max(0, top * z - 60), behavior: 'smooth' }); },
};

function scaleBox(f, box) {
  const s = box.clientWidth / 1440;
  f.style.transform = `scale(${s})`;
  box.style.height = box.id === 'thumbs-box' ? '' : `${parseFloat(f.style.height || 0) * s}px`;
  // thumbs box scrolls; inner sizer keeps scroll height right
  if (box.id === 'thumbs-box') f.style.marginBottom = `${-(parseFloat(f.style.height || 0) * (1 - s))}px`;
}

function zoomVal() {
  const d = DEVICES[st.device];
  if (st.zoom !== 'fit') return st.zoom;
  const avail = $('#stage').clientWidth - 80;
  return Math.min(1, avail / d.w);
}
function fitFrame() {
  if (!booted) return;
  const d = DEVICES[st.device], z = zoomVal();
  const h = parseFloat(frame.style.height || 900);
  frame.style.width = `${d.w}px`;
  frame.style.transform = `scale(${z})`;
  const wrap = $('#frame-wrap');
  wrap.style.width = `${d.w * z}px`; wrap.style.height = `${h * z}px`;
  wrap.className = `frame-wrap ${st.device}`;
  $('#frame-label').textContent = `${L().name} · ${PAGE_LABEL[st.page]} — ${d.label}`;
  $('#zoom-val').textContent = `${Math.round(z * 100)}%`;
}

let canvasQueued = 0;
function renderCanvas() {
  if (!ready.frame || !win(frame).LX) return;
  cancelAnimationFrame(canvasQueued);
  canvasQueued = requestAnimationFrame(() => {
    win(frame).LX.render({ sections: secs(), theme: L().theme, liveBg: st.liveBg, selected: st.sel, vh: DEVICES[st.device].vh });
    fitFrame();
  });
}

let thumbT = 0;
function renderThumbs(delay = 0) {
  clearTimeout(thumbT);
  thumbT = setTimeout(() => {
    if (!ready.thumbs || !win(thumbs).LX) return;
    win(thumbs).LX.sheets(LAYOUTS.map((d) => {
      const l = st.layouts[d.id];
      return { label: `${d.id.slice(1)} · ${d.name}${st.chosen?.layoutId === d.id ? ' ✓' : ''}${st.stars[d.id] ? ' ★' : ''}`, sub: d.en, sections: l.pages.home.filter((s) => !s.hidden).slice(0, 3), theme: l.theme, on: d.id === st.cur };
    }), 900);
  }, delay);
}

/* ---------------- top bar ---------------- */
function renderTop() {
  $('#pages').innerHTML = PAGES_ORDER.map((p) => `<button data-page="${p}" aria-current="${p === st.page}">${PAGE_LABEL[p]}${p === 'home' ? '' : ' <small>템플릿</small>'}</button>`).join('');
  $$('#devices button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.dev === st.device)));
  const ch = $('#choose');
  const isChosen = st.chosen?.layoutId === st.cur;
  ch.classList.toggle('is-chosen', isChosen);
  ch.textContent = isChosen ? '✓ 선택된 레이아웃' : '이 레이아웃 선택';
  $('#cur-name').textContent = `${st.cur} ${L().name}`;
  $('#live-bg').checked = st.liveBg;
  syncUndoBtns();
}

/* ---------------- layers ---------------- */
function renderLayers() {
  const list = secs();
  $('#layers').innerHTML = list.map((s, i) => {
    const T = TYPES[s.type], v = T.variants[s.variant]?.label || s.variant;
    const isNew = /^new/.test(T.site);
    return `<li class="layer${s.id === st.sel ? ' is-sel' : ''}${s.hidden ? ' is-hidden' : ''}" data-id="${s.id}" draggable="true">
      <span class="grip" title="드래그해서 순서 변경">⋮⋮</span><span class="ic${isNew ? ' new' : ''}">${String(i + 1).padStart(2, '0')}</span>
      <span class="ln" title="${esc(T.site)}">${esc(T.label)}<small>${esc(v)}</small></span>
      <span class="acts"><button data-a="up" title="위로 (Alt+↑)">↑</button><button data-a="down" title="아래로 (Alt+↓)">↓</button><button data-a="hide" title="숨기기/보이기">${s.hidden ? '◌' : '◉'}</button><button data-a="dup" title="복제 (Ctrl+D)">⧉</button><button data-a="del" title="삭제 (Del)">✕</button></span></li>`;
  }).join('');
}

$('#layers').addEventListener('click', (e) => {
  const li = e.target.closest('.layer'); if (!li) return;
  const a = e.target.closest('[data-a]')?.dataset.a;
  if (!a) return select(li.dataset.id, { scroll: true });
  layerAction(a, li.dataset.id);
});
function layerAction(a, id) {
  const list = secs(), i = list.findIndex((s) => s.id === id);
  if (i < 0) return;
  pushUndo();
  if (a === 'up' && i > 0) list.splice(i - 1, 0, list.splice(i, 1)[0]);
  if (a === 'down' && i < list.length - 1) list.splice(i + 1, 0, list.splice(i, 1)[0]);
  if (a === 'hide') list[i].hidden = !list[i].hidden;
  if (a === 'dup') { const c = JSON.parse(JSON.stringify(list[i])); c.id = uid(c.type); list.splice(i + 1, 0, c); st.sel = c.id; }
  if (a === 'del') { list.splice(i, 1); if (st.sel === id) st.sel = null; toast('섹션을 삭제했어요 · Ctrl+Z로 되돌리기'); }
  afterChange({ thumbs: true });
}

// drag & drop
let dragId = null;
$('#layers').addEventListener('dragstart', (e) => { const li = e.target.closest('.layer'); dragId = li?.dataset.id; li?.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; });
$('#layers').addEventListener('dragend', () => { dragId = null; $$('.layer').forEach((l) => l.classList.remove('dragging', 'drag-over-top', 'drag-over-bot')); });
$('#layers').addEventListener('dragover', (e) => {
  const li = e.target.closest('.layer'); if (!li || !dragId) return;
  e.preventDefault();
  const r = li.getBoundingClientRect(), top = e.clientY < r.top + r.height / 2;
  $$('.layer').forEach((l) => l.classList.remove('drag-over-top', 'drag-over-bot'));
  li.classList.add(top ? 'drag-over-top' : 'drag-over-bot');
});
$('#layers').addEventListener('drop', (e) => {
  const li = e.target.closest('.layer'); if (!li || !dragId || li.dataset.id === dragId) return;
  e.preventDefault();
  const list = secs(), from = list.findIndex((s) => s.id === dragId);
  const r = li.getBoundingClientRect(), top = e.clientY < r.top + r.height / 2;
  pushUndo();
  const [m] = list.splice(from, 1);
  let to = list.findIndex((s) => s.id === li.dataset.id) + (top ? 0 : 1);
  list.splice(to, 0, m);
  st.sel = m.id;
  afterChange({ thumbs: true });
});

// add section popover
$('#add-sec').addEventListener('click', (e) => {
  e.stopPropagation();
  const pop = $('#add-pop');
  if (!pop.hidden) { pop.hidden = true; return; }
  const groups = { home: '홈 섹션', content: '콘텐츠 (내부 페이지에서 가져오기)', inner: '내부 페이지 전용', shell: '공통 (헤더/푸터)' };
  pop.innerHTML = Object.entries(groups).map(([g, label]) => `<h4>${label}</h4>${TYPE_ORDER.filter((t) => TYPES[t].group === g).map((t) => `<button data-t="${t}">${esc(TYPES[t].label)}<small>${esc(TYPES[t].about)}</small></button>`).join('')}`).join('');
  pop.hidden = false;
});
$('#add-pop').addEventListener('click', (e) => {
  const t = e.target.closest('[data-t]')?.dataset.t; if (!t) return;
  $('#add-pop').hidden = true;
  addSection(t, Object.keys(TYPES[t].variants)[0]);
  setTab('lib');
});
document.addEventListener('click', (e) => { if (!e.target.closest('#add-pop, #add-sec')) $('#add-pop').hidden = true; if (!e.target.closest('.menu')) { $('#more-pop').hidden = true; $('#more').setAttribute('aria-expanded', 'false'); } });

function addSection(type, variant, props = {}) {
  pushUndo();
  const list = secs(), s = mkSection(type, variant, props);
  let at = st.sel ? list.findIndex((x) => x.id === st.sel) + 1 : list.findIndex((x) => x.type === 'footer');
  if (at <= 0) at = list.length;
  list.splice(at, 0, s);
  st.sel = s.id;
  afterChange({ thumbs: true, scroll: true });
  toast(`${TYPES[type].label} 섹션을 추가했어요`);
}

/* ---------------- selection ---------------- */
function select(id, { scroll = false, from = '' } = {}) {
  st.sel = id || null;
  renderLayers();
  renderProps();
  renderLib();
  if (ready.frame) {
    const LX = win(frame).LX;
    if (scroll && id) LX.scrollTo(id); else LX.select(st.sel);
  }
  if (from === 'canvas') { const li = $(`.layer[data-id="${CSS.escape(id)}"]`); li?.scrollIntoView({ block: 'nearest' }); }
}

/* ---------------- right panel: properties ---------------- */
const field = (label, html) => `<label class="fld"><span>${label}</span>${html}</label>`;
const chips = (name, opts, cur) => `<div class="chipset" data-k="${name}">${Object.entries(opts).map(([k, v]) => `<button type="button" data-v="${k}" aria-pressed="${String(cur) === String(k)}">${esc(v)}</button>`).join('')}</div>`;

function renderProps() {
  const box = $('#tab-props');
  const s = selSec();
  if (!s) { box.innerHTML = layoutPanel(); bindLayoutPanel(box); return; }
  const T = TYPES[s.type], p = props(s);
  const fields = T.fields.map((f) => {
    const val = p[f.key];
    if (f.type === 'text') return field(f.label, `<input type="text" data-f="${f.key}" value="${esc(val ?? '')}">`);
    if (f.type === 'area') return field(f.label, `<textarea data-f="${f.key}" rows="${String(val || '').length > 60 ? 4 : 2}">${esc(val ?? '')}</textarea>`);
    if (f.type === 'number') return field(`${f.label} <b data-out="${f.key}">${val}</b>`, `<input type="range" data-f="${f.key}" data-num min="${f.min}" max="${f.max}" value="${val}">`);
    if (f.type === 'toggle') return `<label class="tglrow"><input type="checkbox" data-f="${f.key}" ${val ? 'checked' : ''}> ${f.label}</label>`;
    if (f.type === 'select') return field(f.label, `<select data-f="${f.key}">${Object.entries(f.options).map(([k, v]) => `<option value="${k}" ${k === val ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select>`);
    if (f.type === 'image') return `<div class="fld"><span>${f.label}</span><div class="img1">${val ? `<img src="${src(val)}" alt="">` : '<span class="muted">없음</span>'}<div><button type="button" data-pick="${f.key}" data-group="${f.group}">이미지 변경…</button><br><small class="muted">${esc(val || '')}</small></div></div></div>`;
    if (f.type === 'images') return `<div class="fld"><span>${f.label} (${(val || []).length})</span><div class="imgs">${(val || []).map((x) => `<img src="${src(x)}" alt="" title="${esc(x)}">`).join('')}<button type="button" class="add" data-pick="${f.key}" data-group="${f.group}" data-multi title="이미지 선택">＋</button></div></div>`;
    return '';
  }).join('');
  const accentCur = s.props.accent || '';
  box.innerHTML = `
  <div class="grp"><p class="sec-title">${esc(T.label)}</p><p class="sec-site">${esc(T.site)}</p><p class="muted" style="margin:6px 0 0;line-height:1.5">${esc(T.about)}</p></div>
  <div class="grp"><h4>변형 (Variant) <button class="mini mint" data-go-lib>예시 보기</button></h4><div class="variants">${Object.entries(T.variants).map(([k, v]) => `<button type="button" data-variant="${k}" aria-pressed="${k === s.variant}"><b>${esc(v.label)}</b><span>${esc(v.note)}</span></button>`).join('')}</div></div>
  <div class="grp"><h4>스타일</h4>
    ${field('배경 효과 (3D 픽셀)', chips('bg', Object.fromEntries(Object.entries(BG).map(([k, v]) => [k, k === 'none' ? '없음' : k.toUpperCase()])), p.bg))}
    <p class="muted" style="margin:-4px 0 10px;font-size:11px">${esc(BG[p.bg]?.label || '')}${p.bg !== 'none' ? ' · backgrounds/' + BG[p.bg].file : ''}</p>
    ${field('톤', chips('tone', TONES, p.tone))}
    ${field('여백', chips('spacing', SPACING, p.spacing))}
    <div class="fld"><span>포인트 컬러 (섹션)</span><div class="swatches" data-k="accent"><button type="button" class="inherit" data-v="" title="레이아웃 컬러 사용" aria-pressed="${!accentCur}"></button>${ACCENTS.map((c) => `<button type="button" data-v="${c}" style="background:${c}" title="${c}" aria-pressed="${accentCur.toLowerCase() === c.toLowerCase()}"></button>`).join('')}<input type="color" data-f="accent" value="${accentCur || L().theme.accent}" title="직접 선택"></div></div>
  </div>
  ${fields ? `<div class="grp"><h4>카피 · 이미지</h4>${fields}<p class="muted" style="font-size:11px;margin:0">줄바꿈 = 엔터, *단어* = 민트 강조</p></div>` : ''}
  <div class="grp"><div class="row2"><button class="btn-p" data-a="dup">복제</button><button class="btn-p danger" data-a="del">삭제</button></div>
  <button class="btn-p full" style="margin-top:8px" data-a="reset">이 섹션 기본값으로</button></div>`;
  bindSectionPanel(box, s);
}

function bindSectionPanel(box, s) {
  box.querySelectorAll('[data-variant]').forEach((b) => b.addEventListener('click', () => { pushUndo(); s.variant = b.dataset.variant; afterChange({ thumbs: true }); }));
  box.querySelector('[data-go-lib]')?.addEventListener('click', () => setTab('lib'));
  box.querySelectorAll('.chipset[data-k], .swatches[data-k]').forEach((set) => set.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-v]'); if (!b) return;
    pushUndo(); s.props[set.dataset.k] = b.dataset.v;
    if (set.dataset.k === 'accent' && !b.dataset.v) delete s.props.accent;
    afterChange({ thumbs: true });
  }));
  let armed = false;
  box.querySelectorAll('[data-f]').forEach((inp) => {
    inp.addEventListener('focus', () => { armed = false; });
    const on = () => {
      if (!armed) { pushUndo(); armed = true; }
      const k = inp.dataset.f;
      s.props[k] = inp.type === 'checkbox' ? inp.checked : inp.hasAttribute('data-num') ? Number(inp.value) : inp.value;
      const out = box.querySelector(`[data-out="${k}"]`); if (out) out.textContent = inp.value;
      afterChange({ panel: false, layers: false, thumbs: true, thumbDelay: 900 });
    };
    inp.addEventListener(inp.type === 'checkbox' || inp.tagName === 'SELECT' ? 'change' : 'input', on);
    inp.addEventListener('change', () => { armed = false; if (inp.type === 'color') afterChange({ thumbs: true }); });
  });
  box.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => openPicker(s, b.dataset.pick, b.dataset.group, b.hasAttribute('data-multi'))));
  box.querySelectorAll('[data-a]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.a === 'reset') { pushUndo(); s.props = {}; afterChange({ thumbs: true }); return; }
    layerAction(b.dataset.a, s.id);
  }));
}

function layoutPanel() {
  const l = L(), d = DEFS[st.cur], t = l.theme;
  const isChosen = st.chosen?.layoutId === st.cur;
  return `
  <div class="grp"><p class="sec-title">${st.cur} · ${esc(l.name)}</p><p class="muted" style="margin:0 0 8px">${esc(d.en)}</p>
    <div class="info"><b>어울리는 경우</b> ${esc(d.suits)}<br><b>참고 패턴</b> ${esc(d.ref)}</div>
    <div class="stars" style="margin-top:10px"><button class="star" data-star aria-pressed="${!!st.stars[st.cur]}">★ 후보</button><button class="btn-p ${isChosen ? '' : 'dark'}" data-choose>${isChosen ? '✓ 선택됨' : '이 레이아웃 선택'}</button></div>
    <p class="muted" style="font-size:11px;margin:10px 0 0">캔버스에서 섹션을 클릭하면 섹션 속성이 열립니다. 빈 곳 클릭 / Esc = 레이아웃 속성.</p></div>
  <div class="grp"><h4>레이아웃 테마</h4>
    <div class="fld"><span>포인트 컬러</span><div class="swatches" data-tk="accent">${ACCENTS.map((c) => `<button type="button" data-v="${c}" style="background:${c}" title="${c}" aria-pressed="${t.accent.toLowerCase() === c.toLowerCase()}"></button>`).join('')}<input type="color" data-tf="accent" value="${t.accent}"></div></div>
    ${field('제목 서체', `<select data-tf="font">${Object.entries(FONTS).map(([k, v]) => `<option value="${k}" ${k === t.font ? 'selected' : ''}>${v}</option>`).join('')}</select>`)}
    ${field(`디스플레이 굵기 <b data-tout="weight">${t.weight}</b>`, `<input type="range" data-tf="weight" data-num min="200" max="800" step="100" value="${t.weight}">`)}
    ${field(`모서리 반경 <b data-tout="radius">${t.radius}px</b>`, `<input type="range" data-tf="radius" data-num min="0" max="40" value="${t.radius}">`)}
    ${field(`전체 여백 배율 <b data-tout="density">${t.density}×</b>`, `<input type="range" data-tf="density" data-num min="0.6" max="1.5" step="0.05" value="${t.density}">`)}
    ${field('섹션 제목 배치', `<div class="chipset" data-tk="head">${Object.entries(HEADS).map(([k, v]) => `<button type="button" data-v="${k}" aria-pressed="${k === t.head}">${v}</button>`).join('')}</div>`)}
    ${field('페이지 바탕', `<div class="chipset" data-tk="page">${Object.entries({ white: '화이트', paper: '페이퍼', mint: '민트 틴트' }).map(([k, v]) => `<button type="button" data-v="${k}" aria-pressed="${k === t.page}">${v}</button>`).join('')}</div>`)}
  </div>
  <div class="grp"><h4>내부 페이지 템플릿</h4><p class="muted" style="margin:0 0 8px;line-height:1.5">상단 About · Curriculum · Audition · Passers 탭에서 이 레이아웃의 내부 페이지 템플릿(사이트 확정 섹션 순서)을 보고 편집할 수 있어요.</p>
    <div class="info">페이지 히어로 <b>${esc(TYPES['page-hero'].variants[l.inner.pageHero]?.label)}</b> · 서브내비 <b>${esc(TYPES.subnav.variants[l.inner.subnav]?.label)}</b> · CTA <b>${esc(TYPES.consult.variants[l.inner.cta]?.label)}</b> · 푸터 <b>${esc(TYPES.footer.variants[l.inner.footer]?.label)}</b></div>
    <button class="btn-p full" style="margin-top:8px" data-regen>이 페이지를 템플릿으로 다시 생성</button></div>`;
}
function bindLayoutPanel(box) {
  const t = L().theme;
  box.querySelector('[data-star]')?.addEventListener('click', () => toggleStar(st.cur));
  box.querySelector('[data-choose]')?.addEventListener('click', () => choose(st.cur));
  box.querySelectorAll('[data-tk]').forEach((set) => set.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-v]'); if (!b) return;
    pushUndo(); t[set.dataset.tk] = b.dataset.v; afterChange({ thumbs: true });
  }));
  let armed = false;
  box.querySelectorAll('[data-tf]').forEach((inp) => {
    inp.addEventListener('focus', () => { armed = false; });
    inp.addEventListener(inp.tagName === 'SELECT' ? 'change' : 'input', () => {
      if (!armed) { pushUndo(); armed = true; }
      const k = inp.dataset.tf; t[k] = inp.hasAttribute('data-num') ? Number(inp.value) : inp.value;
      const out = box.querySelector(`[data-tout="${k}"]`); if (out) out.textContent = k === 'radius' ? `${inp.value}px` : k === 'density' ? `${inp.value}×` : inp.value;
      afterChange({ panel: inp.tagName === 'SELECT', layers: false, thumbs: true, thumbDelay: 900 });
    });
    inp.addEventListener('change', () => { armed = false; });
  });
  box.querySelector('[data-regen]')?.addEventListener('click', () => {
    if (st.page === 'home') {
      pushUndo(); L().pages.home = materialise(DEFS[st.cur]).pages.home; st.sel = null; afterChange({ thumbs: true }); toast('홈을 레이아웃 기본값으로 되돌렸어요'); return;
    }
    pushUndo(); L().pages[st.page] = materialise({ ...DEFS[st.cur], theme: L().theme }).pages[st.page]; st.sel = null; afterChange({}); toast(`${PAGE_LABEL[st.page]} 페이지를 템플릿에서 다시 만들었어요`);
  });
}

/* ---------------- right panel: library / references ---------------- */
const libState = { type: 'hero', variants: [] };
function renderLib() {
  const s = selSec();
  if (s) libState.type = s.type;
  const T = TYPES[libState.type];
  libState.variants = Object.keys(T.variants);
  const sameType = s && s.type === libState.type;
  $('#lib-head').innerHTML = `
    <p class="muted" style="margin:0;font-size:11px">섹션 타입마다 2–4개 변형과 쓰임새·참고 패턴을 보여줘요. 미리보기를 클릭하면 ${sameType ? '선택한 섹션에 적용' : '새 섹션으로 추가'}됩니다.</p>
    <div class="lib-types">${TYPE_ORDER.map((t) => `<button data-lt="${t}" aria-pressed="${t === libState.type}">${esc(TYPES[t].label)}</button>`).join('')}</div>
    <p class="sec-title">${esc(T.label)}</p><p class="sec-site">${esc(T.site)}</p><p class="muted" style="margin:4px 0 0;line-height:1.5">${esc(T.about)}</p>
    <div class="lib-list">${libState.variants.map((k, i) => `<div class="lib-item"><b>${esc(T.variants[k].label)}${sameType && s.variant === k ? ' · 사용 중' : ''}</b><p>${esc(T.variants[k].note)}</p><small>참고: ${esc(T.variants[k].ref)}</small><button class="btn-p" data-apply="${i}">${sameType ? '적용' : '추가'}</button></div>`).join('')}</div>`;
  $$('#lib-head [data-lt]').forEach((b) => b.addEventListener('click', () => { libState.type = b.dataset.lt; if (selSec()?.type !== libState.type) { st.sel = null; renderLayers(); renderProps(); win(frame).LX?.select(null); } renderLib(); }));
  $$('#lib-head [data-apply]').forEach((b) => b.addEventListener('click', () => applyVariant(libState.variants[+b.dataset.apply])));
  if (ready.lib && win(lib).LX && !$('#tab-lib').hidden) {
    const base = sameType ? s.props : {};
    win(lib).LX.sheets(libState.variants.map((k) => ({
      label: T.variants[k].label, sub: `${T.variants[k].note}`, h: 'auto', theme: L().theme,
      sections: [{ id: `lib-${k}`, type: libState.type, variant: k, props: { ...base, bg: base.bg || 'none' } }], on: sameType && s.variant === k,
    })), 900);
  }
}
function applyVariant(v) {
  const s = selSec();
  if (s && s.type === libState.type) { pushUndo(); s.variant = v; afterChange({ thumbs: true }); toast(`${TYPES[s.type].label} → ${TYPES[s.type].variants[v].label}`); }
  else addSection(libState.type, v);
}

/* ---------------- right panel: notes & requests ---------------- */
function renderNotes() {
  const box = $('#tab-notes');
  const pend = st.ai.filter((a) => a.status !== 'applied');
  box.innerHTML = `
  <div class="grp notes"><h4>${st.cur} 레이아웃 노트</h4><textarea id="note-layout" placeholder="이 레이아웃에서 좋았던 점, 바꾸고 싶은 점…">${esc(st.notes[st.cur] || '')}</textarea></div>
  <div class="grp notes"><h4>전체 메모 (빌드 세션에 전달)</h4><textarea id="note-general" placeholder="예: 홈은 L02, 내부 페이지는 L05 템플릿으로">${esc(st.general)}</textarea></div>
  <div class="grp"><h4>AI 요청 기록 <span class="muted">${pend.length ? `미처리 ${pend.length}` : ''}</span></h4>
    ${st.ai.length ? `<ul class="log">${st.ai.slice().reverse().slice(0, 40).map((a) => `<li><span class="st ${a.status}">${a.status === 'applied' ? '적용' : a.status === 'partial' ? '일부' : '요청 저장'}</span>${esc(a.prompt)}<small>${esc(a.layoutId)} · ${esc(PAGE_LABEL[a.page] || a.page)}${a.actions?.length ? ' — ' + esc(a.actions.join(', ')) : ''}${a.unmatched?.length ? ' / 미처리: ' + esc(a.unmatched.join(', ')) : ''}</small></li>`).join('')}</ul>` : '<p class="muted" style="margin:0">아직 없어요. 캔버스 하단 ✦ AI 입력창에 한 문장으로 요청해 보세요.</p>'}
  </div>
  <div class="grp store-status"><h4>저장 위치</h4>
    ${server ? '<p style="margin:0">✓ 로컬 저장 서버 연결됨 — <b>저장</b>을 누르면 <code>starcore/layout-editor/selected-layout.json</code>에 기록됩니다 (Claude·빌드 세션이 읽는 파일).</p>' : '<p style="margin:0">⚠ 정적 서버로 열려 있어 파일에 직접 쓸 수 없어요. <b>저장</b> 시 JSON이 다운로드되니 <code>starcore/layout-editor/</code>에 <code>selected-layout.json</code>으로 넣어주세요. <code>layout-editor</code> 실행 구성(serve.py)으로 열면 자동 저장됩니다.</p>'}
    <p class="muted" style="margin:8px 0 0">자동 저장: 브라우저 localStorage · 마지막 파일 저장: ${st.fileSavedAt ? new Date(st.fileSavedAt).toLocaleString('ko-KR') : '없음'}</p></div>`;
  $('#note-layout').addEventListener('input', (e) => { st.notes[st.cur] = e.target.value; persist(); });
  $('#note-general').addEventListener('input', (e) => { st.general = e.target.value; persist(); });
}

/* ---------------- tabs ---------------- */
function setTab(name) {
  $$('.tabs [data-tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === name)));
  $('#tab-props').hidden = name !== 'props'; $('#tab-lib').hidden = name !== 'lib'; $('#tab-notes').hidden = name !== 'notes';
  if (name === 'lib') renderLib();
  if (name === 'notes') renderNotes();
}
$$('.tabs [data-tab]').forEach((b) => b.addEventListener('click', () => setTab(b.dataset.tab)));

/* ---------------- image picker ---------------- */
function openPicker(s, key, group, multi) {
  const groups = Object.keys(manifest.groups).filter((g) => g !== 'brand' || true);
  let g = groups.includes(group) ? group : groups[0];
  const cur = props(s)[key];
  let chosen = multi ? [...(cur || [])] : cur;
  const draw = () => {
    openModal(`<div class="modal-h"><b>이미지 선택 · public/img/${esc(g)}</b><div style="display:flex;gap:6px">${multi ? `<span class="muted" style="align-self:center">${chosen.length}장 선택</span><button class="btn-p dark" data-done>완료</button>` : ''}<button class="x" data-close>✕</button></div></div>
      <div class="modal-b"><div class="pick-tabs chipset">${groups.map((x) => `<button data-g="${x}" aria-pressed="${x === g}">${esc(x)} (${manifest.groups[x].length})</button>`).join('')}</div>
      <div class="pick-grid">${manifest.groups[g].map((p) => `<button data-p="${esc(p)}" aria-pressed="${multi ? chosen.includes(p) : chosen === p}" title="${esc(p)}"><img src="${src(p)}" alt="" loading="lazy"></button>`).join('')}</div></div>`);
    $$('#modal [data-g]').forEach((b) => b.addEventListener('click', () => { g = b.dataset.g; draw(); }));
    $$('#modal [data-p]').forEach((b) => b.addEventListener('click', () => {
      const p = b.dataset.p;
      if (!multi) { pushUndo(); s.props[key] = p; closeModal(); afterChange({ thumbs: true }); return; }
      chosen = chosen.includes(p) ? chosen.filter((x) => x !== p) : [...chosen, p].slice(0, 16);
      b.setAttribute('aria-pressed', String(chosen.includes(p)));
      $('#modal .modal-h .muted').textContent = `${chosen.length}장 선택`;
    }));
    $('#modal [data-done]')?.addEventListener('click', () => { pushUndo(); s.props[key] = chosen; closeModal(); afterChange({ thumbs: true }); });
  };
  draw();
}

/* ---------------- modal / compare ---------------- */
function openModal(html) { $('#modal-card').innerHTML = html; $('#modal').hidden = false; $('#modal [data-close]')?.addEventListener('click', closeModal); }
function closeModal() { $('#modal').hidden = true; $('#modal-card').innerHTML = ''; }
$('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') closeModal(); });

function openCompare() {
  openModal(`<div class="modal-h"><b>레이아웃 10종 비교 — 후보(★)를 고르고, 최종 하나를 선택하세요</b><button class="x" data-close>✕</button></div>
  <div class="modal-b"><div class="cmp">${LAYOUTS.map((d) => `<article class="cmp-card${st.chosen?.layoutId === d.id ? ' is-chosen' : ''}${d.id === st.cur ? ' is-cur' : ''}" data-id="${d.id}">
    <div class="cmp-thumb" data-open title="편집하기"><iframe data-role="cmp" data-id="${d.id}" src="preview.html?mode=sheets" loading="lazy" tabindex="-1"></iframe></div>
    <div class="cmp-body"><h3>${d.id.slice(1)} · ${esc(d.name)}<small>${esc(d.en)}</small></h3><p><b>어울림</b> ${esc(d.suits)}</p><p><b>참고</b> ${esc(d.ref)}</p>
    <div class="cmp-act"><button class="star" data-star aria-pressed="${!!st.stars[d.id]}">★</button><button class="btn-p" data-open>편집</button><button class="btn-p ${st.chosen?.layoutId === d.id ? '' : 'dark'}" data-choose>${st.chosen?.layoutId === d.id ? '✓ 선택됨' : '선택'}</button></div></div></article>`).join('')}</div></div>`);
  $$('#modal iframe[data-role="cmp"]').forEach((f) => {
    const go = () => {
      const l = st.layouts[f.dataset.id];
      if (!f.contentWindow?.LX) return setTimeout(go, 60);
      f.contentWindow.LX.sheets([{ label: '', sections: l.pages.home.filter((s) => !s.hidden).slice(0, 3), theme: l.theme }], 900);
      const s = f.parentElement.clientWidth / 1440; f.style.transform = `scale(${s})`; f.parentElement.style.height = `${900 * s}px`;
    };
    f.addEventListener('load', go, { once: true });
  });
  $$('#modal .cmp-card').forEach((c) => {
    const id = c.dataset.id;
    c.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => { closeModal(); switchLayout(id); }));
    c.querySelector('[data-star]').addEventListener('click', (e) => { toggleStar(id); e.currentTarget.setAttribute('aria-pressed', String(!!st.stars[id])); });
    c.querySelector('[data-choose]').addEventListener('click', () => { choose(id); openCompare(); });
  });
}

/* ---------------- actions ---------------- */
function switchLayout(id) {
  if (!st.layouts[id] || id === st.cur) return;
  st.cur = id; st.sel = null;
  $('#stage').scrollTo({ top: 0 });
  afterChange({ thumbs: true });
  toast(`${id} ${L().name}`);
}
function setPage(p) { st.page = p; st.sel = null; $('#stage').scrollTo({ top: 0 }); afterChange({}); }
function setDevice(d) { st.device = d; st.zoom = 'fit'; renderTop(); renderCanvas(); persist(); }
function toggleStar(id) { st.stars[id] = !st.stars[id]; if (!st.stars[id]) delete st.stars[id]; persist(); renderThumbs(); if (id === st.cur) renderProps(); }
function choose(id) {
  st.chosen = { layoutId: id, name: st.layouts[id].name, at: new Date().toISOString() };
  st.stars[id] = true;
  renderTop(); renderThumbs(); renderProps(); persist();
  save('select');
}

function afterChange({ panel = true, layers = true, thumbs: th = false, thumbDelay = 250, scroll = false } = {}) {
  renderTop();
  if (layers) renderLayers();
  if (panel) { renderProps(); if (!$('#tab-lib').hidden) renderLib(); if (!$('#tab-notes').hidden) renderNotes(); }
  renderCanvas();
  if (scroll && st.sel) setTimeout(() => win(frame).LX?.scrollTo(st.sel), 120);
  if (th) renderThumbs(thumbDelay);
  persist();
}

/* ---------------- AI prompt ---------------- */
const edApi = {
  sections: secs, layout: L, selected: selSec,
  make: (type, variant, p) => mkSection(type, variant, p),
  select: (id) => { st.sel = id; },
  setDevice: (d) => setDevice(d),
  switchLayout: (id) => switchLayout(id),
};
$('#ai').addEventListener('submit', (e) => {
  e.preventDefault();
  const prompt = $('#ai-in').value.trim();
  if (!prompt) return showHint(true);
  const { actions, unmatched } = interpret(prompt, edApi);
  const nav = actions.filter((a) => /레이아웃 L\d+|프레임으로 보기/.test(a.desc));
  const edits = actions.filter((a) => !nav.includes(a));
  if (edits.length) pushUndo();
  edits.forEach((a) => a.run());
  nav.forEach((a) => a.run());
  const status = !actions.length ? 'pending' : unmatched.length ? 'partial' : 'applied';
  st.ai.push({ at: new Date().toISOString(), layoutId: st.cur, page: st.page, sectionId: st.sel, prompt, status, actions: actions.map((a) => a.desc), unmatched });
  if (edits.length) afterChange({ thumbs: true });
  persist();
  $('#ai-in').value = '';
  const hint = $('#ai-hint');
  hint.innerHTML = actions.length
    ? `<b>적용됨</b><ul>${actions.map((a) => `<li>${esc(a.desc)}</li>`).join('')}</ul>${unmatched.length ? `<p style="margin:6px 0 0">해석하지 못한 부분 “${esc(unmatched.join(', '))}”은 요청 노트로 저장했어요 → 다음 Claude 세션이 selected-layout.json의 aiRequests에서 읽고 반영할 수 있어요.</p>` : ''}`
    : `<b>요청을 노트로 저장했어요</b><p style="margin:4px 0 0">이 문장은 로컬 규칙으로 바로 바꿀 수 없어서 <code>aiRequests</code>(상태: pending)로 저장했어요. 저장 후 Claude에게 “selected-layout.json의 요청 반영해줘”라고 하면 됩니다.</p>`;
  showHint(false, 5200);
});
function showHint(examples, ms = 6000) {
  const hint = $('#ai-hint');
  if (examples) hint.innerHTML = `<b>이렇게 말해보세요</b><ul>${AI_EXAMPLES.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  hint.classList.add('on');
  clearTimeout(showHint.t); showHint.t = setTimeout(() => hint.classList.remove('on'), ms);
}
$('#ai-in').addEventListener('focus', () => { if (!$('#ai-in').value) showHint(true, 4000); });

/* ---------------- save / export ---------------- */
function resolved(layout) {
  const pages = {};
  for (const [p, list] of Object.entries(layout.pages)) {
    pages[p] = list.filter((s) => !s.hidden).map((s, i) => ({
      order: i + 1, id: s.id, type: s.type, site: TYPES[s.type].site, variant: s.variant,
      variantLabel: TYPES[s.type].variants[s.variant]?.label, props: props(s), overrides: s.props,
    }));
  }
  return { id: layout.id, name: layout.name, en: layout.en, suits: layout.suits, ref: layout.ref, theme: layout.theme, innerTemplate: layout.inner, pages };
}
function payload(reason) {
  const pickId = st.chosen?.layoutId || null;
  return {
    schema: SCHEMA, savedAt: new Date().toISOString(), reason,
    source: 'starcore/layout-editor (Layout Studio)',
    selected: pickId ? { layoutId: pickId, name: st.layouts[pickId].name, chosenAt: st.chosen.at } : null,
    shortlist: Object.keys(st.stars).filter((k) => st.stars[k]),
    current: { layoutId: st.cur, page: st.page, device: st.device },
    layout: resolved(st.layouts[pickId || st.cur]),
    notes: { general: st.general, byLayout: st.notes },
    aiRequests: st.ai,
    assets: { imageBase: '/img/ (= starcore/public/img)', backgrounds: Object.fromEntries(Object.entries(BG).filter(([k]) => k !== 'none').map(([k, v]) => [k, `/backgrounds/${v.file}?embed`])) },
    editorState: { cur: st.cur, layouts: st.layouts },
  };
}
async function save(reason = 'save') {
  const data = payload(reason);
  if (server) {
    try {
      const r = await fetch('api/save', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error);
      st.fileSavedAt = data.savedAt; persist();
      toast(reason === 'select' ? `✓ ${data.selected.layoutId} 선택 — selected-layout.json에 저장했어요` : '✓ selected-layout.json에 저장했어요');
      if (!$('#tab-notes').hidden) renderNotes();
      return;
    } catch (err) { toast(`파일 저장 실패: ${err.message} — JSON을 내려받습니다`); }
  }
  download(data);
  toast(reason === 'select' ? `✓ ${data.selected.layoutId} 선택 — JSON을 내려받았어요. layout-editor/selected-layout.json으로 넣어주세요` : 'JSON을 내려받았어요 (정적 서버라 파일에 직접 쓸 수 없어요)');
}
function download(data = payload('download')) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  a.download = 'selected-layout.json'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function importJSON(obj) {
  if (!obj || !String(obj.schema || '').startsWith('starcore.layout-editor/')) throw new Error('스키마가 다른 파일이에요');
  const es = obj.editorState;
  // untouched layouts always come from layouts.js, so default improvements show up
  if (es?.layouts) for (const id of Object.keys(es.layouts)) if (DEFS[id] && es.layouts[id].edited) st.layouts[id] = es.layouts[id];
  if (es?.cur && st.layouts[es.cur]) st.cur = es.cur;
  if (obj.selected) st.chosen = { layoutId: obj.selected.layoutId, name: obj.selected.name, at: obj.selected.chosenAt };
  st.stars = Object.fromEntries((obj.shortlist || []).map((k) => [k, true]));
  st.notes = obj.notes?.byLayout || {}; st.general = obj.notes?.general || '';
  st.ai = obj.aiRequests || [];
  st.fileSavedAt = obj.savedAt || null;
}

let persistT = 0;
function persist() {
  clearTimeout(persistT);
  persistT = setTimeout(() => {
    st.savedAt = new Date().toISOString();
    try { localStorage.setItem(LS_KEY, JSON.stringify({ ...st, sel: null })); } catch { /* storage full or blocked */ }
  }, 300);
}

/* ---------------- toast ---------------- */
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 3200); }

/* ---------------- wiring ---------------- */
$('#pages').addEventListener('click', (e) => { const b = e.target.closest('[data-page]'); if (b) setPage(b.dataset.page); });
$('#devices').addEventListener('click', (e) => { const b = e.target.closest('[data-dev]'); if (b) setDevice(b.dataset.dev); });
$('#zoom-in').addEventListener('click', () => { st.zoom = Math.min(2, Math.round((zoomVal() + 0.1) * 10) / 10); fitFrame(); });
$('#zoom-out').addEventListener('click', () => { st.zoom = Math.max(0.2, Math.round((zoomVal() - 0.1) * 10) / 10); fitFrame(); });
$('#zoom-fit').addEventListener('click', () => { st.zoom = 'fit'; fitFrame(); });
$('#live-bg').addEventListener('change', (e) => { st.liveBg = e.target.checked; win(frame).LX && (win(frame).document.getElementById('root').innerHTML = ''); renderCanvas(); persist(); });
$('#undo').addEventListener('click', doUndo); $('#redo').addEventListener('click', doRedo);
$('#compare').addEventListener('click', openCompare);
$('#choose').addEventListener('click', () => choose(st.cur));
$('#save').addEventListener('click', () => save('save'));
$('#more').addEventListener('click', (e) => { e.stopPropagation(); const p = $('#more-pop'); p.hidden = !p.hidden; $('#more').setAttribute('aria-expanded', String(!p.hidden)); });
$('#more-pop').addEventListener('click', async (e) => {
  const a = e.target.closest('[data-act]')?.dataset.act; if (!a) return;
  $('#more-pop').hidden = true;
  if (a === 'download') download();
  if (a === 'copy') { try { await navigator.clipboard.writeText(JSON.stringify(payload('copy'), null, 2)); toast('JSON을 복사했어요'); } catch { toast('클립보드 권한이 없어요 — 다운로드를 사용하세요'); } }
  if (a === 'import') $('#import-file').click();
  if (a === 'reset-layout') { pushUndo(); st.layouts[st.cur] = materialise(DEFS[st.cur]); st.sel = null; afterChange({ thumbs: true }); toast(`${st.cur} 초기화 · Ctrl+Z로 되돌리기`); }
  if (a === 'reset-all' && confirm('10개 레이아웃의 편집·노트·선택을 모두 초기화할까요? (저장된 파일은 그대로)')) { freshAll(); Object.assign(st, { chosen: null, stars: {}, notes: {}, general: '', ai: [], sel: null }); undo.length = redo.length = 0; afterChange({ thumbs: true }); }
});
$('#import-file').addEventListener('change', async (e) => {
  const f = e.target.files[0]; if (!f) return;
  try { importJSON(JSON.parse(await f.text())); st.sel = null; afterChange({ thumbs: true }); toast('가져오기 완료'); } catch (err) { toast(`가져오기 실패: ${err.message}`); }
  e.target.value = '';
});
$('#stage').addEventListener('click', (e) => { if (e.target.id === 'stage') select(null); });
addEventListener('resize', () => { fitFrame(); scaleBox(thumbs, $('#thumbs-box')); if (!$('#tab-lib').hidden) scaleBox(lib, $('#lib-box')); });
addEventListener('keydown', (e) => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
  const mod = e.ctrlKey || e.metaKey;
  if (mod && e.key.toLowerCase() === 's') { e.preventDefault(); save('save'); return; }
  if (typing) return;
  if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? doRedo() : doUndo(); }
  else if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); doRedo(); }
  else if (mod && e.key.toLowerCase() === 'd' && st.sel) { e.preventDefault(); layerAction('dup', st.sel); }
  else if ((e.key === 'Delete' || e.key === 'Backspace') && st.sel) { e.preventDefault(); layerAction('del', st.sel); }
  else if (e.altKey && e.key === 'ArrowUp' && st.sel) { e.preventDefault(); layerAction('up', st.sel); }
  else if (e.altKey && e.key === 'ArrowDown' && st.sel) { e.preventDefault(); layerAction('down', st.sel); }
  else if (e.key === 'Escape') { if (!$('#modal').hidden) closeModal(); else select(null); }
  else if (e.key === '+' || e.key === '=') $('#zoom-in').click();
  else if (e.key === '-') $('#zoom-out').click();
  else if (e.shiftKey && e.key === '!') $('#zoom-fit').click();
});

/* ---------------- boot ---------------- */
async function boot() {
  freshAll();
  try { manifest = await (await fetch('img-manifest.json', { cache: 'no-store' })).json(); } catch { manifest = { groups: {} }; }
  let hasFile = true;
  try { const j = await (await fetch('api/ping', { cache: 'no-store' })).json(); server = j.ok === true; hasFile = !!j.hasFile; } catch { server = false; }
  let local = null, file = null;
  try { local = JSON.parse(localStorage.getItem(LS_KEY) || 'null'); } catch { local = null; }
  if (hasFile) try { const r = await fetch('selected-layout.json', { cache: 'no-store' }); if (r.ok) file = await r.json(); } catch { file = null; }
  if (file && (!local || (file.savedAt || '') > (local.savedAt || ''))) { try { importJSON(file); } catch { /* ignore bad file */ } }
  else if (local?.layouts) {
    for (const id of Object.keys(local.layouts)) if (DEFS[id] && local.layouts[id].edited) st.layouts[id] = local.layouts[id];
    for (const k of ['cur', 'page', 'device', 'liveBg', 'chosen', 'stars', 'notes', 'general', 'ai', 'fileSavedAt']) if (local[k] !== undefined) st[k] = local[k];
    if (!st.layouts[st.cur]) st.cur = 'L01';
    if (!L().pages[st.page]) st.page = 'home';
  }
  for (const l of Object.values(st.layouts)) l.theme = { ...THEME_DEFAULTS, ...l.theme };
  booted = true;
  renderTop(); renderLayers(); renderProps();
  if (win(frame)?.LX) window.LXE.onFrameReady('frame');
  if (win(thumbs)?.LX) window.LXE.onFrameReady('thumbs');
  if (win(lib)?.LX) window.LXE.onFrameReady('lib');
  if (!server) setTimeout(() => toast('정적 서버 모드: 저장 시 JSON 다운로드 (serve.py로 열면 파일에 바로 저장)'), 900);
}
boot();
