/* ==========================================================================
   App shell: header · footer · auth state · cart · modal · toast · reveal
   ========================================================================== */
import { t, apply, setLang, getLang, LANGS, LANG_LABEL } from './i18n.js';
import { logo } from './logo.js';
import { CONTACT } from '../data/content.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const ICON = {
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" stroke-linecap="round"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 8h14l-1 12H6L5 8Z" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 0 1 6 0v2" stroke-linecap="round"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 8h16M4 16h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  arrow: '<svg class="arr" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l16-8-6 16-2-7-8-1Z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2Z" stroke-linejoin="round"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 4c4.97 0 9 3.13 9 7s-4.03 7-9 7c-.9 0-1.8-.1-2.6-.3L5 20l1.2-3.6C4.2 15.1 3 13.2 3 11c0-3.87 4.03-7 9-7Z" stroke-linejoin="round"/></svg>',
  insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5v5l4.5-2.5L10 9.5Z" fill="currentColor"/></svg>',
  lock: '<svg class="lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  laurel: '<svg class="laurel" viewBox="0 0 48 48" fill="none" stroke="#3eb093" stroke-width="1.4" stroke-linecap="round"><path d="M16 40c-6-4-9-11-8-19M32 40c6-4 9-11 8-19"/><path d="M9 26c2 0 4 1 5 3M8 20c2 .5 3.5 2 4 4M10 33c2-.5 4 0 5 2M39 26c-2 0-4 1-5 3M40 20c-2 .5-3.5 2-4 4M38 33c-2-.5-4 0-5 2"/><path d="M24 12l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7Z" fill="#c4ebdf" stroke="#3eb093"/></svg>',
};

/* ---------------- API ---------------- */
export async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch(path, {
    method,
    headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' },
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'same-origin',
  });
  let data = {};
  try { data = await res.json(); } catch { /* empty */ }
  if (!res.ok) {
    const err = new Error(data.error || `HTTP_${res.status}`);
    err.code = data.error || `HTTP_${res.status}`;
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}
export const errText = (e) => { const k = `err.${e.code}`; const s = t(k); return s === k ? t('c.error') : s; };

/* ---------------- state ---------------- */
export const state = { user: null, config: null };

/* ---------------- cart (localStorage) ---------------- */
const CART_KEY = 'sc_cart';
export const cart = {
  get() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } },
  set(items) { localStorage.setItem(CART_KEY, JSON.stringify(items)); window.dispatchEvent(new Event('cartchange')); },
  add(p, qty = 1) {
    const items = cart.get();
    const it = items.find((i) => i.id === p.id);
    if (it) it.qty = Math.min(it.qty + qty, 10);
    else items.push({ id: p.id, name: p.name, price: p.price, image: p.image, qty });
    cart.set(items);
  },
  remove(id) { cart.set(cart.get().filter((i) => i.id !== id)); },
  qty(id, q) { cart.set(cart.get().map((i) => (i.id === id ? { ...i, qty: Math.min(Math.max(q, 1), 10) } : i))); },
  clear() { cart.set([]); },
  count() { return cart.get().reduce((s, i) => s + i.qty, 0); },
  total() { return cart.get().reduce((s, i) => s + i.qty * i.price, 0); },
};

/* ---------------- header ---------------- */
const NAV = [['about', '/about'], ['curriculum', '/curriculum'], ['audition', '/audition'], ['community', '/community'], ['store', '/store']];

function langSwitch() {
  return `<div class="lang" role="group" aria-label="Language">${LANGS.map((l) => `<button type="button" data-lang="${l}" aria-pressed="${l === getLang()}">${LANG_LABEL[l]}</button>`).join('')}</div>`;
}

function renderHeader(page) {
  const el = $('#site-header');
  if (!el) return;
  const links = NAV.map(([k, href]) => `<a class="nav-link" href="${href}" ${page === k ? 'aria-current="page"' : ''}>${k}</a>`).join('');
  el.outerHTML = `
  <header class="site-header" id="site-header">
    <div class="bar">
      ${logo({ tag: 'a', size: 'logo-sm' })}
      <div class="tools">
        <nav class="nav" aria-label="Main">${links}</nav>
        ${langSwitch()}
        <a class="icon-btn" id="hdr-user" href="/login" aria-label="${t('nav.login')}">${ICON.user}</a>
        <button class="icon-btn" id="hdr-cart" type="button" aria-label="${t('nav.cart')}">${ICON.bag}<span class="count" hidden>0</span></button>
        <button class="icon-btn menu-btn" id="hdr-menu" type="button" aria-label="${t('nav.menu')}" aria-expanded="false">${ICON.menu}</button>
      </div>
    </div>
  </header>
  <div class="mobile-nav" id="mobile-nav" aria-hidden="true">
    <button class="icon-btn close" type="button" aria-label="${t('c.close')}">${ICON.close}</button>
    ${NAV.map(([k, href]) => `<a href="${href}">${k.toUpperCase()}</a>`).join('')}
    <a href="/contact" data-i18n="nav.contact">${t('nav.contact')}</a>
    ${langSwitch()}
  </div>`;

  const header = $('#site-header');
  const onScroll = () => header.classList.toggle('is-solid', scrollY > 24 || !document.body.classList.contains('is-home'));
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  window.addEventListener('langchange', () => {
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === getLang())));
    updateUserIcon();
  });

  const mnav = $('#mobile-nav');
  const toggle = (open) => { mnav.classList.toggle('is-open', open); mnav.setAttribute('aria-hidden', String(!open)); $('#hdr-menu').setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : ''; };
  $('#hdr-menu').addEventListener('click', () => toggle(true));
  $('.close', mnav).addEventListener('click', () => toggle(false));

  $('#hdr-cart').addEventListener('click', () => openCart());
  const updateCount = () => { const n = cart.count(); const c = $('#hdr-cart .count'); c.textContent = n; c.hidden = n === 0; };
  updateCount();
  window.addEventListener('cartchange', updateCount);
}

function updateUserIcon() {
  const a = $('#hdr-user');
  if (!a) return;
  if (state.user) { a.href = state.user.role === 'admin' ? '/admin' : '/mypage'; a.setAttribute('aria-label', t('nav.mypage')); a.title = state.user.name; }
  else { a.href = '/login'; a.setAttribute('aria-label', t('nav.login')); a.title = t('nav.login'); }
}

/* ---------------- footer ---------------- */
function renderFooter() {
  const el = $('#site-footer');
  if (!el) return;
  el.outerHTML = `
  <footer class="site-footer" id="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          ${logo({ tag: 'a' })}
          <p class="footer-tag" data-i18n="f.tagline">${t('f.tagline')}</p>
          <div class="sns">
            <a href="${CONTACT.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.insta}</a>
            <a href="${CONTACT.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${ICON.youtube}</a>
            <button type="button" data-livechat aria-label="${t('c.live')}">${ICON.chat}</button>
          </div>
        </div>
        <div>
          <h4 data-i18n="f.menu">${t('f.menu')}</h4>
          <ul>${NAV.map(([k, href]) => `<li><a href="${href}">${k.toUpperCase()}</a></li>`).join('')}<li><a href="/passers" data-i18n="nav.passers">${t('nav.passers')}</a></li></ul>
        </div>
        <div>
          <h4 data-i18n="f.contact">${t('f.contact')}</h4>
          <ul>
            <li><a href="${CONTACT.tel}">${CONTACT.phone}</a></li>
            <li><button type="button" class="link-btn" data-livechat data-i18n="c.live">${t('c.live')}</button></li>
            <li><a href="/contact" data-i18n="nav.contact">${t('nav.contact')}</a></li>
            <li data-i18n="f.address">${t('f.address')}</li>
          </ul>
        </div>
        <div>
          <h4 data-i18n="f.hours">${t('f.hours')}</h4>
          <ul><li data-i18n="f.weekday">${t('f.weekday')}</li><li data-i18n="f.sat">${t('f.sat')}</li><li data-i18n="f.closed">${t('f.closed')}</li></ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span data-i18n="f.copy">${t('f.copy')}</span>
        <nav><a href="/policy#privacy" data-i18n="f.privacy">${t('f.privacy')}</a><a href="/policy#terms" data-i18n="f.terms">${t('f.terms')}</a><a href="/policy#refund" data-i18n="f.refund">${t('f.refund')}</a></nav>
      </div>
    </div>
  </footer>`;
}

/* ---------------- toast / modal ---------------- */
let toastTimer;
export function toast(msg) {
  let el = $('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.textContent = msg;
  requestAnimationFrame(() => el.classList.add('is-on'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-on'), 2600);
}

export function modal(content, { size = '', label = '' } = {}) {
  const ov = document.createElement('div');
  ov.className = 'overlay';
  ov.innerHTML = `<div class="modal ${size}" role="dialog" aria-modal="true" aria-label="${esc(label)}"><button class="icon-btn x" type="button" aria-label="${t('c.close')}">${ICON.close}</button><div class="mbody"></div></div>`;
  const body = $('.mbody', ov);
  if (typeof content === 'string') body.innerHTML = content; else body.append(content);
  document.body.append(ov);
  document.body.style.overflow = 'hidden';
  const prev = document.activeElement;
  requestAnimationFrame(() => { ov.classList.add('is-open'); $('.x', ov).focus(); });
  const close = () => {
    ov.classList.remove('is-open');
    document.body.style.overflow = '';
    removeEventListener('keydown', onKey);
    setTimeout(() => ov.remove(), 300);
    prev?.focus?.();
  };
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  addEventListener('keydown', onKey);
  ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
  $('.x', ov).addEventListener('click', close);
  return { el: ov, body, close };
}

export function lightbox(src, alt = '') {
  const m = modal(`<img src="${esc(src)}" alt="${esc(alt)}">`, { size: 'lightbox' });
  return m;
}

/* ---------------- cart drawer ---------------- */
export function openCart() {
  let dr = $('#cart-drawer');
  if (!dr) {
    dr = document.createElement('aside');
    dr.className = 'drawer'; dr.id = 'cart-drawer'; dr.setAttribute('aria-label', t('st.cart'));
    document.body.append(dr);
    const backdrop = document.createElement('div');
    backdrop.className = 'overlay'; backdrop.id = 'cart-bg'; backdrop.style.display = 'none';
    document.body.append(backdrop);
    backdrop.addEventListener('click', closeCart);
    window.addEventListener('cartchange', () => dr.classList.contains('is-open') && renderCart());
    addEventListener('keydown', (e) => e.key === 'Escape' && closeCart());
  }
  renderCart();
  const bg = $('#cart-bg');
  bg.style.display = 'grid';
  requestAnimationFrame(() => { bg.classList.add('is-open'); dr.classList.add('is-open'); });
}
export function closeCart() {
  const dr = $('#cart-drawer'); const bg = $('#cart-bg');
  if (!dr) return;
  dr.classList.remove('is-open'); bg.classList.remove('is-open');
  setTimeout(() => { bg.style.display = 'none'; }, 300);
}
async function renderCart() {
  const { price } = await import('./i18n.js');
  const dr = $('#cart-drawer');
  const items = cart.get();
  dr.innerHTML = `
    <header><h3>${t('st.cart')} <span class="muted mono">(${cart.count()})</span></h3><button class="icon-btn" type="button" data-x aria-label="${t('c.close')}">${ICON.close}</button></header>
    <div class="body">${items.length ? items.map((i) => `
      <div class="cart-line">
        <img src="${esc(i.image || '/img/brand/otter.png')}" alt="">
        <div><h5>${esc(i.name)}</h5>
          <div class="qty" style="height:34px"><button type="button" data-dec="${i.id}" aria-label="-">−</button><span>${i.qty}</span><button type="button" data-inc="${i.id}" aria-label="+">+</button></div>
        </div>
        <div style="text-align:right"><b class="num">${price(i.price * i.qty)}</b><br><button class="rm" type="button" data-rm="${i.id}">${t('st.remove')}</button></div>
      </div>`).join('') : `<p class="muted" style="padding:48px 0;text-align:center">${t('st.cartEmpty')}</p>`}
    </div>
    <footer>
      <div class="sum-row total"><span>${t('st.total')}</span><b>${price(cart.total())}</b></div>
      <a class="btn btn-block ${items.length ? '' : 'is-disabled'}" href="/checkout" style="margin-top:14px">${t('st.checkout')} ${ICON.arrow}</a>
    </footer>`;
  $('[data-x]', dr).addEventListener('click', closeCart);
  $$('[data-rm]', dr).forEach((b) => b.addEventListener('click', () => cart.remove(Number(b.dataset.rm))));
  $$('[data-inc]', dr).forEach((b) => b.addEventListener('click', () => { const i = cart.get().find((x) => x.id === Number(b.dataset.inc)); cart.qty(i.id, i.qty + 1); }));
  $$('[data-dec]', dr).forEach((b) => b.addEventListener('click', () => { const i = cart.get().find((x) => x.id === Number(b.dataset.dec)); cart.qty(i.id, i.qty - 1); }));
}

/* ---------------- reveal on scroll ---------------- */
let io;
export function reveal(root = document) {
  if (!io) io = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal:not(.is-in)', root).forEach((el) => io.observe(el));
}

/* ---------------- boot ---------------- */
// any [data-livechat] element opens the on-site live consultation chat
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-livechat]');
  if (!b) return;
  e.preventDefault();
  window.dispatchEvent(new Event('sc:livechat'));
});

export async function init(page) {
  renderHeader(page);
  renderFooter();
  apply();
  reveal();
  const [me, config] = await Promise.all([api('/api/me').catch(() => ({ user: null })), api('/api/config').catch(() => ({}))]);
  state.user = me.user;
  state.config = config;
  if (config.demo && !sessionStorage.getItem('sc_demo_ok')) showDemoNotice();
  updateUserIcon();
  window.dispatchEvent(new Event('authready'));
  const mini = $('.page-hero .ascii-canvas');
  if (mini) import('./ascii.js').then((m) => m.mountAscii(mini, { mode: 'mini' }));
  import('./chatbot.js').then((m) => m.mountChatbot()).catch((e) => console.warn('chatbot', e));
  return state;
}

function showDemoNotice() {
  const MSG = {
    ko: '미리보기(데모) 사이트입니다 · 입력한 정보는 주기적으로 초기화될 수 있어요. 실제 상담은 02-2038-0081',
    en: 'Preview (demo) site · data you enter may be reset. For real enquiries call +82-2-2038-0081',
    ja: 'プレビュー（デモ）サイトです・入力内容は定期的にリセットされる場合があります。',
    zh: '預覽（示範）網站・輸入的資料可能會定期重置。',
  };
  const el = document.createElement('div');
  el.className = 'demo-note';
  el.setAttribute('role', 'note');
  const render = () => { el.innerHTML = `<span class="tag">DEMO</span><span>${esc(MSG[getLang()] || MSG.ko)}</span><button type="button" aria-label="${t('c.close')}">×</button>`; el.querySelector('button').onclick = () => { sessionStorage.setItem('sc_demo_ok', '1'); el.remove(); }; };
  render();
  window.addEventListener('langchange', render);
  document.body.append(el);
}

export async function logout() {
  await api('/api/auth/logout', { method: 'POST' });
  location.href = '/';
}

/** Re-render on language change. */
export function onLang(fn) { window.addEventListener('langchange', fn); }

/** Fill [data-c="a.b"] elements from a localised copy object (trusted, static copy). */
export async function fillCopy(C, root = document) {
  const { L } = await import('./i18n.js');
  const get = (path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), C);
  $$('[data-c]', root).forEach((el) => { const v = get(el.dataset.c); if (v != null) el.innerHTML = L(v); });
}
