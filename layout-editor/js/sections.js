/* ==========================================================================
   Section registry — every section type, its variants and its editable props.
   A layout is just data: [{ id, type, variant, hidden, props }]. render() turns
   one section into HTML for the preview frame. `site` maps a type to the real
   DOM section it corresponds to (ids confirmed by the build session).
   Text props: "\n" = line break, *word* = accent highlight.
   ========================================================================== */
import { logo, diamond } from '../../public/js/core/logo.js';
import {
  src, bgUrl, BG, COPY, PAGES, NAV, CONTACT, STATS, EVENTS, PERIODS, FINAL_PASSES, PROGRAM_PASSES, ALUMNI, PARTNERS, TEACHERS, ROLE_LABEL, REVIEWS, FESTIVAL_PACKAGES,
} from './content.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const nl = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');
const img = (p, alt = '', extra = '') => (p ? `<img src="${src(p)}" alt="${esc(alt)}" loading="lazy" ${extra}>` : '<div class="lx-ph"></div>');
const ARR = '<svg class="arr" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const btn = (label, kind = '', arrow = true) => (label ? `<a class="btn ${kind}">${esc(label)}${arrow ? ARR : ''}</a>` : '');
const otter = (cls = 'lx-otter', line = false) => `<img class="${cls}" src="${src(line ? '/img/brand/otter-line.png' : '/img/brand/otter.png')}" alt="" width="163" height="225">`;
const fmt = (n) => Number(n).toLocaleString('en-US');
const pick = (arr, n, from = 0) => arr.slice(from, from + n);

function head(p, ctx, cls = '') {
  if (!p.title && !p.eyebrow) return '';
  return `<div class="lx-head ${cls}"><div>${p.eyebrow ? `<p class="eyebrow">${esc(p.eyebrow)}</p>` : ''}${p.title ? `<h2 class="lx-h2">${nl(p.title)}</h2>` : ''}</div>${p.lead ? `<p class="lead">${nl(p.lead)}</p>` : ''}</div>`;
}
const wrap = (inner, cls = '') => `<div class="lx-wrap ${cls}">${inner}</div>`;
const evTitle = (e) => (e.type === 'festival' ? `${e.n}th 스타코어 페스티벌` : e.type === 'global' ? '스타코어 글로벌 페스티벌' : e.type === 'summer' ? '스타코어 썸머 페스티벌' : e.type === 'camp' ? (e.label || '스타코어 글로벌 캠프') : '스타코어 설립');
// same rule as public/js/data/helpers.js photo(): camp keys live in /img/camp/{key}-1.webp
const evPhoto = (key) => (!key ? '' : /^c\d{4}$/.test(key) ? `/img/camp/${key}-1.webp` : `/img/festival/${key}.webp`);
const NEXT_FEST = () => EVENTS.find((e) => e.type === 'festival' && e.status === 'open') || EVENTS[0];
const evDate = (e) => String(e.date).replace(/-/g, '.');
const passPill = (p) => `<span class="lx-pill"><i class="dm"></i>${esc(p.name.ko)}${p.n > 1 ? ` <em>×${p.n}</em>` : ''}</span>`;
const ALL_PASSES = [...FINAL_PASSES, ...PROGRAM_PASSES];
const FLOAT_SLOTS = [[8, 22], [25, 14], [42, 16], [60, 15], [76, 13], [90, 22], [6, 62], [18, 78], [36, 86], [62, 86], [80, 78], [92, 60]];

/* ---------- field helpers (drive the right-hand properties panel) ---------- */
const T = (key, label) => ({ key, label, type: 'text' });
const A = (key, label) => ({ key, label, type: 'area' });
const IMG = (key, label, group) => ({ key, label, type: 'image', group });
const IMGS = (key, label, group) => ({ key, label, type: 'images', group });
const N = (key, label, min, max) => ({ key, label, type: 'number', min, max });
const B = (key, label) => ({ key, label, type: 'toggle' });
const S = (key, label, options) => ({ key, label, type: 'select', options });

/* common props every section has (rendered by the panel's "스타일" group) */
export const COMMON_DEFAULTS = { tone: 'white', spacing: 'm', bg: 'none', accent: '' };
export const TONES = { white: '화이트', paper: '페이퍼', mint: '민트 틴트', ink: '잉크(다크)' };
export const SPACING = { s: 'S · 촘촘', m: 'M · 기본', l: 'L · 넓게', xl: 'XL · 무대급' };

export const TYPES = {
  nav: {
    label: '헤더 · 내비', site: '#site-header', group: 'shell',
    about: '로고 · 메뉴 · 상담 버튼. 모든 페이지 공통.',
    defaults: { cta: '상담 예약', sticky: true },
    fields: [T('cta', '버튼 문구'), B('sticky', '스크롤 고정')],
    variants: {
      classic: { label: '클래식', note: '로고 왼쪽, 메뉴 가운데, 상담 버튼 오른쪽. 가장 익숙하고 안전합니다.', ref: '대부분의 아카데미·기업 사이트' },
      center: { label: '센터 로고', note: '로고를 가운데 두고 메뉴를 양쪽으로. 브랜드 인상이 강하고 매거진 느낌.', ref: '패션 매거진 마스트헤드' },
      overlay: { label: '오버레이', note: '히어로 위에 투명하게 떠 있음. 풀블리드 무대 배경과 잘 맞습니다.', ref: '콘서트·투어 랜딩' },
      pill: { label: '플로팅 필', note: '둥근 캡슐 바가 떠 있는 형태. 가볍고 앱 같은 인상, 모바일 친화.', ref: 'SaaS 랜딩의 플로팅 내비' },
    },
    render(p, ctx, v) {
      const links = NAV.map(([k]) => `<a>${k}</a>`).join('');
      const L = logo({ size: 'logo-sm' });
      const icons = '<span class="lx-ico"></span><span class="lx-ico bag"></span>';
      if (v === 'center') {
        return wrap(`<nav class="lx-links">${NAV.slice(0, 3).map(([k]) => `<a>${k}</a>`).join('')}</nav>${L}<nav class="lx-links r">${NAV.slice(3).map(([k]) => `<a>${k}</a>`).join('')}${btn(p.cta, 'btn-sm btn-mint', false)}</nav><span class="lx-burger"></span>`, 'lx-navbar');
      }
      if (v === 'pill') return wrap(`<div class="lx-navpill">${L}<nav class="lx-links">${links}</nav><span class="lx-burger"></span>${btn(p.cta, 'btn-sm btn-mint', false)}</div>`);
      return wrap(`${L}<nav class="lx-links">${links}</nav><div class="lx-navr">${icons}${btn(p.cta, 'btn-sm btn-mint', false)}<span class="lx-burger"></span></div>`, 'lx-navbar');
    },
  },

  hero: {
    label: '히어로', site: 'index#top', group: 'home',
    about: '첫 화면. 브랜드·메시지·첫 행동(상담/일정)을 결정합니다. 3D 픽셀 배경(P1–P4)을 붙일 수 있어요.',
    defaults: { eyebrow: 'K-POP Audition Academy · Since 2013', title: '별이 되는 지름길,\n*STARCORE*', lead: COPY.home.ctaLead, cta1: COPY.consult, cta2: '오디션 일정 보기', image: '/img/academy/ac01.webp', images: ['/img/alumni/a01.webp', '/img/alumni/a02.webp', '/img/alumni/a03.webp', '/img/alumni/a04.webp', '/img/alumni/a05.webp', '/img/alumni/a06.webp'], partners: true, height: 88 },
    fields: [T('eyebrow', '아이브로'), A('title', '헤드라인'), A('lead', '리드 문구'), T('cta1', '주 버튼'), T('cta2', '보조 버튼'), IMG('image', '대표 이미지', 'academy'), IMGS('images', '이미지 묶음', 'alumni'), B('partners', '기획사 로고 띄우기'), N('height', '높이(뷰포트 %)', 50, 100)],
    variants: {
      brand: { label: '브랜드 센터', note: '로고만 크게, 주변에 제휴 기획사 로고가 떠다님. 현재 사이트 홈과 같은 구조.', ref: '현재 starcore 홈 · 럭셔리 브랜드 스플래시' },
      stage: { label: 'LED 빅 스테이지', note: '풀블리드 3D 무대 배경 위에 큰 타이포. 페스티벌·첫인상 임팩트용.', ref: '월드투어 랜딩 · Apple 이벤트 페이지' },
      split: { label: '스플릿', note: '왼쪽 메시지, 오른쪽 사진+합격 수치 배지. 정보와 감성을 반반.', ref: 'Stripe·교육 플랫폼 히어로' },
      editorial: { label: '에디토리얼', note: '거대한 워드마크 마스트헤드 + 표지 사진 + 이슈 정보. 신뢰·스토리 톤.', ref: '패션 매거진 표지' },
      poster: { label: '페스티벌 포스터', note: '다음 페스티벌 포스터와 D-day, 접수 버튼이 주인공. 모집 시즌용.', ref: '음악 페스티벌 사이트' },
      mosaic: { label: '아티스트 모자이크', note: '출신 아티스트 사진 그리드 위에 메시지. 소셜 프루프로 시작.', ref: '엔터·모델 에이전시 로스터' },
      bento: { label: '벤토 타일', note: '로고·누적 합격·다음 행사·수달을 타일로 한눈에. 요약형.', ref: 'Apple 기능 소개 벤토' },
      mascot: { label: '수달 마스코트', note: '수달 캐릭터가 말을 거는 친근한 첫 화면. 10대 지망생·모바일.', ref: 'Duolingo 랜딩' },
    },
    render(p, ctx, v) {
      const h = `style="min-height:calc(var(--vh) * ${(p.height || 88) / 100})"`;
      const ctas = `<div class="btn-row">${btn(p.cta1, 'btn-mint btn-lg')}${btn(p.cta2, 'btn-ghost btn-lg')}</div>`;
      const partners = p.partners ? `<div class="lx-float">${FLOAT_SLOTS.map(([x, y], k) => { const pt = PARTNERS[[0, 1, 2, 3, 4, 5, 8, 16, 12, 11, 20, 7][k]]; return `<img src="${src(`/img/partners/${pt.id}.png`)}" alt="${esc(pt.name)}" style="left:${x}%;top:${y}%" loading="lazy">`; }).join('')}</div>` : '';
      switch (v) {
        case 'brand': return `<div class="lx-hero-brand" ${h}>${partners}<div class="lx-hb-c">${logo({ spark: true, size: 'logo-xl' })}<p class="lx-cap">${esc(p.eyebrow)}</p>${p.cta1 ? `<div class="btn-row c">${btn(p.cta1, 'btn-mint')}</div>` : ''}</div><span class="lx-scroll">SCROLL</span></div>`;
        case 'stage': return `<div class="lx-hero-stage" ${h}><div class="lx-wrap"><span class="badge open">${esc(COPY.audition.next)} · 접수중</span><h1 class="lx-display">${nl(p.title)}</h1><p class="lead">${nl(p.lead)}</p>${ctas}</div><div class="lx-stage-stats"><b>${fmt(STATS.totalPasses)}+</b><span>누적 합격</span><b>${STATS.agencies}</b><span>참여 기획사</span><b>${STATS.inhouse}</b><span>월 내방오디션</span></div></div>`;
        case 'split': return wrap(`<div class="lx-hero-split" ${h}><div><p class="eyebrow">${esc(p.eyebrow)}</p><h1 class="lx-display">${nl(p.title)}</h1><p class="lead">${nl(p.lead)}</p>${ctas}</div><figure class="lx-hs-media">${img(p.image, 'STARCORE')}<figcaption class="lx-badge-card"><b class="num">${fmt(STATS.totalPasses)}+</b><span>${COPY.home.phCount}</span></figcaption>${diamond({ cls: 'lx-dm-float' })}</figure></div>`);
        case 'editorial': return wrap(`<div class="lx-hero-ed" ${h}><div class="lx-ed-meta"><span>VOL. 28</span><span>${esc(p.eyebrow)}</span><span>JAMSIL · SEOUL</span></div><h1 class="lx-ed-mast">STARC${diamond({ cls: 'lx-ed-o' })}RE</h1><div class="lx-ed-grid"><figure>${img(p.image, 'STARCORE')}</figure><div><p class="lx-ed-kicker">COVER STORY</p><h2 class="lx-h2">${nl(p.title)}</h2><p class="lead">${nl(p.lead)}</p>${btn(p.cta1, 'btn-ghost')}</div></div></div>`);
        case 'poster': {
          const posters = ['/img/festival/posters/p24.webp', '/img/festival/posters/p23.webp', '/img/festival/posters/pg25.webp', '/img/festival/posters/p21.webp'];
          return wrap(`<div class="lx-hero-poster" ${h}><div class="lx-hp-copy"><span class="badge open">접수중 · ${esc(COPY.audition.nextDate)}</span><h1 class="lx-display">28th<br>STARCORE<br><em>FESTIVAL</em></h1><p class="lead">${esc(COPY.audition.nextLead)}</p>${ctas}<div class="lx-dday"><b>D-26</b><span>60–70개 기획사 현장 선발 · 매회 100건+ 캐스팅</span></div></div><div class="lx-hp-stack">${posters.map((x, i) => `<figure style="--i:${i}">${img(x, '페스티벌 포스터')}</figure>`).join('')}</div></div>`);
        }
        case 'mosaic': return `<div class="lx-hero-mosaic" ${h}><div class="lx-mos-grid">${(p.images?.length ? p.images : ALUMNI.slice(0, 6).map((a) => `/img/alumni/${a.id}.webp`)).concat(ALUMNI.slice(6, 12).map((a) => `/img/alumni/${a.id}.webp`)).slice(0, 12).map((x) => `<figure>${img(x)}</figure>`).join('')}</div><div class="lx-mos-copy lx-wrap"><p class="eyebrow">${esc(p.eyebrow)}</p><h1 class="lx-display">${nl(p.title)}</h1>${ctas}</div></div>`;
        case 'bento': return wrap(`<div class="lx-hero-bento" ${h}><div class="b b-logo">${logo({ spark: true, size: 'logo-lg' })}<p>${esc(p.eyebrow)}</p><h1 class="lx-h2">${nl(p.title)}</h1>${ctas}</div><div class="b b-count"><b class="num">${fmt(STATS.totalPasses)}<sup>+</sup></b><span>${COPY.home.phCount}</span></div><div class="b b-fest">${img('/img/festival/soon.webp')}<span class="badge open">28th FESTIVAL · 접수중</span></div><div class="b b-alumni">${pick(ALUMNI, 4).map((a) => img(`/img/alumni/${a.id}.webp`, a.name)).join('')}<span>출신 아티스트 ${ALUMNI.length}+</span></div><div class="b b-otter">${otter()}<span>상담은 수달이와 함께!</span></div><div class="b b-photo">${img(p.image)}</div></div>`);
        case 'mascot': return wrap(`<div class="lx-hero-mascot" ${h}><div class="lx-bubble">안녕! 나는 스타코어 수달이야 ✦<br>데뷔까지 같이 가볼래?</div>${otter('lx-otter-xl')}<h1 class="lx-display c">${nl(p.title)}</h1><p class="lead c">${nl(p.lead)}</p><div class="btn-row c">${btn(p.cta1, 'btn-mint btn-lg')}${btn(p.cta2, 'btn-ghost btn-lg')}</div></div>`);
        default: return '';
      }
    },
  },

  'pass-history': {
    label: '합격 기록', site: 'index#pass-history · passers#periods', group: 'home',
    about: '누적 27,864건 카운터와 기간별 기록. 사이트의 핵심 신뢰 지표.',
    defaults: { eyebrow: 'Pass History', title: COPY.home.phTitle, lead: COPY.home.phLead },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), A('lead', '리드')],
    variants: {
      counter: { label: '빅 카운터', note: '숫자 하나를 아주 크게. 단순하고 강력, 어느 레이아웃에도 맞음.', ref: '현재 사이트 · 핀테크 랜딩의 KPI 히어로' },
      periods: { label: '기간별 카드', note: '2013–2022 / 2023–24 / 2025–26 세 구간을 비교. 성장세를 보여줌.', ref: '연차 보고서 하이라이트' },
      strip: { label: '숫자 스트립', note: '누적 합격·참여 기획사·내방오디션·설립연도 4개를 한 줄로.', ref: 'SaaS 소셜 프루프 바' },
      ticker: { label: '러닝 티커', note: '민트 띠 위로 숫자와 행사명이 흘러감. 무대 전광판 느낌.', ref: '스포츠 중계 스코어 티커' },
    },
    render(p, ctx, v) {
      if (v === 'ticker') {
        const items = [`${fmt(STATS.totalPasses)}+ 누적 합격`, `${STATS.agencies} 참여 기획사`, `월 ${STATS.inhouse}회 내방오디션`, 'SINCE 2013', ...EVENTS.filter((e) => e.type === 'festival').slice(0, 6).map(evTitle)];
        const row = items.map((t) => `<span>${esc(t)}<i class="dm"></i></span>`).join('');
        return `<div class="lx-ticker"><div class="lx-track">${row}${row}</div></div>`;
      }
      if (v === 'strip') {
        const S4 = [[fmt(STATS.totalPasses) + '+', COPY.home.phCount], [STATS.agencies, '페스티벌 참여 기획사'], [STATS.inhouse + '회', '매달 기획사 내방오디션'], [STATS.since, '스타코어 설립']];
        return wrap(`${head(p, ctx)}<div class="lx-strip">${S4.map(([n, l]) => `<div><b class="num">${n}</b><span>${l}</span></div>`).join('')}</div>`);
      }
      const counter = `<div class="lx-counter"><p class="lx-big num">${fmt(STATS.totalPasses)}<sup>+</sup></p><p class="lx-big-l">${COPY.home.phCount}</p><p class="muted mono">${COPY.home.phSince}</p></div>`;
      if (v === 'periods') {
        return wrap(`${head(p, ctx)}${counter}<div class="lx-periods">${PERIODS.map((r) => {
          const evs = EVENTS.filter((e) => +String(e.date).slice(0, 4) >= r.from && +String(e.date).slice(0, 4) <= r.to && e.photo && e.type !== 'camp');
          return `<article><p class="mono">${r.range}</p><b class="num">${fmt(r.count)}</b><span>누적 합격</span><div class="lx-pt">${evs.slice(0, 3).map((e) => img(evPhoto(e.photo))).join('')}</div></article>`;
        }).join('')}</div>`);
      }
      return wrap(`${head(p, ctx)}${counter}`);
    },
  },

  'final-pass': {
    label: '최종 합격 기획사', site: 'index#final-pass · passers#final', group: 'home',
    about: '최종 합격 기획사·프로그램(이름 비공개, 기획사명만). 신뢰의 근거.',
    defaults: { eyebrow: 'Final Pass', title: COPY.home.final, lead: COPY.home.finalNote },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), A('lead', '설명')],
    variants: {
      marquee: { label: '필 마키 2줄', note: '기획사 이름 캡슐이 양방향으로 흐름. 많은 이름을 가볍게.', ref: '현재 사이트 · 고객사 로고 마키' },
      lineup: { label: '라인업 타이포', note: '페스티벌 라인업처럼 합격 횟수에 따라 글자 크기가 다름.', ref: '음악 페스티벌 라인업 포스터' },
      list: { label: '정렬 리스트', note: '2–3단 리스트 + ×횟수. 꼼꼼히 읽는 학부모에게 좋음.', ref: '대학 합격 실적표' },
    },
    render(p, ctx, v) {
      if (v === 'lineup') {
        const sorted = [...ALL_PASSES].sort((a, b) => b.n - a.n);
        return wrap(`${head(p, ctx, 'c')}<p class="lx-lineup">${sorted.map((x) => `<span class="w${Math.min(4, x.n)}">${esc(x.name.en)}</span>`).join('<i>◆</i>')}</p>`);
      }
      if (v === 'list') return wrap(`${head(p, ctx)}<ol class="lx-plist">${ALL_PASSES.slice(0, 30).map((x) => `<li><span>${esc(x.name.ko)}</span>${x.n > 1 ? `<em>×${x.n}</em>` : ''}<small>${x.type === 'program' ? 'TV' : 'FINAL'}</small></li>`).join('')}</ol>`);
      const half = Math.ceil(ALL_PASSES.length / 2);
      const a = ALL_PASSES.slice(0, half).map(passPill).join(''), b = ALL_PASSES.slice(half).map(passPill).join('');
      return `${wrap(head(p, ctx))}<div class="lx-marquee"><div class="lx-track">${a}${a}</div></div><div class="lx-marquee rev"><div class="lx-track">${b}${b}</div></div>`;
    },
  },

  alumni: {
    label: '출신 아티스트', site: 'index#alumni · passers#alumni', group: 'home',
    about: '스타코어 출신 공개 아티스트(실제 사진). 가장 직관적인 증거.',
    defaults: { eyebrow: 'Alumni', title: COPY.home.alumni, lead: '', count: 12, cta: COPY.home.more },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), A('lead', '리드'), N('count', '표시 인원', 3, 21), T('cta', '버튼')],
    variants: {
      row: { label: '가로 줄', note: '원형 사진이 한 줄로. 가볍게 훑어보기.', ref: '현재 사이트 · 인스타 하이라이트' },
      grid: { label: '로스터 그리드', note: '정사각 사진 그리드 + 이름/그룹. 아티스트 중심 레이아웃의 메인.', ref: '엔터 에이전시 아티스트 페이지' },
      spotlight: { label: '스포트라이트', note: '한 명을 크게, 나머지는 리스트. 스토리텔링형.', ref: '매거진 인물 피처' },
      polaroid: { label: '폴라로이드', note: '살짝 기울어진 카드. 친근하고 팬덤 감성.', ref: '팬 굿즈·스크랩북 무드' },
    },
    render(p, ctx, v) {
      const list = ALUMNI.slice(0, p.count || 12);
      const card = (a, i) => `<div class="lx-al" style="--rot:${((i % 3) - 1) * 3}deg"><div class="ph">${img(`/img/alumni/${a.id}.webp`, a.name)}</div><b>${esc(a.name)}</b><span>${esc(a.group)}</span></div>`;
      const more = p.cta ? `<div class="btn-row c lx-mt">${btn(p.cta, 'btn-lg')}</div>` : '';
      if (v === 'spotlight') {
        const [f, ...rest] = list;
        return wrap(`${head(p, ctx)}<div class="lx-spot"><figure>${img(`/img/alumni/${f.id}.webp`, f.name)}<figcaption><b>${esc(f.name)}</b><span>${esc(f.group)}</span></figcaption></figure><ul>${rest.map((a) => `<li>${img(`/img/alumni/${a.id}.webp`, a.name)}<b>${esc(a.name)}</b><span>${esc(a.group)}</span></li>`).join('')}</ul></div>${more}`);
      }
      return wrap(`${head(p, ctx)}<div class="lx-alumni ${v}">${list.map(card).join('')}</div>${more}`);
    },
  },

  consult: {
    label: '상담 CTA', site: 'index#consult · curriculum/passers CTA band', group: 'home',
    about: '상담 문의 · 실시간 채팅 상담 · 전화. 모든 레이아웃의 마지막 행동.',
    defaults: { eyebrow: 'Consultation', title: '당신의 데뷔 로드맵,\n지금 함께 설계해요', lead: COPY.home.ctaLead, cta1: COPY.consult, cta2: COPY.livechat, otter: true },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), A('lead', '리드'), T('cta1', '주 버튼'), T('cta2', '채팅 버튼'), B('otter', '수달 표시')],
    variants: {
      band: { label: '민트 밴드 + 수달', note: '둥근 민트 박스에 수달. 현재 사이트와 같은 구조.', ref: '현재 사이트' },
      split: { label: '연락처 스플릿', note: '왼쪽 메시지, 오른쪽 전화·시간·주소 카드. 바로 연락하게.', ref: '병원·학원 예약 페이지' },
      minimal: { label: '미니멀 센터', note: '큰 한 줄과 버튼만. 에디토리얼·미니멀 레이아웃에.', ref: 'Apple 하단 CTA' },
      stage: { label: '다크 스테이지', note: '어두운 무대 톤 + 픽셀 배경. 강한 마무리.', ref: '콘서트 티켓 오픈 배너' },
    },
    render(p, ctx, v) {
      const btns = `<div class="btn-row ${v === 'minimal' ? 'c' : ''}">${btn(p.cta1, 'btn-mint btn-lg')}${btn(p.cta2, 'btn-ghost btn-lg')}<a class="btn btn-ghost btn-lg">${CONTACT.phone}</a></div>`;
      const hours = `<div class="lx-hours"><b>상담 가능 시간</b>${COPY.hours.map((h) => `<span>${h}</span>`).join('')}</div>`;
      if (v === 'split') return wrap(`<div class="lx-cta-split"><div><p class="eyebrow">${esc(p.eyebrow)}</p><h2 class="lx-h1">${nl(p.title)}</h2><p class="lead">${nl(p.lead)}</p>${btns}</div><aside><p class="mono">CALL</p><b class="num">${CONTACT.phone}</b>${hours}<p class="muted">${COPY.address}</p>${p.otter ? otter('lx-otter-sm') : ''}</aside></div>`);
      if (v === 'minimal') return wrap(`<div class="lx-cta-min c">${p.otter ? otter('lx-otter-sm', true) : ''}<h2 class="lx-h1">${nl(p.title)}</h2><p class="lead c">${nl(p.lead)}</p>${btns}</div>`);
      return wrap(`<div class="lx-cta-band ${v}"><div><p class="eyebrow">${esc(p.eyebrow)}</p><h2 class="lx-h1">${nl(p.title)}</h2><p class="lead">${nl(p.lead)}</p>${btns}${hours}</div>${p.otter ? otter() : ''}</div>`);
    },
  },

  footer: {
    label: '푸터', site: '#site-footer', group: 'shell',
    about: '주소·연락처·SNS·정책 링크. 모든 페이지 공통.',
    defaults: {},
    fields: [],
    variants: {
      dark: { label: '다크 풀', note: '잉크 배경에 4단 정보. 무게감 있고 정보가 많을 때.', ref: '현재 사이트' },
      light: { label: '라이트 미니멀', note: '흰 배경, 한 줄 정보. 미니멀·에디토리얼에.', ref: '디자인 스튜디오 사이트' },
      mega: { label: '메가 워드마크', note: '하단을 거대한 STARCORE 워드마크로 마무리. 브랜드 각인.', ref: '최근 브랜드 사이트 트렌드' },
    },
    render(p, ctx, v) {
      const cols = `<div class="lx-fcols"><div>${logo({ size: 'logo-sm' })}<p>${COPY.tagline}</p><p>${COPY.address}</p></div><div><b>바로가기</b>${NAV.map(([k]) => `<a>${k}</a>`).join('')}</div><div><b>문의</b><a>${CONTACT.phone}</a><a>${COPY.livechat}</a><a>상담 예약</a></div><div><b>상담 가능 시간</b>${COPY.hours.map((h) => `<span>${h}</span>`).join('')}</div></div>`;
      const legal = '<div class="lx-legal"><span>© 2013–2026 STARCORE Academy</span><span>개인정보처리방침 · 이용약관 · 환불정책</span></div>';
      if (v === 'light') return wrap(`<div class="lx-flight">${logo({ size: 'logo-sm' })}<span>${COPY.address} · ${CONTACT.phone}</span><span>Instagram · YouTube</span></div>${legal}`);
      if (v === 'mega') return wrap(`${cols}<div class="lx-mega">${logo()}</div>${legal}`);
      return wrap(`${cols}${legal}`);
    },
  },

  /* ---------------- sections borrowed from inner pages (also usable on home) ---------------- */
  'page-hero': {
    label: '페이지 히어로', site: '.page-hero (inner pages)', group: 'inner',
    about: '내부 페이지 상단 제목. 레이아웃마다 다른 템플릿을 씁니다.',
    defaults: { page: 'curriculum', image: '' },
    fields: [S('page', '페이지', { about: 'about', curriculum: 'curriculum', audition: 'audition', passers: 'passers' }), T('title', '제목(비우면 페이지명)'), A('lead', '리드(비우면 기본)'), IMG('image', '배너 이미지', 'festival')],
    variants: {
      classic: { label: '클래식', note: '아이브로 + 대형 영문 제목 + 한글 서브. 현재 사이트 구조.', ref: '현재 사이트' },
      banner: { label: '이미지 배너', note: '사진 위 흰 제목. 페이지 분위기를 빠르게 전달.', ref: '대학 학과 페이지' },
      split: { label: '스플릿', note: '왼쪽 제목, 오른쪽 사진. 스플릿 레이아웃과 짝.', ref: '이커머스 카테고리 헤더' },
      giant: { label: '자이언트 타이포', note: '화면 폭을 꽉 채우는 페이지명. 포스터·에디토리얼과 짝.', ref: '페스티벌·매거진 섹션 오프너' },
    },
    render(p, ctx, v) {
      const pg = PAGES[p.page] || PAGES.curriculum;
      const title = p.title || pg.title, lead = p.lead || pg.lead, im = p.image || pg.img;
      if (v === 'banner') return `<div class="lx-ph-banner">${img(im)}<div class="lx-wrap"><p class="eyebrow">${esc(pg.eyebrow)}</p><h1 class="lx-display">${esc(title)}</h1><p class="lead">${esc(pg.sub)}</p></div></div>`;
      if (v === 'split') return wrap(`<div class="lx-ph-split"><div><p class="eyebrow">${esc(pg.eyebrow)}</p><h1 class="lx-display">${esc(title)}<small>${esc(pg.sub)}</small></h1><p class="lead">${nl(lead)}</p></div><figure>${img(im)}</figure></div>`);
      if (v === 'giant') return wrap(`<div class="lx-ph-giant"><p class="eyebrow">${esc(pg.eyebrow)}</p><h1>${esc(title)}</h1><div class="lx-ph-g2"><b>${esc(pg.sub)}</b><p class="lead">${nl(lead)}</p></div></div>`);
      return wrap(`<div class="lx-ph-classic"><p class="eyebrow">${esc(pg.eyebrow)}</p><h1 class="lx-display">${esc(title)}<small>${esc(pg.sub)}</small></h1><p class="lead">${nl(lead)}</p></div>`);
    },
  },

  subnav: {
    label: '서브 내비', site: 'about / curriculum sticky subnav', group: 'inner',
    about: '페이지 안 섹션으로 건너뛰는 고정 탭.',
    defaults: { items: '철학, 트레이닝 시스템, 로드맵, 강사진, 제휴 기획사, 스토리, 오시는 길' },
    fields: [A('items', '항목(쉼표 구분)')],
    variants: {
      chips: { label: '칩', note: '둥근 칩 버튼. 현재 사이트와 같은 톤.', ref: '현재 사이트' },
      underline: { label: '언더라인 탭', note: '얇은 밑줄 탭. 에디토리얼·미니멀에.', ref: '매거진 섹션 탭' },
      numbered: { label: '넘버드', note: '01 02 03 번호가 붙은 목차. 스토리형 페이지에.', ref: '롱폼 기사 목차' },
    },
    render(p, ctx, v) {
      const items = String(p.items || '').split(',').map((s) => s.trim()).filter(Boolean);
      return wrap(`<nav class="lx-subnav ${v}">${items.map((t, i) => `<a class="${i ? '' : 'on'}">${v === 'numbered' ? `<i>${String(i + 1).padStart(2, '0')}</i>` : ''}${esc(t)}</a>`).join('')}</nav>`);
    },
  },

  tracks: {
    label: '클래스 · 커리큘럼', site: 'curriculum tracks [audition, entrance, online, second]', group: 'content',
    about: '오디션 · 입시 · 온라인 · 2차 오디션 4개 트랙. 홈에 넣으면 클래스 안내 섹션이 됩니다.',
    defaults: { eyebrow: 'Curriculum', title: COPY.curriculum.sub, lead: COPY.curriculum.lead, cta: '자세히 보기' },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), A('lead', '리드'), T('cta', '카드 버튼')],
    variants: {
      cards: { label: '사진 카드 4', note: '사진 + 번호 + 제목 카드 4개. 무난하고 정돈됨.', ref: '교육 플랫폼 코스 카드' },
      rows: { label: '넘버드 로우', note: '01–04 큰 번호와 한 줄 설명. 에디토리얼·스토리형.', ref: '에이전시 서비스 목록' },
      tabs: { label: '탭 + 상세', note: '칩으로 트랙 선택, 오른쪽에 상세/가격. 정보 밀도 높음.', ref: 'MasterClass 카테고리' },
      pricing: { label: '가격표', note: '클래스별 월 수강료를 카드로 비교. 스토어 결제 전환.', ref: 'SaaS 가격 페이지' },
    },
    render(p, ctx, v) {
      const H = head(p, ctx);
      if (v === 'rows') return wrap(`${H}<div class="lx-rows">${COPY.tracks.map((t) => `<article><span class="no num">${t.no}</span><div><p class="mono">${esc(t.label)}</p><h3>${esc(t.title)}</h3></div><p>${esc(t.lead)}</p><figure>${img(t.img)}</figure></article>`).join('')}</div>`);
      if (v === 'tabs') {
        const t = COPY.tracks[0];
        return wrap(`${H}<div class="chip-row lx-mb">${COPY.tracks.map((x, i) => `<span class="chip ${i ? '' : 'is-active'}">${x.no} ${esc(x.label)}</span>`).join('')}</div><div class="lx-tabd"><figure>${img(t.img)}</figure><div><p class="mono">${t.no} · ${esc(t.label)}</p><h3 class="lx-h2">${esc(t.title)}</h3><p class="lead">${esc(t.lead)}</p><ul>${COPY.prices.slice(0, 4).map(([n, s, pr]) => `<li><b>${esc(n)}</b><span>${esc(s)}</span><em>월 ${pr}만원</em></li>`).join('')}</ul>${btn(p.cta, 'btn-mint')}</div></div>`);
      }
      if (v === 'pricing') return wrap(`${H}<div class="lx-prices">${COPY.prices.map(([n, s, pr], i) => `<article class="${i === 1 ? 'hot' : ''}">${i === 1 ? '<span class="badge open">BEST</span>' : ''}<p class="mono">${esc(s)}</p><h3>${esc(n)}</h3><p class="lx-price"><b class="num">${pr}</b>만원<small>/월</small></p>${btn('스토어에서 등록', i === 1 ? 'btn-mint btn-sm' : 'btn-ghost btn-sm', false)}</article>`).join('')}</div>`);
      return wrap(`${H}<div class="lx-tcards">${COPY.tracks.map((t) => `<article><figure>${img(t.img)}<span class="no num">${t.no}</span></figure><p class="mono">${esc(t.label)} · ${esc(t.price)}</p><h3>${esc(t.title)}</h3>${p.cta ? `<a class="link">${esc(p.cta)}</a>` : ''}</article>`).join('')}</div>`);
    },
  },

  schedule: {
    label: '오디션 일정 · 페스티벌', site: 'audition#schedule', group: 'content',
    about: '다음 페스티벌(28th · 접수중) 피처 카드 + 연표. 모집 전환의 핵심.',
    defaults: { eyebrow: 'Timeline', title: COPY.audition.sched, lead: '', image: '/img/festival/soon.webp', count: 8 },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), A('lead', '리드'), IMG('image', '피처 이미지', 'festival'), N('count', '연표 개수', 3, 16)],
    variants: {
      feature: { label: '피처 + 연표', note: '접수중 행사를 큰 카드로, 아래에 지난 일정. 현재 사이트 구조.', ref: '현재 사이트 · 이벤트 플랫폼' },
      timeline: { label: '세로 타임라인', note: '연도별 세로 줄. 역사·누적을 강조.', ref: '브랜드 히스토리 페이지' },
      cards: { label: '이벤트 카드 가로', note: '사진 카드가 가로 스크롤. 가볍게 훑기.', ref: '티켓 예매 앱' },
    },
    render(p, ctx, v) {
      const evs = EVENTS.filter((e) => e.status !== 'open' && e.type !== 'founded').slice(0, p.count || 8);
      const feat = `<article class="lx-feat"><figure>${img(p.image)}</figure><div><span class="badge open">접수중</span><p class="mono">${esc(COPY.audition.nextDate)}</p><h3 class="lx-h2">${esc(COPY.audition.next)}</h3><p>${esc(COPY.audition.nextLead)}</p><div class="btn-row">${btn('신청하기', 'btn-mint')}${btn('참가 안내', 'btn-ghost', false)}</div></div></article>`;
      if (v === 'timeline') return wrap(`${head(p, ctx)}<ol class="lx-tl">${evs.map((e) => `<li><span class="mono">${evDate(e)}</span><b>${esc(evTitle(e))}</b>${e.photo ? img(evPhoto(e.photo)) : ''}</li>`).join('')}</ol>`);
      if (v === 'cards') return wrap(`${head(p, ctx)}<div class="lx-evcards">${[{ ...NEXT_FEST(), open: true }, ...evs].map((e) => `<article>${img(evPhoto(e.photo || 'soon'))}<span class="badge ${e.open ? 'open' : ''}">${e.open ? '접수중' : '종료'}</span><p class="mono">${e.open ? '2026.11' : evDate(e)}</p><b>${esc(evTitle(e))}</b></article>`).join('')}</div>`);
      return wrap(`${head(p, ctx)}${feat}<ul class="lx-evlist">${evs.map((e) => `<li><span class="mono">${evDate(e)}</span><b>${esc(evTitle(e))}</b><span class="badge">종료</span></li>`).join('')}</ul>`);
    },
  },

  posters: {
    label: '페스티벌 포스터', site: 'audition#posters', group: 'content',
    about: '역대 페스티벌 포스터 아카이브(실제 포스터 15장).',
    defaults: { eyebrow: 'Archive', title: COPY.audition.postersTitle, images: ['/img/festival/posters/p24.webp', '/img/festival/posters/p23.webp', '/img/festival/posters/pg25.webp', '/img/festival/posters/p22.webp', '/img/festival/posters/p21.webp', '/img/festival/posters/p12.webp', '/img/festival/posters/p10.webp', '/img/festival/posters/p08.webp'] },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), IMGS('images', '포스터', 'posters')],
    variants: {
      wall: { label: '포스터 월', note: '포스터를 균일 그리드로. 아카이브 느낌.', ref: '영화제 아카이브' },
      stack: { label: '겹친 스택', note: '포스터가 부채꼴로 겹침. 히어로 근처 강조용.', ref: '앨범 커버 플로우' },
      strip: { label: '가로 스트립', note: '큰 포스터가 가로로 흐름. 시즌 캠페인.', ref: '스트리밍 서비스 배너' },
    },
    render(p, ctx, v) {
      const list = p.images?.length ? p.images : [];
      return wrap(`${head(p, ctx)}<div class="lx-posters ${v}">${list.map((x, i) => `<figure style="--i:${i};--top:${(i % 2) * 40}px">${img(x, '페스티벌 포스터')}</figure>`).join('')}</div>`);
    },
  },

  'festival-guide': {
    label: '페스티벌 패키지', site: 'audition#festival-guide', group: 'content',
    about: '참가 흐름 + 패키지 4종(실제 가격). 신청 결정을 돕는 섹션.',
    defaults: { eyebrow: 'Festival Guide', title: COPY.audition.guideTitle, lead: COPY.audition.guideLead },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), A('lead', '리드')],
    variants: {
      packages: { label: '패키지 카드', note: '기본/댄스/보컬/풀 4개 가격 카드. 비교·결제용.', ref: '티켓 등급 선택' },
      flow: { label: '참가 흐름', note: '온라인 3주 → 오프라인 피드백 → 리허설 → 무대 4단계.', ref: '온보딩 스텝 UI' },
    },
    render(p, ctx, v) {
      const NAMES = { basic: '기본', dance: '댄스', vocal: '보컬', full: '풀 패키지' };
      if (v === 'flow') return wrap(`${head(p, ctx)}<ol class="lx-flow">${[['3주', '온라인 피드백 트레이닝'], ['1주', '오프라인 피드백'], ['D-1', '리허설 · 스타일링'], ['D-DAY', '60–70개 기획사 앞 무대']].map(([a, b], i) => `<li><span class="num">${String(i + 1).padStart(2, '0')}</span><b>${a}</b><p>${b}</p></li>`).join('')}</ol>`);
      return wrap(`${head(p, ctx)}<div class="lx-prices">${FESTIVAL_PACKAGES.map((k, i) => `<article class="${k.key === 'full' ? 'hot' : ''}"><p class="mono">${NAMES[k.key]}</p><p class="lx-price"><s>${fmt(k.regular)}원</s><b class="num">${fmt(k.price)}</b>원</p><ul>${k.items.ko.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${btn('신청하기', k.key === 'full' ? 'btn-mint btn-sm' : 'btn-ghost btn-sm', false)}</article>`).join('')}</div>`);
    },
  },

  people: {
    label: '강사진', site: 'about#people', group: 'content',
    about: '원장·실장·보컬·댄스·스타일 트레이너 39명(실제 사진·경력).',
    defaults: { eyebrow: 'Trainers', title: COPY.about.peopleTitle, lead: COPY.about.peopleLead, count: 8 },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), A('lead', '리드'), N('count', '표시 인원', 3, 20)],
    variants: {
      grid: { label: '프로필 그리드', note: '사진 + 이름 + 역할. 정돈된 기본형.', ref: '대학 교수진 페이지' },
      directors: { label: '디렉터 피처', note: '원장·실장·매니저 3인을 경력과 함께 크게.', ref: '로펌 파트너 소개' },
      strip: { label: '가로 스트립', note: '세로 긴 카드가 가로로. 댄서 크루 느낌.', ref: '댄스 스튜디오 강사 소개' },
    },
    render(p, ctx, v) {
      if (v === 'directors') return wrap(`${head(p, ctx)}<div class="lx-dirs">${TEACHERS.slice(0, 3).map((t) => `<article>${img(`/img/teachers/${t.img}.webp`, t.name.ko)}<div><p class="mono">${ROLE_LABEL[t.title].ko}</p><h3>${esc(t.name.ko)}</h3><ul>${t.career.slice(0, 3).map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div></article>`).join('')}</div>`);
      const list = TEACHERS.slice(v === 'strip' ? 17 : 0, (v === 'strip' ? 17 : 0) + (p.count || 8));
      return wrap(`${head(p, ctx)}<div class="lx-people ${v}">${list.map((t) => `<article>${img(`/img/teachers/${t.img}.webp`, t.name.ko)}<b>${esc(t.name.ko)}</b><span>${ROLE_LABEL[t.title].ko}</span></article>`).join('')}</div>`);
    },
  },

  reviews: {
    label: '합격 후기', site: 'curriculum#reviews · passers#stories', group: 'content',
    about: '최종 합격 후기 12개(이름 없이 기획사만). 감정적 설득.',
    defaults: { eyebrow: 'Student Stories', title: COPY.curriculum.revTitle, lead: '', count: 6 },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), A('lead', '리드'), N('count', '표시 개수', 1, 12)],
    variants: {
      cards: { label: '카드 그리드', note: '3단 카드. 기본형.', ref: '리뷰 플랫폼' },
      quote: { label: '빅 쿼트', note: '후기 하나를 아주 크게 + 작은 목록. 에디토리얼.', ref: '매거진 풀쿼트' },
      masonry: { label: '메이슨리', note: '길이가 다른 후기를 벽돌처럼. 양이 많아 보임.', ref: 'Pinterest 보드' },
    },
    render(p, ctx, v) {
      const list = REVIEWS.slice(0, p.count || 6);
      const card = (r) => `<article><span class="badge open">${esc(r.agency)} 최종합격</span><p>${esc(r.text)}</p></article>`;
      if (v === 'quote') return wrap(`${head(p, ctx)}<blockquote class="lx-bigq"><p>“${esc(list[8 % list.length]?.text || list[0].text)}”</p><cite>— ${esc((list[8 % list.length] || list[0]).agency)} 최종 합격 수강생</cite></blockquote><div class="lx-revs cards sm">${list.slice(0, 3).map(card).join('')}</div>`);
      return wrap(`${head(p, ctx)}<div class="lx-revs ${v}">${list.map(card).join('')}</div>`);
    },
  },

  gallery: {
    label: '갤러리 · 스토리', site: 'about#gallery', group: 'content',
    about: '수업·내방오디션·페스티벌 사진(gallery/ 42장).',
    defaults: { eyebrow: 'Story', title: COPY.about.galleryTitle, lead: COPY.about.galleryLead, images: Array.from({ length: 10 }, (_, i) => `/img/gallery/g${String(i + 1).padStart(2, '0')}.webp`) },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), A('lead', '리드'), IMGS('images', '사진', 'gallery')],
    variants: {
      masonry: { label: '메이슨리', note: '크기가 다른 사진 묶음. 활기찬 일상.', ref: 'Pinterest' },
      strip: { label: '필름 스트립', note: '한 줄로 흐르는 사진. 공간을 적게 씀.', ref: '인스타 스토리 하이라이트' },
      bento: { label: '벤토', note: '큰 사진 1 + 작은 사진 4. 정리된 하이라이트.', ref: 'Apple 사진 벤토' },
    },
    render(p, ctx, v) {
      const list = p.images?.length ? p.images : [];
      if (v === 'strip') return `${wrap(head(p, ctx))}<div class="lx-marquee img"><div class="lx-track">${[...list, ...list].map((x) => img(x)).join('')}</div></div>`;
      return wrap(`${head(p, ctx)}<div class="lx-gal ${v}">${list.slice(0, v === 'bento' ? 5 : 10).map((x) => `<figure>${img(x)}</figure>`).join('')}</div>`);
    },
  },

  philosophy: {
    label: '매니페스토 · 철학', site: 'about#philosophy', group: 'content',
    about: '브랜드 문장 한 줄. “스타는 코어가 설계될 때 완성됩니다.”',
    defaults: { eyebrow: 'Philosophy', title: '스타는 만들어지는 것이 아니라,\n*코어가 설계될 때* 완성됩니다.', lead: COPY.about.manifestoSoft, image: '/img/academy/ac02.webp' },
    fields: [T('eyebrow', '아이브로'), A('title', '문장'), A('lead', '보조 문장'), IMG('image', '이미지', 'academy')],
    variants: {
      center: { label: '센터 대형 문장', note: '가운데 정렬 큰 문장. 스토리 전환점.', ref: '브랜드 매니페스토' },
      split: { label: '문장 + 사진', note: '왼쪽 문장, 오른쪽 사진.', ref: '에디토리얼 스프레드' },
      stats: { label: '문장 + 지표', note: '문장 아래 4개 지표. 감성 + 근거.', ref: '연차 보고서 오프닝' },
    },
    render(p, ctx, v) {
      const m = `<p class="eyebrow">${esc(p.eyebrow)}</p><h2 class="lx-manifesto">${nl(p.title)}</h2><p class="lead">${nl(p.lead)}</p>`;
      if (v === 'split') return wrap(`<div class="lx-phil-split"><div>${m}</div><figure>${img(p.image)}</figure></div>`);
      if (v === 'stats') return wrap(`<div class="c">${m}</div><div class="lx-strip">${[[fmt(STATS.totalPasses) + '+', '누적 오디션 합격 건수'], [STATS.agencies, '페스티벌 참여 기획사'], [STATS.inhouse + '회', '매달 기획사 내방오디션'], [STATS.since, '스타코어 설립']].map(([n, l]) => `<div><b class="num">${n}</b><span>${l}</span></div>`).join('')}</div>`);
      return wrap(`<div class="c lx-phil-c">${diamond({ cls: 'lx-dm-mid' })}${m}</div>`);
    },
  },

  system: {
    label: '트레이닝 시스템', site: 'about#system · audition#inhouse', group: 'content',
    about: '카메라 트레이닝 · 비쥬얼 · 내방오디션 · 페스티벌 · 글로벌 캠프 5가지.',
    defaults: { eyebrow: 'Training System', title: COPY.about.sysTitle, lead: COPY.about.sysLead },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), A('lead', '리드')],
    variants: {
      alternate: { label: '지그재그', note: '사진·글이 좌우 번갈아. 하나씩 깊게 설명.', ref: 'Apple 기능 설명' },
      cards: { label: '아이콘 카드', note: '5개 카드 그리드. 빠르게 훑기.', ref: 'SaaS 기능 그리드' },
      compare: { label: '비교표', note: '일반 오디션 vs 스타코어 내방오디션. 차별점 강조.', ref: '요금제 비교' },
    },
    render(p, ctx, v) {
      if (v === 'compare') return wrap(`${head(p, ctx)}<div class="lx-compare">${COPY.inhouseCompare.map(([a, b], i) => `<article class="${i ? 'on' : ''}"><p class="mono">${i ? 'STARCORE' : 'TYPICAL'}</p><h3>${esc(a)}</h3><p>${esc(b)}</p></article>`).join('')}</div>`);
      if (v === 'cards') return wrap(`${head(p, ctx)}<div class="lx-syscards">${COPY.system.map((s, i) => `<article><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(s.t)}</h3><p>${esc(s.q)}</p></article>`).join('')}</div>`);
      return wrap(`${head(p, ctx)}<div class="lx-alt">${COPY.system.slice(0, 4).map((s) => `<article><figure>${img(s.img)}</figure><div><h3 class="lx-h2">${esc(s.t)}</h3><p class="lx-q">${esc(s.q)}</p><p>${esc(s.d)}</p></div></article>`).join('')}</div>`);
    },
  },

  roadmap: {
    label: '오디션 로드맵', site: 'about#roadmap', group: 'content',
    about: '등원 상담 → 매칭 → 분석 → 커리큘럼 → 평가 → 목표 달성 6단계.',
    defaults: { eyebrow: 'Audition Roadmap', title: COPY.about.roadTitle, lead: COPY.about.roadLead },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), A('lead', '리드')],
    variants: {
      steps: { label: '가로 스텝', note: '6단계를 가로 화살표로. 한눈에 흐름.', ref: '온보딩 스텝' },
      vertical: { label: '세로 여정', note: '스크롤하며 내려가는 세로 줄. 스토리형.', ref: 'Apple 스크롤텔링' },
      grid: { label: '2×3 그리드', note: '번호 카드 6개. 모바일에서도 깔끔.', ref: '컨설팅 프로세스' },
    },
    render(p, ctx, v) {
      return wrap(`${head(p, ctx)}<ol class="lx-road ${v}">${COPY.roadmap.map(([t, d], i) => `<li><span class="num">STEP ${String(i + 1).padStart(2, '0')}</span><b>${esc(t)}</b><p>${esc(d)}</p></li>`).join('')}</ol>`);
    },
  },

  partners: {
    label: '제휴 기획사 로고', site: 'about#partners', group: 'content',
    about: '제휴 엔터테인먼트 39곳 로고(실제 로고 파일).',
    defaults: { eyebrow: 'Partnership', title: COPY.about.partnersTitle, lead: COPY.about.partnersLead, count: 24 },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), A('lead', '리드'), N('count', '로고 개수', 6, 37)],
    variants: {
      wall: { label: '로고 월', note: '균일 그리드. 신뢰감 있는 기본형.', ref: '기업 고객사 페이지' },
      marquee: { label: '로고 마키', note: '로고가 한 줄로 흐름. 공간 절약.', ref: 'SaaS 로고 바' },
    },
    render(p, ctx, v) {
      const list = PARTNERS.slice(0, Math.min(37, p.count || 24));
      const logos = list.map((x) => `<span>${img(`/img/partners/${x.id}.png`, x.name)}</span>`).join('');
      if (v === 'marquee') return `${wrap(head(p, ctx))}<div class="lx-marquee logos"><div class="lx-track">${logos}${logos}</div></div>`;
      return wrap(`${head(p, ctx)}<div class="lx-logos">${logos}</div>`);
    },
  },

  camp: {
    label: '글로벌 캠프', site: 'audition#camp', group: 'content',
    about: 'STARCORE GLOBAL CAMP(4개 언어 과정) 소개 + 차수 카드.',
    defaults: { eyebrow: 'Global Camp', title: COPY.audition.campTitle, lead: COPY.audition.campLead, image: '/img/festival/g2025.webp' },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), A('lead', '리드'), IMG('image', '이미지', 'festival')],
    variants: {
      banner: { label: '와이드 배너', note: '큰 사진 위에 캠프 소개. 해외 지망생 유입용.', ref: '여행·캠프 랜딩' },
      editions: { label: '차수 카드', note: '2024.07 · 2025.02 · 2025.07 · 2026.01 · 2026.07 차수별 카드.', ref: '시즌 아카이브' },
    },
    render(p, ctx, v) {
      if (v === 'editions') return wrap(`${head(p, ctx)}<div class="lx-evcards">${EVENTS.filter((e) => e.type === 'camp').reverse().map((e) => `<article>${img(evPhoto(e.photo))}${e.status === 'open' ? '<span class="badge open">접수중</span>' : ''}<p class="mono">${evDate(e)}</p><b>${esc(e.label)}</b></article>`).join('')}</div>`);
      return wrap(`<div class="lx-camp">${img(p.image)}<div><p class="eyebrow">${esc(p.eyebrow)}</p><h2 class="lx-h1">${nl(p.title)}</h2><p class="lead">${nl(p.lead)}</p><div class="chip-row">${['한국어', 'English', '日本語', '中文'].map((l) => `<span class="chip">${l}</span>`).join('')}</div></div></div>`);
    },
  },

  faq: {
    label: 'FAQ', site: 'audition#faq', group: 'content',
    about: '자주 묻는 질문(실제 페스티벌 FAQ).',
    defaults: { eyebrow: 'FAQ', title: COPY.audition.faqTitle },
    fields: [T('eyebrow', '아이브로'), A('title', '제목')],
    variants: {
      accordion: { label: '아코디언', note: '첫 질문만 펼친 목록. 기본형.', ref: '고객센터 FAQ' },
      columns: { label: '2단 Q&A', note: '질문·답을 2단 카드로 모두 노출.', ref: '제품 페이지 FAQ' },
    },
    render(p, ctx, v) {
      return wrap(`${head(p, ctx)}<div class="lx-faq ${v}">${COPY.faq.map(([q, a], i) => `<details ${i === 0 || v === 'columns' ? 'open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`);
    },
  },

  location: {
    label: '오시는 길', site: 'about#location', group: 'content',
    about: '잠실 송현빌딩 위치 · 교통 · 상담 버튼.',
    defaults: { eyebrow: 'Location', title: COPY.about.locTitle },
    fields: [T('eyebrow', '아이브로'), A('title', '제목')],
    variants: { card: { label: '지도 카드', note: '지도 자리 + 주소·교통 카드.', ref: '매장 찾기 페이지' } },
    render(p, ctx) {
      return wrap(`${head(p, ctx)}<div class="lx-loc"><div class="lx-map"><span>◆ STARCORE 잠실점</span></div><div><p><b>주소</b>${COPY.address}</p><p><b>지하철</b>${COPY.subway}</p><p><b>전화</b>${CONTACT.phone}</p><div class="btn-row">${btn('상담 예약', 'btn-mint btn-sm', false)}${btn(COPY.livechat, 'btn-ghost btn-sm', false)}</div></div></div>`);
    },
  },

  /* ---------------- new home-only proposals ---------------- */
  portal: {
    label: '퀵링크 포털 (신규)', site: 'new — home proposal', group: 'home',
    about: '목적별 바로가기 카드(상담·커리큘럼·일정·합격자·스토어·커뮤니티). 현재 사이트엔 없는 제안 섹션.',
    defaults: { eyebrow: 'Quick Menu', title: '무엇을 찾고 계신가요?', lead: '' },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), A('lead', '리드')],
    variants: {
      cards: { label: '아이콘 카드 6', note: '사진 + 제목 + 화살표 카드 6개. 목적 있는 방문자에게 최적.', ref: '대학·공공 포털 퀵링크' },
      list: { label: '빅 리스트', note: '큰 글씨 링크 목록 + 호버 이미지. 미니멀·에디토리얼.', ref: '디자인 스튜디오 메뉴' },
    },
    render(p, ctx, v) {
      const L6 = [['상담 예약', '1:1 오디션 컨설팅', '/img/academy/ac05.webp'], ['커리큘럼', '오디션 · 입시 · 온라인 · 2차', '/img/curriculum/training-01.webp'], ['오디션 일정', '28th 페스티벌 접수중', '/img/festival/soon.webp'], ['합격자', `누적 ${fmt(STATS.totalPasses)}건`, '/img/festival/backstage.webp'], ['스토어', '클래스 등록 · 결제', '/img/products/16169.webp'], ['커뮤니티', '연습일지 · 피드백 · 후기', '/img/gallery/g05.webp']];
      if (v === 'list') return wrap(`${head(p, ctx)}<ul class="lx-biglist">${L6.map(([t, s], i) => `<li><span class="num">0${i + 1}</span><b>${t}</b><span>${s}</span>${ARR}</li>`).join('')}</ul>`);
      return wrap(`${head(p, ctx)}<div class="lx-portal">${L6.map(([t, s, im]) => `<a>${img(im)}<div><b>${t}</b><span>${s}</span></div>${ARR}</a>`).join('')}</div>`);
    },
  },

  bento: {
    label: '벤토 하이라이트 (신규)', site: 'new — home proposal', group: 'home',
    about: '숫자·행사·아티스트·클래스·수달을 타일로 요약. 현재 사이트엔 없는 제안 섹션.',
    defaults: { eyebrow: 'Highlights', title: '스타코어 한눈에 보기', lead: '' },
    fields: [T('eyebrow', '아이브로'), A('title', '제목'), A('lead', '리드')],
    variants: { grid: { label: '6타일', note: '대·중·소 타일 6개. 홈 중간 요약.', ref: 'Apple · Linear 벤토' } },
    render(p, ctx) {
      return wrap(`${head(p, ctx)}<div class="lx-bento"><div class="t t1">${img('/img/festival/f23.webp')}<div><span class="badge open">매회 100건+ 캐스팅</span><b>공연형 연합오디션</b><span>60–70개 기획사가 현장에서 직접 선발</span></div></div><div class="t t2"><b class="num">${STATS.inhouse}</b><span>매달 기획사 내방오디션</span></div><div class="t t3">${otter()}<b>수달이 상담실</b><span>${COPY.livechat}</span></div><div class="t t4">${pick(ALUMNI, 6, 4).map((a) => img(`/img/alumni/${a.id}.webp`, a.name)).join('')}<b>출신 아티스트</b></div><div class="t t5"><b>4 TRACKS</b><span>${COPY.tracks.map((t) => t.label).join(' · ')}</span></div><div class="t t6">${img('/img/festival/g2025.webp')}<b>GLOBAL CAMP</b></div></div>`);
    },
  },
};

export const TYPE_ORDER = Object.keys(TYPES);

/** Render one section (wrapper + optional background layer). */
export function renderSection(sec, ctx) {
  const T0 = TYPES[sec.type];
  if (!T0) return '';
  const v = T0.variants[sec.variant] ? sec.variant : Object.keys(T0.variants)[0];
  const p = { ...COMMON_DEFAULTS, ...T0.defaults, ...sec.props };
  let bg = '';
  if (p.bg && p.bg !== 'none') {
    bg = ctx.liveBg
      ? `<iframe class="lx-bg" src="${bgUrl(p.bg)}" title="${esc(BG[p.bg].label)}" tabindex="-1" aria-hidden="true"></iframe>`
      : `<div class="lx-bg lx-bg-static" data-label="${esc(BG[p.bg].label)}"></div>`;
  }
  const style = p.accent ? ` style="--ac:${esc(p.accent)}"` : '';
  let inner = '';
  try { inner = T0.render(p, ctx, v); } catch (err) { inner = `<div class="lx-wrap lx-err">렌더 오류: ${esc(err.message)}</div>`; }
  return `<section class="lx s-${sec.type} v-${v} tone-${p.tone} sp-${p.spacing}${bg ? ' has-bg' : ''}${sec.type === 'nav' && p.sticky ? ' sticky' : ''}" data-sid="${esc(sec.id)}" data-label="${esc(T0.label)} · ${esc(T0.variants[v].label)}"${style}>${bg}<div class="lx-in">${inner}</div></section>`;
}
