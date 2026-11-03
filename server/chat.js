'use strict';
/**
 * Live consultation chat (replaces the external KakaoTalk consultation).
 *  - Visitors open a thread from the on-site chatbot → real counsellors answer from /admin.
 *  - Messages are stored in SQLite; delivery is real-time via Server-Sent Events.
 *  - Visitor auth = random thread token (only its SHA-256 is stored).
 */
const crypto = require('node:crypto');
const { db } = require('./db');
const auth = require('./auth');
const mail = require('./mail');

db.exec(`
CREATE TABLE IF NOT EXISTS chat_threads (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  token_hash     TEXT NOT NULL,
  user_id        INTEGER REFERENCES users(id) ON DELETE SET NULL,
  name           TEXT NOT NULL,
  contact        TEXT NOT NULL,
  lang           TEXT,
  status         TEXT NOT NULL DEFAULT 'open',
  unread_staff   INTEGER NOT NULL DEFAULT 0,
  unread_visitor INTEGER NOT NULL DEFAULT 0,
  created_at     TEXT NOT NULL DEFAULT (datetime('now', '+9 hours')),
  last_at        TEXT NOT NULL DEFAULT (datetime('now', '+9 hours'))
);
CREATE TABLE IF NOT EXISTS chat_messages (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  thread_id  INTEGER NOT NULL REFERENCES chat_threads(id) ON DELETE CASCADE,
  sender     TEXT NOT NULL,          -- visitor | staff | system
  author     TEXT,
  body       TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now', '+9 hours'))
);
CREATE INDEX IF NOT EXISTS idx_chat_msg ON chat_messages(thread_id, id);
`);

const KST = "datetime('now', '+9 hours')";
const sha = (s) => crypto.createHash('sha256').update(String(s)).digest('hex');
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);

/* ---------------- realtime hub ---------------- */
const visitorSubs = new Map();   // threadId → Set<res>
const staffSubs = new Set();     // res
function sseOpen(req, res) {
  res.writeHead(200, { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-cache, no-transform', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' });
  res.write('retry: 3000\n\n');
  const ping = setInterval(() => res.write(': ping\n\n'), 25000);
  req.on('close', () => clearInterval(ping));
}
const sseSend = (res, event, data) => res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
function publish(threadId, event, data) {
  for (const r of visitorSubs.get(threadId) || []) sseSend(r, event, data);
  for (const r of staffSubs) sseSend(r, event, { threadId, ...data });
}
const staffOnline = () => staffSubs.size > 0;
function presence() { for (const set of visitorSubs.values()) for (const r of set) sseSend(r, 'presence', { online: staffOnline() }); }

function isOpenHours() {
  const now = new Date(Date.now() + 9 * 3600e3);
  const d = now.getUTCDay(), m = now.getUTCHours() * 60 + now.getUTCMinutes();
  return (d >= 1 && d <= 5 && m >= 780 && m < 1290) || (d === 6 && m >= 720 && m < 1080);
}

const AUTO = {
  welcome: {
    ko: '상담 요청이 접수되었습니다. 상담사가 곧 답변드릴게요. (평균 응답 1–3분)',
    en: 'Your chat request is in. A counsellor will reply shortly (usually 1–3 min).',
    ja: '相談リクエストを受け付けました。担当者がまもなく返信します（平均1〜3分）。',
    zh: '已收到你的諮詢請求，專員將盡快回覆（平均1–3分鐘）。',
  },
  away: {
    ko: '지금은 상담 시간이 아니거나 상담사가 잠시 자리를 비웠어요. 남겨주신 연락처로 영업일 기준 1일 이내에 먼저 연락드릴게요. 이 창에 메시지를 계속 남기셔도 됩니다.\n(상담 가능 시간: 월–금 13:00–21:30 · 토 12:00–18:00)',
    en: 'We’re outside chat hours or a counsellor is away. We’ll reach you at the contact you left within one business day — feel free to keep writing here.\n(Hours: Mon–Fri 13:00–21:30 · Sat 12:00–18:00 KST)',
    ja: '現在は受付時間外、または担当者が席を外しています。ご連絡先へ1営業日以内にご連絡します。このままメッセージを残していただいても大丈夫です。\n（受付：月–金 13:00–21:30・土 12:00–18:00）',
    zh: '目前非諮詢時間或專員暫時離開，我們將於1個工作天內依你留下的聯絡方式聯繫。也可以繼續在此留言。\n（諮詢時間：週一至五 13:00–21:30・週六 12:00–18:00）',
  },
  closed: { ko: '상담이 종료되었습니다. 이용해 주셔서 감사합니다.', en: 'This chat has ended. Thank you!', ja: '相談を終了しました。ありがとうございました。', zh: '諮詢已結束，感謝你的使用。' },
};

function addMessage(threadId, sender, author, body) {
  const r = db.prepare(`INSERT INTO chat_messages (thread_id, sender, author, body, created_at) VALUES (?, ?, ?, ?, ${KST})`).run(threadId, sender, author, body);
  const unreadCol = sender === 'visitor' ? 'unread_staff' : sender === 'staff' ? 'unread_visitor' : null;
  db.prepare(`UPDATE chat_threads SET last_at = datetime('now', '+9 hours')${unreadCol ? `, ${unreadCol} = ${unreadCol} + 1` : ''} WHERE id = ?`).run(threadId);
  const msg = db.prepare('SELECT id, sender, author, body, created_at FROM chat_messages WHERE id = ?').get(Number(r.lastInsertRowid));
  publish(threadId, 'message', { message: msg });
  return msg;
}

function threadFromToken(req) {
  const id = Number(req.params.id);
  const token = req.get('X-Chat-Token') || req.query.token;
  if (!id || !token) return null;
  const t = db.prepare('SELECT * FROM chat_threads WHERE id = ?').get(id);
  if (!t) return null;
  const a = Buffer.from(t.token_hash), b = Buffer.from(sha(token));
  return a.length === b.length && crypto.timingSafeEqual(a, b) ? t : null;
}

const pubThread = (t) => ({ id: t.id, name: t.name, status: t.status, createdAt: t.created_at });
const messagesOf = (id) => db.prepare('SELECT id, sender, author, body, created_at FROM chat_messages WHERE thread_id = ? ORDER BY id').all(id);

function mount(app, { limit }) {
  /* ---------------- visitor ---------------- */
  app.get('/api/chat/status', (req, res) => res.json({ online: staffOnline(), hours: isOpenHours() }));

  app.post('/api/chat/threads', limit('chat-open', 6, 3600e3), async (req, res) => {
    const b = req.body || {};
    const name = clean(b.name, 40);
    const contact = clean(b.contact, 120);
    const message = clean(b.message, 1000);
    const lang = ['ko', 'en', 'ja', 'zh'].includes(b.lang) ? b.lang : 'ko';
    if (name.length < 1) return res.status(400).json({ error: 'INVALID_NAME' });
    if (contact.length < 5) return res.status(400).json({ error: 'INVALID_CONTACT' });
    if (!b.agree) return res.status(400).json({ error: 'CONSENT_REQUIRED' });
    const token = crypto.randomBytes(24).toString('base64url');
    const r = db.prepare(`INSERT INTO chat_threads (token_hash, user_id, name, contact, lang, created_at, last_at) VALUES (?, ?, ?, ?, ?, ${KST}, ${KST})`)
      .run(sha(token), req.user?.id ?? null, name, contact, lang);
    const id = Number(r.lastInsertRowid);
    const transcript = (Array.isArray(b.transcript) ? b.transcript : []).slice(-12).map((x) => clean(x, 160)).filter(Boolean);
    if (transcript.length) addMessage(id, 'system', 'bot', `챗봇 대화 기록\n${transcript.map((x) => `· ${x}`).join('\n')}`);
    if (message) addMessage(id, 'visitor', name, message);
    addMessage(id, 'system', 'auto', (staffOnline() && isOpenHours() ? AUTO.welcome : AUTO.away)[lang]);
    for (const s of staffSubs) sseSend(s, 'thread', { threadId: id });
    mail.send({
      to: process.env.INQUIRY_TO || process.env.ADMIN_EMAIL || 'admin@starcore.team',
      subject: `[STARCORE 실시간 상담] ${name} 님이 채팅 상담을 요청했습니다`,
      html: `<p>새 실시간 채팅 상담이 열렸습니다.</p><p>이름: ${name}<br>연락처: ${contact}<br>첫 메시지: ${message || '-'}</p><p><a href="${(process.env.BASE_URL || '').replace(/\/$/, '')}/admin">관리자 콘솔에서 응답하기</a></p>`,
    }).catch(() => {});
    res.json({ id, token });
  });

  app.get('/api/chat/threads/:id', (req, res) => {
    const t = threadFromToken(req);
    if (!t) return res.status(404).json({ error: 'NOT_FOUND' });
    db.prepare('UPDATE chat_threads SET unread_visitor = 0 WHERE id = ?').run(t.id);
    res.json({ thread: pubThread(t), messages: messagesOf(t.id), online: staffOnline() });
  });

  app.post('/api/chat/threads/:id/messages', limit('chat-msg', 120, 3600e3), (req, res) => {
    const t = threadFromToken(req);
    if (!t) return res.status(404).json({ error: 'NOT_FOUND' });
    const body = clean(req.body?.body, 1000);
    if (!body) return res.status(400).json({ error: 'EMPTY' });
    if (t.status === 'closed') db.prepare("UPDATE chat_threads SET status = 'open' WHERE id = ?").run(t.id);
    res.json({ message: addMessage(t.id, 'visitor', t.name, body) });
  });

  app.post('/api/chat/threads/:id/close', (req, res) => {
    const t = threadFromToken(req);
    if (!t) return res.status(404).json({ error: 'NOT_FOUND' });
    db.prepare("UPDATE chat_threads SET status = 'closed' WHERE id = ?").run(t.id);
    addMessage(t.id, 'system', 'auto', AUTO.closed[t.lang] || AUTO.closed.ko);
    publish(t.id, 'status', { status: 'closed' });
    res.json({ ok: true });
  });

  app.get('/api/chat/threads/:id/stream', (req, res) => {
    const t = threadFromToken(req);
    if (!t) return res.status(404).end();
    sseOpen(req, res);
    sseSend(res, 'presence', { online: staffOnline() });
    if (!visitorSubs.has(t.id)) visitorSubs.set(t.id, new Set());
    visitorSubs.get(t.id).add(res);
    req.on('close', () => { visitorSubs.get(t.id)?.delete(res); if (!visitorSubs.get(t.id)?.size) visitorSubs.delete(t.id); });
  });

  /* ---------------- counsellor (admin) ---------------- */
  app.get('/api/admin/chat/threads', auth.requireAdmin, (req, res) => {
    const items = db.prepare(`SELECT t.id, t.name, t.contact, t.lang, t.status, t.unread_staff, t.created_at, t.last_at,
        (SELECT body FROM chat_messages m WHERE m.thread_id = t.id AND m.sender != 'system' ORDER BY m.id DESC LIMIT 1) AS last_body
        FROM chat_threads t ORDER BY (t.status = 'open') DESC, t.last_at DESC LIMIT 300`).all();
    res.json({ items, online: staffSubs.size });
  });

  app.get('/api/admin/chat/threads/:id', auth.requireAdmin, (req, res) => {
    const t = db.prepare('SELECT * FROM chat_threads WHERE id = ?').get(Number(req.params.id));
    if (!t) return res.status(404).json({ error: 'NOT_FOUND' });
    db.prepare('UPDATE chat_threads SET unread_staff = 0 WHERE id = ?').run(t.id);
    res.json({ thread: { ...pubThread(t), contact: t.contact, lang: t.lang }, messages: messagesOf(t.id), visitorOnline: Boolean(visitorSubs.get(t.id)?.size) });
  });

  app.post('/api/admin/chat/threads/:id/messages', auth.requireAdmin, (req, res) => {
    const t = db.prepare('SELECT * FROM chat_threads WHERE id = ?').get(Number(req.params.id));
    if (!t) return res.status(404).json({ error: 'NOT_FOUND' });
    const body = clean(req.body?.body, 2000);
    if (!body) return res.status(400).json({ error: 'EMPTY' });
    if (t.status === 'closed') db.prepare("UPDATE chat_threads SET status = 'open' WHERE id = ?").run(t.id);
    res.json({ message: addMessage(t.id, 'staff', 'STARCORE 상담사', body) });
  });

  app.patch('/api/admin/chat/threads/:id', auth.requireAdmin, (req, res) => {
    const status = req.body?.status === 'closed' ? 'closed' : 'open';
    const t = db.prepare('SELECT * FROM chat_threads WHERE id = ?').get(Number(req.params.id));
    if (!t) return res.status(404).json({ error: 'NOT_FOUND' });
    db.prepare('UPDATE chat_threads SET status = ? WHERE id = ?').run(status, t.id);
    if (status === 'closed') addMessage(t.id, 'system', 'auto', AUTO.closed[t.lang] || AUTO.closed.ko);
    publish(t.id, 'status', { status });
    res.json({ ok: true });
  });

  app.get('/api/admin/chat/stream', auth.requireAdmin, (req, res) => {
    sseOpen(req, res);
    staffSubs.add(res);
    presence();
    req.on('close', () => { staffSubs.delete(res); presence(); });
  });
}

module.exports = { mount, openCount: () => db.prepare("SELECT COUNT(*) c FROM chat_threads WHERE status = 'open'").get().c };
