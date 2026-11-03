import { init, $, $$, esc, api, cart, toast, modal, openCart, state, onLang, ICON } from '../core/app.js';
import { t, price, L } from '../core/i18n.js';
import { CAMPS } from '../data/content.js';

init('store');

const CATS = ['all', 'camp', 'festival', 'offline', 'online', 'event'];
const params = new URLSearchParams(location.search);
let cat = CATS.includes(params.get('cat')) ? params.get('cat') : 'all';
let onlyOpen = true, sort = 'reco', items = [];

const off = (p) => (p.regular_price > p.price && p.price > 0 ? Math.round((1 - p.price / p.regular_price) * 100) : 0);

function badges(p) {
  const b = [];
  if (!p.in_stock) b.push(`<span class="badge ink">${t('s.soldout')}</span>`);
  else if (off(p)) b.push(`<span class="badge open" style="animation:none">-${off(p)}%</span>`);
  if (p.members_only) b.push(`<span class="badge" style="background:#fff">${t('s.members')}</span>`);
  return b.join('');
}

function priceHtml(p) {
  return `<div class="pr"><b>${price(p.price)}</b>${off(p) ? `<s>${price(p.regular_price)}</s><span class="off">${off(p)}%</span>` : ''}</div>`;
}

function render() {
  const counts = Object.fromEntries(CATS.map((c) => [c, items.filter((p) => (c === 'all' || p.category === c) && (!onlyOpen || p.in_stock)).length]));
  $('#store-side').innerHTML = CATS.map((c) => `<button type="button" data-cat="${c}" aria-pressed="${cat === c}">${t(`st.cat.${c}`)}<span>${counts[c]}</span></button>`).join('')
    + `<hr><label class="toggle"><input type="checkbox" id="only-open" ${onlyOpen ? 'checked' : ''}> ${t('st.onSale')}</label>`;
  let list = items.filter((p) => (cat === 'all' || p.category === cat) && (!onlyOpen || p.in_stock));
  if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
  $('#store-count').textContent = t('st.count', { n: list.length });
  $('#store-sort').innerHTML = ['reco', 'low', 'high'].map((s) => `<option value="${s}" ${s === sort ? 'selected' : ''}>${t(`st.sort.${s}`)}</option>`).join('');
  const openCamp = CAMPS.find((c) => c.status === 'open');
  const notice = openCamp && (cat === 'all' || cat === 'camp') ? `
    <a class="card soft" href="${openCamp.url}" target="_blank" rel="noopener" style="grid-column:1/-1;display:grid;grid-template-columns:90px 1fr auto;gap:20px;align-items:center;padding:18px 22px">
      <img src="/img/camp/${openCamp.id}-0.webp" alt="" style="width:90px;height:90px;object-fit:cover;border-radius:12px">
      <div><span class="badge open">${t('s.open')}</span><h4 style="margin:8px 0 4px;font-size:17px">${openCamp.title}</h4>
        <p class="muted" style="margin:0;font-size:14px">${openCamp.date.replaceAll('-', '.')} – ${openCamp.end.slice(5).replace('-', '.')} · ${openCamp.price} · ${L(openCamp.note)}</p></div>
      <span class="btn btn-mint btn-sm">${t('c.apply')} ↗</span>
    </a>` : '';
  $('#grid').innerHTML = notice + (list.length ? list.map((p) => `
    <article class="product ${p.in_stock ? '' : 'is-soldout'}" data-id="${p.id}" tabindex="0" role="button" aria-label="${esc(p.name)}">
      <div class="ph"><img src="${esc(p.image || '/img/brand/otter.png')}" alt="" loading="lazy"><div class="badges">${badges(p)}</div></div>
      <div class="cat">${t(`st.cat.${p.category}`)}</div>
      <h4>${esc(p.name)}</h4>
      ${priceHtml(p)}
    </article>`).join('') : `<p class="muted">${t('my.empty')}</p>`);

  $$('[data-cat]').forEach((b) => b.addEventListener('click', () => { cat = b.dataset.cat; history.replaceState({}, '', cat === 'all' ? '/store' : `/store?cat=${cat}`); render(); }));
  $('#only-open').addEventListener('change', (e) => { onlyOpen = e.target.checked; render(); });
  $$('.product').forEach((el) => {
    const open = () => detail(items.find((p) => p.id === Number(el.dataset.id)));
    el.addEventListener('click', open);
    el.addEventListener('keydown', (e) => e.key === 'Enter' && open());
  });
}

function detail(p) {
  let qty = 1;
  const m = modal(`
    <div class="p-modal">
      <div class="ph"><img src="${esc(p.image || '/img/brand/otter.png')}" alt="${esc(p.name)}"></div>
      <div>
        <div class="chip-row"><span class="badge">${t(`st.cat.${p.category}`)}</span>${badges(p)}</div>
        <h3>${esc(p.name)}</h3>
        ${priceHtml(p).replace('class="pr"', 'class="pr" style="font-size:1.3em"')}
        <p class="desc">${t(`st.desc.${p.category}`)}</p>
        ${p.members_only ? `<p class="hint">※ ${t('st.membersNote')}</p>` : ''}
        <div style="display:flex;gap:12px;align-items:center;margin:22px 0 16px">
          <span class="muted" style="font-size:14px">${t('st.qty')}</span>
          <div class="qty"><button type="button" data-q="-1" aria-label="-">−</button><span id="mq">1</span><button type="button" data-q="1" aria-label="+">+</button></div>
        </div>
        <div class="btn-row">
          <button class="btn btn-ghost" type="button" id="add" ${p.in_stock ? '' : 'disabled'}>${t('st.addCart')}</button>
          <button class="btn btn-mint" type="button" id="buy" ${p.in_stock ? '' : 'disabled'}>${p.in_stock ? t('st.buyNow') : t('s.soldout')} ${p.in_stock ? ICON.arrow : ''}</button>
        </div>
      </div>
    </div>`, { label: p.name });
  $$('[data-q]', m.el).forEach((b) => b.addEventListener('click', () => { qty = Math.min(10, Math.max(1, qty + Number(b.dataset.q))); $('#mq', m.el).textContent = qty; }));
  $('#add', m.el).addEventListener('click', () => { cart.add(p, qty); toast(t('st.added')); m.close(); openCart(); });
  $('#buy', m.el).addEventListener('click', () => { cart.add(p, qty); location.href = '/checkout'; });
}

$('#store-sort').addEventListener('change', (e) => { sort = e.target.value; render(); });

api('/api/products').then((r) => {
  items = r.items;
  render();
  const pid = Number(params.get('id'));
  if (pid) { const p = items.find((x) => x.id === pid); if (p) detail(p); }
}).catch(() => { $('#grid').innerHTML = `<p class="form-error">${t('c.error')}</p>`; });
onLang(() => items.length && render());
void state;
