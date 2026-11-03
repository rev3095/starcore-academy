/* Shared by /payment-success and /payment-fail */
import { init, $, esc, api, cart, state, ICON } from '../core/app.js';
import { t, price, fdate } from '../core/i18n.js';

const page = document.body.dataset.page;
init(page);
const q = Object.fromEntries(new URLSearchParams(location.search));

function show(order) {
  $('#result').innerHTML = `
    <div class="done-panel">
      <img class="otter" src="/img/brand/otter.png" alt="">
      <h1 class="h2">${t('co.successTitle')}</h1>
      <p class="lead" style="margin:0 auto">${t('co.successLead')}</p>
      <div class="code">${esc(order.orderId)}</div>
      <p class="muted">${esc(order.orderName)} · <b>${price(order.amount)}</b> · ${esc(order.method || '')} · ${fdate(order.paidAt)}</p>
      <div class="btn-row" style="justify-content:center;margin-top:24px">
        ${order.receiptUrl ? `<a class="btn btn-ghost" href="${esc(order.receiptUrl)}" target="_blank" rel="noopener">${t('co.receipt')}</a>` : ''}
        <a class="btn" href="/mypage">${t('my.orders')} ${ICON.arrow}</a>
      </div>
    </div>`;
}

function fail(code, msg) {
  $('#result').innerHTML = `
    <div class="done-panel" style="background:var(--paper)">
      <img class="otter" src="/img/brand/otter-line.png" alt="">
      <h1 class="h2">${t('co.failTitle')}</h1>
      <p class="muted">${esc(msg || '')}${code ? ` <span class="mono">(${esc(code)})</span>` : ''}</p>
      <div class="btn-row" style="justify-content:center;margin-top:24px"><a class="btn" href="/checkout">${t('st.checkout')}</a><a class="btn btn-ghost" href="/store">STORE</a></div>
    </div>`;
}

async function run() {
  if (page === 'payment-fail') {
    if (q.orderId && state.user) api('/api/payments/fail', { method: 'POST', body: { orderId: q.orderId } }).catch(() => {});
    return fail(q.code, q.message);
  }
  $('#result').innerHTML = `<div class="done-panel"><p class="lead" style="margin:0 auto">${t('co.confirming')}</p></div>`;
  try {
    if (q.paymentKey) {
      const r = await api('/api/payments/confirm', { method: 'POST', body: { paymentKey: q.paymentKey, orderId: q.orderId, amount: Number(q.amount) } });
      cart.clear();
      history.replaceState({}, '', `/payment-success?orderId=${q.orderId}&done=1`);
      return show(r.order);
    }
    const r = await api('/api/orders/mine');
    const o = r.items.find((x) => x.orderId === q.orderId);
    if (o && o.status === 'PAID') { cart.clear(); return show(o); }
    fail('ORDER_NOT_FOUND', '');
  } catch (e) { fail(e.code, e.data?.message); }
}
window.addEventListener('authready', run, { once: true });
