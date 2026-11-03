/* ==========================================================================
   Layout editor — content adapter.
   Real data comes straight from the site (public/js/data/content.js, read-only).
   COPY holds the Korean copy the site's page scripts render (about.js,
   curriculum.js, audition.js, passers.js, i18n.js), so layouts use real text.
   Image paths are stored as site paths ("/img/…"); src() maps them for preview.
   ========================================================================== */
export {
  CONTACT, STATS, EVENTS, PERIODS, FINAL_PASSES, PROGRAM_PASSES, ALUMNI, PARTNERS, TEACHERS, ROLE_LABEL, REVIEWS, FESTIVAL_PACKAGES,
} from '../../public/js/data/content.js';

/** Site path ("/img/x.webp") → path the editor's static server can load. */
export const src = (p) => (!p ? '' : /^(https?:|data:)/.test(p) ? p : `/public${p.startsWith('/') ? '' : '/'}${p}`);

export const BG = {
  none: { label: '없음', file: '' },
  p1: { label: 'P1 픽셀 젬', file: 'pixel-1-gem.html' },
  p2: { label: 'P2 LED 스테이지', file: 'pixel-2-led-stage.html' },
  p3: { label: 'P3 복셀 수달', file: 'pixel-3-voxel-otter.html' },
  p4: { label: 'P4 LED + 3D 마이크', file: 'pixel-4-led-mic.html' },
};
export const bgUrl = (k) => (BG[k]?.file ? `/backgrounds/${BG[k].file}?embed` : '');

export const BRAND = { mint: '#1AB1B1', deep: '#0B7E83', pale: '#DDF3F2', light: '#9FDEDC', paper: '#F4FAFA', ink: '#0F2B2E' };

export const NAV = [['ABOUT', '/about'], ['CURRICULUM', '/curriculum'], ['AUDITION', '/audition'], ['COMMUNITY', '/community'], ['STORE', '/store']];

export const COPY = {
  tagline: '별이 되는 지름길, STARCORE',
  caption: 'K-POP Audition Academy · Since 2013',
  address: '서울 송파구 가락로 147, 송현빌딩 2층·5층',
  hours: ['월–금 13:00 – 21:30', '토 12:00 – 18:00', '일요일 · 공휴일 휴무'],
  consult: '상담 문의하기',
  livechat: '실시간 채팅 상담', // replaces "카카오톡 상담" across the site (websites-83 plan)
  home: {
    phTitle: '합격으로 증명합니다',
    phLead: '2014년 첫 무대부터 지금까지 — 스타코어 수강생들이 기획사 앞에서 증명해 온 오디션 합격의 기록입니다.',
    phCount: '누적 오디션 합격 건수',
    phSince: '2013 — 2026 · 연합오디션·내방오디션 합격 포함',
    final: '최종 합격 기획사',
    finalNote: '2022.01 – 2025.12 · 수강생 개인정보 보호를 위해 기획사명만 표기합니다.',
    alumni: '스타코어 출신 아티스트',
    more: '더 많은 합격자 확인하기',
    ctaTitle: '당신의 데뷔 로드맵,<br>지금 함께 설계해요',
    ctaLead: '실력 진단부터 목표 기획사 맞춤 커리큘럼까지, 1:1 오디션 컨설팅으로 시작합니다.',
  },
  about: {
    sub: '합격의 중심을 만드는 곳, STARCORE',
    lead: 'STARCORE는 온·오프라인 통합 시스템을 기반으로, 각 학생의 가능성을 전략적으로 설계하는 오디션 전문 아카데미입니다.',
    manifesto: '스타는 만들어지는 것이 아니라,<br><em>코어가 설계될 때</em> 완성됩니다.',
    manifestoSoft: '수업이 아니라 관리, 훈련이 아니라 설계.',
    sysTitle: '스타코어에서는 이렇게 교육합니다',
    sysLead: '어떻게 해야 K-POP 아이돌이 될 수 있을까? 오디션 합격의 이유는 스타코어만의 오디션 전문 양성 프로그램에 있습니다.',
    roadTitle: 'K-POP 아이돌 오디션은 “로드맵”이 필요합니다',
    roadLead: '무작정 도전하는 오디션이 아니라, 기획사 캐스팅까지 이어지는 6단계 시스템을 따라 움직입니다.',
    peopleTitle: '실력과 가능성을 완성시키는 전문가들',
    peopleLead: '단순히 수업을 진행하는 강사가 아니라, 오디션 합격을 책임지는 전문 트레이너입니다.',
    partnersTitle: '엔터테인먼트 파트너십',
    partnersLead: '내방오디션과 페스티벌을 통해 스타코어 수강생을 직접 만나는 국내 엔터테인먼트 제휴사입니다.',
    galleryTitle: '스타코어 아카데미 STORY',
    galleryLead: '수업, 내방오디션, 페스티벌, 업무협약까지 — 스타코어의 일상을 담았습니다.',
    locTitle: '스타코어 잠실점 오시는 길',
    subway: '석촌역(8·9호선) 4번 출구 → 가락로 방면 도보 약 10분 · 송현빌딩 2층',
  },
  system: [
    { t: '아이돌 카메라 트레이닝', q: '“우리는 춤만 가르치지 않습니다. 스타로 보이게 만듭니다.”', d: '학생을 촬영 → 모니터링 → 분석 → 교정하는 기획사식 카메라 트레이닝 수업입니다.', img: '/img/curriculum/training-02.webp' },
    { t: '비쥬얼 포커스 트레이닝', q: '“아이돌은 옷을 입는 것이 아니라, 이미지를 설계합니다.”', d: '스타일링 · 메이크업 전문가가 개인별 이미지를 설계합니다.', img: '/img/festival/makeup.webp' },
    { t: '내방오디션', q: '“학생이 찾아가는 오디션이 아니라, 기획사가 직접 방문합니다.”', d: '매달 6–8회 정기적으로 기획사 A&R·신인개발팀이 직접 방문해 평가하는 내방오디션 시스템을 운영합니다.', img: '/img/academy/ac03.webp' },
    { t: '공연형 연합오디션, 페스티벌', q: '“무대 위에서, 국내 60–70개 기획사가 직접 선발합니다.”', d: '3주 온라인 트레이닝과 오프라인 피드백 · 리허설 후 무대에 오릅니다.', img: '/img/festival/f23.webp' },
    { t: '스타코어 글로벌 캠프', q: '“짧은 기간, 무대 경쟁력과 캐스팅 기회를 동시에.”', d: '한국어 · 영어 · 일본어 · 중국어 과정으로 운영됩니다.', img: '/img/festival/g2025.webp' },
  ],
  roadmap: [
    ['등원 안내 및 상담', '실력 진단 및 개인 맞춤형 1:1 오디션 컨설팅 상담'],
    ['강사 / 수업 매칭', 'K-POP 기획사 트레이너와 함께하는 고퀄리티 수업 진행'],
    ['오디션 합격 분석', '지망생들의 문제점 보안 및 해결 솔루션 제안'],
    ['맞춤형 커리큘럼 설계', '합격 노하우 데이터를 바탕으로 1:1 맞춤형 커리큘럼 설계'],
    ['오디션 평가 및 관리', '오디션 프로그램을 통한 결과 분석과 개별 관리케어'],
    ['개인목표 달성', '연습일지를 통한 목표 분석 및 분기별 달성률 평가'],
  ],
  inhouseCompare: [['일반 오디션', '영상 보내고 → 연락 기다리지만 → 거의 답 없음'], ['스타코어 내방오디션', 'A&R 직접 방문 → 현장 평가 → 연습생·미팅·오디션 제안']],
  curriculum: {
    sub: '지망생 수준에 맞는 정확하고 체계적인 커리큘럼',
    lead: '오디션 · 입시 · 온라인 · 2차 오디션 — 목표와 상황에 맞는 클래스를 선택하세요. 모든 클래스는 1:1 상담 후 개인별 로드맵에 맞춰 시작합니다.',
    revTitle: '오직 스타코어는 합격으로 증명합니다',
    revLead: '스타코어의 트레이닝을 통해 성장한 수강생들의 최종 합격 후기입니다. (개인정보 보호를 위해 이름 비공개)',
    ctaTitle: '나에게 맞는 클래스, 상담으로 찾아보세요',
    ctaLead: '실력 진단과 함께 목표 기획사·입시 일정에 맞춘 개인별 로드맵을 제안해 드립니다.',
  },
  tracks: [
    { id: 'audition', no: '01', label: '오디션 클래스', title: '기획사 캐스팅까지 이어지는 ‘오디션 로드맵’', lead: '무작정 도전하는 오디션이 아니라, 기획사 캐스팅까지 이어지는 로드맵을 따라 움직이는 시스템. 단체 댄스·개인 보컬에 카메라·비쥬얼 트레이닝, 월말평가, 매달 내방오디션까지.', img: '/img/curriculum/training-01.webp', price: '월 48–60만원' },
    { id: 'entrance', no: '02', label: '입시 클래스', title: '입시는 ‘전략’, K-POP은 ‘시스템’입니다', lead: '실용음악과 / 실용무용과 / 연예과 / K-POP학과 — 입시와 K-POP을 하나의 로드맵으로 연결하는 진로형 입시 클래스.', img: '/img/curriculum/training-03.webp', price: '상담 후 안내' },
    { id: 'online', no: '03', label: '온라인 클래스', title: '언제 어디서나, 실전 중심 온라인 클래스', lead: '아이돌 출신 · 현직 K-POP 트레이너가 직접 지도. 연습 → 점검 → 개선 → 결과로 이어지도록 설계했습니다.', img: '/img/curriculum/feedback.webp', price: '월 5.9–26만원' },
    { id: 'second', no: '04', label: '2차 오디션 클래스', title: '1차는 붙는데, 왜 2차에서 계속 떨어질까?', lead: '카메라 앞에서의 시각적 언어와 태도를 정교하게 다듬는 3개월(12주) 실전형 과정입니다.', img: '/img/curriculum/training-04.webp', price: '12주 과정' },
  ],
  prices: [
    ['오디션 CLASS A', '주중반 · 표준', 56], ['오디션 CLASS B', '주중반 · 집중', 60], ['오디션 CLASS C', '주말반', 48],
    ['개인레슨', '댄스 or 보컬 1:1', 45], ['온라인 오디션 클래스', '1:1 레슨 · 주 1회 30분', 26], ['온라인 VOD 강의', '현직 안무가 레벨별 강의', 5.9],
  ],
  audition: {
    sub: '무대 위에서, 기획사가 직접 선발합니다',
    lead: '공연형 연합오디션 페스티벌, 매달 열리는 기획사 내방오디션, 글로벌 캠프까지 — 스타코어의 모든 오디션 일정을 시간순으로 확인하세요.',
    sched: '오디션 일정',
    inhouseTitle: '매달 6–8회, 기획사가 직접 찾아오는 내방오디션',
    inhouseLead: '기획사 A&R·신인개발팀이 직접 방문해 실력·이미지·가능성을 현장에서 평가하는 내방오디션 시스템을 운영합니다.',
    guideTitle: '페스티벌 참가 안내',
    guideLead: '오디션이 처음이어도 괜찮습니다. 3주 온라인 트레이닝, 오프라인 피드백·리허설 후 국내 최대 규모의 공연형 연합오디션 무대에 오릅니다. 매회 100건 이상의 캐스팅이 이루어집니다.',
    next: '28th 스타코어 페스티벌',
    nextDate: '2026년 11월',
    nextLead: '국내 60–70개 기획사가 현장에서 직접 선발하는 공연형 연합오디션. 3주 온라인 트레이닝과 오프라인 피드백 · 리허설 후 무대에 오릅니다.',
    campTitle: 'STARCORE GLOBAL CAMP',
    campLead: 'K-POP 기획사 캐스팅 기회와 현직 K-POP 안무가 트레이닝으로, 짧은 기간 실력과 무대 경쟁력을 끌어올리는 글로벌 트레이닝 프로그램입니다.',
    postersTitle: '역대 페스티벌 포스터',
    faqTitle: '자주 묻는 질문',
  },
  faq: [
    ['오디션 경험이 없어도 참여할 수 있나요?', '네. 페스티벌은 3주 온라인 트레이닝과 1주 오프라인 피드백 · 리허설을 거쳐 무대에 오르기 때문에 처음이어도 충분히 준비할 수 있어요.'],
    ['어떤 기획사가 참석하나요?', '매회 국내 60–70개 기획사의 A&R · 신인개발팀이 참석합니다. 라인업은 페스티벌 1주 전 참가자에게 먼저 공지됩니다.'],
    ['지방이나 해외에 살아도 참여 가능한가요?', '온라인 트레이닝은 어디서나 가능합니다. 오프라인 피드백과 공연 당일에는 스타코어 잠실점 방문이 필요해요.'],
    ['합격하면 어떻게 진행되나요?', '현장 캐스팅 또는 미팅 제안을 받으면, 이후 2차 오디션은 본인이 직접 기획사에 방문해 진행합니다. 스타코어가 준비 과정을 함께 관리해 드려요.'],
  ],
  passers: {
    sub: '합격을 설계하는 구조',
    lead: '스타코어의 차별화된 시스템이 만들어낸 합격 기록입니다. 수강생 개인정보 보호를 위해 이름은 공개하지 않고 기획사 · 프로그램명만 표기합니다.',
    periodTitle: '기간별 누적 합격',
    wallTitle: '최종 합격',
    wallLead: '2022.01 – 2025.12 스타코어 수강생 최종 합격 기획사 및 방송 오디션 프로그램',
    alumniLead: '스타코어에서 꿈을 키워 무대에 선 아티스트들입니다.',
    revTitle: '최종 합격 후기',
    ctaTitle: '다음 합격자는 당신입니다',
    ctaLead: '실력 진단과 1:1 오디션 컨설팅으로 합격 로드맵을 시작하세요.',
  },
  community: { lead: '공지사항부터 연습일지, 1:1 피드백, 수강 후기까지 — 스타코어 수강생들의 성장 기록이 모이는 곳입니다.' },
  store: { lead: '클래스 등록, 페스티벌 참가, 글로벌 캠프, 온라인 강의를 한 곳에서 신청하고 결제하세요.' },
};

export const PAGES = {
  about: { title: 'ABOUT', eyebrow: 'About STARCORE', sub: COPY.about.sub, lead: COPY.about.lead, img: '/img/academy/directors.webp' },
  curriculum: { title: 'CURRICULUM', eyebrow: 'Curriculum', sub: COPY.curriculum.sub, lead: COPY.curriculum.lead, img: '/img/curriculum/training-01.webp' },
  audition: { title: 'AUDITION', eyebrow: 'Audition', sub: COPY.audition.sub, lead: COPY.audition.lead, img: '/img/festival/f23.webp' },
  passers: { title: 'PASSERS', eyebrow: 'Results', sub: COPY.passers.sub, lead: COPY.passers.lead, img: '/img/festival/backstage.webp' },
};
