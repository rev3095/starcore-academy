'use strict';
/**
 * Seeds the database:
 *  - store products (crawled from starcore.team WooCommerce, see _source/store_products.json)
 *  - community boards (original board titles; body text is placeholder/dummy)
 *  - admin account (ADMIN_EMAIL / ADMIN_PASSWORD)
 *
 *   node server/seed.js          → seed only empty tables
 *   node server/seed.js --reset  → wipe products/posts and reseed
 */
const fs = require('node:fs');
const path = require('node:path');
const { db, tx } = require('./db');
const { hashPassword } = require('./auth');

function categorize(name) {
  if (/camp|캠프/i.test(name)) return 'camp';
  if (/헤어&메이크업|페스티벌/.test(name)) return 'festival';
  if (/오프라인 클래스|개인결제|개인레슨/.test(name)) return 'offline';
  if (/EVENT|이벤트/i.test(name)) return 'event';
  return 'online';
}

function seedProducts(reset) {
  const count = db.prepare('SELECT COUNT(*) c FROM products').get().c;
  if (count && !reset) return;
  const list = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '_source', 'store_products.json'), 'utf8'));
  const imgDir = path.join(__dirname, '..', 'public', 'img', 'products');
  tx(() => {
    db.exec('DELETE FROM products');
    const ins = db.prepare(`INSERT INTO products (id, name, price, regular_price, category, image, in_stock, members_only, sort)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    list.forEach((p, i) => {
      const img = fs.existsSync(path.join(imgDir, `${p.id}.webp`)) ? `/img/products/${p.id}.webp` : null;
      const membersOnly = /수강생|회원 전용/.test(p.name) ? 1 : 0;
      const ended = /^2026\.07 Starcore Camp/.test(p.name);   // shown as Sold Out on starcorecamp.com
      ins.run(p.id, p.name.trim(), p.price, Math.max(p.regular_price, p.price), categorize(p.name), img, p.in_stock && !ended ? 1 : 0, membersOnly, i);
    });
  });
  console.log(`[seed] products: ${list.length}`);
}

/* ------------------------------------------------------------------ community */
const STAFF = 'STARCORE';
const dummy = {
  notice: (topic) => `안녕하세요, 스타코어 아카데미입니다.\n\n「${topic}」 관련 안내 드립니다.\n\n1. 대상 : 해당 일정 참여자 전원\n2. 일정 : 공지된 일정에 맞춰 진행됩니다.\n3. 준비물 : 개인 연습 영상, 무대 의상, 개인 소지품\n\n※ 본 게시글은 사이트 리뉴얼용 예시(더미) 내용입니다. 실제 공지 내용으로 교체해 주세요.\n\n문의 : 홈페이지 실시간 채팅 상담 / 02-2038-0081`,
  log: (month) => `${month} 연습일지를 배부합니다.\n\n연습일지는 수업 전·후 연습 계획과 과정을 점검하고, 피드백을 통해 연습 방향과 루틴을 관리하기 위한 스타코어만의 자기주도 학습 도구입니다.\n\n· 오프라인 수강생 : 데스크에서 수령\n· 온라인 수강생 : 첨부 파일 다운로드 후 출력\n\n※ 예시(더미) 게시글입니다.`,
  feedback: () => `안녕하세요! 이번 주 연습 영상 올립니다.\n후렴구 고음 처리와 시선 처리 부분 위주로 피드백 부탁드립니다.\n\n※ 예시(더미) 게시글입니다.`,
  ffeedback: () => `무대 의상 사진 첨부합니다.\n컨셉에 맞는지, 액세서리 추가가 필요한지 확인 부탁드립니다.\n\n※ 예시(더미) 게시글입니다.`,
  review: (t) => `${t}\n\n처음에는 오디션 준비를 어떻게 해야 할지 막막했는데, 수업마다 무엇이 부족한지 정확히 짚어주셔서 연습 방향이 분명해졌어요. 월말평가와 내방오디션으로 실전 경험도 쌓을 수 있었습니다.\n\n※ 예시(더미) 후기입니다.`,
};

const POSTS = [
  // 페스티벌 공지사항 (titles from the original board)
  ['notice', '페스티벌 FAQ [단골 질문]', STAFF, 1, 0, '2023-06-01 10:00', 348],
  ['notice', '28th 팀댄스 선정 결과', STAFF, 0, 0, '2026-10-15 18:00', 5],
  ['notice', '2026년 11월 스타코어 28th 페스티벌_영상 업로드 제출방법', STAFF, 1, 0, '2026-04-22 12:00', 111],
  ['notice', '2026 SUMMER CAMP TEAM VOCAL', STAFF, 0, 0, '2026-06-20 15:00', 64],
  ['notice', '2026 SUMMER TEAM DANCE - CONCEPT', STAFF, 0, 0, '2026-06-20 14:00', 160],
  ['notice', '2026 STARCORE CAMP TEAM MISSION NOTICE', STAFF, 0, 0, '2026-06-20 13:00', 234],
  ['notice', '2026.07 STARCORE CAMP 사전 영상 업로드 제출방법 [참여자 전원 필수]', STAFF, 0, 0, '2026-06-12 11:00', 74],
  ['notice', '25th 페스티벌 음원 공지', STAFF, 0, 0, '2026-05-28 19:00', 85],
  ['notice', '2026 KPOP Audition Workshop 사전 영상 업로드 하는 방법', STAFF, 0, 0, '2026-05-20 16:00', 13],
  ['notice', '24th 페스티벌 오프라인 피드백 시간 공지 (스타코어 잠실점)', STAFF, 0, 0, '2026-01-12 17:00', 96],
  ['notice', '24th 페스티벌 음원 공지', STAFF, 0, 0, '2026-01-10 18:00', 88],
  ['notice', '스타코어 24th 페스티벌 팀 선정 안내 및 1차 피드백 시간', STAFF, 0, 0, '2025-12-26 20:00', 92],
  // 연습일지
  ['log', '2025년 스타코어 연습일지 무료 배포', STAFF, 1, 0, '2025-01-06 10:00', 131],
  ['log', '스타코어 12월 연습일지 배부', STAFF, 0, 0, '2025-11-29 10:00', 64],
  ['log', '스타코어 11월 연습일지 배부', STAFF, 0, 0, '2025-11-06 10:00', 25],
  ['log', '스타코어 10월 연습일지 배부', STAFF, 0, 0, '2025-09-30 10:00', 46],
  ['log', '스타코어 9월 연습일지 배부', STAFF, 0, 0, '2025-08-27 10:00', 24],
  ['log', '스타코어 8월 연습일지 배부', STAFF, 0, 0, '2025-07-28 10:00', 24],
  ['log', '스타코어 7월 연습일지 배부', STAFF, 0, 0, '2025-07-01 10:00', 32],
  ['log', '스타코어 6월 연습일지 배부', STAFF, 0, 0, '2025-05-30 10:00', 43],
  ['log', '스타코어 5월 연습일지 배부', STAFF, 0, 0, '2025-04-28 10:00', 50],
  ['log', '스타코어 4월 연습일지 배부', STAFF, 0, 0, '2025-03-26 10:00', 42],
  ['log', '2025년 3월 스타코어 연습일지 배부', STAFF, 0, 0, '2025-02-26 10:00', 61],
  ['log', '2025년 2월 스타코어 연습일지 배부', STAFF, 0, 0, '2025-02-05 10:00', 46],
  ['log', '2025 스타코어 스타일링 수업 교재', STAFF, 0, 0, '2025-01-10 10:00', 58],
  ['log', '2024 1월 오디션 보컬 추천곡 - 팝송 버전 / 믹스보이스 / 여자·남자 추천곡', STAFF, 0, 0, '2024-01-08 10:00', 172],
  ['log', '[모니터링 CLASS] 자기소개', STAFF, 0, 0, '2023-07-17 11:00', 28],
  ['log', '[모니터링 CLASS] 표현의 3요소', STAFF, 0, 0, '2023-07-17 10:00', 26],
  // 피드백 (수강생 전용 · 비밀글)
  ['feedback', '피드백 게시판 이용 안내 (수강생 전용)', STAFF, 1, 0, '2025-03-02 10:00', 210],
  ['feedback', '[보컬] 3주차 연습 영상 피드백 요청합니다', '김**', 0, 1, '2026-10-28 21:10', 4],
  ['feedback', '[댄스] 팀댄스 동선 체크 부탁드려요', '이**', 0, 1, '2026-10-25 19:42', 6],
  ['feedback', '[표정] 카메라 트레이닝 셀프 영상 올립니다', '박**', 0, 1, '2026-10-21 22:03', 3],
  ['feedback', '[입시] 자유곡 선곡 고민 상담', '최**', 0, 1, '2026-10-17 18:30', 2],
  ['feedback', '[보컬] 믹스보이스 연습 녹음 피드백', '정**', 0, 1, '2026-10-12 20:15', 5],
  // 페스티벌 피드백 (format example pinned; entries are dummy & anonymous)
  ['ffeedback', '[예시] 이름/성별/나이/지역/참가부문 — 작성 양식 안내', STAFF, 1, 0, '2025-12-20 10:00', 402],
  ['ffeedback', '여자 4팀 무대 의상 확인 부탁드립니다', '참가자 A', 0, 0, '2026-10-30 20:10', 18],
  ['ffeedback', '참가자 B/여자/15세/개인보컬 의상', '참가자 B', 0, 0, '2026-10-29 21:33', 12],
  ['ffeedback', '참가자 C/남자/17세/개인댄스 의상', '참가자 C', 0, 0, '2026-10-28 22:01', 9],
  ['ffeedback', '여자 3팀 컨셉 의상 시안', '참가자 D', 0, 0, '2026-10-27 19:20', 21],
  ['ffeedback', '참가자 E/여자/14세/팀댄스&개인보컬', '참가자 E', 0, 0, '2026-10-26 18:45', 7],
  // 수강후기 (dummy, anonymous)
  ['review', '온라인 클래스 후기', '수강생 S', 0, 0, '2026-09-10 21:00', 392],
  ['review', '온라인 보컬 수업 후기', '수강생 B', 0, 0, '2026-08-07 20:00', 257],
  ['review', 'Starcore academy fighting!', 'Student N', 0, 0, '2026-07-21 19:00', 277],
  ['review', 'スターコアレビュー', '受講生 M', 0, 0, '2026-06-02 18:00', 337],
  ['review', '星核學院上課心得', '學員 J', 0, 0, '2026-05-14 18:00', 205],
  ['review', '스타코어 수강후기', '수강생 Y', 0, 0, '2026-04-02 18:00', 507],
  ['review', '감사합니다!!', '수강생 H', 0, 0, '2026-03-11 17:00', 299],
];

function bodyFor(board, title) {
  if (board === 'notice') return dummy.notice(title);
  if (board === 'log') return dummy.log(title.replace(/ 배부| 무료 배포/g, ''));
  if (board === 'feedback') return title.includes('이용 안내')
    ? '피드백 게시판은 스타코어 수강생 전용 1:1 피드백 공간입니다.\n\n· 모든 글은 비밀글로 작성되며, 작성자 본인과 담당 선생님만 확인할 수 있습니다.\n· 제목에 [보컬] [댄스] [표정] [입시] 등 분야를 적어주세요.\n· 영상은 유튜브(일부공개) 또는 드라이브 링크로 첨부해 주세요.'
    : dummy.feedback();
  if (board === 'ffeedback') return title.includes('양식')
    ? '페스티벌 의상·무대 피드백 게시판 작성 양식입니다.\n\n제목 : 이름/성별/나이/지역/참가부문\n예) 홍길동/남자/16세/서울/팀댄스\n\n※ 개인정보 보호를 위해 연락처·주소는 작성하지 마세요.'
    : dummy.ffeedback();
  return dummy.review(title);
}

function seedPosts(reset) {
  const count = db.prepare('SELECT COUNT(*) c FROM posts').get().c;
  if (count && !reset) return;
  tx(() => {
    db.exec('DELETE FROM comments; DELETE FROM post_likes; DELETE FROM posts;');
    const ins = db.prepare(`INSERT INTO posts (board, title, content, author_name, is_notice, is_secret, created_at, views, likes)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    for (const [board, title, author, notice, secret, at, views] of POSTS) {
      ins.run(board, title, bodyFor(board, title), author, notice, secret, at, views, Math.floor(views / 40));
    }
    const post = db.prepare("SELECT id FROM posts WHERE title = '25th 페스티벌 음원 공지'").get();
    if (post) {
      const c = db.prepare('INSERT INTO comments (post_id, author_name, content, created_at) VALUES (?, ?, ?, ?)');
      c.run(post.id, '참가자 A', '음원 확인했습니다! 감사합니다.', '2026-05-28 20:11');
      c.run(post.id, STAFF, '연습 중 궁금한 점은 홈페이지 실시간 상담으로 문의 주세요 :)', '2026-05-29 10:02');
    }
  });
  console.log(`[seed] posts: ${POSTS.length}`);
}

function seedAdmin() {
  const email = (process.env.ADMIN_EMAIL || 'admin@starcore.team').toLowerCase();
  const exists = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (exists) return;
  db.prepare("INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, 'admin')")
    .run(email, 'STARCORE 관리자', hashPassword(process.env.ADMIN_PASSWORD || 'starcore-admin-1234'));
  console.log(`[seed] admin account created: ${email}`);
}

function seedAll(reset = false) {
  seedProducts(reset);
  seedPosts(reset);
  seedAdmin();
}

module.exports = { seedAll };

if (require.main === module) {
  try { process.loadEnvFile(path.join(__dirname, '..', '.env')); } catch { /* optional */ }
  seedAll(process.argv.includes('--reset'));
}
