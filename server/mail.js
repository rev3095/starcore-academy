'use strict';
/**
 * Email delivery. Uses SMTP when configured, otherwise writes the email as an
 * HTML file into ./outbox so nothing is lost during local development.
 */
const fs = require('node:fs');
const path = require('node:path');
const nodemailer = require('nodemailer');

const OUTBOX = path.join(__dirname, '..', 'outbox');
let transporter = null;

function getTransport() {
  if (transporter !== null) return transporter;
  if (!process.env.SMTP_HOST) return (transporter = false);
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: String(process.env.SMTP_SECURE ?? 'true') === 'true',
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  return transporter;
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function layout(title, bodyHtml) {
  return `<!doctype html><html><body style="margin:0;background:#f4f8f7;font-family:'Apple SD Gothic Neo','Malgun Gothic',Pretendard,sans-serif;color:#14211e">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 12px"><tr><td align="center">
  <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border-radius:18px;overflow:hidden;border:1px solid #e4ebe9">
    <tr><td style="padding:28px 32px 8px;font-size:20px;letter-spacing:.18em;font-weight:600">STARC<span style="color:#3aae8f">◆</span>RE</td></tr>
    <tr><td style="padding:8px 32px 0;font-size:18px;font-weight:700">${esc(title)}</td></tr>
    <tr><td style="padding:16px 32px 28px;font-size:14px;line-height:1.7;color:#3d4a47">${bodyHtml}</td></tr>
    <tr><td style="padding:18px 32px;background:#f0faf7;font-size:12px;color:#6f7c79;line-height:1.6">
      STARCORE Academy · 서울 송파구 가락로 147, 송현빌딩 2층·5층 · 02-2038-0081<br>
      상담 가능 시간 : 월–금 13:00–21:30 · 토 12:00–18:00 (일·공휴일 휴무)
    </td></tr>
  </table></td></tr></table></body></html>`;
}

function rows(pairs) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e4ebe9;margin-top:8px">${pairs
    .map(([k, v]) => `<tr><td style="padding:10px 0;border-bottom:1px solid #e4ebe9;width:120px;color:#6f7c79;vertical-align:top">${esc(k)}</td><td style="padding:10px 0;border-bottom:1px solid #e4ebe9;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join('')}</table>`;
}

async function send({ to, subject, html, replyTo }) {
  const from = process.env.MAIL_FROM || 'STARCORE Academy <no-reply@starcore.team>';
  const t = getTransport();
  if (t) {
    try {
      await t.sendMail({ from, to, subject, html, replyTo });
      return { delivered: true };
    } catch (e) {
      console.error('[mail] SMTP error, saving to outbox instead:', e.message);
    }
  }
  fs.mkdirSync(OUTBOX, { recursive: true });
  const file = path.join(OUTBOX, `${new Date().toISOString().replace(/[:.]/g, '-')}_${String(to).replace(/[^a-z0-9@._-]/gi, '_')}.html`);
  fs.writeFileSync(file, `<!-- to: ${esc(to)} | subject: ${esc(subject)} -->\n${html}`, 'utf8');
  console.log(`[mail] (no SMTP) saved → outbox/${path.basename(file)}`);
  return { delivered: false, file };
}

const CLASS_LABEL = {
  audition: '오디션 클래스', entrance: '입시 클래스 (예고·예대)', online: '온라인 클래스', second: '2차 오디션 클래스',
  festival: '연합오디션 · 페스티벌', camp: '글로벌 캠프', private: '개인 레슨', etc: '기타',
};
const METHOD_LABEL = { visit: '방문 상담', phone: '전화 상담', online: '온라인(ZOOM) 상담' };

async function sendInquiryMails(inq) {
  const classes = (inq.classes || '').split(',').filter(Boolean).map((c) => CLASS_LABEL[c] || c).join(', ');
  const info = rows([
    ['접수번호', inq.code],
    ['이름', inq.name],
    ['연락처', inq.phone],
    ['이메일', inq.email],
    ['나이 / 학년', inq.age || '-'],
    ['관심 클래스', classes || '-'],
    ['상담 방식', METHOD_LABEL[inq.method] || inq.method || '-'],
    ['희망 일시', `${inq.pref_date || '-'} ${inq.pref_time || ''}`],
    ['문의 내용', inq.message || '-'],
  ]);
  const admin = send({
    to: process.env.INQUIRY_TO || process.env.ADMIN_EMAIL || 'admin@starcore.team',
    subject: `[STARCORE 상담예약] ${inq.name} · ${classes || '일반 문의'} (${inq.code})`,
    html: layout('새 상담 예약 / 문의가 접수되었습니다', `<p>홈페이지 예약 문의 폼으로 신청서가 제출되었습니다.</p>${info}`),
    replyTo: inq.email,
  });
  const user = send({
    to: inq.email,
    subject: `[STARCORE] 상담 예약 신청이 접수되었습니다 (${inq.code})`,
    html: layout(`${inq.name}님, 신청이 접수되었습니다`, `<p>스타코어 아카데미에 관심 가져주셔서 감사합니다.<br>담당 매니저가 확인 후 <b>영업일 기준 1일 이내</b>에 연락드리겠습니다.</p>${info}
      <p style="margin-top:18px">빠른 상담을 원하시면 홈페이지 우측 하단 <b>실시간 채팅 상담</b> 또는 <b>02-2038-0081</b>로 연락주세요.</p>`),
  });
  return Promise.all([admin, user]);
}

async function sendOrderMails(order) {
  const items = JSON.parse(order.items_json);
  const list = items.map((i) => `· ${i.name} × ${i.qty}  —  ${(i.price * i.qty).toLocaleString('ko-KR')}원`).join('\n');
  const info = rows([
    ['주문번호', order.order_id],
    ['주문 상품', list],
    ['결제 금액', `${order.amount.toLocaleString('ko-KR')}원`],
    ['결제 수단', order.method || '-'],
    ['주문자', `${order.buyer_name} (${order.buyer_email})`],
  ]);
  return Promise.all([
    send({ to: order.buyer_email, subject: `[STARCORE] 결제가 완료되었습니다 (${order.order_id})`, html: layout('결제가 완료되었습니다', `<p>주문해 주셔서 감사합니다. 수강·참가 안내는 담당 매니저가 개별 연락드립니다.</p>${info}`) }),
    send({ to: process.env.INQUIRY_TO || process.env.ADMIN_EMAIL || 'admin@starcore.team', subject: `[STARCORE 주문] ${order.order_name} · ${order.amount.toLocaleString('ko-KR')}원`, html: layout('새 주문이 결제되었습니다', info) }),
  ]);
}

module.exports = { send, sendInquiryMails, sendOrderMails };
