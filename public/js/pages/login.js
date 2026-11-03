import { init, $, $$, api, errText, state, onLang } from '../core/app.js';
import { t } from '../core/i18n.js';

init('login');

const params = new URLSearchParams(location.search);
const next = (() => { const n = params.get('next') || '/mypage'; return n.startsWith('/') && !n.startsWith('//') ? n : '/mypage'; })();
let mode = params.get('mode') === 'register' ? 'register' : 'login';

function render() {
  if (state.user) { location.replace(next); return; }
  const google = state.config?.googleLogin;
  $('#auth').innerHTML = `
    <div class="auth-card">
      <div class="seg" style="display:flex;margin-bottom:28px">
        <button type="button" data-mode="login" aria-pressed="${mode === 'login'}" style="flex:1">${t('au.login')}</button>
        <button type="button" data-mode="register" aria-pressed="${mode === 'register'}" style="flex:1">${t('au.register')}</button>
      </div>
      <h1 class="h2">${mode === 'login' ? t('au.login') : t('au.welcome')}</h1>
      <p class="muted" style="margin:0 0 28px">${t('au.lead')}</p>
      ${google ? `<a class="btn btn-block google-btn" href="/api/auth/google"><svg width="18" height="18" viewBox="0 0 48 48"><path fill="#4285F4" d="M45 24.5c0-1.6-.1-2.8-.4-4H24v7.6h12c-.3 2-1.6 4.9-4.6 6.9l7 5.4C42.6 36.4 45 31 45 24.5Z"/><path fill="#34A853" d="M24 46c6 0 11-2 14.4-5.5l-7-5.4c-1.9 1.3-4.4 2.2-7.4 2.2-5.7 0-10.5-3.8-12.2-9l-7.2 5.6C8 41 15.4 46 24 46Z"/><path fill="#FBBC05" d="M11.8 28.3A13 13 0 0 1 11 24c0-1.5.3-3 .8-4.3l-7.2-5.6A22 22 0 0 0 2 24c0 3.6.9 7 2.6 9.9l7.2-5.6Z"/><path fill="#7a8a86" d="M24 10.7c4 0 6.7 1.7 8.3 3.2l6.1-6C34.9 4.6 30 2 24 2 15.4 2 8 7 4.6 14.1l7.2 5.6c1.7-5.2 6.5-9 12.2-9Z"/></svg>${t('au.google')}</a><div class="divider" style="margin:20px 0">${t('au.or')}</div>` : ''}
      <form class="form" id="auth-form" novalidate>
        ${mode === 'register' ? `<label class="field-l"><span>${t('au.name')}<em>*</em></span><input class="input" name="name" autocomplete="name" required maxlength="40"></label>` : ''}
        <label class="field-l"><span>${t('au.email')}<em>*</em></span><input class="input" type="email" name="email" autocomplete="email" required maxlength="120"></label>
        <label class="field-l"><span>${t('au.password')}<em>*</em></span><input class="input" type="password" name="password" autocomplete="${mode === 'login' ? 'current-password' : 'new-password'}" required minlength="${mode === 'login' ? 1 : 8}" maxlength="72" placeholder="${mode === 'register' ? t('au.passwordHint') : ''}"></label>
        ${mode === 'register' ? `<label class="field-l"><span>${t('au.phone')}</span><input class="input" name="phone" autocomplete="tel" maxlength="20" placeholder="010-0000-0000"></label>
          <label class="check"><input type="checkbox" name="agree"> <span>${t('au.agree')} <a class="link" href="/policy" target="_blank">${t('f.terms')}</a></span></label>` : ''}
        <p class="form-error" id="err" role="alert"></p>
        <button class="btn btn-lg btn-block" type="submit">${mode === 'login' ? t('au.login') : t('au.register')}</button>
      </form>
      <p class="muted center" style="margin-top:24px;font-size:14px">${mode === 'login' ? t('au.noAccount') : t('au.hasAccount')} <a class="link" href="#" data-mode="${mode === 'login' ? 'register' : 'login'}">${mode === 'login' ? t('au.register') : t('au.login')}</a></p>
    </div>`;
  $$('[data-mode]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); mode = b.dataset.mode; render(); }));
  if (params.get('error')) $('#err').textContent = t('c.error');
  $('#auth-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const btn = e.target.querySelector('button[type=submit]');
    btn.disabled = true;
    try {
      await api(`/api/auth/${mode}`, { method: 'POST', body: { ...f, agree: f.agree === 'on' } });
      location.replace(next);
    } catch (err) { $('#err').textContent = errText(err); btn.disabled = false; }
  });
}
window.addEventListener('authready', render, { once: true });
onLang(render);
