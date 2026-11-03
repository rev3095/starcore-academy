import { init, $, $$, esc, api, errText, state, onLang, ICON } from '../core/app.js';
import { t, getLang } from '../core/i18n.js';
import { CONTACT } from '../data/content.js';

init('contact');

const CLASSES = ['audition', 'entrance', 'online', 'second', 'festival', 'camp', 'private', 'etc'];
const pre = new URLSearchParams(location.search).get('class');
let draft = {};

const kstToday = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
function slots(dateStr) {
  if (!dateStr) return [];
  const day = new Date(`${dateStr}T12:00:00+09:00`).getUTCDay();
  const [s, e] = day === 6 ? [12, 17.5] : day === 0 ? [0, -1] : [13, 21];
  const out = [];
  for (let h = s; h <= e; h += 0.5) out.push(`${String(Math.floor(h)).padStart(2, '0')}:${h % 1 ? '30' : '00'}`);
  return out;
}

function saveDraft() {
  const f = $('#cform');
  if (!f) return;
  const fd = new FormData(f);
  draft = Object.fromEntries(fd);
  draft.classes = fd.getAll('classes');
}

function render() {
  saveDraft();
  const u = state.user || {};
  const d = draft;
  const chosen = d.classes || (pre ? [pre] : []);
  $('#contact').innerHTML = `
    <div class="split" style="align-items:start;gap:64px">
      <div>
        <form class="form" id="cform" novalidate>
          <div class="form-row">
            <label class="field-l"><span>${t('ct.name')}<em>*</em></span><input class="input" name="name" required maxlength="40" autocomplete="name" value="${esc(d.name ?? u.name ?? '')}"></label>
            <label class="field-l"><span>${t('ct.phone')}<em>*</em></span><input class="input" name="phone" required maxlength="20" autocomplete="tel" inputmode="tel" placeholder="010-0000-0000" value="${esc(d.phone ?? u.phone ?? '')}"></label>
          </div>
          <div class="form-row">
            <label class="field-l"><span>${t('ct.email')}<em>*</em></span><input class="input" type="email" name="email" required maxlength="120" autocomplete="email" value="${esc(d.email ?? u.email ?? '')}"></label>
            <label class="field-l"><span>${t('ct.age')}</span><input class="input" name="age" maxlength="40" placeholder="${t('ct.agePh')}" value="${esc(d.age ?? '')}"></label>
          </div>
          <fieldset class="field-l"><legend>${t('ct.classes')}</legend>
            <div class="pick">${CLASSES.map((c) => `<label><input type="checkbox" name="classes" value="${c}" ${chosen.includes(c) ? 'checked' : ''}><span>${t(`cls.${c}`)}</span></label>`).join('')}</div>
          </fieldset>
          <fieldset class="field-l"><legend>${t('ct.method')}</legend>
            <div class="pick">${['visit', 'phone', 'online'].map((m, i) => `<label><input type="radio" name="method" value="${m}" ${(d.method || 'visit') === m ? 'checked' : ''}><span>${t(`mt.${m}`)}</span></label>`).join('')}</div>
          </fieldset>
          <div class="form-row">
            <label class="field-l"><span>${t('ct.date')}</span><input class="input" type="date" name="pref_date" min="${kstToday()}" value="${esc(d.pref_date ?? '')}"></label>
            <label class="field-l"><span>${t('ct.time')}</span><select class="select" name="pref_time" id="time"></select></label>
          </div>
          <p class="hint" id="date-hint">${t('f.weekday')} · ${t('f.sat')} · ${t('f.closed')}</p>
          <label class="field-l"><span>${t('ct.msg')}</span><textarea class="textarea" name="message" maxlength="2000" placeholder="${t('ct.msgPh')}">${esc(d.message ?? '')}</textarea></label>
          <div class="consent-box">${t('ct.consent')}</div>
          <label class="check"><input type="checkbox" name="agree" ${d.agree ? 'checked' : ''}> <span>${t('ct.agree')}</span></label>
          <p class="form-error" id="err" role="alert"></p>
          <button class="btn btn-mint btn-lg" type="submit" id="submit">${t('ct.submit')} ${ICON.arrow}</button>
        </form>
      </div>
      <aside class="card soft" style="position:sticky;top:calc(var(--header-h) + 28px)">
        <img src="/img/brand/otter.png" alt="" width="90" style="margin-bottom:12px">
        <h2 class="h3">${t('f.hours')}</h2>
        <p style="margin:0">${t('f.weekday')}<br>${t('f.sat')}<br><span class="muted">${t('f.closed')}</span></p>
        <hr style="border:0;border-top:1px solid var(--mint-200);margin:22px 0">
        <dl class="info-list" style="gap:14px">
          <div><dt>Tel</dt><dd><a class="link" href="${CONTACT.tel}">${CONTACT.phone}</a></dd></div>
          <div><dt>Address</dt><dd>${t('f.address')}</dd></div>
        </dl>
        <div class="btn-row" style="margin-top:22px"><button class="btn btn-sm" type="button" data-livechat>${t('c.live')}</button></div>
      </aside>
    </div>`;

  const form = $('#cform');
  const dateEl = form.pref_date, timeEl = $('#time');
  const fillTimes = () => {
    const list = slots(dateEl.value);
    const sunday = dateEl.value && list.length === 0;
    $('#date-hint').textContent = sunday ? t('ct.sunday') : `${t('f.weekday')} · ${t('f.sat')} · ${t('f.closed')}`;
    $('#date-hint').style.color = sunday ? 'var(--notice)' : '';
    timeEl.innerHTML = `<option value="">${t('ct.timeAny')}</option>${list.map((s) => `<option ${d.pref_time === s ? 'selected' : ''}>${s}</option>`).join('')}`;
  };
  dateEl.addEventListener('change', fillTimes);
  fillTimes();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const body = { ...Object.fromEntries(fd), classes: fd.getAll('classes'), agree: fd.get('agree') === 'on', lang: getLang() };
    const err = $('#err');
    err.textContent = '';
    if (!body.agree) { err.textContent = t('err.CONSENT_REQUIRED'); return; }
    if (body.pref_date && !slots(body.pref_date).length) { err.textContent = t('ct.sunday'); return; }
    const btn = $('#submit');
    btn.disabled = true; btn.textContent = t('ct.sending');
    try {
      const r = await api('/api/inquiries', { method: 'POST', body });
      draft = {};
      $('#contact').innerHTML = `
        <div class="done-panel">
          <img class="otter" src="/img/brand/otter.png" alt="">
          <h2 class="h1">${t('ct.doneTitle')}</h2>
          <p class="lead" style="margin:0 auto;white-space:pre-line">${t('ct.doneLead')}</p>
          <div class="code">${t('ct.code')} · ${esc(r.code)}</div>
          <div class="btn-row" style="justify-content:center;margin-top:24px"><a class="btn" href="/">HOME</a><a class="btn btn-ghost" href="/curriculum">CURRICULUM</a></div>
        </div>`;
      window.scrollTo({ top: $('#contact').offsetTop - 100, behavior: 'smooth' });
    } catch (ex) {
      err.textContent = errText(ex);
      btn.disabled = false; btn.innerHTML = `${t('ct.submit')} ${ICON.arrow}`;
    }
  });
}
window.addEventListener('authready', render, { once: true });
onLang(() => $('#cform') && render());
void $$;
