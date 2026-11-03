import { init, $, $$, esc, api, errText, toast, state, onLang, ICON } from '../core/app.js';
import { t, fdate } from '../core/i18n.js';

init('community');

const BOARDS = ['notice', 'log', 'feedback', 'ffeedback', 'review'];
const PAGE = 10;
const q = () => Object.fromEntries(new URLSearchParams(location.search));
const go = (params, replace = false) => {
  const u = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== '' && v != null));
  history[replace ? 'replaceState' : 'pushState']({}, '', `?${u}`);
  route();
};

function tabs(active) {
  return `<div class="board-tabs" role="tablist">${BOARDS.map((b) => `<button class="chip" role="tab" type="button" data-board="${b}" aria-selected="${b === active}">${b === 'feedback' ? ICON.lock.replace('class="lock"', 'class="lock" style="width:13px;height:13px"') : ''}${t(`cm.b.${b}`)}</button>`).join('')}</div>`;
}

function bindTabs() {
  $$('[data-board]').forEach((b) => b.addEventListener('click', () => go({ b: b.dataset.board })));
}

/* ------------------------------------------------------------------ list */
async function renderList({ b, page = 1, q: query = '', scope = 'all' }) {
  const el = $('#board');
  el.innerHTML = `${tabs(b)}<p class="muted">${t('c.loading')}</p>`;
  bindTabs();
  let data;
  try {
    data = await api(`/api/boards/${b}/posts?page=${page}&q=${encodeURIComponent(query)}&scope=${scope}`);
  } catch (e) {
    if (e.code === 'LOGIN_REQUIRED') {
      el.innerHTML = `${tabs(b)}<div class="board-empty"><p>${t('cm.loginToRead')}</p><a class="btn" href="/login?next=${encodeURIComponent(location.pathname + location.search)}">${t('nav.login')}</a></div>`;
      bindTabs();
      return;
    }
    el.innerHTML = `${tabs(b)}<p class="form-error">${errText(e)}</p>`;
    bindTabs();
    return;
  }
  const row = (p, i, notice) => `
    <tr class="row ${notice ? 'notice' : ''}" data-post="${p.id}" data-secret="${p.is_secret && !p.mine && state.user?.role !== 'admin' ? 1 : 0}" tabindex="0">
      <td class="c-no">${notice ? `<span class="badge ink">${t('cm.noticeTag')}</span>` : data.total - (data.page - 1) * PAGE - i}</td>
      <td class="c-title">${p.is_secret ? ICON.lock : ''}${esc(p.title)}${p.comments ? `<span class="cm">[${p.comments}]</span>` : ''}</td>
      <td class="c-author">${esc(p.author_name)}</td>
      <td class="c-date">${fdate(p.created_at)}</td>
      <td class="c-num v">${p.views}</td>
      <td class="c-num">${p.likes}</td>
    </tr>`;
  const rows = [...data.notices.map((p, i) => row(p, i, true)), ...data.items.map((p, i) => row(p, i, false))].join('');
  const pages = Array.from({ length: data.pages }, (_, i) => i + 1);
  el.innerHTML = `
    ${tabs(b)}
    <div class="board-desc"><p>${t(`cm.d.${b}`)}</p>${data.canWrite ? `<button class="btn btn-sm" type="button" id="write-btn">${t('cm.write')}</button>` : ''}</div>
    <table class="board">
      <thead><tr><th class="c-no">${t('cm.no')}</th><th>${t('cm.subject')}</th><th class="c-author">${t('cm.author')}</th><th class="c-date">${t('cm.date')}</th><th class="c-num v">${t('cm.views')}</th><th class="c-num">${t('cm.likes')}</th></tr></thead>
      <tbody>${rows || `<tr><td colspan="6" class="board-empty">${t('cm.empty')}</td></tr>`}</tbody>
    </table>
    <nav class="pagination" aria-label="pagination">${pages.map((n) => `<button type="button" data-page="${n}" ${n === data.page ? 'aria-current="page"' : ''}>${n}</button>`).join('')}</nav>
    <div class="board-foot">
      <form class="search" id="search" role="search">
        <select name="scope" aria-label="scope">${['all', 'title', 'content', 'author'].map((s) => `<option value="${s}" ${s === scope ? 'selected' : ''}>${t(`cm.scope.${s}`)}</option>`).join('')}</select>
        <input name="q" value="${esc(query)}" placeholder="${t('cm.searchPh')}" aria-label="${t('cm.search')}">
        <button class="btn btn-sm" type="submit">${t('cm.search')}</button>
      </form>
      ${!state.user && b !== 'notice' && b !== 'log' ? `<a class="link" href="/login?next=${encodeURIComponent('/community?b=' + b)}">${t('nav.login')} → ${t('cm.write')}</a>` : ''}
    </div>`;
  bindTabs();
  $$('[data-page]').forEach((x) => x.addEventListener('click', () => go({ b, page: x.dataset.page, q: query, scope })));
  $('#search').addEventListener('submit', (e) => { e.preventDefault(); const f = new FormData(e.target); go({ b, q: f.get('q').trim(), scope: f.get('scope') }); });
  $('#write-btn')?.addEventListener('click', () => go({ b, write: 1 }));
  $$('tr[data-post]').forEach((tr) => {
    const open = () => (tr.dataset.secret === '1' ? toast(t('err.SECRET_POST')) : go({ b, post: tr.dataset.post }));
    tr.addEventListener('click', open);
    tr.addEventListener('keydown', (e) => e.key === 'Enter' && open());
  });
}

/* ------------------------------------------------------------------ post */
async function renderPost({ b, post }) {
  const el = $('#board');
  el.innerHTML = `${tabs(b)}<p class="muted">${t('c.loading')}</p>`;
  bindTabs();
  let data;
  try { data = await api(`/api/posts/${post}`); } catch (e) {
    el.innerHTML = `${tabs(b)}<div class="board-empty"><p>${errText(e)}</p><button class="btn btn-ghost" type="button" id="back">${t('c.back')}</button></div>`;
    bindTabs(); $('#back').addEventListener('click', () => go({ b }));
    return;
  }
  const p = data.post;
  el.innerHTML = `
    ${tabs(b)}
    <article class="post">
      <header class="post-head">
        <span class="badge">${t(`cm.b.${p.board}`)}</span>${p.is_secret ? ` <span class="badge line">${t('cm.secret')}</span>` : ''}
        <h2>${esc(p.title)}</h2>
        <div class="post-meta"><span>${esc(p.author_name)}</span><span>${fdate(p.created_at)}</span><span>${t('cm.views')} ${p.views}</span><span>${t('cm.likes')} <b id="like-n">${p.likes}</b></span></div>
      </header>
      <div class="post-body">${esc(p.content)}</div>
      <div class="post-actions">
        <button class="btn btn-ghost btn-sm" type="button" id="back">← ${t('c.back')}</button>
        <div class="btn-row">
          <button class="btn btn-ghost btn-sm like-btn" type="button" id="like" aria-pressed="${data.liked}">♡ ${t('cm.like')}</button>
          ${data.canDelete ? `<button class="btn btn-ghost btn-sm" type="button" id="del">${t('cm.delete')}</button>` : ''}
        </div>
      </div>
      <section class="comments">
        <h3 class="h3">${t('cm.comments')} <span class="mono muted">${data.comments.length}</span></h3>
        ${data.comments.map((c) => `<div class="comment"><div class="h"><b>${esc(c.author_name)}</b><time>${fdate(c.created_at)}</time>${c.mine ? `<button class="rm link" style="border:0;background:none;font-size:12px" type="button" data-cdel="${c.id}">${t('cm.delete')}</button>` : ''}</div><p>${esc(c.content)}</p></div>`).join('')}
        ${state.user ? `<form class="form" id="cform" style="margin-top:20px;grid-template-columns:1fr auto;display:grid;gap:10px"><input class="input" name="content" maxlength="1000" placeholder="${t('cm.commentPh')}" required><button class="btn" type="submit">${t('cm.post')}</button></form>`
    : `<p class="muted" style="margin-top:20px"><a class="link" href="/login?next=${encodeURIComponent(location.pathname + location.search)}">${t('nav.login')}</a> — ${t('cm.commentLogin')}</p>`}
      </section>
    </article>`;
  bindTabs();
  $('#back').addEventListener('click', () => go({ b }));
  $('#like').addEventListener('click', async () => {
    if (!state.user) return toast(t('err.LOGIN_REQUIRED'));
    const r = await api(`/api/posts/${p.id}/like`, { method: 'POST' });
    $('#like').setAttribute('aria-pressed', String(r.liked));
    $('#like-n').textContent = r.likes;
  });
  $('#del')?.addEventListener('click', async () => {
    if (!confirm(t('cm.confirmDelete'))) return;
    await api(`/api/posts/${p.id}`, { method: 'DELETE' });
    go({ b }, true);
  });
  $('#cform')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const content = new FormData(e.target).get('content').trim();
    if (!content) return;
    try { await api(`/api/posts/${p.id}/comments`, { method: 'POST', body: { content } }); renderPost({ b, post }); } catch (err) { toast(errText(err)); }
  });
  $$('[data-cdel]').forEach((x) => x.addEventListener('click', async () => {
    if (!confirm(t('cm.confirmDelete'))) return;
    await api(`/api/comments/${x.dataset.cdel}`, { method: 'DELETE' });
    renderPost({ b, post });
  }));
}

/* ------------------------------------------------------------------ write */
function renderWrite({ b }) {
  const el = $('#board');
  if (!state.user) { location.href = `/login?next=${encodeURIComponent(`/community?b=${b}&write=1`)}`; return; }
  const adminOnly = (b === 'notice' || b === 'log') && state.user.role !== 'admin';
  el.innerHTML = `
    ${tabs(b)}
    <div class="card" style="max-width:860px">
      <h2 class="h3">${t('cm.writeTitle')} · <span class="mint-text">${t(`cm.b.${b}`)}</span></h2>
      ${adminOnly ? `<p class="form-error">${t('cm.adminOnly')}</p>` : `
      <form class="form" id="wform" style="margin-top:18px">
        <input class="input" name="title" maxlength="120" placeholder="${t('cm.titlePh')}" required>
        <textarea class="textarea" name="content" maxlength="8000" rows="12" placeholder="${t('cm.contentPh')}" required></textarea>
        <div class="btn-row" style="align-items:center;justify-content:space-between">
          <div class="btn-row">
            ${b === 'feedback' ? `<span class="badge line">${ICON.lock.replace('class="lock"', 'style="width:12px;height:12px"')} ${t('cm.secret')}</span>` : `<label class="check"><input type="checkbox" name="secret"> ${t('cm.asSecret')}</label>`}
            ${state.user.role === 'admin' ? `<label class="check"><input type="checkbox" name="notice"> ${t('cm.asNotice')}</label>` : ''}
          </div>
          <div class="btn-row"><button class="btn btn-ghost" type="button" id="cancel">${t('c.back')}</button><button class="btn btn-mint" type="submit">${t('cm.post')}</button></div>
        </div>
        <p class="form-error" id="werr"></p>
      </form>`}
    </div>`;
  bindTabs();
  $('#cancel')?.addEventListener('click', () => go({ b }));
  $('#wform')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    try {
      const r = await api(`/api/boards/${b}/posts`, { method: 'POST', body: { title: f.get('title'), content: f.get('content'), secret: f.get('secret') === 'on', notice: f.get('notice') === 'on' } });
      toast(t('cm.posted'));
      go({ b, post: r.id }, true);
    } catch (err) { $('#werr').textContent = errText(err); }
  });
}

/* ------------------------------------------------------------------ router */
function route() {
  const p = q();
  if (!BOARDS.includes(p.b)) p.b = 'notice';
  if (p.write) return renderWrite(p);
  if (p.post) return renderPost(p);
  return renderList(p);
}
addEventListener('popstate', route);
window.addEventListener('authready', route, { once: true });
onLang(route);
