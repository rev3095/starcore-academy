import { init, $, esc, api, cart, state, errText, ICON } from '../core/app.js';
import { t, price } from '../core/i18n.js';

init('checkout');

let widgets = null;

function loadScript(src) {
  return new Promise((res, rej) => {
    if (document.querySelector(`script[src="${src}"]`)) return res();
    const s = document.createElement('script');
    s.src = src; s.onload = res; s.onerror = () => rej(new Error('SDK_LOAD_FAILED'));
    document.head.append(s);
  });
}

async function render() {
  if (!state.user) { location.href = `/login?next=${encodeURIComponent('/checkout')}`; return; }
  const items = cart.get();
  const root = $('#checkout');
  if (!items.length) {
    root.innerHTML = `<div class="done-panel"><img class="otter" src="/img/brand/otter.png" alt=""><h2 class="h2">${t('st.cartEmpty')}</h2><a class="btn" href="/store" style="margin-top:12px">STORE ${ICON.arrow}</a></div>`;
    return;
  }
  const total = cart.total();
  const provider = state.config?.payment?.provider || 'mock';
  root.innerHTML = `
    <div class="checkout">
      <div class="grid" style="gap:28px">
        <section class="card">
          <h2 class="h3">${t('co.items')}</h2>
          ${items.map((i) => `<div class="cart-line"><img src="${esc(i.image || '/img/brand/otter.png')}" alt=""><div><h5>${esc(i.name)}</h5><span class="muted mono" style="font-size:13px">× ${i.qty}</span></div><b class="num">${price(i.price * i.qty)}</b></div>`).join('')}
        </section>
        <section class="card">
          <h2 class="h3">${t('co.buyer')}</h2>
          <form class="form" id="buyer" style="margin-top:16px">
            <div class="form-row">
              <label class="field-l"><span>${t('ct.name')}<em>*</em></span><input class="input" name="name" required maxlength="40" value="${esc(state.user.name)}"></label>
              <label class="field-l"><span>${t('ct.phone')}</span><input class="input" name="phone" maxlength="20" value="${esc(state.user.phone || '')}" placeholder="010-0000-0000"></label>
            </div>
            <label class="field-l"><span>${t('ct.email')}<em>*</em></span><input class="input" type="email" name="email" required maxlength="120" value="${esc(state.user.email)}"></label>
          </form>
        </section>
        <section class="card">
          <h2 class="h3">${t('co.method')}</h2>
          ${provider === 'toss'
            ? `<p class="hint">${t('co.test')}</p><div id="payment-method"></div><div id="agreement"></div>`
            : `<p class="hint">${t('co.mock')}</p>
               <div class="pick" style="margin-top:14px">${['카드 · Card', '계좌이체 · Transfer', '간편결제 · Easy pay'].map((m, i) => `<label><input type="radio" name="mockm" value="${m}" ${i ? '' : 'checked'}><span>${m}</span></label>`).join('')}</div>`}
        </section>
      </div>
      <aside class="panel card">
        <h2 class="h3">${t('st.total')}</h2>
        ${items.map((i) => `<div class="sum-row"><span class="muted" style="max-width:70%">${esc(i.name)} × ${i.qty}</span><span>${price(i.price * i.qty)}</span></div>`).join('')}
        <div class="sum-row total"><span>${t('st.total')}</span><b>${price(total)}</b></div>
        <label class="check" style="margin:18px 0"><input type="checkbox" id="agree"> <span>${t('co.agree')} <a class="link" href="/policy#refund" target="_blank">${t('f.refund')}</a></span></label>
        <button class="btn btn-mint btn-lg btn-block" type="button" id="pay">${t('co.pay', { amount: price(total) })}</button>
        <p class="form-error" id="perr" style="margin-top:12px"></p>
      </aside>
    </div>`;

  if (provider === 'toss') {
    try {
      await loadScript('https://js.tosspayments.com/v2/standard');
      const toss = window.TossPayments(state.config.payment.tossClientKey);
      widgets = toss.widgets({ customerKey: window.TossPayments.ANONYMOUS });
      await widgets.setAmount({ currency: 'KRW', value: total });
      await Promise.all([
        widgets.renderPaymentMethods({ selector: '#payment-method', variantKey: 'DEFAULT' }),
        widgets.renderAgreement({ selector: '#agreement', variantKey: 'AGREEMENT' }),
      ]);
    } catch (e) {
      console.error(e);
      $('#payment-method').innerHTML = `<p class="form-error">${t('c.error')} (Toss SDK)</p>`;
    }
  }

  $('#pay').addEventListener('click', async () => {
    const err = $('#perr');
    err.textContent = '';
    if (!$('#agree').checked) { err.textContent = t('err.CONSENT_REQUIRED'); return; }
    const f = new FormData($('#buyer'));
    const buyer = { name: f.get('name'), email: f.get('email'), phone: f.get('phone') };
    $('#pay').disabled = true;
    try {
      const order = await api('/api/orders', { method: 'POST', body: { items: items.map((i) => ({ id: i.id, qty: i.qty })), buyer } });
      if (order.free) { cart.clear(); location.href = `/payment-success?orderId=${order.orderId}&done=1`; return; }
      if (provider === 'toss' && widgets) {
        await widgets.requestPayment({
          orderId: order.orderId,
          orderName: order.orderName.slice(0, 100),
          successUrl: `${location.origin}/payment-success`,
          failUrl: `${location.origin}/payment-fail`,
          customerEmail: order.customerEmail,
          customerName: order.customerName,
        });
      } else {
        await api('/api/payments/confirm', { method: 'POST', body: { paymentKey: `mock_${Date.now()}`, orderId: order.orderId, amount: order.amount } });
        cart.clear();
        location.href = `/payment-success?orderId=${order.orderId}&done=1`;
      }
    } catch (e) {
      err.textContent = e.code ? errText(e) : (e.message || t('c.error'));
      $('#pay').disabled = false;
    }
  });
}

window.addEventListener('authready', render, { once: true });
