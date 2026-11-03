'use strict';
const path = require('node:path');
const crypto = require('node:crypto');
try { process.loadEnvFile(path.join(__dirname, '..', '.env')); } catch { /* .env is optional */ }

const express = require('express');
const { db, tx } = require('./db');
const auth = require('./auth');
const mail = require('./mail');
const payments = require('./payments');
const { seedAll } = require('./seed');
const chat = require('./chat');

seedAll(false);
auth.purgeExpiredSessions();

const app = express();
const PORT = Number(process.env.PORT || 3000);
const BASE_URL = (process.env.BASE_URL || `http://localhost:${PORT}`).replace(/\/$/, '');
const PUBLIC = path.join(__dirname, '..', 'public');

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});
app.use(express.json({ limit: '200kb' }));
app.use(auth.loadUser);

/* ───────────── helpers ───────────── */
const clean = (v, max = 200) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[0-9+\-() ]{8,20}$/;
const bad = (res, error, status = 400) => res.status(status).json({ error });
/** YYYYMMDD in Korea time (KST, UTC+9). */
const KST = "datetime('now', '+9 hours')";
const kstYmd = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10).replace(/-/g, '');

// CSRF guard: every state-changing API call must come from our fetch() wrapper.
app.use('/api', (req, res, next) => {
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method) && req.get('X-Requested-With') !== 'fetch') {
    return bad(res, 'BAD_REQUEST', 400);
  }
  next();
});

// tiny in-memory rate limiter
const hits = new Map();
function limit(key, max, windowMs) {
  return (req, res, next) => {
    const k = `${key}:${req.ip}`;
    const now = Date.now();
    const arr = (hits.get(k) || []).filter((t) => now - t < windowMs);
    if (arr.length >= max) return bad(res, 'TOO_MANY_REQUESTS', 429);
    arr.push(now);
    hits.set(k, arr);
    next();
  };
}
setInterval(() => hits.clear(), 3600e3).unref();

/* ───────────── config / me ───────────── */
app.get('/api/config', (req, res) => {
  res.json({
    payment: payments.publicConfig(),
    googleLogin: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
    demo: process.env.DEMO_MODE === '1',
  });
});

app.get('/api/me', (req, res) => res.json({ user: req.user }));

/* ───────────── auth (site login) ───────────── */
app.post('/api/auth/register', limit('register', 10, 3600e3), (req, res) => {
  const email = clean(req.body.email, 120).toLowerCase();
  const name = clean(req.body.name, 40);
  const phone = clean(req.body.phone, 20);
  const password = String(req.body.password || '');
  if (!EMAIL_RE.test(email)) return bad(res, 'INVALID_EMAIL');
  if (name.length < 2) return bad(res, 'INVALID_NAME');
  if (phone && !PHONE_RE.test(phone)) return bad(res, 'INVALID_PHONE');
  if (password.length < 8 || password.length > 72) return bad(res, 'WEAK_PASSWORD');
  if (!req.body.agree) return bad(res, 'CONSENT_REQUIRED');
  if (db.prepare('SELECT id FROM users WHERE email = ?').get(email)) return bad(res, 'EMAIL_TAKEN', 409);
  const r = db.prepare(`INSERT INTO users (email, name, phone, password_hash, created_at) VALUES (?, ?, ?, ?, ${KST})`)
    .run(email, name, phone || null, auth.hashPassword(password));
  auth.createSession(res, Number(r.lastInsertRowid));
  res.json({ ok: true });
});

app.post('/api/auth/login', limit('login', 20, 900e3), (req, res) => {
  const email = clean(req.body.email, 120).toLowerCase();
  const user = db.prepare('SELECT id, password_hash FROM users WHERE email = ?').get(email);
  if (!user || !auth.verifyPassword(String(req.body.password || ''), user.password_hash)) return bad(res, 'INVALID_CREDENTIALS', 401);
  auth.createSession(res, user.id);
  res.json({ ok: true });
});

app.post('/api/auth/logout', (req, res) => {
  auth.destroySession(req, res);
  res.json({ ok: true });
});

/* ───────────── auth (Google, optional) ───────────── */
app.get('/api/auth/google', (req, res) => {
  if (!process.env.GOOGLE_CLIENT_ID) return res.redirect('/login?error=google_disabled');
  const state = crypto.randomBytes(16).toString('hex');
  res.cookie('sc_oauth', state, { httpOnly: true, sameSite: 'lax', maxAge: 600e3, secure: process.env.NODE_ENV === 'production' });
  const q = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID,
    redirect_uri: `${BASE_URL}/api/auth/google/callback`,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    prompt: 'select_account',
  });
  res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${q}`);
});

app.get('/api/auth/google/callback', async (req, res) => {
  try {
    if (!req.query.state || req.query.state !== auth.readCookie(req, 'sc_oauth')) throw new Error('state');
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code: String(req.query.code || ''),
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: `${BASE_URL}/api/auth/google/callback`,
        grant_type: 'authorization_code',
      }),
    });
    const token = await tokenRes.json();
    if (!token.access_token) throw new Error('token');
    const info = await (await fetch('https://openidconnect.googleapis.com/v1/userinfo', { headers: { Authorization: `Bearer ${token.access_token}` } })).json();
    if (!info.email || !info.email_verified) throw new Error('email');
    const email = info.email.toLowerCase();
    let user = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (!user) {
      const r = db.prepare(`INSERT INTO users (email, name, provider, created_at) VALUES (?, ?, 'google', ${KST})`).run(email, clean(info.name || email.split('@')[0], 40));
      user = { id: Number(r.lastInsertRowid) };
    }
    res.clearCookie('sc_oauth');
    auth.createSession(res, user.id);
    res.redirect('/mypage');
  } catch (e) {
    console.error('[google]', e.message);
    res.redirect('/login?error=google_failed');
  }
});

/* ───────────── inquiries (상담 예약 / 문의) ───────────── */
const CLASSES = ['audition', 'entrance', 'online', 'second', 'festival', 'camp', 'private', 'etc'];
const METHODS = ['visit', 'phone', 'online'];

app.post('/api/inquiries', limit('inquiry', 6, 3600e3), async (req, res) => {
  const b = req.body || {};
  const data = {
    name: clean(b.name, 40),
    phone: clean(b.phone, 20),
    email: clean(b.email, 120).toLowerCase(),
    age: clean(b.age, 40),
    classes: (Array.isArray(b.classes) ? b.classes : []).filter((c) => CLASSES.includes(c)).join(','),
    method: METHODS.includes(b.method) ? b.method : 'visit',
    pref_date: /^\d{4}-\d{2}-\d{2}$/.test(b.pref_date || '') ? b.pref_date : '',
    pref_time: /^\d{2}:\d{2}$/.test(b.pref_time || '') ? b.pref_time : '',
    message: clean(b.message, 2000),
    lang: ['ko', 'en', 'ja', 'zh'].includes(b.lang) ? b.lang : 'ko',
  };
  if (data.name.length < 2) return bad(res, 'INVALID_NAME');
  if (!PHONE_RE.test(data.phone)) return bad(res, 'INVALID_PHONE');
  if (!EMAIL_RE.test(data.email)) return bad(res, 'INVALID_EMAIL');
  if (!b.agree) return bad(res, 'CONSENT_REQUIRED');
  if (data.pref_date) {
    // Sundays are closed (KST). Noon KST = 03:00 UTC, same calendar day.
    if (new Date(`${data.pref_date}T12:00:00+09:00`).getUTCDay() === 0) return bad(res, 'CLOSED_DAY');
  }
  const code = `SC${kstYmd().slice(2)}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
  db.prepare(`INSERT INTO inquiries (code, name, phone, email, age, classes, method, pref_date, pref_time, message, lang, user_id, created_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ${KST})`)
    .run(code, data.name, data.phone, data.email, data.age, data.classes, data.method, data.pref_date, data.pref_time, data.message, data.lang, req.user?.id ?? null);
  try { await mail.sendInquiryMails({ ...data, code }); } catch (e) { console.error('[mail]', e.message); }
  res.json({ ok: true, code });
});

app.get('/api/inquiries/mine', auth.requireUser, (req, res) => {
  res.json({ items: db.prepare('SELECT code, classes, method, pref_date, pref_time, status, created_at FROM inquiries WHERE user_id = ? OR email = ? ORDER BY id DESC').all(req.user.id, req.user.email) });
});

/* ───────────── store ───────────── */
app.get('/api/products', (req, res) => {
  res.json({ items: db.prepare('SELECT * FROM products ORDER BY in_stock DESC, sort ASC').all() });
});

app.get('/api/products/:id', (req, res) => {
  const p = db.prepare('SELECT * FROM products WHERE id = ?').get(Number(req.params.id));
  if (!p) return bad(res, 'NOT_FOUND', 404);
  res.json({ item: p });
});

app.post('/api/orders', auth.requireUser, limit('order', 30, 3600e3), (req, res) => {
  const raw = Array.isArray(req.body.items) ? req.body.items.slice(0, 20) : [];
  if (!raw.length) return bad(res, 'EMPTY_CART');
  const items = [];
  for (const it of raw) {
    const p = db.prepare('SELECT * FROM products WHERE id = ?').get(Number(it.id));
    const qty = Math.min(Math.max(parseInt(it.qty, 10) || 1, 1), 10);
    if (!p) return bad(res, 'PRODUCT_NOT_FOUND');
    if (!p.in_stock) return bad(res, 'SOLD_OUT');
    items.push({ id: p.id, name: p.name, price: p.price, qty });
  }
  const amount = items.reduce((s, i) => s + i.price * i.qty, 0);
  const orderName = items.length > 1 ? `${items[0].name} 외 ${items.length - 1}건` : items[0].name;
  const orderId = `SC${kstYmd()}${crypto.randomBytes(5).toString('hex').toUpperCase()}`;
  const buyer = req.body.buyer || {};
  const buyerName = clean(buyer.name || req.user.name, 40);
  const buyerEmail = clean(buyer.email || req.user.email, 120);
  const buyerPhone = clean(buyer.phone || req.user.phone || '', 20);
  if (!EMAIL_RE.test(buyerEmail)) return bad(res, 'INVALID_EMAIL');
  db.prepare(`INSERT INTO orders (order_id, user_id, items_json, order_name, amount, buyer_name, buyer_email, buyer_phone, provider, created_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ${KST})`)
    .run(orderId, req.user.id, JSON.stringify(items), orderName.slice(0, 100), amount, buyerName, buyerEmail, buyerPhone, payments.publicConfig().provider);
  if (amount === 0) {
    db.prepare("UPDATE orders SET status = 'PAID', provider = 'free', method = '무료(수강생 전용)', paid_at = datetime('now', '+9 hours') WHERE order_id = ?").run(orderId);
    const order = db.prepare('SELECT * FROM orders WHERE order_id = ?').get(orderId);
    mail.sendOrderMails(order).catch((e) => console.error('[mail]', e.message));
    return res.json({ orderId, amount, orderName, free: true });
  }
  res.json({
    orderId, amount, orderName,
    customerKey: `sc_${crypto.createHash('sha256').update(`${req.user.id}:${process.env.SESSION_SECRET || 'starcore'}`).digest('hex').slice(0, 32)}`,
    customerName: buyerName, customerEmail: buyerEmail,
  });
});

app.post('/api/payments/confirm', auth.requireUser, async (req, res) => {
  const { paymentKey, orderId } = req.body || {};
  const amount = Number(req.body?.amount);
  const order = db.prepare('SELECT * FROM orders WHERE order_id = ? AND user_id = ?').get(String(orderId || ''), req.user.id);
  if (!order) return bad(res, 'ORDER_NOT_FOUND', 404);
  if (order.status === 'PAID') return res.json({ ok: true, order: publicOrder(order) });
  if (order.amount !== amount) return bad(res, 'AMOUNT_MISMATCH');
  try {
    const r = await payments.confirm({ paymentKey: String(paymentKey || ''), orderId: order.order_id, amount });
    db.prepare(`UPDATE orders SET status = 'PAID', payment_key = ?, method = ?, receipt_url = ?, paid_at = datetime('now', '+9 hours') WHERE id = ?`)
      .run(r.paymentKey, r.method, r.receiptUrl, order.id);
    const paid = db.prepare('SELECT * FROM orders WHERE id = ?').get(order.id);
    mail.sendOrderMails(paid).catch((e) => console.error('[mail]', e.message));
    res.json({ ok: true, order: publicOrder(paid) });
  } catch (e) {
    db.prepare("UPDATE orders SET status = 'FAILED' WHERE id = ?").run(order.id);
    res.status(400).json({ error: e.code || 'PAYMENT_FAILED', message: e.message });
  }
});

app.post('/api/payments/fail', auth.requireUser, (req, res) => {
  db.prepare("UPDATE orders SET status = 'CANCELED' WHERE order_id = ? AND user_id = ? AND status = 'PENDING'").run(String(req.body.orderId || ''), req.user.id);
  res.json({ ok: true });
});

function publicOrder(o) {
  return {
    orderId: o.order_id, orderName: o.order_name, amount: o.amount, status: o.status, method: o.method,
    receiptUrl: o.receipt_url, items: JSON.parse(o.items_json), createdAt: o.created_at, paidAt: o.paid_at,
  };
}

app.get('/api/orders/mine', auth.requireUser, (req, res) => {
  res.json({ items: db.prepare("SELECT * FROM orders WHERE user_id = ? AND status != 'PENDING' ORDER BY id DESC").all(req.user.id).map(publicOrder) });
});

/* ───────────── community ───────────── */
const BOARDS = {
  notice: { read: 'all', write: 'admin' },
  log: { read: 'all', write: 'admin' },
  feedback: { read: 'member', write: 'member', secret: true },
  ffeedback: { read: 'all', write: 'member' },
  review: { read: 'all', write: 'member' },
};
const canRead = (b, u) => BOARDS[b].read === 'all' || Boolean(u);
const canWrite = (b, u) => Boolean(u) && (BOARDS[b].write === 'member' || u.role === 'admin');
const isOwnerOrAdmin = (post, u) => Boolean(u) && (u.role === 'admin' || post.user_id === u.id);

app.get('/api/boards/:board/posts', (req, res) => {
  const board = req.params.board;
  if (!BOARDS[board]) return bad(res, 'NOT_FOUND', 404);
  if (!canRead(board, req.user)) return bad(res, 'LOGIN_REQUIRED', 401);
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const size = 10;
  const q = clean(req.query.q, 50);
  const scope = ['title', 'content', 'author'].includes(req.query.scope) ? req.query.scope : 'all';
  let where = 'board = ? AND is_notice = 0';
  const args = [board];
  if (q) {
    const like = `%${q.replace(/[%_]/g, '')}%`;
    if (scope === 'title') { where += ' AND title LIKE ?'; args.push(like); }
    else if (scope === 'content') { where += ' AND content LIKE ? AND is_secret = 0'; args.push(like); }
    else if (scope === 'author') { where += ' AND author_name LIKE ?'; args.push(like); }
    else { where += ' AND (title LIKE ? OR (content LIKE ? AND is_secret = 0) OR author_name LIKE ?)'; args.push(like, like, like); }
  }
  const total = db.prepare(`SELECT COUNT(*) c FROM posts WHERE ${where}`).get(...args).c;
  const cols = `p.id, p.title, p.author_name, p.is_notice, p.is_secret, p.views, p.likes, p.created_at, p.user_id,
                (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comments`;
  const items = db.prepare(`SELECT ${cols} FROM posts p WHERE ${where} ORDER BY p.created_at DESC, p.id DESC LIMIT ? OFFSET ?`)
    .all(...args, size, (page - 1) * size);
  const notices = page === 1 && !q ? db.prepare(`SELECT ${cols} FROM posts p WHERE p.board = ? AND p.is_notice = 1 ORDER BY p.created_at DESC`).all(board) : [];
  const shape = (p) => ({ ...p, mine: Boolean(req.user && p.user_id === req.user.id), user_id: undefined });
  res.json({ notices: notices.map(shape), items: items.map(shape), total, page, pages: Math.max(Math.ceil(total / size), 1), canWrite: canWrite(board, req.user) });
});

const viewed = new Map();
app.get('/api/posts/:id', (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(Number(req.params.id));
  if (!post) return bad(res, 'NOT_FOUND', 404);
  if (!canRead(post.board, req.user)) return bad(res, 'LOGIN_REQUIRED', 401);
  if (post.is_secret && !isOwnerOrAdmin(post, req.user)) return bad(res, 'SECRET_POST', 403);
  const vk = `${req.ip}:${post.id}`;
  if (!viewed.has(vk) || Date.now() - viewed.get(vk) > 3600e3) {
    viewed.set(vk, Date.now());
    db.prepare('UPDATE posts SET views = views + 1 WHERE id = ?').run(post.id);
    post.views += 1;
  }
  const comments = db.prepare('SELECT id, author_name, content, created_at, user_id FROM comments WHERE post_id = ? ORDER BY id').all(post.id)
    .map((c) => ({ ...c, mine: Boolean(req.user && (c.user_id === req.user.id || req.user.role === 'admin')), user_id: undefined }));
  const liked = req.user ? Boolean(db.prepare('SELECT 1 FROM post_likes WHERE post_id = ? AND user_id = ?').get(post.id, req.user.id)) : false;
  res.json({ post: { ...post, user_id: undefined }, comments, liked, canDelete: isOwnerOrAdmin(post, req.user) });
});

app.post('/api/boards/:board/posts', auth.requireUser, limit('post', 20, 3600e3), (req, res) => {
  const board = req.params.board;
  if (!BOARDS[board]) return bad(res, 'NOT_FOUND', 404);
  if (!canWrite(board, req.user)) return bad(res, 'FORBIDDEN', 403);
  const title = clean(req.body.title, 120);
  const content = clean(req.body.content, 8000);
  if (title.length < 2 || content.length < 2) return bad(res, 'EMPTY_POST');
  const secret = BOARDS[board].secret ? 1 : req.body.secret ? 1 : 0;
  const notice = req.user.role === 'admin' && req.body.notice ? 1 : 0;
  const author = req.user.role === 'admin' ? 'STARCORE' : maskName(req.user.name);
  const r = db.prepare(`INSERT INTO posts (board, title, content, author_name, user_id, is_secret, is_notice, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ${KST})`)
    .run(board, title, content, author, req.user.id, secret, notice);
  res.json({ ok: true, id: Number(r.lastInsertRowid) });
});

function maskName(name) {
  const n = String(name || '').trim();
  if (n.length <= 1) return `${n}*`;
  return n[0] + '*'.repeat(Math.min(n.length - 1, 3));
}

app.delete('/api/posts/:id', auth.requireUser, (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(Number(req.params.id));
  if (!post) return bad(res, 'NOT_FOUND', 404);
  if (!isOwnerOrAdmin(post, req.user)) return bad(res, 'FORBIDDEN', 403);
  db.prepare('DELETE FROM posts WHERE id = ?').run(post.id);
  res.json({ ok: true });
});

app.post('/api/posts/:id/like', auth.requireUser, (req, res) => {
  const id = Number(req.params.id);
  const post = db.prepare('SELECT id, board, is_secret, user_id FROM posts WHERE id = ?').get(id);
  if (!post) return bad(res, 'NOT_FOUND', 404);
  const liked = tx(() => {
    const has = db.prepare('SELECT 1 FROM post_likes WHERE post_id = ? AND user_id = ?').get(id, req.user.id);
    if (has) {
      db.prepare('DELETE FROM post_likes WHERE post_id = ? AND user_id = ?').run(id, req.user.id);
      db.prepare('UPDATE posts SET likes = MAX(likes - 1, 0) WHERE id = ?').run(id);
      return false;
    }
    db.prepare('INSERT INTO post_likes (post_id, user_id) VALUES (?, ?)').run(id, req.user.id);
    db.prepare('UPDATE posts SET likes = likes + 1 WHERE id = ?').run(id);
    return true;
  });
  res.json({ liked, likes: db.prepare('SELECT likes FROM posts WHERE id = ?').get(id).likes });
});

app.post('/api/posts/:id/comments', auth.requireUser, limit('comment', 60, 3600e3), (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(Number(req.params.id));
  if (!post) return bad(res, 'NOT_FOUND', 404);
  if (post.is_secret && !isOwnerOrAdmin(post, req.user)) return bad(res, 'FORBIDDEN', 403);
  const content = clean(req.body.content, 1000);
  if (content.length < 1) return bad(res, 'EMPTY_COMMENT');
  const author = req.user.role === 'admin' ? 'STARCORE' : maskName(req.user.name);
  db.prepare(`INSERT INTO comments (post_id, user_id, author_name, content, created_at) VALUES (?, ?, ?, ?, ${KST})`).run(post.id, req.user.id, author, content);
  res.json({ ok: true });
});

app.delete('/api/comments/:id', auth.requireUser, (req, res) => {
  const c = db.prepare('SELECT * FROM comments WHERE id = ?').get(Number(req.params.id));
  if (!c) return bad(res, 'NOT_FOUND', 404);
  if (!(req.user.role === 'admin' || c.user_id === req.user.id)) return bad(res, 'FORBIDDEN', 403);
  db.prepare('DELETE FROM comments WHERE id = ?').run(c.id);
  res.json({ ok: true });
});

/* ───────────── admin ───────────── */
app.get('/api/admin/summary', auth.requireAdmin, (req, res) => {
  const one = (sql) => db.prepare(sql).get().c;
  res.json({
    inquiriesNew: one("SELECT COUNT(*) c FROM inquiries WHERE status = 'received'"),
    inquiries: one('SELECT COUNT(*) c FROM inquiries'),
    ordersPaid: one("SELECT COUNT(*) c FROM orders WHERE status = 'PAID'"),
    revenue: db.prepare("SELECT COALESCE(SUM(amount),0) c FROM orders WHERE status = 'PAID'").get().c,
    users: one('SELECT COUNT(*) c FROM users'),
    posts: one('SELECT COUNT(*) c FROM posts'),
    chatsOpen: chat.openCount(),
  });
});
app.get('/api/admin/inquiries', auth.requireAdmin, (req, res) => {
  res.json({ items: db.prepare('SELECT * FROM inquiries ORDER BY id DESC LIMIT 500').all() });
});
app.patch('/api/admin/inquiries/:id', auth.requireAdmin, (req, res) => {
  const status = ['received', 'contacted', 'done', 'canceled'].includes(req.body.status) ? req.body.status : null;
  if (!status) return bad(res, 'INVALID_STATUS');
  db.prepare('UPDATE inquiries SET status = ? WHERE id = ?').run(status, Number(req.params.id));
  res.json({ ok: true });
});
app.get('/api/admin/orders', auth.requireAdmin, (req, res) => {
  res.json({ items: db.prepare('SELECT * FROM orders ORDER BY id DESC LIMIT 500').all() });
});
app.get('/api/admin/products', auth.requireAdmin, (req, res) => {
  res.json({ items: db.prepare('SELECT * FROM products ORDER BY sort ASC').all() });
});
app.patch('/api/admin/products/:id', auth.requireAdmin, (req, res) => {
  const p = db.prepare('SELECT * FROM products WHERE id = ?').get(Number(req.params.id));
  if (!p) return bad(res, 'NOT_FOUND', 404);
  const inStock = req.body.in_stock == null ? p.in_stock : req.body.in_stock ? 1 : 0;
  const price = Number.isInteger(req.body.price) && req.body.price >= 0 && req.body.price < 1e9 ? req.body.price : p.price;
  db.prepare('UPDATE products SET in_stock = ?, price = ?, regular_price = MAX(regular_price, ?) WHERE id = ?').run(inStock, price, price, p.id);
  res.json({ ok: true });
});
app.get('/api/admin/users', auth.requireAdmin, (req, res) => {
  res.json({ items: db.prepare('SELECT id, email, name, phone, provider, role, created_at FROM users ORDER BY id DESC LIMIT 1000').all() });
});

/* ───────────── live chat (on-site counsellor chat) ───────────── */
chat.mount(app, { limit });

app.use('/api', (req, res) => bad(res, 'NOT_FOUND', 404));

/* ───────────── health check (cheap, no DB) ───────────── */
app.get('/healthz', (req, res) => res.type('text/plain').send('ok'));

/* ───────────── static site ───────────── */
app.use(express.static(PUBLIC, { extensions: ['html'], maxAge: process.env.NODE_ENV === 'production' ? '7d' : 0 }));
app.use((req, res) => res.status(404).sendFile(path.join(PUBLIC, '404.html')));

app.listen(PORT, () => {
  console.log(`\n  STARC◆RE  →  ${BASE_URL}`);
  console.log(`  payment: ${payments.publicConfig().provider} · mail: ${process.env.SMTP_HOST ? 'SMTP' : 'outbox (no SMTP configured)'}\n`);
  // Keep-alive: free hosts (Render Free) sleep after 15 min without inbound traffic, which also wipes
  // the SQLite file. Pinging our own public URL every 10 min keeps one free service awake (~744 h/month < 750 h).
  const publicUrl = (process.env.BASE_URL || process.env.RENDER_EXTERNAL_URL || '').replace(/\/$/, '');
  if (process.env.KEEP_ALIVE === '1' && /^https:\/\//.test(publicUrl)) {
    setInterval(() => fetch(`${publicUrl}/healthz`).catch(() => {}), 10 * 60e3).unref();
    console.log(`  keep-alive: ${publicUrl}/healthz every 10 min`);
  }
});
