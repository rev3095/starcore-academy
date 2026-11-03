/* ==========================================================================
   Local "AI" prompt → layout edits. No network: a rule-based Korean/English
   parser covers the common edits; anything it can't map is kept as a pending
   request note (saved in selected-layout.json → aiRequests) for Claude to do later.
   ========================================================================== */
import { TYPES } from './sections.js';
import { LAYOUTS } from './layouts.js';

const TYPE_WORDS = [
  ['pass-history', ['합격 기록', '합격기록', '합격 건수', '카운터', '숫자', '통계', 'pass history']],
  ['final-pass', ['최종 합격', '합격 기획사', '기획사 목록', '마키', '라인업', 'final pass']],
  ['festival-guide', ['패키지', '참가 안내', '가격 카드']],
  ['page-hero', ['페이지 히어로', '페이지 제목']],
  ['hero', ['히어로', '첫 화면', '첫화면', '메인 비주얼', 'hero']],
  ['alumni', ['아티스트', '출신', '알럼나이', '셀럽', 'alumni']],
  ['consult', ['상담', 'cta', '문의']],
  ['tracks', ['클래스', '커리큘럼', '수업', '수강료', 'tracks']],
  ['schedule', ['일정', '타임라인', '스케줄']],
  ['posters', ['포스터']],
  ['people', ['강사', '트레이너', '선생님']],
  ['reviews', ['후기', '리뷰']],
  ['gallery', ['갤러리', '사진']],
  ['philosophy', ['철학', '매니페스토', '슬로건']],
  ['system', ['트레이닝 시스템', '시스템', '내방오디션']],
  ['roadmap', ['로드맵', '단계']],
  ['partners', ['제휴', '로고']],
  ['camp', ['캠프']],
  ['faq', ['faq', '질문']],
  ['location', ['오시는 길', '위치', '지도']],
  ['portal', ['퀵링크', '바로가기', '포털']],
  ['bento', ['벤토']],
  ['subnav', ['서브 내비', '서브메뉴', '탭 메뉴']],
  ['nav', ['헤더', '내비', '메뉴바', '상단 메뉴']],
  ['footer', ['푸터', '하단']],
];
const BG_WORDS = [['p1', /p1|젬|보석|gem/i], ['p2', /p2|led ?스테이지|led|무대 배경|스테이지 배경/i], ['p3', /p3|복셀|수달 배경|voxel/i], ['p4', /p4|마이크|mic/i]];
const LAYOUT_WORDS = [['L01', /매거진|에디토리얼/], ['L02', /빅 ?스테이지|led 레이아웃/i], ['L03', /포털|카드 그리드/], ['L04', /스크롤 스토리|원페이지/], ['L05', /스플릿 스크린/], ['L06', /벤토 그리드|벤토 레이아웃/], ['L07', /페스티벌 포스터 레이아웃|포스터 레이아웃/], ['L08', /셀럽|아티스트 중심/], ['L09', /카탈로그/], ['L10', /마스코트|미니멀 수달/]];
const SP = ['s', 'm', 'l', 'xl'];
const quoted = (s) => (s.match(/["'“”‘’「」]([^"'“”‘’「」]+)["'“”‘’「」]/) || [])[1];

function findType(text) {
  const t = text.toLowerCase();
  for (const [type, words] of TYPE_WORDS) if (words.some((w) => t.includes(w.toLowerCase()))) return type;
  return null;
}
function findVariant(type, text) {
  const vs = TYPES[type]?.variants || {};
  const t = text.toLowerCase();
  for (const [k, v] of Object.entries(vs)) {
    const words = [k, ...v.label.toLowerCase().split(/[\s·+]+/).filter((w) => w.length > 1)];
    if (words.some((w) => t.includes(w))) return k;
  }
  return null;
}

/**
 * @param {string} prompt
 * @param {object} ed  editor api: { sections(), layout(), selected(), make(type, variant, props), setDevice(d), switchLayout(id) }
 * @returns {{ actions: {desc:string, run:Function}[], clauses:number, unmatched:string[] }}
 */
export function interpret(prompt, ed) {
  const clauses = prompt.split(/\s*(?:,|，|\.|그리고|하고 |고 나서|then|and)\s*/).map((s) => s.trim()).filter(Boolean);
  const actions = [], unmatched = [];
  for (const c of clauses) {
    const before = actions.length;
    parseClause(c, ed, actions);
    if (actions.length === before) unmatched.push(c);
  }
  return { actions, clauses: clauses.length, unmatched };
}

function parseClause(c, ed, out) {
  const low = c.toLowerCase();
  const type = findType(c);
  const secs = ed.sections();
  const target = () => (type ? secs.find((s) => s.type === type) : ed.selected()) || secs.find((s) => s.type === 'hero') || secs[1];
  const push = (desc, run) => out.push({ desc, run });

  // layout switch
  const ln = c.match(/(?:레이아웃|layout|^l)\s*0?(\d{1,2})\b/i);
  if (ln && +ln[1] >= 1 && +ln[1] <= 10 && /(바꿔|열어|보여|전환|이동|선택|switch|open)/.test(c) || ln && /^l\s*\d/i.test(c)) {
    const id = `L${String(ln[1]).padStart(2, '0')}`;
    return push(`레이아웃 ${id}로 전환`, () => ed.switchLayout(id));
  }
  for (const [id, re] of LAYOUT_WORDS) if (re.test(c) && /(레이아웃|바꿔|열어|보여)/.test(c) && !/(배경|섹션)/.test(c)) return push(`레이아웃 ${id} (${LAYOUTS.find((l) => l.id === id).name})로 전환`, () => ed.switchLayout(id));

  // device
  if (/(모바일|mobile|태블릿|tablet|데스크톱|desktop|pc)/i.test(c) && /(보기|보여|화면|프레임|미리|로|view)/i.test(c) && !type) {
    const d = /(모바일|mobile)/i.test(c) ? 'mobile' : /(태블릿|tablet)/i.test(c) ? 'tablet' : 'desktop';
    return push(`${d} 프레임으로 보기`, () => ed.setDevice(d));
  }

  // remove / hide / show
  if (type && /(삭제|빼|없애|제거|지워|remove|delete)/i.test(c) && !/배경/.test(c)) {
    const s = secs.find((x) => x.type === type);
    if (s) push(`${TYPES[type].label} 섹션 삭제`, () => ed.sections().splice(ed.sections().indexOf(s), 1));
    return;
  }
  if (/(숨겨|숨기|hide)/i.test(c)) { const s = target(); if (s) push(`${TYPES[s.type].label} 숨김`, () => { s.hidden = true; }); return; }
  if (/(보이게|다시 표시|show)/i.test(c)) { const s = target(); if (s) push(`${TYPES[s.type].label} 표시`, () => { s.hidden = false; }); return; }

  // add
  if (type && /(추가|넣어|넣기|붙여|add)/i.test(c)) {
    const v = findVariant(type, c.replace(/추가|넣어/g, '')) || Object.keys(TYPES[type].variants)[0];
    push(`${TYPES[type].label} (${TYPES[type].variants[v].label}) 섹션 추가`, () => {
      const list = ed.sections();
      const sel = ed.selected();
      let at = sel ? list.indexOf(sel) + 1 : list.findIndex((x) => x.type === 'consult');
      if (at <= 0) at = Math.max(1, list.length - 1);
      const s = ed.make(type, v);
      list.splice(at, 0, s);
      ed.select(s.id);
    });
    return;
  }

  // move
  if (type && /(위로|올려|아래로|내려|맨 ?위|처음|맨 ?아래|마지막|끝으로|앞으로|뒤로)/.test(c)) {
    const s = secs.find((x) => x.type === type);
    if (!s) return;
    push(`${TYPES[type].label} 위치 이동`, () => {
      const list = ed.sections(); const i = list.indexOf(s); list.splice(i, 1);
      const fixedTop = list[0]?.type === 'nav' ? 1 : 0, fixedEnd = list.at(-1)?.type === 'footer' ? list.length - 1 : list.length;
      let j = i;
      if (/(맨 ?위|처음)/.test(c)) j = fixedTop + (list[fixedTop]?.type === 'hero' && type !== 'hero' ? 1 : 0);
      else if (/(맨 ?아래|마지막|끝으로)/.test(c)) j = fixedEnd;
      else if (/(위로|올려|앞으로)/.test(c)) j = Math.max(fixedTop, i - 1);
      else j = Math.min(fixedEnd, i + 1);
      list.splice(j, 0, s);
    });
    return;
  }

  // background effect
  if (/배경/.test(c) || /\bp[1-4]\b/i.test(c)) {
    const s = type ? target() : (ed.selected()?.type === 'hero' || ed.selected()?.type === 'consult' ? ed.selected() : secs.find((x) => x.type === 'hero'));
    if (!s) return;
    if (/(없|제거|끄|빼|none|off)/i.test(c)) return push(`${TYPES[s.type].label} 배경 효과 끄기`, () => { s.props.bg = 'none'; });
    const bg = BG_WORDS.find(([, re]) => re.test(c))?.[0];
    if (bg) return push(`${TYPES[s.type].label} 배경 → ${bg.toUpperCase()}`, () => { s.props.bg = bg; });
    if (/(다크|어둡|검정|잉크)/.test(c)) return push(`${TYPES[s.type].label} 톤 → 잉크(다크)`, () => { s.props.tone = 'ink'; });
    if (/민트/.test(c)) return push(`${TYPES[s.type].label} 톤 → 민트`, () => { s.props.tone = 'mint'; });
    if (/(흰|화이트|white)/i.test(c)) return push(`${TYPES[s.type].label} 톤 → 화이트`, () => { s.props.tone = 'white'; });
    if (/(페이퍼|회색|그레이)/.test(c)) return push(`${TYPES[s.type].label} 톤 → 페이퍼`, () => { s.props.tone = 'paper'; });
  }
  if (type && /(다크|어둡게|검정)/.test(c) && !/색/.test(c)) { const s = target(); return push(`${TYPES[s.type].label} 톤 → 잉크(다크)`, () => { s.props.tone = 'ink'; }); }

  // copy edits
  const q = quoted(c);
  if (q) {
    const s = target();
    if (!s) return;
    const key = /(리드|설명|부제|본문|lead)/i.test(c) ? 'lead' : /(아이브로|eyebrow|라벨)/i.test(c) ? 'eyebrow' : /(버튼|cta)/i.test(c) ? (TYPES[s.type].fields.some((f) => f.key === 'cta1') ? 'cta1' : 'cta') : 'title';
    return push(`${TYPES[s.type].label} ${key} → “${q}”`, () => { s.props[key] = q; });
  }

  // variant change
  if (type) {
    const v = findVariant(type, c.replace(findTypeWord(c), ''));
    const s = target();
    if (v && s) return push(`${TYPES[type].label} 변형 → ${TYPES[type].variants[v].label}`, () => { s.variant = v; });
  }

  // accent colour (layout theme)
  const hex = c.match(/#([0-9a-f]{6}|[0-9a-f]{3})\b/i);
  const th = ed.layout().theme;
  if (hex) return push(`포인트 컬러 → ${hex[0]}`, () => { th.accent = hex[0]; });
  if (/(색|컬러|민트|color)/i.test(c)) {
    if (/(진하|딥|어둡|짙)/.test(c)) return push('포인트 컬러 → 딥 민트 #0B7E83', () => { th.accent = '#0B7E83'; });
    if (/(밝|연하|파스텔|라이트)/.test(c)) return push('포인트 컬러 → 라이트 민트 #3FC6C2', () => { th.accent = '#3FC6C2'; });
    if (/(기본|원래|브랜드)/.test(c)) return push('포인트 컬러 → 브랜드 민트 #1AB1B1', () => { th.accent = '#1AB1B1'; });
  }

  // spacing
  if (/(여백|간격|패딩|spacing)/i.test(c)) {
    const up = /(넓|크게|늘|여유|more)/i.test(c), down = /(좁|줄|촘촘|타이트|less)/i.test(c);
    if (!up && !down) return;
    const all = /(전체|모든|전부|all)/.test(c) || (!type && !ed.selected());
    const list = all ? ed.sections() : [target()];
    return push(`${all ? '전체' : TYPES[list[0].type].label} 여백 ${up ? '넓게' : '좁게'}`, () => {
      if (all) th.density = Math.round(Math.min(1.5, Math.max(0.6, (th.density || 1) + (up ? 0.15 : -0.15))) * 100) / 100;
      else list.forEach((s) => { const i = SP.indexOf(s.props.spacing || 'm'); s.props.spacing = SP[Math.min(3, Math.max(0, i + (up ? 1 : -1)))]; });
    });
  }

  // typography / shape
  if (/(세리프|명조|serif)/i.test(c)) return push('제목 서체 → Noto Serif KR', () => { th.font = 'serif'; });
  if (/(고딕|볼드|굵게)/.test(c) && /(제목|서체|폰트|글씨|타이포)/.test(c)) return push('제목 서체 → Pretendard 볼드', () => { th.font = 'pretendard'; th.weight = 800; });
  if (/(얇게|가늘게|라이트)/.test(c) && /(제목|서체|폰트|글씨|타이포)/.test(c)) return push('제목 굵기 → 300', () => { th.weight = 300; });
  if (/(둥글게|라운드|rounded)/i.test(c)) return push('모서리 더 둥글게', () => { th.radius = Math.min(40, (th.radius || 20) + 8); });
  if (/(각지게|직각|샤프|sharp)/i.test(c)) return push('모서리 각지게', () => { th.radius = 0; });
}

function findTypeWord(text) {
  const t = text.toLowerCase();
  for (const [, words] of TYPE_WORDS) for (const w of words) if (t.includes(w.toLowerCase())) return w;
  return '';
}

export const AI_EXAMPLES = [
  '히어로 배경을 P4로 바꿔줘',
  '후기 섹션 추가',
  '포스터 섹션 맨 위로',
  '히어로를 스플릿으로',
  "히어로 제목을 '별이 되는 지름길'로",
  '전체 여백 넓게',
  '포인트 색 더 진하게',
  '모바일로 보기',
  '레이아웃 7 열어줘',
];
