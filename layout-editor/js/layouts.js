/* ==========================================================================
   The 10 layouts — pure data. Each = theme + home sections + inner template.
   Inner pages (about / curriculum / audition / passers) are generated from the
   template in the site's confirmed section order, then editable like home.
   ========================================================================== */
import { COPY } from './content.js';

let n = 0;
export const uid = (type) => `${type}-${Date.now().toString(36).slice(-4)}${(++n).toString(36)}${Math.random().toString(36).slice(2, 5)}`;
export const S = (type, variant, props = {}) => ({ id: uid(type), type, variant, hidden: false, props });

export const THEME_DEFAULTS = { accent: '#1AB1B1', page: 'white', radius: 20, font: 'outfit', weight: 300, head: 'split', density: 1, alt: true };
export const FONTS = { outfit: 'Outfit (현재 사이트)', serif: 'Noto Serif KR (에디토리얼)', pretendard: 'Pretendard 볼드', mono: 'JetBrains Mono (테크)' };
export const HEADS = { split: '제목 좌 · 리드 우', left: '왼쪽 쌓기', center: '가운데' };
export const PAGES_ORDER = ['home', 'about', 'curriculum', 'audition', 'passers'];
export const PAGE_LABEL = { home: '홈', about: 'About', curriculum: 'Curriculum', audition: 'Audition', passers: 'Passers' };

const L = (o) => o;
export const LAYOUTS = [
  L({
    id: 'L01', name: '매거진 에디토리얼', en: 'Editorial Magazine',
    suits: '브랜드 신뢰·스토리 중심. 학부모와 진지한 지망생에게 “전문 아카데미” 인상을 줄 때.',
    ref: '패션·라이프스타일 매거진 웹(Kinfolk·Cereal류)의 마스트헤드 + 표지 사진 + 칼럼 그리드 패턴.',
    theme: { accent: '#0B7E83', font: 'serif', weight: 600, radius: 4, head: 'left', density: 1.1 },
    home: [
      S('nav', 'center', { cta: '상담 예약' }), S('hero', 'editorial', { title: '스타는 만들어지는 것이 아니라,\n*코어가 설계될 때* 완성됩니다', image: '/img/academy/ac01.webp' }),
      S('pass-history', 'strip', { tone: 'paper', title: '숫자로 보는 스타코어', lead: '' }), S('tracks', 'rows'), S('alumni', 'spotlight', { tone: 'paper', count: 9 }),
      S('reviews', 'quote', { title: '합격생의 목소리' }), S('final-pass', 'list', { tone: 'paper' }), S('consult', 'minimal', { otter: false }), S('footer', 'light'),
    ],
    inner: { nav: 'center', pageHero: 'giant', subnav: 'underline', cta: 'minimal', footer: 'light', prefer: { tracks: 'rows', reviews: 'quote', alumni: 'spotlight', 'final-pass': 'list', people: 'directors', system: 'alternate', gallery: 'bento', roadmap: 'vertical', schedule: 'timeline', posters: 'wall', 'festival-guide': 'flow', faq: 'columns', philosophy: 'split' } },
  }),
  L({
    id: 'L02', name: '빅 스테이지 LED', en: 'Big-Stage LED Hero',
    suits: '첫 화면 임팩트가 가장 중요할 때. 페스티벌 시즌 캠페인, SNS 광고 유입 랜딩.',
    ref: '월드투어·콘서트 랜딩과 Apple 이벤트 페이지의 풀블리드 무대형 히어로 + 하단 KPI 바.',
    theme: { accent: '#1AB1B1', font: 'outfit', weight: 500, radius: 16, head: 'split', density: 1 },
    home: [
      S('nav', 'overlay'), S('hero', 'stage', { bg: 'p2', height: 100, title: 'YOUR STAGE\nSTARTS *HERE*', lead: '국내 60–70개 기획사가 무대 아래에서 기다립니다. 28th 스타코어 페스티벌, 지금 접수중.', cta1: '페스티벌 신청하기', cta2: '상담 문의하기' }),
      S('pass-history', 'ticker', { tone: 'mint' }), S('schedule', 'feature', { title: '다음 무대는 당신 차례', eyebrow: 'Next Stage' }), S('final-pass', 'marquee', { tone: 'paper' }),
      S('alumni', 'row'), S('posters', 'strip', { tone: 'paper' }), S('consult', 'stage', { tone: 'ink', bg: 'p4' }), S('footer', 'dark'),
    ],
    inner: { nav: 'overlay', pageHero: 'banner', subnav: 'chips', cta: 'stage', footer: 'dark', prefer: { tracks: 'cards', schedule: 'feature', posters: 'strip', reviews: 'cards', 'pass-history': 'ticker', alumni: 'row', gallery: 'strip', partners: 'marquee' }, ctaProps: { tone: 'ink', bg: 'p2' } },
  }),
  L({
    id: 'L03', name: '카드 그리드 포털', en: 'Card-Grid Portal',
    suits: '방문 목적이 분명한 재방문자·학부모. 상담·일정·결제·커뮤니티로 빠르게 보내야 할 때.',
    ref: '대학·공공기관 포털과 Apple 지원 페이지의 목적별 퀵링크 카드 그리드.',
    theme: { accent: '#1AB1B1', font: 'pretendard', weight: 800, radius: 18, head: 'split', density: 0.85 },
    home: [
      S('nav', 'classic'), S('hero', 'split', { height: 62, title: '데뷔까지의 모든 길,\n*한 곳*에서', cta2: '28th 페스티벌 신청' }),
      S('portal', 'cards', { tone: 'paper' }), S('schedule', 'cards', { title: '다가오는 오디션 · 지난 무대', count: 6 }), S('tracks', 'cards', { tone: 'paper' }),
      S('pass-history', 'strip'), S('people', 'grid', { tone: 'paper', count: 8 }), S('reviews', 'cards', { count: 3 }), S('consult', 'split', { tone: 'paper' }), S('footer', 'dark'),
    ],
    inner: { nav: 'classic', pageHero: 'classic', subnav: 'chips', cta: 'split', footer: 'dark', prefer: { tracks: 'cards', schedule: 'cards', people: 'grid', reviews: 'cards', system: 'cards', roadmap: 'grid', gallery: 'masonry', faq: 'accordion' } },
  }),
  L({
    id: 'L04', name: '원페이지 스크롤 스토리', en: 'One-Page Scroll Story',
    suits: '처음 방문한 지망생에게 “상담 → 트레이닝 → 무대 → 합격” 여정을 순서대로 설득할 때.',
    ref: 'Apple 제품 페이지의 스크롤텔링과 NYT “Snow Fall”류 롱폼 기사 구성.',
    theme: { accent: '#1AB1B1', font: 'outfit', weight: 300, radius: 24, head: 'center', density: 1.3, alt: false },
    home: [
      S('nav', 'pill'), S('hero', 'brand', { bg: 'p1', height: 100, partners: false, cta1: '' }), S('philosophy', 'center', { spacing: 'xl' }),
      S('roadmap', 'vertical', { tone: 'paper' }), S('system', 'alternate', { title: '무대 위의 나를 설계하는 5가지' }), S('pass-history', 'periods', { tone: 'paper', spacing: 'l' }),
      S('alumni', 'polaroid', { count: 8 }), S('consult', 'band', { spacing: 'xl' }), S('footer', 'mega'),
    ],
    inner: { nav: 'pill', pageHero: 'classic', subnav: 'numbered', cta: 'band', footer: 'mega', prefer: { roadmap: 'vertical', system: 'alternate', 'pass-history': 'periods', alumni: 'polaroid', reviews: 'quote', tracks: 'rows', philosophy: 'center', schedule: 'timeline', 'festival-guide': 'flow' }, alt: false },
  }),
  L({
    id: 'L05', name: '스플릿 스크린', en: 'Split Screen',
    suits: '사진과 메시지를 1:1로 보여주는 프리미엄 톤. 데스크톱 방문 비중이 높을 때.',
    ref: '패션 이커머스(COS·Aesop류)의 50/50 분할 화면과 교차 스프레드.',
    theme: { accent: '#1AB1B1', font: 'outfit', weight: 400, radius: 0, head: 'left', density: 1.05 },
    home: [
      S('nav', 'classic'), S('hero', 'split', { height: 92, image: '/img/academy/ac02.webp', title: '합격의 중심을\n만드는 곳' }), S('philosophy', 'split', { tone: 'paper', image: '/img/academy/ac06.webp' }),
      S('system', 'alternate'), S('people', 'directors', { tone: 'paper' }), S('alumni', 'grid', { count: 8 }), S('reviews', 'masonry', { tone: 'paper', count: 6 }),
      S('consult', 'split'), S('footer', 'dark'),
    ],
    inner: { nav: 'classic', pageHero: 'split', subnav: 'underline', cta: 'split', footer: 'dark', prefer: { system: 'alternate', people: 'directors', tracks: 'tabs', philosophy: 'split', reviews: 'masonry', schedule: 'feature', camp: 'banner' } },
  }),
  L({
    id: 'L06', name: '벤토 그리드', en: 'Bento Grid',
    suits: '숫자·행사·아티스트·클래스·수달을 한 화면에 요약. 정보가 많지만 가볍게 보이고 싶을 때.',
    ref: 'Apple 기능 소개 벤토 그리드와 Linear·Vercel 랜딩의 타일 구성.',
    theme: { accent: '#1AB1B1', font: 'outfit', weight: 500, radius: 28, head: 'split', density: 0.9, page: 'paper', alt: false },
    home: [
      S('nav', 'pill'), S('hero', 'bento', { height: 86, title: '별이 되는 지름길' }), S('final-pass', 'marquee'), S('bento', 'grid'),
      S('tracks', 'pricing', { title: '나에게 맞는 클래스' }), S('gallery', 'bento'), S('consult', 'band'), S('footer', 'mega'),
    ],
    inner: { nav: 'pill', pageHero: 'classic', subnav: 'chips', cta: 'band', footer: 'mega', prefer: { gallery: 'bento', tracks: 'pricing', system: 'cards', roadmap: 'grid', people: 'grid', schedule: 'cards', camp: 'editions' }, alt: false },
  }),
  L({
    id: 'L07', name: '페스티벌 포스터', en: 'Festival-Poster Led',
    suits: '공연형 연합오디션 “스타코어 페스티벌” 모집이 최우선일 때. 시즌마다 포스터만 교체.',
    ref: '음악 페스티벌 사이트(Glastonbury·Primavera Sound류)의 포스터 히어로 + 라인업 타이포.',
    theme: { accent: '#1AB1B1', font: 'outfit', weight: 700, radius: 10, head: 'left', density: 1 },
    home: [
      S('nav', 'classic', { cta: '페스티벌 신청' }), S('hero', 'poster', { height: 96, cta1: '지금 신청하기', cta2: '참가 안내' }), S('final-pass', 'lineup', { tone: 'ink', title: '무대 아래, 이 기획사들이 기다립니다', eyebrow: 'Line-up · Final Pass' }),
      S('festival-guide', 'flow'), S('festival-guide', 'packages', { tone: 'paper', eyebrow: 'Packages', title: '페스티벌 패키지', lead: '' }), S('posters', 'wall', { title: '지난 27번의 무대' }),
      S('schedule', 'timeline', { tone: 'paper', count: 10 }), S('consult', 'stage', { tone: 'ink', bg: 'p2', title: '다음 페스티벌의\n주인공이 되어보세요' }), S('footer', 'dark'),
    ],
    inner: { nav: 'classic', pageHero: 'giant', subnav: 'chips', cta: 'stage', footer: 'dark', prefer: { posters: 'wall', schedule: 'timeline', 'final-pass': 'lineup', 'festival-guide': 'packages', tracks: 'pricing' }, ctaProps: { tone: 'ink' } },
  }),
  L({
    id: 'L08', name: '아티스트 · 셀럽 중심', en: 'Alumni / Celebrity Led',
    suits: '“여기 출신이 누구냐”로 바로 신뢰를 주는 소셜 프루프 중심. 팬덤 감성의 10대 유입.',
    ref: '엔터테인먼트·모델 에이전시의 아티스트 로스터 그리드 페이지 패턴.',
    theme: { accent: '#1AB1B1', font: 'outfit', weight: 600, radius: 14, head: 'split', density: 1 },
    home: [
      S('nav', 'overlay'), S('hero', 'mosaic', { height: 92, eyebrow: 'STARCORE ALUMNI', title: '이 무대의 다음 주인공,\n*당신*입니다', cta1: '상담 문의하기', cta2: '합격자 전체 보기' }),
      S('alumni', 'grid', { count: 21, title: '스타코어 출신 아티스트 21', cta: '' }), S('pass-history', 'counter', { tone: 'paper' }), S('final-pass', 'marquee'),
      S('reviews', 'masonry', { tone: 'paper', count: 8, title: '합격생이 직접 쓴 후기' }), S('people', 'strip', { title: '아티스트를 만든 트레이너', count: 10 }), S('consult', 'band'), S('footer', 'dark'),
    ],
    inner: { nav: 'overlay', pageHero: 'banner', subnav: 'chips', cta: 'band', footer: 'dark', prefer: { alumni: 'grid', reviews: 'masonry', people: 'strip', 'final-pass': 'marquee', gallery: 'masonry' } },
  }),
  L({
    id: 'L09', name: '클래스 카탈로그', en: 'Class Catalog Led',
    suits: '클래스 비교·가격 확인·스토어 결제 전환이 목표일 때. 재등록·온라인 수강생.',
    ref: 'MasterClass·Coursera류 강의 카탈로그의 카테고리 칩 + 코스 카드 + 가격표.',
    theme: { accent: '#1AB1B1', font: 'pretendard', weight: 800, radius: 16, head: 'split', density: 0.9 },
    home: [
      S('nav', 'classic', { cta: '수강 신청' }), S('hero', 'split', { height: 66, eyebrow: 'Curriculum', title: '목표에 맞는 클래스를\n*지금* 고르세요', lead: COPY.curriculum.lead, image: '/img/curriculum/training-01.webp', cta1: '클래스 둘러보기', cta2: '1:1 상담' }),
      S('tracks', 'tabs', { tone: 'paper', title: '4개 트랙 · 한눈에 비교' }), S('tracks', 'pricing', { eyebrow: 'Price', title: '수강료 안내', lead: '모든 클래스는 1:1 상담 후 개인별 로드맵에 맞춰 시작합니다.' }), S('festival-guide', 'packages', { tone: 'paper' }),
      S('people', 'grid', { count: 8 }), S('reviews', 'cards', { tone: 'paper', count: 3 }), S('faq', 'accordion'), S('consult', 'split', { tone: 'paper' }), S('footer', 'dark'),
    ],
    inner: { nav: 'classic', pageHero: 'classic', subnav: 'chips', cta: 'split', footer: 'dark', prefer: { tracks: 'tabs', 'festival-guide': 'packages', people: 'grid', reviews: 'cards', faq: 'accordion', schedule: 'cards' } },
  }),
  L({
    id: 'L10', name: '미니멀 수달 마스코트', en: 'Minimal Otter Mascot',
    suits: '10대 지망생에게 친근하게, 모바일 우선의 가벼운 톤. 첫 상담 문턱을 낮출 때.',
    ref: 'Duolingo·Notion류 마스코트 중심의 미니멀 랜딩(큰 여백 + 말풍선 + 한 가지 행동).',
    theme: { accent: '#1AB1B1', font: 'outfit', weight: 500, radius: 32, head: 'center', density: 1.2, alt: false },
    home: [
      S('nav', 'pill'), S('hero', 'mascot', { bg: 'p3', height: 92, title: '데뷔, 혼자 말고\n*같이* 준비해요', lead: '실력 진단부터 기획사 오디션까지, 스타코어가 한 걸음씩 함께합니다.', cta1: '수달이랑 상담하기', cta2: COPY.livechat }),
      S('pass-history', 'counter', { tone: 'mint' }), S('tracks', 'cards', { cta: '' }), S('roadmap', 'grid', { tone: 'paper' }), S('alumni', 'row', { count: 8 }),
      S('consult', 'minimal'), S('footer', 'light'),
    ],
    inner: { nav: 'pill', pageHero: 'classic', subnav: 'chips', cta: 'minimal', footer: 'light', prefer: { tracks: 'cards', roadmap: 'grid', alumni: 'row', reviews: 'cards', system: 'cards', faq: 'accordion' }, alt: false },
  }),
];

/* ---------------- inner pages, in the site's confirmed order ---------------- */
const PAGE_SECTIONS = {
  about: [['philosophy', 'center'], ['system', 'alternate'], ['roadmap', 'steps'], ['people', 'grid'], ['partners', 'wall'], ['gallery', 'masonry'], ['location', 'card']],
  curriculum: [['tracks', 'rows'], ['reviews', 'cards']],
  audition: [['schedule', 'feature'], ['system', 'compare', { eyebrow: 'In-house Audition', title: COPY.audition.inhouseTitle, lead: COPY.audition.inhouseLead }], ['festival-guide', 'packages'], ['camp', 'banner'], ['posters', 'wall'], ['faq', 'accordion']],
  passers: [['pass-history', 'periods', { eyebrow: 'Periods', title: COPY.passers.periodTitle, lead: '' }], ['final-pass', 'list', { title: COPY.passers.wallTitle, lead: COPY.passers.wallLead }], ['alumni', 'grid', { count: 12, cta: '', lead: COPY.passers.alumniLead }], ['reviews', 'cards', { eyebrow: 'Stories', title: COPY.passers.revTitle }]],
};
const SUBNAV = {
  about: '철학, 트레이닝 시스템, 로드맵, 강사진, 제휴 기획사, 스토리, 오시는 길',
  curriculum: '오디션 클래스, 입시 클래스, 온라인 클래스, 2차 오디션 클래스',
};
const CTA = {
  curriculum: { eyebrow: 'Consultation', title: COPY.curriculum.ctaTitle, lead: COPY.curriculum.ctaLead },
  passers: { eyebrow: 'Consultation', title: COPY.passers.ctaTitle, lead: COPY.passers.ctaLead },
};

export function buildInner(layout, page) {
  const t = layout.inner;
  const alt = t.alt ?? layout.theme.alt ?? true;
  const out = [S('nav', t.nav), S('page-hero', t.pageHero, { page })];
  if (SUBNAV[page]) out.push(S('subnav', t.subnav, { items: SUBNAV[page] }));
  PAGE_SECTIONS[page].forEach(([type, v, props = {}], i) => {
    out.push(S(type, t.prefer?.[type] || v, { ...props, ...(alt && i % 2 ? { tone: 'paper' } : {}) }));
  });
  if (CTA[page]) out.push(S('consult', t.cta, { ...CTA[page], ...(t.ctaProps || {}) }));
  out.push(S('footer', t.footer));
  return out;
}

/** Fresh, editable copy of a layout with every page materialised. */
export function materialise(def) {
  const l = JSON.parse(JSON.stringify(def));
  l.theme = { ...THEME_DEFAULTS, ...l.theme };
  l.pages = { home: l.home };
  delete l.home;
  for (const p of PAGES_ORDER.slice(1)) l.pages[p] = buildInner(l, p);
  // re-issue ids so copies never collide
  for (const p of Object.keys(l.pages)) l.pages[p] = l.pages[p].map((s) => ({ ...s, id: uid(s.type) }));
  return l;
}
