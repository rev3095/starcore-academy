/* Preview frame: renders sections from data. Driven by the editor (same origin).
   mode=edit   → one page, click-to-select, height reported to the parent
   mode=sheets → stacked clipped 1440px sheets (layout thumbnails / variant library) */
import { renderSection } from './sections.js';

const mode = new URLSearchParams(location.search).get('mode') || 'edit';
const root = document.getElementById('root');
const host = () => window.parent?.LXE;
document.body.classList.add(`mode-${mode}`);

export function themeAttrs(t = {}) {
  const cls = `f-${t.font || 'outfit'} h-${t.head || 'split'}`;
  const pagebg = t.page === 'paper' ? '#f6f9f9' : t.page === 'mint' ? 'color-mix(in srgb, var(--ac) 6%, #fff)' : '#fff';
  const style = `--ac:${t.accent || '#1AB1B1'};--r:${t.radius ?? 20}px;--dens:${t.density ?? 1};--fw:${t.weight ?? 300};--pagebg:${pagebg}`;
  return { cls, style };
}

function applyTheme(el, t, vh) {
  const { cls, style } = themeAttrs(t);
  el.className = el.className.replace(/\b[fh]-\S+/g, '').trim() + ' ' + cls;
  el.setAttribute('style', `${style};--vh:${vh}px`);
}

const api = {
  render({ sections, theme, liveBg = true, selected = '', vh = 900, staticMotion = false }) {
    applyTheme(document.body, theme, vh);
    document.body.classList.toggle('static', staticMotion);
    const vis = sections.filter((s) => !s.hidden);
    const html = vis.map((s) => renderSection(s, { theme, liveBg, mode }));
    const cur = [...root.children];
    const sameOrder = cur.length === vis.length && cur.every((el, i) => el.dataset.sid === vis[i].id);
    if (!sameOrder) root.innerHTML = html.join('');
    else {
      // patch in place so live 3D background iframes are not reloaded on every edit
      const tpl = document.createElement('template');
      cur.forEach((el, i) => {
        tpl.innerHTML = html[i];
        const nx = tpl.content.firstElementChild;
        const oldBg = el.querySelector(':scope > .lx-bg'), newBg = nx.querySelector(':scope > .lx-bg');
        const bgSame = (oldBg?.getAttribute('src') || oldBg?.className || '') === (newBg?.getAttribute('src') || newBg?.className || '');
        if (!bgSame) { el.replaceWith(nx); return; }
        for (const a of ['class', 'style', 'data-label']) nx.hasAttribute(a) ? el.setAttribute(a, nx.getAttribute(a)) : el.removeAttribute(a);
        el.querySelector(':scope > .lx-in').innerHTML = nx.querySelector(':scope > .lx-in').innerHTML;
      });
    }
    api.select(selected);
    report();
  },
  select(id) {
    root.querySelectorAll('.is-sel').forEach((n) => n.classList.remove('is-sel'));
    const el = id && root.querySelector(`[data-sid="${CSS.escape(id)}"]`);
    if (el) el.classList.add('is-sel');
    return el;
  },
  scrollTo(id) {
    const el = api.select(id);
    if (el) host()?.scrollCanvasTo?.(el.offsetTop);
  },
  /** sheets: [{ key, label, sub, sections, theme, on }] */
  sheets(list, sheetH = 900) {
    root.innerHTML = list.map((s, i) => {
      const { cls, style } = themeAttrs(s.theme);
      return `<div class="sheet ${cls}${s.on ? ' is-on' : ''}" data-i="${i}" style="${style};--vh:${sheetH}px;${s.h === 'auto' ? 'height:auto;max-height:1300px' : `--sheet-h:${s.h || sheetH}px`}">
        ${s.sections.map((x) => renderSection(x, { theme: s.theme, liveBg: false, mode })).join('')}
        ${s.label ? `<div class="sheet-label">${s.label}${s.sub ? `<small>${s.sub}</small>` : ''}</div>` : ''}</div>`;
    }).join('');
    document.body.classList.add('static');
    report();
  },
};
window.LX = api;

root.addEventListener('click', (e) => {
  if (mode === 'sheets') {
    const sh = e.target.closest('.sheet');
    if (sh) host()?.onSheet?.(Number(sh.dataset.i), window.frameElement?.dataset.role);
    return;
  }
  const sec = e.target.closest('[data-sid]');
  e.preventDefault();
  if (sec) host()?.onCanvasSelect?.(sec.dataset.sid);
});

let raf = 0;
function report() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => host()?.onFrameHeight?.(document.documentElement.scrollHeight, window.frameElement?.dataset.role));
}
new ResizeObserver(report).observe(document.body);
addEventListener('load', report);
host()?.onFrameReady?.(window.frameElement?.dataset.role);
