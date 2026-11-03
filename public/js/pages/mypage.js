import { init, $, esc, api, state, logout, onLang, ICON } from '../core/app.js';
import { t, price, fdate } from '../core/i18n.js';

init('mypage');

async function render() {
  if (!state.user) { location.replace('/login?next=/mypage'); return; }
  const u = state.user;
  const [orders, inqs] = await Promise.all([api('/api/orders/mine').catch(() => ({ items: [] })), api('/api/inquiries/mine').catch(() => ({ items: [] }))]);
  const cls = (s) => s.split(',').filter(Boolean).map((c) => t(`cls.${c}`)).join(', ');
  $('#my').innerHTML = `
    <div class="sec-head"><div><p class="eyebrow">My page</p><h1 class="h1">${esc(u.name)}</h1><p class="muted" style="margin:0">${esc(u.email)} · ${u.provider === 'google' ? 'Google' : 'STARCORE'}${u.role === 'admin' ? ' · ADMIN' : ''}</p></div>
      <div class="btn-row">${u.role === 'admin' ? `<a class="btn btn-mint" href="/admin">${t('nav.admin')} ${ICON.arrow}</a>` : ''}<a class="btn btn-ghost" href="/contact">${t('nav.contact')}</a><button class="btn btn-ghost" type="button" id="logout">${t('nav.logout')}</button></div></div>
    <h2 class="h3">${t('my.orders')}</h2>
    <div class="table-wrap" style="margin-bottom:48px"><table class="table">
      <thead><tr><th>${t('co.orderNo')}</th><th>${t('co.items')}</th><th>${t('st.total')}</th><th>${t('co.method')}</th><th>STATUS</th><th>DATE</th></tr></thead>
      <tbody>${orders.items.length ? orders.items.map((o) => `<tr><td class="mono">${esc(o.orderId)}</td><td>${esc(o.orderName)}</td><td><b>${price(o.amount)}</b></td><td>${esc(o.method || '-')}</td><td><span class="badge ${o.status === 'PAID' ? 'open' : 'line'}" style="animation:none">${t(`my.status.${o.status}`)}</span></td><td class="mono">${fdate(o.paidAt || o.createdAt)}</td></tr>`).join('') : `<tr><td colspan="6" class="muted">${t('my.empty')}</td></tr>`}</tbody>
    </table></div>
    <h2 class="h3">${t('my.inquiries')}</h2>
    <div class="table-wrap"><table class="table">
      <thead><tr><th>${t('ct.code')}</th><th>${t('ct.classes')}</th><th>${t('ct.method')}</th><th>${t('ct.date')}</th><th>STATUS</th><th>DATE</th></tr></thead>
      <tbody>${inqs.items.length ? inqs.items.map((i) => `<tr><td class="mono">${esc(i.code)}</td><td>${esc(cls(i.classes || '')) || '-'}</td><td>${t(`mt.${i.method}`)}</td><td class="mono">${esc(i.pref_date || '-')} ${esc(i.pref_time || '')}</td><td><span class="badge line">${t(`my.status.${i.status}`)}</span></td><td class="mono">${fdate(i.created_at)}</td></tr>`).join('') : `<tr><td colspan="6" class="muted">${t('my.empty')}</td></tr>`}</tbody>
    </table></div>`;
  $('#logout').addEventListener('click', logout);
}
window.addEventListener('authready', render, { once: true });
onLang(render);
