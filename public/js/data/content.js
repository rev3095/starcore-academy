/* ==========================================================================
   STARCORE — site content (re-organised from starcore.team)
   Localised fields: { ko, en, ja, zh }  — zh = Traditional Chinese.
   Personal data policy: student names are never stored here. Pass records
   keep only agency / programme names; reviews keep the source's own masking.
   ========================================================================== */

export const CONTACT = {
  phone: '02-2038-0081',
  tel: 'tel:0220380081',
  instagram: 'https://www.instagram.com/starcore__2013/',
  youtube: 'https://www.youtube.com/@starcore_',
  camp: 'https://starcorecamp.com/',
  mapQuery: '서울 송파구 가락로 147 송현빌딩',
};

export const STATS = { totalPasses: 27864, agencies: '60–70', inhouse: '6–8', since: 2013 };

/* ------------------------------------------------------------------ events
   type: festival | global | summer | camp | founded
   photo → /img/festival/{photo}.webp ; poster → /img/festival/posters/{poster}.webp */
export const EVENTS = [
  { id: 'c2701', type: 'camp', date: '2027-01-27', end: '2027-02-01', status: 'open', photo: 'c2701', camp: true, label: '2027 GLOBAL CAMP · WINTER' },
  { id: 'f28', type: 'festival', n: 28, date: '2026-11', status: 'open', photo: 'soon' },
  { id: 'c2607', type: 'camp', date: '2026-07-08', end: '2026-07-13', status: 'closed', photo: 'c2701', camp: true, label: '2026 GLOBAL CAMP · SUMMER' },
  { id: 'f25', type: 'festival', n: 25, date: '2026-06', dateLabel: { ko: '2026 상반기', en: 'H1 2026', ja: '2026年上半期', zh: '2026 上半年' }, status: 'closed', photo: 'f24' },
  { id: 'c2601', type: 'camp', date: '2026-01', status: 'closed', photo: 'c2601', camp: true, label: '2026 GLOBAL CAMP · WINTER' },
  { id: 'f24', type: 'festival', n: 24, date: '2026-01-27', status: 'closed', photo: 'f24', poster: 'p24' },
  { id: 'f23', type: 'festival', n: 23, date: '2025-11-09', status: 'closed', photo: 'f23', poster: 'p23' },
  { id: 'g2025', type: 'global', date: '2025-08-17', status: 'closed', photo: 'g2025', poster: 'pg25' },
  { id: 'c2507', type: 'camp', date: '2025-07-13', end: '2025-07-18', status: 'closed', photo: 'c2507', camp: true, poster: 'p22', label: '2025 GLOBAL CAMP · SUMMER' },
  { id: 'f22', type: 'festival', n: 22, date: '2025-07-17', status: 'closed', photo: 'f22' },
  { id: 'c2502', type: 'camp', date: '2025-02-03', end: '2025-02-08', status: 'closed', photo: 'c2502', camp: true, label: '2025 GLOBAL CAMP · WINTER' },
  { id: 'f21', type: 'festival', n: 21, date: '2025-02-07', status: 'closed', photo: 'f21', poster: 'p21' },
  { id: 'f20', type: 'festival', n: 20, date: '2024-11-10', status: 'closed', photo: 'f20' },
  { id: 's2024', type: 'summer', date: '2024-08-16', status: 'closed', photo: 's2024' },
  { id: 'g2024', type: 'global', date: '2024-07-19', status: 'closed', photo: 'g2024' },
  { id: 'c2407', type: 'camp', date: '2024-07-15', end: '2024-07-20', status: 'closed', photo: 'c2407', camp: true, label: '2024 GLOBAL FESTIVAL CAMP · SEOUL' },
  { id: 'f19', type: 'festival', n: 19, date: '2024-06-09', status: 'closed', photo: 'f19', note: { ko: '글로벌 페스티벌 동시 개최', en: 'Held with the Global Festival', ja: 'グローバルフェスと同時開催', zh: '與全球音樂節同時舉辦' } },
  { id: 'f18', type: 'festival', n: 18, date: '2024-02-21', status: 'closed', photo: 'f18' },
  { id: 'f17', type: 'festival', n: 17, date: '2023-11-12', status: 'closed', photo: 'f17' },
  { id: 'g2023', type: 'global', date: '2023-08-12', status: 'closed', photo: 'g2023' },
  { id: 'f16', type: 'festival', n: 16, date: '2023-07-01', status: 'closed', photo: 'f16' },
  { id: 'f15', type: 'festival', n: 15, date: '2023-02-12', status: 'closed', photo: 'f15' },
  { id: 'f14', type: 'festival', n: 14, date: '2022-11-13', status: 'closed', photo: 'f14' },
  { id: 'f13', type: 'festival', n: 13, date: '2022-08-13', status: 'closed', photo: 'f13' },
  { id: 'f12', type: 'festival', n: 12, date: '2022-06-05', status: 'closed', photo: 'f12', poster: 'p12' },
  { id: 'f10', type: 'festival', n: 10, date: '2022-01-20', status: 'closed', photo: 'f10', poster: 'p10' },
  { id: 'f09', type: 'festival', n: 9, date: '2019-08-14', status: 'closed', photo: 'f09' },
  { id: 'f08', type: 'festival', n: 8, date: '2019-02-13', status: 'closed', photo: 'f08', poster: 'p08' },
  { id: 'f07', type: 'festival', n: 7, date: '2018-08-16', status: 'closed', photo: 'f07', poster: 'p07' },
  { id: 'f06', type: 'festival', n: 6, date: '2018-02-22', status: 'closed', photo: 'f06', poster: 'p06' },
  { id: 'f05', type: 'festival', n: 5, date: '2017-08-17', status: 'closed', photo: 'f05', poster: 'p05' },
  { id: 'f04', type: 'festival', n: 4, date: '2017-02-16', status: 'closed', photo: 'f04', poster: 'p04' },
  { id: 'f03', type: 'festival', n: 3, date: '2016-08-16', status: 'closed', photo: 'f03', poster: 'p03' },
  { id: 'f02', type: 'festival', n: 2, date: '2016-02-25', status: 'closed', photo: 'f02', poster: 'p02' },
  { id: 'f01', type: 'festival', n: 1, date: '2014-10-25', status: 'closed', photo: 'f01', poster: 'p01' },
  { id: 'since', type: 'founded', date: '2013', status: 'closed' },
];

/* cumulative passes per period (source: festival pages "누적 합격자 건수") */
export const PERIODS = [
  { range: '2025 — 2026', from: 2025, to: 2026, count: 3871 },
  { range: '2023 — 2024', from: 2023, to: 2024, count: 8714 },
  { range: '2013 — 2022', from: 2013, to: 2022, count: 15279 },
];

/* ------------------------------------------------------------------ final passes
   2022.01 – 2025.12 final-round passes of STARCORE trainees (agency / programme only). */
export const FINAL_PASSES = [
  ['SM엔터테인먼트', 'SM Entertainment', 1], ['YG엔터테인먼트', 'YG Entertainment', 2], ['JYP엔터테인먼트', 'JYP Entertainment', 2],
  ['스타쉽엔터테인먼트', 'Starship Entertainment', 2], ['어도어', 'ADOR', 1], ['쏘스뮤직', 'SOURCE MUSIC', 1], ['카카오엔터테인먼트', 'Kakao Entertainment', 1],
  ['CJ ENM', 'CJ ENM', 1], ['큐브엔터테인먼트', 'CUBE Entertainment', 1], ['FNC엔터테인먼트', 'FNC Entertainment', 1], ['울림엔터테인먼트', 'Woollim Entertainment', 1],
  ['판타지오', 'Fantagio', 2], ['WM엔터테인먼트', 'WM Entertainment', 2], ['위에화엔터테인먼트', 'Yuehua Entertainment', 2], ['미스틱스토리', 'Mystic Story', 1],
  ['KQ엔터테인먼트', 'KQ Entertainment', 2], ['웨이크원', 'WAKEONE', 2], ['MNH엔터테인먼트', 'MNH Entertainment', 4], ['폴라리스엔터테인먼트', 'Polaris Entertainment', 4],
  ['RBW', 'RBW', 1], ['브랜뉴뮤직', 'Brand New Music', 1], ['DSP미디어', 'DSP Media', 1], ['블록베리크리에이티브', 'Blockberry Creative', 3],
  ['브레이브엔터테인먼트', 'Brave Entertainment', 2], ['그랜드라인엔터테인먼트', 'Grandline Entertainment', 2], ['이든엔터테인먼트', 'EDEN Entertainment', 2],
  ['withHC', 'withHC', 3], ['FENT', 'FENT', 3], ['소울샵엔터테인먼트', 'Soulshop Entertainment', 2], ['비스킷엔터테인먼트', 'Biscuit Entertainment', 1],
  ['NCH엔터테인먼트', 'n.CH Entertainment', 1], ['FAVE엔터테인먼트', 'FAVE Entertainment', 1], ['GNI엔터테인먼트', 'GNI Entertainment', 1],
  ['엔터테인먼트 컵', 'Entertainment CUP', 1], ['가우글로벌에이전시', 'GAU Global Agency', 1], ['딥스튜디오', 'DEEP STUDIO', 1], ['올라트엔터테인먼트', 'ALLART Entertainment', 2],
  ['AMX엔터테인먼트', 'AMX Entertainment', 1], ['앤유엔터테인먼트', 'ANDYOU Entertainment', 1], ['초코엔터테인먼트', 'Choco Entertainment', 2],
  ['라이브웍스컴퍼니', 'Liveworks Company', 1], ['JSL컴퍼니', 'JSL Company', 1], ['해피페이스엔터테인먼트', 'Happy Face Entertainment', 1],
  ['A큐브엔터테인먼트', 'A Cube Entertainment', 1], ['마루기획', 'Maroo Entertainment', 1], ['예당엔터테인먼트', 'Yedang Entertainment', 1],
  ['조은엔터테인먼트', 'Joeun Entertainment', 1], ['BG엔터테인먼트', 'BG Entertainment', 1], ['KITHE WHALE', 'KITHE WHALE', 1], ['키위미디어그룹', 'Kiwi Media Group', 1],
  ['플랜에이엔터테인먼트', 'Plan A Entertainment', 1], ['A스토리엔터테인먼트', 'A Story Entertainment', 1], ['크레빅엔터테인먼트', 'Crebig Entertainment', 1],
  ['글렘미디어', 'Glam Media', 1], ['VINE엔터테인먼트', 'VINE Entertainment', 1], ['AQ엔터테인먼트', 'AQ Entertainment', 1],
  ['야마앤핫칙스', 'Yama & Hotchicks', 1], ['제이플로엔터테인먼트', 'J-FLO Entertainment', 1],
].map(([ko, en, n]) => ({ type: 'agency', name: { ko, en, ja: en, zh: en }, n }));

export const PROGRAM_PASSES = [
  ['걸스플래닛 999', "Girls Planet 999"], ['프로듀스 101', 'Produce 101'], ['아이돌학교', 'Idol School'], ['소년24', 'Boys24'],
].map(([ko, en]) => ({ type: 'program', name: { ko, en, ja: en, zh: en }, n: 1 }));

/* ------------------------------------------------------------------ alumni (public artists) */
export const ALUMNI = [
  ['CHOI HYUN WOOK', 'ACTOR'], ['INA', 'BADVILLAIN'], ['JEON WOONG', 'AB6IX'], ['KO MING CHIEH', 'BOYS II PLANET'],
  ['JANG TAE YOON', 'BOYS II PLANET'], ['EUN BI', 'TRACER'], ['YE YOUNG', 'GIRLS PLANET 999'], ['DO HEE', 'CIGNATURE'],
  ['BELLA', 'ELRIS'], ['JI EUN', 'PURPLE KISS'], ['CHANG KYOO', 'UNVS'], ['YU JEONG', 'ONLY ONEOF'], ['SOHEE', 'ELRIS'],
  ['YONG GEUN', 'D1CE'], ['KEVIN', 'OMEGA X'], ['HALU', 'HO1IDAY'], ['RIE', 'ONLY ONEOF'], ['DO JIN', 'ENOi'],
  ['JIN YUONG', 'D1CE'], ['HYE SUNG', 'ELRIS'], ['ZEN', 'OMEGA X'],
].map(([name, group], i) => ({ id: `a${String(i + 1).padStart(2, '0')}`, name, group }));

/* ------------------------------------------------------------------ partners (logo files /img/partners/pNN.png) */
export const PARTNERS = ['YG Entertainment', 'JYP Entertainment', 'THEBLACKLABEL', 'BIGHIT MUSIC', 'PLEDIS Entertainment', 'SOURCE MUSIC', 'KQ Entertainment',
  'Fantagio', 'ADOR', 'KOZ Entertainment', 'BE:LIFT LAB', 'WAKEONE', 'CUBE Entertainment', 'TOP Media', 'MNH Entertainment', 'S2 Entertainment',
  'FNC Entertainment', 'Hi-Hat Entertainment', 'HIGH UP Entertainment', 'BRANDNEW MUSIC', 'P NATION', 'Leanbranding', 'ATRP', 'ANDYOU Entertainment',
  'DN Entertainment', 'n.CH Entertainment', 'TR Entertainment', 'ATTRAKT', 'INKODE', 'IST Entertainment', 'MORE VISION', 'CTD E&M',
  'EDEN Entertainment', 'MZMC', 'PARASHINE', 'MODHAUS', 'WM Entertainment', 'OUI Entertainment', 'GOLD DUST']
  .map((name, i) => ({ id: `p${String(i + 1).padStart(2, '0')}`, name }));

/* ------------------------------------------------------------------ teachers
   img → /img/teachers/tNN.webp ; role: lead | vocal | dance | style
   Academic background lines from the source cards are intentionally omitted. */
const T = (img, ko, en, role, title, career, careerEn) => ({ img, name: { ko, en, ja: en, zh: en }, role, title, career, careerEn });
export const TEACHERS = [
  T('t01', '이미영', 'Lee Mi-young', 'lead', 'director', ['前 SM엔터테인먼트 외 다수 기획사 보컬 트레이너', '前 열린사이버대학교 전임교수', '現 스타코어 아카데미 원장', '現 케이팝문화컨텐츠협회장'], ['Former vocal trainer for SM Entertainment and other agencies', 'Former full-time professor, Open Cyber University', 'Director, STARCORE Academy', 'Chair, K-POP Culture Content Association']),
  T('t02', '이지수', 'Lee Ji-su', 'lead', 'chief', ['前 MTV 공동 주관 글로벌 K-POP 오디션 프로젝트 기획·운영', '前 홍콩 VIU TV 킹메이커스 시즌6 트레이닝 총괄', '現 스타코어 아카데미 실장 · D 기획사 비쥬얼 디렉터', '400명 이상 오디션 합격자 배출'], ['Planned & ran a global K-POP audition project co-hosted with MTV', 'Head of training, VIU TV (HK) “King Maker” S6', 'Chief manager, STARCORE · Visual director at agency D', '400+ audition passes produced']),
  T('t03', '이윤정', 'Lee Yun-jung', 'lead', 'manager', ['前 홍콩 VIU TV 킹메이커스 시즌6 아티스트 마인드셋·팀워크 관리', '現 스타코어 플랫폼 개발 총괄', '現 K-POP 오디션 디렉터 및 입시전문가', '150명+ 합격자 · 예고·예대 입시 합격률 95%'], ['Artist mindset & teamwork coach, VIU TV “King Maker” S6', 'Head of STARCORE platform development', 'K-POP audition director & admissions specialist', '150+ passes · 95% arts-school admission rate']),
  T('t04', '이경현', 'Lee Kyung-hyun', 'vocal', 'vocal', ['前 슈퍼스타K5 TOP7', '前 CJ·해피페이스·TS·DSP 아티스트 보컬 트레이너', '現 H 기획사 아티스트 프로듀서'], ['Superstar K5 Top 7', 'Vocal trainer for CJ, Happy Face, TS, DSP artists', 'Artist producer at agency H']),
  T('t05', 'DIDI', 'DIDI', 'vocal', 'vocal', ['前 엠카운트다운·뮤직뱅크·쇼챔피언 등 방송 활동', '데뷔 앨범 〈LIBRE〉 발매', '現 위너존 엔터테인먼트 뉴엘 멤버'], ['Music-show appearances: M Countdown, Music Bank, Show Champion', 'Debut album “LIBRE”', 'Member of NEWEL (Winnerzone Ent.)']),
  T('t06', '조수혜', 'Jo Su-hye', 'vocal', 'vocal', ['前 메이저나인 엔터테인먼트 연습생', '前 킹메이커 시즌6 보컬 트레이너', '스타쉽·MNH·더블랙레이블·YG·울림 합격생 배출'], ['Former trainee, Major Nine Entertainment', 'Vocal trainer, “King Maker” S6', 'Students passed at Starship, MNH, THEBLACKLABEL, YG, Woollim']),
  T('t07', '디란', 'Diran', 'vocal', 'vocal', ['前 FNC 엔터테인먼트 연습생', '13th Singapore International Music Competition 금상', '現 E 기획사 관리생 보컬 트레이너'], ['Former trainee, FNC Entertainment', 'Gold prize, 13th Singapore Int’l Music Competition', 'Vocal trainer for agency E trainees']),
  T('t08', '이다희', 'Lee Da-hee', 'vocal', 'vocal', ['미스틱·스타쉽·빅플래닛메이드·울림 오디션 합격자 배출', '호원대·남서울대·국제대 K-POP학과 입시 합격생 배출', '現 S사 관리생 보컬 트레이너'], ['Students passed at Mystic, Starship, Big Planet Made, Woollim', 'K-POP department admissions (Howon, Namseoul, Kookje)', 'Vocal trainer for agency S trainees']),
  T('t09', '김규희', 'Kim Gyu-hee', 'vocal', 'vocal', ['2024 가요대제전 출연', '이승철·잔나비·아이유·온유 콘서트 코러스', '탑라이너 활동 및 가이드 녹음 다수'], ['Performer, 2024 MBC Gayo Daejejeon', 'Concert chorus for Lee Seung-chul, JANNABI, IU, ONEW', 'Topliner & guide-vocal recordings']),
  T('t10', '주찬미', 'Joo Chan-mi', 'vocal', 'vocal', ['뮤지컬 〈코리안웨이〉 출연', '배드빌런·우주소녀·트리플에스 등 가이드 보컬', 'SM·플레디스·위에화·S2 합격자 배출'], ['Cast, musical “Korean Way”', 'Guide vocals for BADVILLAIN, WJSN, tripleS', 'Students passed at SM, PLEDIS, Yuehua, S2']),
  T('t11', '박민성', 'Park Min-sung', 'vocal', 'vocal', ['펜타곤·디원스·몬스터엑스 등 가이드 참여', '호흡 & 발성 전문 트레이너', '쏘스뮤직·하이업·빅플래닛메이드·KQ 합격자 배출'], ['Guide vocals for PENTAGON, D1CE, MONSTA X', 'Breathing & vocalisation specialist', 'Students passed at SOURCE MUSIC, HIGH UP, Big Planet Made, KQ']),
  T('t12', '박진희', 'Park Jin-hee', 'vocal', 'vocal', ['Mnet 〈TO BE WORLD KLASS〉 보컬 디렉터', 'Mnet 〈슈퍼스타K 차이나〉 TOP11 트레이닝', 'YG·웨이크원·위에화·플레디스 합격자 배출'], ['Vocal director, Mnet “TO BE WORLD KLASS”', 'Trained Top 11, “Superstar K China”', 'Students passed at YG, WAKEONE, Yuehua, PLEDIS']),
  T('t13', '박성진', 'Park Sung-jin', 'vocal', 'vocal', ['現 SM 엔터테인먼트 보컬 발성 트레이너', '박정현·성시경·나윤권 등 공연·방송 코러스 세션', 'SM·쏘스뮤직·MNH·어뮤즈·TOP미디어 합격자 배출'], ['Vocal trainer, SM Entertainment', 'Chorus session for Lena Park, Sung Si-kyung and more', 'Students passed at SM, SOURCE MUSIC, MNH, AMUSE, TOP Media']),
  T('t14', '심다정', 'Sim Da-jung', 'vocal', 'vocal', ['現 SM 엔터테인먼트 보컬 발성 트레이너', '박정현·성시경·Fly to the sky 공연·방송 코러스 세션', 'SM·쏘스뮤직·MNH·어뮤즈·TOP미디어 합격자 배출'], ['Vocal trainer, SM Entertainment', 'Chorus session for Lena Park, Fly to the Sky and more', 'Students passed at SM, SOURCE MUSIC, MNH, AMUSE, TOP Media']),
  T('t15', '릴로이', 'Leroy', 'vocal', 'vocal', ['박진영 〈나쁜 남자〉 전국투어 콘서트 세션', 'Fly to the sky 콘서트·일본투어 세션', '미스틱스토리·FNC·IST 합격자 배출'], ['Session, J.Y. Park “Bad Man” national tour', 'Session, Fly to the Sky concerts & Japan tour', 'Students passed at Mystic Story, FNC, IST']),
  T('t16', '서지은', 'Seo Ji-eun', 'style', 'stylist', ['트와이스·있지·에이핑크·강다니엘·NiziU 등 아이돌 스타일링', '혜리·한소희·정채연 등 배우 스타일링', '現 스타코어 글로벌 스타일리스트 전담'], ['Styling for TWICE, ITZY, Apink, KANGDANIEL, NiziU', 'Styling for actors Hyeri, Han So-hee, Jung Chae-yeon', 'Lead global stylist, STARCORE']),
  T('t17', '전윤미', 'Jeon Yun-mi', 'style', 'makeup', ['KBS 뮤직뱅크 아이돌 메이크업', 'MBC 〈아육대〉 아티스트 메이크업 담당', '現 스타코어 글로벌 메이크업 전담'], ['Idol make-up, KBS Music Bank', 'Artist make-up, MBC “Idol Star Athletics Championships”', 'Lead global make-up artist, STARCORE']),
  T('t18', '호반', 'HOBAN', 'dance', 'dance', ['올아워즈 메인 안무가', '이든 엔터테인먼트 퍼포먼스 디렉터', '징기독스 크루 대표 · 힙합 코레오 대표강사'], ['Main choreographer, ALL(H)OURS', 'Performance director, EDEN Entertainment', 'Leader of Jinggidogs crew · Hip-hop choreo lead']),
  T('t19', '영신', 'YOUNGSHIN', 'dance', 'dance', ['스트레이키즈 전속 안무가·댄서 (콘서트·MV)', '스트레이키즈 현진 솔로 MV 참여', '위에화 엔터테인먼트 안무가 · K-POP 코레오 대표강사'], ['Choreographer & dancer for Stray Kids (tours, MVs)', 'Stray Kids Hyunjin solo MV', 'Choreographer, Yuehua Ent. · K-POP choreo lead']),
  T('t20', '다솜', 'DASOM', 'dance', 'dance', ['2NE1 공민지 전속 댄서', '트와이스·여자친구 안무 참여', 'ITZY 예지 〈air〉 MV · K-POP 대표강사'], ['Dancer for 2NE1 Minzy', 'Choreography for TWICE, GFRIEND', 'ITZY Yeji “air” MV · K-POP lead']),
  T('t21', 'NAZUMI', 'NAZUMI', 'dance', 'dance', ['2026 BTS 전속 댄서 · 글로벌 투어', '2NE1 공민지 전속 댄서', 'BTS 지민 〈Set Me Free Pt.2〉 참여'], ['BTS dancer, 2026 world tour', 'Dancer for 2NE1 Minzy', 'BTS Jimin “Set Me Free Pt.2”']),
  T('t22', 'EVAN CHUN', 'EVAN CHUN', 'dance', 'dance', ['스트레이키즈 백업댄서 · 글로벌 투어', '더보이즈 백업댄서 · &TEAM 가요대제전', 'NCT DREAM MV 댄서'], ['Backup dancer & world tour, Stray Kids', 'THE BOYZ backup · &TEAM year-end show', 'NCT DREAM MV dancer']),
  T('t23', 'THANKIM', 'THANKIM', 'dance', 'dance', ['제니 〈like JENNIE〉 MV 댄서', 'TXT 글로벌 투어 댄서 및 안무가', '투어스·올아워즈 백업 댄서'], ['JENNIE “like JENNIE” MV dancer', 'TXT world-tour dancer & choreographer', 'Backup dancer for TWS, ALL(H)OURS']),
  T('t24', '종욱', 'JONGWOOK', 'dance', 'dance', ['BTS 지민 〈Set Me Free Pt.2〉', 'NCT127 〈영웅〉 〈삐그덕〉', '스맨파 메가크루 엠비셔스 댄서'], ['BTS Jimin “Set Me Free Pt.2”', 'NCT 127 “Kick It”, “Walk”', 'Mega-crew dancer, Street Man Fighter (AMBITIOUS)']),
  T('t25', '지민', 'JIMIN', 'dance', 'dance', ['MLB 월드투어 서울 시리즈 (여자)아이들 오프닝 무대', '(여자)아이들·에스파 MV 백업댄서', '걸리쉬 코레오 강사'], ['(G)I-DLE opening stage, MLB Seoul Series', 'MV backup for (G)I-DLE and aespa', 'Girlish choreo instructor']),
  T('t26', 'BELLA', 'BELLA', 'dance', 'dance', ['JYP 공채오디션 10기 출신', '뉴진스·CL·제시·로꼬&화사 퍼포먼스 팀', '힐 코레오 대표강사'], ['JYP open audition, 10th class', 'Performance team for NewJeans, CL, Jessi, Loco & Hwasa', 'Heel choreo lead']),
  T('t27', 'YELLOW.D', 'YELLOW.D', 'dance', 'dance', ['박재범 크루 MVP 멤버', '백석예술대학교 교수', '원엔온 퍼포먼스 디렉터 · 힙합 대표강사'], ['MVP crew member (Jay Park)', 'Professor, Baekseok Arts University', 'Performance director, ONE N ON · Hip-hop lead']),
  T('t28', '성민', 'SUNGMIN', 'dance', 'dance', ['롱샷 〈Moonwalkin〉 안무 제작', 'NCT 정우 〈SUGAR〉 안무·트레이닝', 'NCT DREAM 안무 제작 · K-POP 코레오 강사'], ['Choreography, LNGSHOT “Moonwalkin”', 'Choreography & training, NCT Jungwoo “SUGAR”', 'NCT DREAM choreography · K-POP choreo']),
  T('t29', 'MILLERZ', 'MILLERZ', 'dance', 'dance', ['HHI WORLD FINAL 우승 (한국 국가대표)', '가수 문시온·네스티네스티 안무가', '팝핀 강사'], ['HHI World Final champion (Team Korea)', 'Choreographer for Moon Sion, NESTY NESTY', 'Popping instructor']),
  T('t30', 'DASH', 'DASH', 'dance', 'dance', ['온유·츄·빌리·갓세븐 백업 댄서', '퀸덤2 우주소녀 백업댄서', 'Kep1er·프로미스나인·TXT 시안댄서'], ['Backup for ONEW, CHUU, Billlie, GOT7', 'WJSN backup, “Queendom 2”', 'Draft dancer for Kep1er, fromis_9, TXT']),
  T('t31', 'EVAN', 'EVAN', 'dance', 'dance', ['SM 아티스트 퍼포먼스 디렉터', 'NCT DREAM 〈고래〉 메인댄서', '영지·원어스 백업댄서'], ['Performance director for SM artists', 'Main dancer, NCT DREAM “Dive Into You”', 'Backup for YOUNG POSSE·ONEUS']),
  T('t32', 'VERRI', 'VERRI', 'dance', 'dance', ['스우파 〈코카앤버터〉 메가크루', '코카앤버터 〈ME DEH YAH〉 MV 메인댄서', '걸스힙합 강사'], ['Mega-crew, Street Woman Fighter (CocaNButter)', 'Main dancer, CocaNButter “ME DEH YAH” MV', 'Girls hip-hop instructor']),
  T('t33', 'MOVE ME', 'MOVE ME', 'dance', 'dance', ['前 라치카 팀 멤버', '솔라 〈뱉어〉 안무팀', '왁킹 대표강사'], ['Former member of LACHICA', 'Dance team, Solar “Spit It Out”', 'Waacking lead']),
  T('t34', 'WHALE', 'WHALE', 'dance', 'dance', ['스맨파 엠비셔스 팀 · BTS 〈ON〉 안무팀', '비투비 〈킹덤〉 팀댄서', '대만 브레이크포인츠 1위 · 브레이킹 대표강사'], ['AMBITIOUS (Street Man Fighter) · BTS “ON” dance team', 'BTOB “Kingdom” team dancer', '1st, Breakpoints Taiwan · Breaking lead']),
  T('t35', 'BLEU', 'BLEU', 'dance', 'dance', ['두바이 댄스 스튜디오 전속 강사', 'DNA 엔터테인먼트 퍼포먼스 디렉터', '프로미스나인 백업댄서 · 걸스힙합 코레오'], ['Resident instructor, Dubai dance studio', 'Performance director, DNA Entertainment', 'fromis_9 backup · Girls hip-hop choreo']),
  T('t36', 'WYLE', 'WYLE', 'dance', 'dance', ['K·LINK 페스티벌 샤이니 민호 백업댄서', '골든걸스·에이티즈·BIBI 백업댄서', 'K-POP 코레오 강사'], ['SHINee Minho backup, K·LINK Festival', 'Backup for Golden Girls, ATEEZ, BIBI', 'K-POP choreo instructor']),
  T('t37', 'HWARYEO', 'HWARYEO', 'dance', 'dance', ['슈퍼주니어 성민 댄서', '퍼플키스·트와이스 MV 참여', '에스파 〈Black Mamba〉 시안 · 왁킹 코레오'], ['Dancer for Super Junior Sungmin', 'MVs for PURPLE KISS, TWICE', 'aespa “Black Mamba” draft · Waacking choreo']),
  T('t38', '지희', 'JIHEE', 'dance', 'dance', ['MLB 월드투어 서울 시리즈 (여자)아이들 오프닝 무대', '(여자)아이들·에스파 MV 백업댄서', '걸리쉬 코레오 강사'], ['(G)I-DLE opening stage, MLB Seoul Series', 'MV backup for (G)I-DLE and aespa', 'Girlish choreo instructor']),
  T('t39', '세나', 'SENA', 'dance', 'dance', ['스테이씨 〈테디베어〉 백업 댄서', '프로미스나인 〈DM〉 MV', '브레이브걸스 〈치맛바람〉 MV · K-POP 강사'], ['STAYC “Teddy Bear” backup', 'fromis_9 “DM” MV', 'Brave Girls “Chi Mat Ba Ram” MV · K-POP instructor']),
];

export const ROLE_LABEL = {
  director: { ko: '원장', en: 'Director', ja: '院長', zh: '院長' },
  chief: { ko: '실장', en: 'Chief Manager', ja: '室長', zh: '室長' },
  manager: { ko: '매니저', en: 'Manager', ja: 'マネージャー', zh: '經理' },
  vocal: { ko: '보컬 트레이너', en: 'Vocal Trainer', ja: 'ボーカルトレーナー', zh: '聲樂導師' },
  dance: { ko: '댄스 트레이너', en: 'Dance Trainer', ja: 'ダンストレーナー', zh: '舞蹈導師' },
  stylist: { ko: '스타일리스트', en: 'Stylist', ja: 'スタイリスト', zh: '造型師' },
  makeup: { ko: '메이크업 아티스트', en: 'Make-up Artist', ja: 'メイクアップアーティスト', zh: '彩妝師' },
};

/* ------------------------------------------------------------------ reviews
   Final-pass testimonials. The source already masks names ("김00"); we drop them entirely. */
export const REVIEWS = [
  ['SM', '다른 곳에선 관리를 세밀히 안 해주고 돌리기만 해서 실력 향상이 잘 안 됐는데, 스타코어에선 한 명 한 명 세밀히 체크해 주시고 맞춤형으로 코칭해 주셔서 빠르게 성장하고 있어요. 1년간 죽어라 했는데 한 군데도 합격 못 했었는데, 페스티벌 참여 후 코칭받고 스타일 하나 바꿨는데 바로 합격! 너무 감격이에요.'],
  ['미스틱', '실장님 덕분에 실력도 스타일도 엄청 늘었어요! 보컬 선생님, 안무 만들어주신 선생님 감사해요. 스타코어에서 페스티벌로 단기간에 들어가게 되어 꿈만 같아요. 열심히 할게요!'],
  ['판타지오', '짧은 시간 준비하고 무대를 선다고 해서 가능할까 고민 많이 했어요. 팀 미션도 온라인으로 티칭해 주시고, 오프라인으로 팀원을 처음 만났지만 각자 연습을 잘해 와서 정말 멋진 경험을 만들었습니다. 회사에서 좋은 결과를 받게 되어 감사합니다!'],
  ['WM', '춤을 추면서 항상 제게 부족한 점을 정확히 짚어 피드백해 주셔서 무엇이 문제인지 알게 되고, 안 되던 부분들이 나아지는 것을 느꼈어요. 여러 학원을 다녀봤지만 이렇게 자세하게 알려주고 가르쳐 준 곳은 없었어요.'],
  ['스타쉽', '늦은 나이 고2에 시작했지만 더 빨리 배울 수 있는 방법을 선생님들께 많이 물어봤어요. 기본기, 다이어트, 유연성 등 하나하나 체크해 주시고 전문 선생님까지 연결해 주셔서 죽도록 열심히 했습니다. 노력으로 드디어 회사에 들어갔어요!'],
  ['YG', '중2 무기력하던 저에게 엄마가 아이돌 학원을 다녀보라고 하셔서 시작했어요. 친구처럼 언니처럼 편하게 다닐 수 있었고, 입시를 준비하면서 댄스 실력도 많이 늘었습니다. 실장님들께서 계획표를 같이 만들어 주시고 응원해 주셔서 정말 행복하고 기뻐요.'],
  ['폴라리스', '수없이 많은 오디션을 거치고 학원도 이곳저곳 다녀봤지만 제 문제점이 뭔지조차 몰랐어요. 스타코어에 와서 근본적인 이유를 정확하게 알게 되면서 제대로 준비하다 보니 결국 합격이라는 결과가 생겼네요.'],
  ['MNH', '페스티벌 리허설 때 춤추는 게 걱정도 많고 힘들었는데, 선생님이 피드백도 해주시고 신경 많이 써주셔서 본 무대 때 후회 없이 공연하고 온 것 같습니다. 정말 감사합니다!'],
  ['JYP', '항상 회사 1차는 다 붙는데 그 이후엔 매번 떨어지는 케이스였어요. 1차 붙고 떨어지는 케이스에 어떻게 해야 하는지 꿀팁도 듣고 스타일링도 다시 받아보고, 선곡과 안무 문제를 완전히 해결해 주셔서 결국 최종 합격하는 기적이 일어났어요!'],
  ['위에화', '여러 차례 오디션을 보고 겨우 신생 기획사에 합격했었는데, 이왕이면 좀 더 큰 곳에 가고 싶어 스타코어를 찾았어요. 전문적으로 코치해 주셔서 제게도 가능성이 있음을 발견했고 더 좋은 회사로 들어가게 됐습니다.'],
  ['CJ ENM', '유튜브로 노래와 안무를 찾다가 알고리즘으로 스타코어 채널을 알게 됐어요. 고민 끝에 상담을 받아보자 해서 찾아갔다가 오디션 전문가 선생님들을 만나 상담하고 레슨받아 좋은 결과를 얻을 수 있었어요.'],
  ['FNC', '스타코어에 와서 스타일링도 바뀌고 하니까 친구들이 요즘 연예인 같다고 그래요. 확실히 오디션 결과도 너무 좋아지고 이전과 확 달라지는 걸 합격으로 알게 되니까 진작 알아보고 올걸 생각했어요.'],
].map(([agency, text]) => ({ agency, text }));

/* ------------------------------------------------------------------ festival guide (audition page) */
export const FESTIVAL_PACKAGES = [
  { key: 'basic', price: 109000, regular: 560000, items: { ko: ['온라인 피드백 3회', '오프라인 피드백 1회', '페스티벌 무대 참여'], en: ['3 online feedback sessions', '1 offline feedback session', 'Festival stage'], ja: ['オンラインフィードバック3回', 'オフラインフィードバック1回', 'フェスティバル出演'], zh: ['線上回饋3次', '線下回饋1次', '音樂節舞台演出'] } },
  { key: 'dance', price: 370000, regular: 560000, items: { ko: ['기본 패키지 전체', '댄스 퍼포먼스 클래스', '스타일링 수업 1회'], en: ['Everything in Basic', 'Dance performance class', '1 styling class'], ja: ['基本パッケージ全て', 'ダンスパフォーマンスクラス', 'スタイリング授業1回'], zh: ['基本方案全部內容', '舞蹈表演課程', '造型課1次'] } },
  { key: 'vocal', price: 350000, regular: 560000, items: { ko: ['기본 패키지 전체', '보컬 퍼포먼스 클래스', '스타일링 수업 1회'], en: ['Everything in Basic', 'Vocal performance class', '1 styling class'], ja: ['基本パッケージ全て', 'ボーカルパフォーマンスクラス', 'スタイリング授業1回'], zh: ['基本方案全部內容', '聲樂表演課程', '造型課1次'] } },
  { key: 'full', price: 520000, regular: 660000, items: { ko: ['댄스 + 보컬 퍼포먼스 클래스', '스타일링 수업 · 오프라인 트레이닝', '페스티벌 무대 + 추가 피드백'], en: ['Dance + vocal performance classes', 'Styling class · offline training', 'Festival stage + extra feedback'], ja: ['ダンス＋ボーカルクラス', 'スタイリング・オフライン練習', '出演＋追加フィードバック'], zh: ['舞蹈＋聲樂表演課程', '造型課・線下訓練', '舞台演出＋追加回饋'] } },
];

/* ------------------------------------------------------------------ global camps
   Summarised from starcorecamp.com (crawled 2026-11-04, rea). Images → /img/camp/{id}-{n}.webp
   Participant names / Q&A posts on the camp site are intentionally not reproduced. */
const XX = (ko, en, ja, zh) => ({ ko, en, ja, zh });
const B_NEW = [XX('캠프 트레이닝', 'Camp training', 'キャンプトレーニング', '營隊訓練'), XX('페스티벌 & 피드백', 'Festival & feedback', 'フェス＆フィードバック', '音樂節與回饋'), XX('캠프 데일리', 'Camp daily', 'キャンプデイリー', '營隊日常'), XX('아이돌 헤어 · 메이크업 제공', 'Idol hair & make-up', 'アイドルヘアメイク', '偶像妝髮')];
const B_OLD = [XX('페스티벌 오디션 경험', 'Festival audition experience', 'フェスオーディション体験', '音樂節試鏡體驗'), XX('전문 트레이닝 코스', 'Professional training course', '専門トレーニングコース', '專業訓練課程'), XX('아이돌 헤어 · 메이크업 제공', 'Idol hair & make-up', 'アイドルヘアメイク', '偶像妝髮'), XX('엔터테인먼트 오디션 · 캐스팅', 'Agency audition & casting', '事務所オーディション・キャスティング', '經紀公司試鏡與選角')];
export const CAMPS = [
  {
    id: 'c2701', status: 'open', season: XX('2027 겨울', 'Winter 2027', '2027 冬', '2027 冬季'), title: '2027 GLOBAL STARCORE CAMP',
    date: '2027-01-27', end: '2027-02-01', apply: '2026.09.01 – 2026.12.12 18:00',
    price: 'USD 1,900', parent: 'USD 1,100', tracks: ['한국어', '繁體中文', 'ENGLISH'], benefits: B_NEW,
    note: XX('현재 접수 중인 캠프입니다. 신청 · 결제는 캠프 사이트(달러 결제)에서 진행됩니다.', 'Now accepting applications. Registration and payment (USD) are on the camp site.', '現在受付中のキャンプです。申込・決済（USD）はキャンプサイトで行います。', '目前報名中。報名與付款（美元）請至營隊網站。'),
    url: 'https://starcorecamp.com/', imgs: 6,
  },
  {
    id: 'c2607', status: 'closed', season: XX('2026 여름', 'Summer 2026', '2026 夏', '2026 夏季'), title: '2026.07 GLOBAL STARCORE CAMP',
    date: '2026-07-08', end: '2026-07-13', apply: '2026.03.03 – 2026.06.01 18:00',
    price: 'USD 1,700 / ₩2,500,000', parent: 'USD 1,000', tracks: ['한국어', '日本語', '繁體中文', '中國語', 'ENGLISH'], benefits: B_NEW,
    url: 'https://starcorecamp.com/untitled-20', poster: '/img/products/30116.webp', imgs: 0,
  },
  {
    id: 'c2601', status: 'closed', season: XX('2026 겨울', 'Winter 2026', '2026 冬', '2026 冬季'), title: '2026.01 GLOBAL STARCORE CAMP',
    date: '2026-01', apply: '2025.10.01 – 2025.12.15 18:00',
    price: 'USD 1,511', parent: 'USD 750', tracks: ['日本語', '繁體中文', '中國語', 'ENGLISH'], benefits: B_OLD,
    highlights: XX('팀 스테이지: MEOVV ‘HANDS UP’, SEVENTEEN ‘Thunder’, BABYMONSTER ‘BILLIONAIRE’, ILLIT ‘Do the Dance’, RIIZE ‘Fly Up’, LE SSERAFIM ‘DIFFERENT’, izna ‘DRIP’ 외 · 기획사 방문 캐스팅: Warner Music Korea, CUBE, EDEN, VINE, Mystic Story, FNC, MPLIFY 등',
      'Team stages: MEOVV “HANDS UP”, SEVENTEEN “Thunder”, BABYMONSTER “BILLIONAIRE”, ILLIT “Do the Dance”, RIIZE “Fly Up”, LE SSERAFIM “DIFFERENT”, izna “DRIP” and more · Agency casting visits: Warner Music Korea, CUBE, EDEN, VINE, Mystic Story, FNC, MPLIFY…',
      'チームステージ：MEOVV「HANDS UP」、SEVENTEEN「Thunder」、BABYMONSTER「BILLIONAIRE」、ILLIT「Do the Dance」、RIIZE「Fly Up」ほか · 事務所訪問キャスティング：Warner Music Korea、CUBE、EDEN、VINE、Mystic Story、FNC、MPLIFY など',
      '團隊舞台：MEOVV〈HANDS UP〉、SEVENTEEN〈Thunder〉、BABYMONSTER〈BILLIONAIRE〉、ILLIT〈Do the Dance〉、RIIZE〈Fly Up〉等 · 經紀公司參訪選角：Warner Music Korea、CUBE、EDEN、VINE、Mystic Story、FNC、MPLIFY 等'),
    url: 'https://starcorecamp.com/untitled-39', imgs: 6,
  },
  {
    id: 'c2507', status: 'closed', season: XX('2025 여름', 'Summer 2025', '2025 夏', '2025 夏季'), title: '2025.07 GLOBAL STARCORE CAMP',
    date: '2025-07-13', end: '2025-07-18', apply: '2025.03.11 – 2025.06.13 18:00',
    price: '₩1,700,000', benefits: B_OLD,
    highlights: XX('팀 스테이지: BABYMONSTER ‘DRIP’, IVE ‘REBEL HEART’, aespa ‘Whiplash’ · ‘Pink Hoodie’, KISS OF LIFE ‘Get Loud’, JENNIE ‘Mantra’, izna, 여자친구 ‘우리의 다정한 계절 속에’ 외 · 엔터테인먼트 캐스팅 투어',
      'Team stages: BABYMONSTER “DRIP”, IVE “REBEL HEART”, aespa “Whiplash” & “Pink Hoodie”, KISS OF LIFE “Get Loud”, JENNIE “Mantra”, izna, GFRIEND “Season of Memories” and more · Entertainment casting tour',
      'チームステージ：BABYMONSTER「DRIP」、IVE「REBEL HEART」、aespa「Whiplash」、KISS OF LIFE「Get Loud」、JENNIE「Mantra」ほか · 事務所キャスティングツアー',
      '團隊舞台：BABYMONSTER〈DRIP〉、IVE〈REBEL HEART〉、aespa〈Whiplash〉、KISS OF LIFE〈Get Loud〉、JENNIE〈Mantra〉等 · 經紀公司選角之旅'),
    url: 'https://starcorecamp.com/untitled-33', poster: '/img/products/27036.webp', imgs: 6,
  },
  {
    id: 'c2502', status: 'closed', season: XX('2025 겨울', 'Winter 2025', '2025 冬', '2025 冬季'), title: '2025.02 GLOBAL STARCORE CAMP',
    date: '2025-02-03', end: '2025-02-08',
    price: '₩1,700,000 / USD 1,511', parent: 'USD 750', tracks: ['한국어', '日本語', '繁體中文', '中國語', 'ENGLISH'], benefits: B_OLD,
    highlights: XX('캠프 페스티벌 ‘2025 AUDITION · STARCORE DREAM WAY STAR’ (댄스 · 보컬 · 랩) · 스케줄 / 트레이닝 강사 / 캠프 장소 / 갤러리 / 합격 결과 공개',
      'Camp festival “2025 AUDITION · STARCORE DREAM WAY STAR” (dance · vocal · rap) · schedule, instructors, venue, gallery and results published',
      'キャンプフェス「2025 AUDITION · STARCORE DREAM WAY STAR」（ダンス・ボーカル・ラップ）・日程／講師／会場／ギャラリー／合格結果を公開',
      '營隊音樂節「2025 AUDITION · STARCORE DREAM WAY STAR」（舞蹈・聲樂・饒舌）・公開日程、講師、場地、相簿與合格結果'),
    url: 'https://starcorecamp.com/untitled-21', poster: '/img/products/26158.webp', imgs: 6,
  },
  {
    id: 'c2407', status: 'closed', season: XX('2024 여름', 'Summer 2024', '2024 夏', '2024 夏季'), title: 'K-POP GLOBAL STARCORE FESTIVAL CAMP IN SEOUL',
    date: '2024-07-15', end: '2024-07-20', apply: '2024.03.15 – 2024.06.15',
    place: XX('서울 강서구 금낭화로 234, 국제청소년센터', 'International Youth Center, 234 Geumnanghwa-ro, Gangseo-gu, Seoul', 'ソウル江西区 錦嚢花路234 国際青少年センター', '首爾江西區錦囊花路234 國際青少年中心'),
    benefits: B_OLD,
    highlights: XX('JAM REPUBLIC 댄스 아티스트(J RICK · NAIN · TARYN CHENG · JUNHO · NOHWON)와 스타코어 보컬 · 스타일 · 메이크업 · 오디션 전문가 트레이닝 · 파트너 THE AGENCY',
      'Training with JAM REPUBLIC dance artists (J RICK · NAIN · TARYN CHENG · JUNHO · NOHWON) plus STARCORE vocal, styling, make-up and audition experts · partner THE AGENCY',
      'JAM REPUBLICのダンスアーティスト（J RICK・NAIN・TARYN CHENG・JUNHO・NOHWON）とSTARCOREのボーカル・スタイル・メイク・オーディション専門家によるトレーニング',
      '與 JAM REPUBLIC 舞蹈藝術家（J RICK・NAIN・TARYN CHENG・JUNHO・NOHWON）及 STARCORE 聲樂、造型、彩妝、試鏡專家一起訓練・合作夥伴 THE AGENCY'),
    url: 'https://starcorecamp.com/untitled-22', imgs: 6,
  },
];
