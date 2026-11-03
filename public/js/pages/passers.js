import { init, $, $$, esc, reveal, onLang, fillCopy, ICON } from '../core/app.js';
import { t, L } from '../core/i18n.js';
import { STATS, PERIODS, FINAL_PASSES, PROGRAM_PASSES, ALUMNI, REVIEWS } from '../data/content.js';

init('passers');

const X = (ko, en, ja, zh) => ({ ko, en, ja, zh });
const C = {
  hero: {
    sub: X('왜 스타코어에서 합격자가 나오는지, 결과가 증명합니다', 'Why STARCORE students pass — the results speak', 'なぜSTARCOREから合格者が出るのか、結果が証明します', '為什麼 STARCORE 能培養合格者？結果證明一切'),
    lead: X('합격을 설계하는 구조 — 스타코어의 차별화된 시스템이 만들어낸 합격 기록입니다. 수강생 개인정보 보호를 위해 이름은 공개하지 않고 기획사 · 프로그램명만 표기합니다.', 'A structure designed for passing — the record our system has produced. To protect our students, we list agencies and programmes only, never names.', '合格を設計する構造。STARCOREのシステムが生み出した合格記録です。受講生保護のため氏名は公開せず、事務所・番組名のみ表記します。', '為合格而設計的架構——STARCORE 系統打造的合格紀錄。為保護學員，不公開姓名，僅標示經紀公司與節目名稱。'),
  },
  period: { title: X('기간별 누적 합격', 'Passes by period', '期間別累計合格', '各期間累計合格'), note: X('연합오디션 · 내방오디션 합격(1차 · 추가 요청 · 최종 합격) 누적 건수', 'Cumulative passes from showcase & in-house auditions (1st round, call-backs and finals)', '合同・来訪オーディション合格（1次・追加要請・最終）の累計件数', '聯合試鏡與到府試鏡合格（一試、追加邀請、最終）累計次數') },
  wall: {
    title: X('최종 합격', 'Final passes', '最終合格', '最終合格'),
    lead: X('2022.01 – 2025.12 스타코어 수강생 최종 합격 기획사 및 방송 오디션 프로그램', 'Agencies and TV audition programmes where STARCORE students made the final cut, 2022.01 – 2025.12', '2022.01〜2025.12 STARCORE受講生の最終合格事務所・オーディション番組', '2022.01 – 2025.12 STARCORE 學員最終合格的經紀公司與試鏡節目'),
    all: X('전체', 'All', 'すべて', '全部'), agency: X('기획사', 'Agencies', '事務所', '經紀公司'), program: X('방송 프로그램', 'TV programmes', '番組', '電視節目'),
    total: X('총 {n}건', '{n} entries', '計{n}件', '共{n}筆'),
  },
  alumni: { title: X('스타코어 출신 아티스트', 'STARCORE alumni artists', 'STARCORE出身アーティスト', 'STARCORE 出身藝人'), lead: X('스타코어에서 꿈을 키워 무대에 선 아티스트들입니다.', 'Artists who grew their dream at STARCORE and made it to the stage.', 'STARCOREで夢を育て、舞台に立ったアーティストたちです。', '在 STARCORE 培養夢想、站上舞台的藝人們。') },
  rev: { title: X('최종 합격 후기', 'Final-pass stories', '最終合格レビュー', '最終合格心得') },
  cta: { title: X('다음 합격자는 당신입니다', 'The next pass could be yours', '次の合格者はあなたです', '下一位合格者就是你'), lead: X('실력 진단과 1:1 오디션 컨설팅으로 합격 로드맵을 시작하세요.', 'Start your roadmap with a skills check and 1:1 audition consulting.', '実力診断と1:1コンサルティングでロードマップを始めましょう。', '從實力診斷與1:1試鏡諮詢開始你的藍圖。') },
};

let filter = 'all';

function renderPeriods() {
  const max = Math.max(...PERIODS.map((p) => p.count));
  $('#period-cards').innerHTML = PERIODS.map((p) => `
    <div class="period-card reveal"><span class="r">${p.range}</span><div class="v num">${p.count.toLocaleString('en-US')}</div><span class="muted">${t('home.ph.passes')}</span><div class="bar"><i data-w="${(p.count / max) * 100}"></i></div></div>`).join('');
  const bars = $$('#period-cards .bar i');
  const io = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.style.width = `${e.target.dataset.w}%`; io.unobserve(e.target); } }), { threshold: 0.5 });
  bars.forEach((b) => io.observe(b));
}

function renderWall() {
  const all = [...FINAL_PASSES, ...PROGRAM_PASSES];
  const list = all.filter((p) => filter === 'all' || p.type === filter);
  const total = list.reduce((s, p) => s + p.n, 0);
  $('#wall-filter').innerHTML = ['all', 'agency', 'program'].map((k) => `<button class="chip" type="button" data-f="${k}" aria-pressed="${filter === k}">${esc(L(C.wall[k]))}</button>`).join('') + `<span class="muted mono" style="align-self:center;font-size:13px;margin-left:8px">${esc(L(C.wall.total).replace('{n}', total))}</span>`;
  $('#wall').innerHTML = list.map((p) => `<div class="pass-card">${ICON.laurel}<b>${esc(L(p.name))}</b><span>${p.type === 'program' ? 'TV AUDITION' : 'FINAL PASS'}${p.n > 1 ? ` × ${p.n}` : ''}</span></div>`).join('');
  $$('[data-f]').forEach((b) => b.addEventListener('click', () => { filter = b.dataset.f; renderWall(); }));
}

function renderAlumni() {
  $('#alumni-grid').innerHTML = ALUMNI.map((a) => `<div class="alumni reveal"><div class="ph"><img src="/img/alumni/${a.id}.webp" alt="${esc(a.name)}" loading="lazy"></div><b>${esc(a.name)}</b><span>${esc(a.group)}</span></div>`).join('');
}

function renderReviews() {
  $('#review-list').innerHTML = REVIEWS.map((r) => `<article class="review"><span class="q">“</span><p>${esc(r.text)}</p><div class="who"><span class="muted" style="font-size:13px">${esc(L(X('지망생', 'Trainee', '志望生', '練習生')))}</span><span class="badge open" style="animation:none">${esc(r.agency)} · FINAL</span></div></article>`).join('');
}

function render() {
  fillCopy(C);
  $('#count').textContent = STATS.totalPasses.toLocaleString('en-US');
  renderPeriods(); renderWall(); renderAlumni(); renderReviews();
  reveal();
}
render();
onLang(render);
