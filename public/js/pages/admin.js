/* Admin console (Korean UI — internal tool) */
import { init, $, $$, esc, api, state, toast, logout } from '../core/app.js';
import { fdate } from '../core/i18n.js';

init('admin');

const CLS = { audition: '오디션', entrance: '입시', online: '온라인', second: '2차', festival: '페스티벌', camp: '캠프', private: '개인레슨', etc: '기타' };
const MT = { visit: '방문', phone: '전화', online: '온라인' };
const ST = { received: '접수', contacted: '연락완료', done: '상담완료', canceled: '취소' };
let tab = new URLSearchParams(location.search).get('tab') || 'chat';
let chatSel = null, chatES = null, chatThreads = [];

async function render() {
  if (!state.user || state.user.role !== 'admin') { location.replace('/login?next=/admin'); return; }
  const s = await api('/api/admin/summary');
  $('#admin').innerHTML = `
    <div class="sec-head"><div><p class="eyebrow">Admin</p><h1 class="h1">관리자 콘솔</h1><p class="muted" style="margin:0">상담 예약 · 주문 · 회원 데이터 (사이트 DB)</p></div><button class="btn btn-ghost" type="button" id="logout">로그아웃</button></div>
    <div class="kpis">
      <div class="kpi"><b>${s.chatsOpen}</b><span>진행 중 실시간 상담</span></div>
      <div class="kpi"><b>${s.inquiriesNew}</b><span>신규 상담 예약</span></div>
      <div class="kpi"><b>${s.inquiries}</b><span>전체 상담 예약</span></div>
      <div class="kpi"><b>${s.ordersPaid}</b><span>결제 완료 주문</span></div>
      <div class="kpi"><b>${s.revenue.toLocaleString('ko-KR')}</b><span>결제 금액(원)</span></div>
    </div>
    <div class="chip-row" style="margin-bottom:20px">${[['chat', '실시간 상담'], ['inquiries', '상담 예약'], ['orders', '주문'], ['products', '상품'], ['users', `회원 ${s.users}`]].map(([k, l]) => `<button class="chip" type="button" data-tab="${k}" aria-pressed="${tab === k}">${l}</button>`).join('')}</div>
    <div id="tab-body"><p class="muted">불러오는 중…</p></div>`;
  $('#logout').addEventListener('click', logout);
  $$('[data-tab]').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.tab; render(); }));
  const body = $('#tab-body');
  if (tab === 'chat') { renderChat(body); return; }
  if (chatES) { chatES.close(); chatES = null; }
  if (tab === 'inquiries') {
    const { items } = await api('/api/admin/inquiries');
    body.innerHTML = `<div class="table-wrap"><table class="table"><thead><tr><th>접수번호</th><th>접수일</th><th>이름</th><th>연락처</th><th>이메일</th><th>나이</th><th>관심 클래스</th><th>방식</th><th>희망 일시</th><th>내용</th><th>상태</th></tr></thead><tbody>
      ${items.map((i) => `<tr><td class="mono">${esc(i.code)}</td><td class="mono">${fdate(i.created_at)}</td><td>${esc(i.name)}</td><td>${esc(i.phone)}</td><td>${esc(i.email)}</td><td>${esc(i.age || '-')}</td><td>${esc((i.classes || '').split(',').filter(Boolean).map((c) => CLS[c] || c).join(', ') || '-')}</td><td>${MT[i.method] || '-'}</td><td class="mono">${esc(i.pref_date || '-')} ${esc(i.pref_time || '')}</td><td style="max-width:260px;white-space:pre-wrap">${esc(i.message || '')}</td>
        <td><select class="select" style="height:38px;min-width:110px" data-inq="${i.id}">${Object.entries(ST).map(([k, l]) => `<option value="${k}" ${i.status === k ? 'selected' : ''}>${l}</option>`).join('')}</select></td></tr>`).join('') || '<tr><td colspan="11" class="muted">내역이 없습니다.</td></tr>'}
    </tbody></table></div>`;
    $$('[data-inq]').forEach((sel) => sel.addEventListener('change', async () => { await api(`/api/admin/inquiries/${sel.dataset.inq}`, { method: 'PATCH', body: { status: sel.value } }); toast('상태가 변경되었습니다.'); }));
  } else if (tab === 'products') {
    const { items } = await api('/api/admin/products');
    body.innerHTML = `<p class="muted" style="margin:0 0 14px;font-size:14px">판매 여부와 판매가를 바로 변경할 수 있습니다. 변경 사항은 스토어에 즉시 반영됩니다.</p>
    <div class="table-wrap"><table class="table"><thead><tr><th></th><th>상품명</th><th>분류</th><th>정가</th><th>판매가(원)</th><th>판매</th></tr></thead><tbody>
      ${items.map((p) => `<tr><td><img src="${esc(p.image || '/img/brand/otter.png')}" alt="" style="width:48px;height:48px;border-radius:8px;object-fit:cover"></td><td>${esc(p.name)}${p.members_only ? ' <span class="badge">수강생 전용</span>' : ''}</td><td>${esc(p.category)}</td><td class="mono">${p.regular_price.toLocaleString('ko-KR')}</td>
        <td><input class="input" style="height:38px;width:130px" type="number" min="0" step="1000" value="${p.price}" data-price="${p.id}"></td>
        <td><label class="toggle" style="padding:0"><input type="checkbox" data-stock="${p.id}" ${p.in_stock ? 'checked' : ''}></label></td></tr>`).join('')}
    </tbody></table></div>`;
    $$('[data-stock]').forEach((el) => el.addEventListener('change', async () => { await api(`/api/admin/products/${el.dataset.stock}`, { method: 'PATCH', body: { in_stock: el.checked } }); toast(el.checked ? '판매중으로 변경했습니다.' : '판매종료로 변경했습니다.'); }));
    $$('[data-price]').forEach((el) => el.addEventListener('change', async () => { await api(`/api/admin/products/${el.dataset.price}`, { method: 'PATCH', body: { price: Number(el.value) } }); toast('판매가를 변경했습니다.'); }));
  } else if (tab === 'orders') {
    const { items } = await api('/api/admin/orders');
    body.innerHTML = `<div class="table-wrap"><table class="table"><thead><tr><th>주문번호</th><th>일시</th><th>상품</th><th>금액</th><th>상태</th><th>결제수단</th><th>PG</th><th>주문자</th></tr></thead><tbody>
      ${items.map((o) => `<tr><td class="mono">${esc(o.order_id)}</td><td class="mono">${fdate(o.paid_at || o.created_at)}</td><td>${esc(o.order_name)}</td><td><b>${o.amount.toLocaleString('ko-KR')}원</b></td><td><span class="badge ${o.status === 'PAID' ? 'open' : 'line'}" style="animation:none">${esc(o.status)}</span></td><td>${esc(o.method || '-')}</td><td>${esc(o.provider || '-')}</td><td>${esc(o.buyer_name)}<br><span class="muted">${esc(o.buyer_email)}</span></td></tr>`).join('') || '<tr><td colspan="8" class="muted">내역이 없습니다.</td></tr>'}
    </tbody></table></div>`;
  } else {
    const { items } = await api('/api/admin/users');
    body.innerHTML = `<div class="table-wrap"><table class="table"><thead><tr><th>ID</th><th>가입일</th><th>이름</th><th>이메일</th><th>연락처</th><th>가입 방식</th><th>권한</th></tr></thead><tbody>
      ${items.map((u) => `<tr><td class="mono">${u.id}</td><td class="mono">${fdate(u.created_at)}</td><td>${esc(u.name)}</td><td>${esc(u.email)}</td><td>${esc(u.phone || '-')}</td><td>${esc(u.provider)}</td><td>${esc(u.role)}</td></tr>`).join('')}
    </tbody></table></div>`;
  }
}
/* ------------------------------------------------------------------ live chat console */
const fmtTime = (v) => String(v || '').replace('T', ' ').slice(5, 16);
const msgHtml = (m) => {
  const cls = m.sender === 'system' ? (m.author === 'bot' ? 'bot' : 'system') : m.sender;
  const who = m.sender === 'staff' ? '상담사 · ' : m.sender === 'visitor' ? `${esc(m.author || '')} · ` : '';
  return `<div class="m ${cls}">${esc(m.body)}<time>${who}${fmtTime(m.created_at)}</time></div>`;
};

async function loadThreads() {
  const r = await api('/api/admin/chat/threads');
  chatThreads = r.items;
  const list = $('#chat-list');
  if (!list) return;
  list.innerHTML = chatThreads.length ? chatThreads.map((t) => `
    <button class="chat-item" type="button" data-thread="${t.id}" aria-current="${chatSel === t.id}">
      <span class="top"><b>${esc(t.name)}</b>${t.unread_staff ? `<span class="unread">${t.unread_staff}</span>` : `<span class="badge ${t.status === 'open' ? 'open' : 'line'}" style="animation:none">${t.status === 'open' ? '진행' : '종료'}</span>`}</span>
      <span class="prev">${esc(t.last_body || '(메시지 없음)')}</span>
      <span class="meta">#${t.id} · ${esc(t.contact)} · ${fmtTime(t.last_at)}</span>
    </button>`).join('') : '<p class="muted" style="padding:20px">아직 상담 요청이 없습니다.</p>';
  $$('[data-thread]', list).forEach((b) => b.addEventListener('click', () => openThread(Number(b.dataset.thread))));
  const unread = chatThreads.reduce((n, t) => n + t.unread_staff, 0);
  document.title = unread ? `(${unread}) 실시간 상담 — STARCORE` : 'ADMIN — STARCORE';
}

async function openThread(id) {
  chatSel = id;
  const r = await api(`/api/admin/chat/threads/${id}`);
  const t = r.thread;
  $('#chat-pane').innerHTML = `
    <header><div><b>${esc(t.name)}</b> <span class="muted" style="font-size:13px">· ${esc(t.contact)} · ${esc((t.lang || 'ko').toUpperCase())} · #${t.id}</span></div>
      <div class="btn-row">${r.visitorOnline ? '<span class="presence">방문자 접속 중</span>' : '<span class="muted" style="font-size:13px">방문자 오프라인</span>'}
        <button class="btn btn-ghost btn-sm" type="button" id="chat-status">${t.status === 'open' ? '상담 종료' : '다시 열기'}</button></div></header>
    <div class="msgs" id="chat-msgs">${r.messages.map(msgHtml).join('')}</div>
    <form id="chat-form"><textarea name="body" maxlength="2000" placeholder="답변을 입력하세요 (Enter 전송 · Shift+Enter 줄바꿈)"></textarea><button class="btn btn-mint" type="submit">전송</button></form>`;
  const box = $('#chat-msgs');
  box.scrollTop = box.scrollHeight;
  const form = $('#chat-form');
  const ta = form.querySelector('textarea');
  ta.focus();
  ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const v = ta.value.trim();
    if (!v) return;
    ta.value = '';
    try { await api(`/api/admin/chat/threads/${id}/messages`, { method: 'POST', body: { body: v } }); } catch { ta.value = v; toast('전송에 실패했습니다.'); }
  });
  $('#chat-status').addEventListener('click', async () => {
    await api(`/api/admin/chat/threads/${id}`, { method: 'PATCH', body: { status: t.status === 'open' ? 'closed' : 'open' } });
    openThread(id);
  });
  loadThreads();
}

function renderChat(body) {
  body.innerHTML = `
    <p class="muted" style="margin:0 0 14px;font-size:14px">이 탭을 열어두면 <b>상담사 온라인</b>으로 표시되어, 방문자가 사이트 챗봇에서 “상담사와 채팅하기”를 누르면 실시간으로 대화가 들어옵니다. 상담 시간 외·부재 시에는 자동 안내 메시지가 전송되고 이메일 알림이 발송됩니다.</p>
    <div class="chat-admin"><div class="chat-list" id="chat-list"></div><div class="chat-pane" id="chat-pane"><div class="chat-empty">왼쪽에서 상담을 선택하세요</div></div></div>`;
  loadThreads().then(() => {
    if (chatSel) openThread(chatSel);
    else { const first = chatThreads.find((x) => x.status === 'open'); if (first) openThread(first.id); }
  });
  if (chatES) chatES.close();
  chatES = new EventSource('/api/admin/chat/stream');
  chatES.addEventListener('message', (ev) => {
    const d = JSON.parse(ev.data);
    const box = $('#chat-msgs');
    if (d.threadId === chatSel && box) {
      box.insertAdjacentHTML('beforeend', msgHtml(d.message));
      box.scrollTop = box.scrollHeight;
      if (d.message.sender === 'visitor') api(`/api/admin/chat/threads/${chatSel}`).catch(() => {});
    }
    if (d.message.sender === 'visitor' && d.threadId !== chatSel) toast(`새 메시지 · ${d.message.author || '방문자'}`);
    loadThreads();
  });
  chatES.addEventListener('thread', () => { toast('새 실시간 상담 요청이 들어왔습니다.'); loadThreads(); });
}

window.addEventListener('authready', render, { once: true });
