import { init, $, esc, reveal, onLang, fillCopy, ICON } from '../core/app.js';
import { t, L } from '../core/i18n.js';
import { REVIEWS } from '../data/content.js';

init('curriculum');

const X = (ko, en, ja, zh) => ({ ko, en, ja, zh });
const C = {
  hero: {
    sub: X('지망생 수준에 맞는 정확하고 체계적인 커리큘럼', 'A precise, structured curriculum for every level', '志望生のレベルに合わせた正確で体系的なカリキュラム', '依程度量身打造的精準系統課程'),
    lead: X('오디션 · 입시 · 온라인 · 2차 오디션 — 목표와 상황에 맞는 클래스를 선택하세요. 모든 클래스는 1:1 상담 후 개인별 로드맵에 맞춰 시작합니다.', 'Audition, admissions, online and 2nd-round classes — choose by your goal. Every class starts from a 1:1 consultation and a personal roadmap.', 'オーディション・受験・オンライン・2次オーディション。目標と状況に合ったクラスを選んでください。すべて1:1相談と個別ロードマップから始まります。', '試鏡、升學、線上、二次試鏡——依目標與情況選擇課程。所有課程皆從1:1諮詢與個人藍圖開始。'),
  },
  rev: {
    title: X('오직 스타코어는 합격으로 증명합니다', 'We prove it with passes', 'STARCOREは合格で証明します', 'STARCORE 只用合格證明'),
    lead: X('스타코어의 트레이닝을 통해 성장한 수강생들의 최종 합격 후기입니다. (원문 · 개인정보 보호를 위해 이름 비공개)', 'Final-pass stories from our trainees (original Korean text; names withheld for privacy).', 'STARCOREで成長した受講生の最終合格レビューです（原文・氏名非公開）。', '在 STARCORE 成長的學員最終合格心得（原文・為保護個資不公開姓名）。'),
  },
  cta: {
    title: X('나에게 맞는 클래스, 상담으로 찾아보세요', 'Find the right class in a consultation', '自分に合うクラスを相談で見つけましょう', '透過諮詢找到最適合的課程'),
    lead: X('실력 진단과 함께 목표 기획사·입시 일정에 맞춘 개인별 로드맵을 제안해 드립니다.', 'We’ll assess your level and propose a personal roadmap for your target agency or admission schedule.', '実力診断とともに、志望事務所・受験日程に合わせた個別ロードマップをご提案します。', '我們將診斷實力，並依目標經紀公司或升學時程提出個人藍圖。'),
    store: X('스토어에서 등록하기', 'Enrol in the store', 'ストアで登録', '在商店報名'),
  },
};

const M = X('월', '/mo', '月', '每月');
const TRACKS = [
  {
    id: 'audition', no: '01', label: X('오디션 클래스', 'Audition Class', 'オーディションクラス', '試鏡班'),
    title: X('기획사 캐스팅까지 이어지는<br>‘오디션 로드맵’', 'An audition roadmap that<br>leads to agency casting', '事務所キャスティングまでつながる<br>「オーディションロードマップ」', '直達經紀公司選角的<br>「試鏡藍圖」'),
    lead: X('스타코어 오디션 클래스는 무작정 도전하는 오디션이 아니라, 기획사 캐스팅까지 이어지는 오디션 로드맵을 따라 움직이는 시스템입니다. 단체 댄스·개인 보컬에 카메라·비쥬얼 트레이닝, 월말평가, 매달 내방오디션까지 하나의 구조로 관리합니다.', 'Not random attempts — a system that follows a roadmap all the way to casting. Group dance and private vocal, plus camera & visual training, monthly evaluations and in-house auditions, managed as one structure.', 'やみくもな挑戦ではなく、キャスティングまでつながるロードマップに沿って動くシステムです。グループダンス・個人ボーカルにカメラ・ビジュアルトレーニング、月末評価、毎月の来訪オーディションまで一つの構造で管理します。', '不是盲目挑戰，而是依循直達選角藍圖運作的系統。團體舞蹈、個人聲樂，加上鏡頭與形象訓練、月底評量、每月到府試鏡，以同一架構管理。'),
    prices: [
      { name: X('오디션 CLASS A', 'Audition Class A', 'オーディション CLASS A', '試鏡班 A'), sub: X('주중반 · 표준', 'Weekday · standard', '平日・スタンダード', '平日・標準'), price: 56, items: [X('단체 댄스 90분 · 주 2회', 'Group dance 90 min · 2×/week', 'グループダンス90分・週2回', '團體舞蹈90分・每週2次'), X('개인 보컬 40분 · 주 1회', 'Private vocal 40 min · 1×/week', '個人ボーカル40分・週1回', '個人聲樂40分・每週1次'), X('아이돌 카메라 트레이닝 · 6주 1회', 'Idol camera training · every 6 weeks', 'カメラトレーニング・6週に1回', '偶像鏡頭訓練・每6週1次'), X('비쥬얼 포커스 트레이닝 · 6주 1회', 'Visual focus training · every 6 weeks', 'ビジュアルトレーニング・6週に1回', '形象聚焦訓練・每6週1次'), X('월말평가 · 월 1회', 'Monthly evaluation', '月末評価・月1回', '月底評量・每月1次')] },
      { name: X('오디션 CLASS B', 'Audition Class B', 'オーディション CLASS B', '試鏡班 B'), sub: X('주중반 · 집중', 'Weekday · intensive', '平日・集中', '平日・密集'), price: 60, featured: true, tag: X('집중 추천', 'Intensive', '集中おすすめ', '密集推薦'), items: [X('단체 댄스 90분 · 주 3회', 'Group dance 90 min · 3×/week', 'グループダンス90分・週3回', '團體舞蹈90分・每週3次'), X('개인 보컬 40분 · 주 1회', 'Private vocal 40 min · 1×/week', '個人ボーカル40分・週1回', '個人聲樂40分・每週1次'), X('아이돌 카메라 트레이닝 · 6주 1회', 'Idol camera training · every 6 weeks', 'カメラトレーニング・6週に1回', '偶像鏡頭訓練・每6週1次'), X('비쥬얼 포커스 트레이닝 · 6주 1회', 'Visual focus training · every 6 weeks', 'ビジュアルトレーニング・6週に1回', '形象聚焦訓練・每6週1次'), X('월말평가 · 월 1회', 'Monthly evaluation', '月末評価・月1回', '月底評量・每月1次')] },
      { name: X('오디션 CLASS C', 'Audition Class C', 'オーディション CLASS C', '試鏡班 C'), sub: X('주말반', 'Weekend', '週末クラス', '週末班'), price: 48, items: [X('단체 댄스 90분 · 주 1회', 'Group dance 90 min · 1×/week', 'グループダンス90分・週1回', '團體舞蹈90分・每週1次'), X('개인 보컬 40분 · 주 1회', 'Private vocal 40 min · 1×/week', '個人ボーカル40分・週1回', '個人聲樂40分・每週1次'), X('아이돌 카메라 트레이닝 · 6주 1회', 'Idol camera training · every 6 weeks', 'カメラトレーニング・6週に1回', '偶像鏡頭訓練・每6週1次'), X('비쥬얼 포커스 트레이닝 · 6주 1회', 'Visual focus training · every 6 weeks', 'ビジュアルトレーニング・6週に1回', '形象聚焦訓練・每6週1次'), X('월말평가 · 월 1회', 'Monthly evaluation', '月末評価・月1回', '月底評量・每月1次')] },
      { name: X('개인레슨', 'Private lesson', '個人レッスン', '個人課'), sub: X('댄스 or 보컬 1:1', 'Dance or vocal 1:1', 'ダンス or ボーカル 1:1', '舞蹈或聲樂 1:1'), price: 45, items: [X('댄스 또는 보컬 선택', 'Choose dance or vocal', 'ダンスまたはボーカルを選択', '選擇舞蹈或聲樂'), X('주 1회 · 60분 1:1 맞춤 수업', '1×/week · 60 min one-to-one', '週1回・60分の1:1授業', '每週1次・60分鐘1:1'), X('아이돌 카메라 트레이닝 · 6주 1회', 'Idol camera training · every 6 weeks', 'カメラトレーニング・6週に1回', '偶像鏡頭訓練・每6週1次'), X('월말평가 · 월 1회', 'Monthly evaluation', '月末評価・月1回', '月底評量・每月1次')] },
      { name: X('단체 댄스 클래스', 'Group dance class', 'グループダンスクラス', '團體舞蹈班'), sub: X('8회 28만원 / 12회 33만원', '8 classes ₩280k / 12 classes ₩330k', '8回28万 / 12回33万ウォン', '8堂₩280k / 12堂₩330k'), price: 28, from: true, items: [X('주 2회 또는 주 3회 선택', '2× or 3× a week', '週2回または週3回', '每週2或3次'), X('원하는 댄스 수업 선택 수강', 'Pick the dance classes you want', '好きなダンス授業を選んで受講', '自由選擇想上的舞蹈課'), X('힙합 · K-POP 등 요일별 장르', 'Hip-hop, K-POP and more by day', 'ヒップホップ・K-POPなど曜日別ジャンル', '依星期安排嘻哈、K-POP等')] },
      { name: X('공통 혜택', 'Included for all', '共通特典', '共同福利'), sub: X('오프라인 수강생', 'Offline students', 'オフライン受講生', '實體學員'), price: null, items: [X('매달 6–8회 기획사 내방오디션', '6–8 in-house agency auditions monthly', '毎月6〜8回の来訪オーディション', '每月6–8次到府試鏡'), X('개인 연습실 자유 이용', 'Free use of practice rooms', '個人練習室の自由利用', '個人練習室自由使用'), X('스타코어 연습일지 제공', 'STARCORE practice log', '練習日誌の提供', '提供練習日誌'), X('오디션 · 페스티벌 우선 안내', 'Priority notice of auditions & festivals', 'オーディション・フェスの優先案内', '試鏡與音樂節優先通知')] },
    ],
  },
  {
    id: 'entrance', no: '02', label: X('입시 클래스', 'Admissions Class', '受験クラス', '升學班'),
    title: X('입시는 ‘전략’,<br>K-POP은 ‘시스템’입니다', 'Admissions take strategy.<br>K-POP takes a system.', '受験は「戦略」、<br>K-POPは「システム」です', '升學靠「策略」，<br>K-POP靠「系統」'),
    lead: X('K-POP 아이돌 지망생들을 위한 예고 · 예대 입시 로드맵 클래스입니다. 실용음악과 / 실용무용과 / 연예과 / K-POP학과 — 입시와 K-POP을 하나의 로드맵으로 연결하는 진로형 입시 클래스로, 개인별 합격 로드맵 설계에 따라 모든 수업이 운영됩니다.', 'An arts high school & university admissions class for aspiring idols — applied music, applied dance, entertainment and K-POP departments. Admissions and K-POP on one roadmap, with every class run on a personal admission plan.', 'K-POPアイドル志望生のための芸高・芸大受験ロードマップクラス。実用音楽・実用舞踊・芸能・K-POP学科。受験とK-POPを一つのロードマップでつなぐ進路型クラスです。', '為K-POP偶像練習生設計的藝高・藝大升學藍圖課程。實用音樂、實用舞蹈、演藝、K-POP科系——將升學與K-POP連成同一藍圖的進路型課程。'),
    forList: [
      [X('예고·예대 실기 입시를 목표로 하는 학생', 'Aiming for arts school practical exams', '芸高・芸大の実技受験を目指す', '目標藝高・藝大術科考試'), X('입시 실기 기준에 맞춰 노래 · 댄스 · 퍼포먼스를 체계적으로 훈련하고 싶은 학생', 'Train singing, dance and performance to exam standards', '実技基準に合わせて歌・ダンス・パフォーマンスを体系的に練習したい', '依術科標準系統訓練歌唱、舞蹈與表演')],
      [X('입시와 오디션을 동시에 준비해야 하는 학생', 'Preparing for exams and auditions at once', '受験とオーディションを同時に準備したい', '同時準備升學與試鏡'), X('입시용 · 오디션용 훈련을 따로 하지 않고 하나로 통합하고 싶은 학생', 'One integrated training instead of two', '受験用・オーディション用を一つに統合したい', '把升學與試鏡訓練整合為一')],
      [X('실력은 있는데 방향이 없는 학생', 'Skilled but without direction', '実力はあるが方向性がない', '有實力卻沒方向'), X('‘연습’이 아니라 ‘합격 전략’이 필요한 학생', 'Need a passing strategy, not just practice', '「練習」ではなく「合格戦略」が必要', '需要的不是練習，而是合格策略')],
      [X('자녀의 로드맵이 필요한 부모님', 'Parents planning a child’s path', '子どものロードマップが必要な保護者', '需要為孩子規劃藍圖的家長'), X('중학생 ~ 고등학생 자녀의 진로 설계가 필요한 가정', 'Career planning for middle & high schoolers', '中高生の進路設計が必要なご家庭', '為國高中子女規劃升學')],
    ],
    fields: [
      { k: 'DANCE', t: X('댄스', 'Dance', 'ダンス', '舞蹈'), dept: X('실용무용과 · 실용댄스과 · K-POP 공연 무대 예술 관련학과', 'Applied dance, practical dance, K-POP stage arts', '実用舞踊・実用ダンス・K-POP公演舞台芸術系', '實用舞蹈、實用街舞、K-POP舞台藝術相關科系'), li: X(['기본기 훈련', '장르별 테크닉', '자유 안무 & 창작', '입시 실전 대비', '면접 대비'], ['Fundamentals', 'Genre techniques', 'Free choreography & creation', 'Exam practice', 'Interview prep'], ['基礎訓練', 'ジャンル別テクニック', '自由振付・創作', '受験実戦対策', '面接対策'], ['基本功', '各類型技巧', '自由編舞與創作', '考試實戰', '面試準備']), icon: '<path d="M12 4a2 2 0 1 1 0 .01M8 21l2-6-3-3 3-4 4 2 3-2M14 14l3 7"/>' },
      { k: 'VOCAL', t: X('보컬', 'Vocal', 'ボーカル', '聲樂'), dept: X('실용음악과(보컬) · K-POP학과 · 뮤지컬학과 · 공연예술학부', 'Applied music (vocal), K-POP, musical theatre, performing arts', '実用音楽（ボーカル）・K-POP・ミュージカル・公演芸術', '實用音樂（聲樂）、K-POP、音樂劇、表演藝術'), li: X(['발성 & 호흡', '음정 · 리듬 트레이닝', '음악 이론', '입시곡 선정', '실전 무대 훈련 및 녹음', '면접 대비'], ['Voice & breathing', 'Pitch & rhythm', 'Music theory', 'Song selection', 'Stage & recording', 'Interview prep'], ['発声・呼吸', '音程・リズム', '音楽理論', '受験曲の選定', '実戦舞台・録音', '面接対策'], ['發聲與呼吸', '音準與節奏', '樂理', '選曲', '舞台實戰與錄音', '面試準備']), icon: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/>' },
      { k: 'ACTING', t: X('연기', 'Acting', '演技', '表演'), dept: X('연기과 · 연극과 · 뮤지컬 · 공연예술학부 · 영화·영상연기과', 'Acting, theatre, musical, performing arts, screen acting', '演技・演劇・ミュージカル・公演芸術・映像演技', '表演、戲劇、音樂劇、表演藝術、影視表演'), li: X(['기초 연기 훈련', '지정 · 자유 연기', '즉흥 · 상황극', '텍스트 분석', '카메라 연기', '면접 대비'], ['Acting basics', 'Set & free monologues', 'Improvisation', 'Text analysis', 'Camera acting', 'Interview prep'], ['基礎演技', '指定・自由演技', '即興・状況劇', 'テキスト分析', 'カメラ演技', '面接対策'], ['基礎表演', '指定與自由表演', '即興與情境劇', '文本分析', '鏡頭表演', '面試準備']), icon: '<path d="M4 5h7v6a3.5 3.5 0 0 1-7 0V5ZM13 9h7v6a3.5 3.5 0 0 1-7 0V9Z"/><path d="M6 8.5h.01M9 8.5h.01M15 12.5h.01M18 12.5h.01M6 12q1.5 1.2 3 0M15 17q1.5-1.2 3 0"/>' },
    ],
    tracks: [
      { t: X('예고 입시반', 'Arts high school track', '芸高受験クラス', '藝高升學班'), who: X('예비 중1 ~ 중3 · 미리부터 준비 가능한 클래스', 'Grades 7–9 · start early', '中1〜中3・早くから準備できるクラス', '國一～國三・提早準備') },
      { t: X('예대 입시반', 'Arts university track', '芸大受験クラス', '藝大升學班'), who: X('예비 고1 ~ 고3 · 시기에 맞춰서 대비하는 클래스', 'Grades 10–12 · timed to your exams', '高1〜高3・時期に合わせて対策', '高一～高三・配合時程準備') },
    ],
    pre: X(['보컬 1:1 개인레슨', '댄스 1:1 개인레슨', '연기 1:1 개인레슨'], ['Vocal 1:1', 'Dance 1:1', 'Acting 1:1'], ['ボーカル1:1', 'ダンス1:1', '演技1:1'], ['聲樂1:1', '舞蹈1:1', '表演1:1']),
    reg: X(['1:1 개인레슨 [전공 분야]', '기초 이론 훈련 및 평가', '실전 모의고사 및 평가 [월 1회]', '대회 출전 및 퍼포먼스 무대 준비'], ['1:1 lessons in your major', 'Theory training & assessment', 'Mock exams (monthly)', 'Competitions & performance stages'], ['専攻の1:1レッスン', '基礎理論の訓練・評価', '実戦模試・評価（月1回）', '大会出場・パフォーマンス準備'], ['主修1:1課', '基礎理論訓練與評量', '模擬考與評量（每月1次）', '比賽與演出準備']),
  },
  {
    id: 'online', no: '03', label: X('온라인 클래스', 'Online Class', 'オンラインクラス', '線上課程'),
    title: X('언제 어디서나,<br>실전 중심 온라인 클래스', 'Anytime, anywhere —<br>a practice-first online class', 'いつでもどこでも、<br>実戦中心のオンラインクラス', '隨時隨地，<br>實戰導向線上課程'),
    lead: X('여러분의 재능은 충분합니다. 필요한 건 올바른 방향과 꾸준한 훈련! 아이돌 출신 · 현직 K-POP 트레이너가 직접 지도하며, 기획사가 무엇을 보는지에서부터 시작해 연습 → 점검 → 개선 → 결과로 이어지도록 설계했습니다.', 'Your talent is enough — what you need is the right direction and steady training. Taught by former idols and working K-POP trainers, designed from what agencies look for: practise → check → improve → results.', 'あなたの才能は十分です。必要なのは正しい方向と継続的な練習！アイドル出身・現役K-POPトレーナーが直接指導し、事務所が何を見るかから設計しました。練習 → 点検 → 改善 → 結果。', '你的才華已經足夠，需要的是正確方向與持續訓練！由偶像出身與現役K-POP導師親自指導，從經紀公司在看什麼開始設計：練習 → 檢查 → 改善 → 成果。'),
    feats: X(['기획사 트레이닝 방식 그대로', '레벨별 맞춤 커리큘럼', '반복 수강 가능한 고화질 강의', '언제 어디서나, 나만의 연습실'], ['Agency-style training', 'Level-based curriculum', 'Re-watchable HD lessons', 'Your own studio, anywhere'], ['事務所のトレーニング方式そのまま', 'レベル別カリキュラム', '繰り返し視聴できる高画質講座', 'いつでもどこでも自分の練習室'], ['經紀公司訓練方式', '分級客製課程', '可重複觀看的高畫質課程', '隨時隨地的個人練習室']),
    approach: X(['영상 오디션 평가 기준 분석', '연습생 실전 트레이닝 프로세스 반영', '오디션 합격 흐름을 역산한 설계'], ['Analysis of video-audition criteria', 'Real trainee training process', 'Designed backwards from how passes happen'], ['映像オーディション評価基準の分析', '練習生の実戦トレーニングを反映', '合格の流れから逆算した設計'], ['分析影片試鏡評分標準', '反映練習生實戰訓練流程', '由合格流程反推設計']),
    prices: [
      { name: X('온라인 오디션 클래스', 'Online audition class', 'オンラインオーディションクラス', '線上試鏡班'), sub: X('1:1 레슨 · 주 1회 30분', '1:1 · 30 min weekly', '1:1レッスン・週1回30分', '1:1・每週30分鐘'), price: 26, featured: true, tag: X('ALL-IN-ONE', 'ALL-IN-ONE', 'ALL-IN-ONE', 'ALL-IN-ONE'), items: [X('보컬 1:1 개인 레슨 (ZOOM) · 월 4회', '1:1 vocal on ZOOM · 4×/month', 'ボーカル1:1（ZOOM）・月4回', '聲樂1:1（ZOOM）・每月4次'), X('댄스 클래스 · 수준별 온라인 컨텐츠', 'Dance · level-based online content', 'ダンス・レベル別オンライン教材', '舞蹈・分級線上內容'), X('오디션 전문가와의 1:1 상담 · 월 1회', '1:1 consultation with our audition expert · monthly', 'オーディション専門家との1:1相談・月1回', '與試鏡專家1:1諮詢・每月1次'), X('수강생 전용 1:1 피드백 시스템', 'Students-only 1:1 feedback system', '受講生専用1:1フィードバック', '學員專用1:1回饋系統'), X('온라인 내방오디션 ‘영상 참여’', 'Join in-house auditions by video', '来訪オーディションに映像で参加', '以影片參加到府試鏡'), X('온라인 모니터링 수업 · 월 1회', 'Online monitoring class · monthly', 'オンラインモニタリング授業・月1回', '線上監看課・每月1次')] },
      { name: X('온라인 보컬반', 'Online vocal class', 'オンラインボーカルクラス', '線上聲樂班'), sub: X('1:1 레슨 · 주 1회 30분', '1:1 · 30 min weekly', '1:1レッスン・週1回30分', '1:1・每週30分鐘'), price: 17, items: [X('보컬 1:1 개인 레슨 (ZOOM) · 월 4회', '1:1 vocal on ZOOM · 4×/month', 'ボーカル1:1（ZOOM）・月4回', '聲樂1:1（ZOOM）・每月4次'), X('오디션 전문가와의 1:1 상담 · 월 1회', '1:1 consultation · monthly', '専門家との1:1相談・月1回', '1:1諮詢・每月1次'), X('수강생 전용 1:1 피드백 시스템', '1:1 feedback system', '1:1フィードバック', '1:1回饋系統'), X('온라인 내방오디션 ‘영상 참여’', 'Join in-house auditions by video', '来訪オーディションに映像で参加', '以影片參加到府試鏡')] },
      { name: X('온라인 VOD 강의', 'Online VOD courses', 'オンラインVOD講座', '線上VOD課程'), sub: X('현직 안무가 레벨별 강의', 'Level-based lessons by working choreographers', '現役振付師のレベル別講座', '現役編舞師分級課程'), price: 5.9, from: true, items: [X('힙합 · 걸스힙합 · 코레오그래피', 'Hip-hop · girls hip-hop · choreography', 'ヒップホップ・ガールズヒップホップ・コレオ', '嘻哈・女子嘻哈・編舞'), X('팝핀 · 브레이킹 · 왁킹 · 힐 코레오', 'Popping · breaking · waacking · heels', 'ポッピン・ブレイキン・ワック・ヒール', '機械舞・霹靂舞・Waacking・高跟'), X('BASIC → MIDDLE → ADVANCED', 'BASIC → MIDDLE → ADVANCED', 'BASIC → MIDDLE → ADVANCED', 'BASIC → MIDDLE → ADVANCED')], link: '/store?cat=online' },
    ],
    systems: [
      { img: 'feedback', t: X('1:1 맞춤형 수강생 피드백', '1:1 personalised feedback', '1:1オーダーメイドフィードバック', '1:1客製回饋'), li: X(['연습 영상을 기반으로 한 실전 피드백', '보컬 · 댄스 · 표정 · 시선 등 항목별 체크', '‘잘했다/못했다’가 아닌, 왜 그렇게 보였는지에 대한 기준 제시'], ['Practical feedback on your practice videos', 'Checks by item: vocal, dance, expression, gaze', 'Not “good/bad” — the reasons behind how it looked'], ['練習映像に基づく実戦フィードバック', 'ボーカル・ダンス・表情・視線など項目別チェック', '「良い/悪い」ではなく、なぜそう見えたかの基準を提示'], ['以練習影片為基礎的實戰回饋', '聲樂、舞蹈、表情、眼神逐項檢查', '不只說好壞，而是說明為什麼看起來如此']) },
      { img: 'diary', t: X('연습의 루틴을 완성하는 ‘연습일지’', 'The practice log that builds routine', '練習のルーティンを完成させる「練習日誌」', '建立練習習慣的「練習日誌」'), li: X(['수업 전/후 연습 계획과 과정을 점검', '피드백을 통한 연습 방향과 루틴 점검', '단점은 보완, 장점은 극대화하는 자기주도 학습'], ['Plan and review practice before & after class', 'Check direction and routine through feedback', 'Self-directed learning: fix weaknesses, maximise strengths'], ['授業前後の練習計画と過程を点検', 'フィードバックで練習方向とルーティンを点検', '短所を補い長所を伸ばす自己主導学習'], ['課前課後檢視練習計畫與過程', '透過回饋檢查練習方向與習慣', '補強弱點、放大優點的自主學習']) },
    ],
  },
  {
    id: 'second', no: '04', label: X('2차 오디션 클래스', '2nd-Round Class', '2次オーディションクラス', '二次試鏡班'),
    title: X('1차는 붙는데,<br>왜 2차에서 계속 떨어질까?', 'You pass the first round —<br>so why not the second?', '1次は受かるのに、<br>なぜ2次で落ち続けるのか？', '一試總會過，<br>為什麼二試總落榜？'),
    lead: X('이미 가능성은 증명했습니다. 이제 “합격 기준”만 맞추면 됩니다. 오디션 합격률을 극대화하기 위해 카메라 앞에서의 시각적 언어와 태도를 정교하게 다듬는 3개월(12주) 실전형 과정입니다.', 'You’ve already proven your potential — now match the passing standard. A 3-month (12-week) course refining your visual language and attitude in front of the camera.', '可能性はすでに証明済み。あとは「合格基準」に合わせるだけです。カメラの前での視覚的言語と態度を精密に磨く3か月（12週）の実戦コースです。', '你已證明了潛力，現在只差對準「合格標準」。為最大化合格率，精修鏡頭前視覺語言與態度的3個月（12週）實戰課程。'),
    yes: X(['1차 오디션 3회 이상 합격 경험', '2차에서 반복적으로 탈락한 경험', '데뷔를 진지하게 목표로 하는 분'], ['Passed 1st rounds 3+ times', 'Repeatedly cut in 2nd rounds', 'Seriously aiming to debut'], ['1次オーディション3回以上合格', '2次で繰り返し不合格', '本気でデビューを目指す方'], ['一試合格3次以上', '二試多次落榜', '認真以出道為目標']),
    notFit: X(['1차 오디션 경험이 없는 경우', '취미로 배우고 싶은 경우'], ['No 1st-round experience yet', 'Learning as a hobby'], ['1次オーディションの経験がない', '趣味で学びたい'], ['尚無一試經驗', '只想當興趣學習']),
    core: [
      [X('시선 및 표정 트레이닝', 'Gaze & expression', '視線・表情トレーニング', '眼神與表情訓練'), X('시선의 깊이와 표정 근육의 미세한 조절로 본인만의 고유한 매력을 기술적으로 전달합니다.', 'Fine control of gaze depth and facial muscles to convey your unique charm.', '視線の深さと表情筋の微調整で自分だけの魅力を技術的に伝えます。', '透過眼神深度與表情肌的細微控制，傳達專屬魅力。'), X('얼굴 관리 · 얼굴 근육 운동 · 비대칭 교정 · 나만의 표정 찾기 · 홈케어 가이드', 'Face care · facial exercises · asymmetry · signature expressions · home-care guide', 'フェイスケア・表情筋運動・非対称矯正・自分だけの表情・ホームケア', '臉部保養・表情肌運動・不對稱矯正・專屬表情・居家保養')],
      [X('표현 집중 트레이닝', 'Expression focus', '表現集中トレーニング', '表現集中訓練'), X('곡의 감정과 캐릭터를 가장 효과적으로 전달하는 비언어적 커뮤니케이션 극대화 훈련입니다.', 'Maximising non-verbal communication of a song’s emotion and character.', '曲の感情とキャラクターを最も効果的に伝える非言語コミュニケーション訓練です。', '最大化非語言溝通，有效傳達歌曲情感與角色。'), X('셀카 포토 실습 · 립싱크 훈련 · 부위별 표정 따로 찍기 · 아티스트 표정 변화 프레임 분석', 'Selfie practice · lip-sync · part-by-part expressions · artist frame analysis', '自撮り実習・リップシンク・部位別表情・アーティストのフレーム分析', '自拍練習・對嘴訓練・分部位表情・藝人影格分析')],
      [X('카메라 대응 트레이닝', 'Camera presence', 'カメラ対応トレーニング', '鏡頭應對訓練'), X('카메라 렌즈에 대한 공포를 없애고, 화면 속 자신의 모습을 완벽히 통제합니다.', 'Lose the fear of the lens and fully control how you look on screen.', 'レンズへの恐怖をなくし、画面の中の自分を完璧にコントロールします。', '消除對鏡頭的恐懼，完全掌控畫面中的自己。'), X('카메라 시선 교정 · 절제의 미학 · 베스트 각도 찾기 · 일일 권장 루틴', 'Camera gaze · restraint · best angles · daily routine', 'カメラ視線矯正・抑制の美学・ベストアングル・毎日のルーティン', '鏡頭眼神矯正・節制美學・最佳角度・每日練習')],
      [X('비공개 오디션 실전 대응 트레이닝', 'Closed-audition simulation', '非公開オーディション実戦対応', '非公開試鏡實戰訓練'), X('실전 오디션 환경을 완벽히 대비하여 아티스트로서의 완성도를 높입니다.', 'Prepare for real audition settings and raise your completeness as an artist.', '実戦オーディション環境に完璧に備え、アーティストとしての完成度を高めます。', '完整模擬實際試鏡環境，提升藝人完成度。'), X('본인 얼굴에 맞는 메이크업 · 선곡 및 컨셉에 맞는 표정 · 최종 실전 시뮬레이션', 'Make-up for your face · expressions for your song & concept · final simulation', '自分に合うメイク・選曲とコンセプトに合う表情・最終シミュレーション', '適合自己的妝容・配合選曲與概念的表情・最終模擬')],
    ],
    months: [
      [X('분석과 기초', 'Analysis & basics', '分析と基礎', '分析與基礎'), X('자신의 얼굴을 객관화하고, 카메라에 최적화된 근육 사용법 익히기', 'See your face objectively and learn camera-optimised muscle use', '自分の顔を客観視し、カメラに最適な筋肉の使い方を身につける', '客觀認識自己的臉，學會適合鏡頭的肌肉運用'), [
        [X('페이스 스캐닝 & 비대칭 진단', 'Face scan & asymmetry check', 'フェイススキャン・非対称診断', '臉部掃描與不對稱診斷'), X('현재 표정의 문제점 분석, 좌우 대칭 확인 및 개선 루틴 설정', 'Find issues, check symmetry, set a correction routine', '表情の問題点分析と左右対称の改善ルーティン', '分析表情問題、確認對稱並設定改善練習')],
        [X('표정 근육의 분리', 'Isolating facial muscles', '表情筋の分離', '表情肌分離'), X('눈·코·입 근육을 따로 움직여 어색하지 않은 ‘기술적 미소’ 장착', 'Move eyes, nose and mouth separately for a natural, technical smile', '目・鼻・口を別々に動かし自然な「技術的な笑顔」へ', '分別活動眼、鼻、嘴，練出自然的「技術性微笑」')],
        [X('시선의 깊이와 고정', 'Depth & steadiness of gaze', '視線の深さと固定', '眼神深度與穩定'), X('렌즈를 투과하는 시선 처리와 흔들리지 않는 눈빛 유지', 'A gaze that goes through the lens and stays steady', 'レンズを透過する視線と揺れない眼差し', '穿透鏡頭的眼神並保持穩定')],
        [X('나만의 Golden Angle 발견', 'Find your golden angle', '自分だけのゴールデンアングル', '找到專屬黃金角度'), X('정면·45°·측면 중 가장 매력적인 각도를 데이터화', 'Record your best angle: front, 45° or profile', '正面・45°・横顔から最も魅力的な角度をデータ化', '記錄正面、45°、側面中最迷人的角度')],
      ]],
      [X('표현의 심화', 'Deepening expression', '表現の深化', '表現深化'), X('곡의 컨셉에 맞는 비언어적 커뮤니케이션 극대화', 'Maximise non-verbal communication for each concept', '曲のコンセプトに合う非言語コミュニケーションを最大化', '依歌曲概念最大化非語言溝通'), [
        [X('립싱크 & 구강 구조 트레이닝', 'Lip-sync & mouth shape', 'リップシンク・口腔構造', '對嘴與口型訓練'), X('가사가 뭉개지지 않으면서 예쁘게 입 모양을 만드는 법', 'Clear lyrics with a pretty mouth shape', '歌詞が崩れずきれいな口の形を作る方法', '咬字清楚又好看的嘴型')],
        [X('프레임 분석', 'Frame analysis', 'フレーム分析', '影格分析'), X('실제 데뷔 아티스트의 표정 변화를 초 단위로 분석해 흡수', 'Study debut artists’ expressions second by second', 'デビューアーティストの表情を秒単位で分析', '逐秒分析出道藝人的表情變化')],
        [X('감정의 시각화', 'Visualising emotion', '感情の視覚化', '情感視覺化'), X('슬픔·기쁨·섹시·청량 등 핵심 컨셉별 눈빛과 입꼬리 디테일', 'Eye and lip details for sad, happy, sexy and fresh concepts', '悲しみ・喜び・セクシー・爽やかなどコンセプト別のディテール', '悲傷、喜悅、性感、清爽等概念的眼神與嘴角細節')],
        [X('셀프 모니터링 & 포토제닉', 'Self-monitoring & photogenics', 'セルフモニタリング・フォトジェニック', '自我監看與上鏡'), X('영상뿐 아니라 스틸 컷(프로필)에서도 매력을 잡아내는 셀카·포토 실습', 'Capture your charm in stills and profile shots too', '映像だけでなく静止画でも魅力を捉える実習', '在靜態照片中也能展現魅力的拍攝練習')],
      ]],
      [X('실전 완성', 'Ready for the real thing', '実戦完成', '實戰完成'), X('오디션 현장 압박감을 극복하고 아티스트로서의 아우라 완성', 'Overcome audition pressure and complete your artist aura', 'オーディション現場の重圧を克服し、アーティストのオーラを完成', '克服試鏡壓力，完成藝人氣場'), [
        [X('절제의 미학', 'The art of restraint', '抑制の美学', '節制美學'), X('과한 표정을 덜어내고 세련된 분위기를 연출하는 ‘힘 빼기’ 훈련', 'Drop the over-acting for a refined, relaxed presence', '過剰な表情を抑え洗練された雰囲気をつくる', '去除過度表情，營造俐落氛圍')],
        [X('퍼스널 오디션 브랜딩', 'Personal audition branding', 'パーソナルオーディションブランディング', '個人試鏡品牌'), X('얼굴형과 이미지에 맞는 메이크업·헤어·의상 스타일링 최종 점검', 'Final check of make-up, hair and styling for your face & image', '顔型とイメージに合うメイク・ヘア・衣装の最終確認', '最終確認適合臉型與形象的妝髮造型')],
        [X('상황별 대응 시뮬레이션', 'Situational simulations', '状況別対応シミュレーション', '情境應對模擬'), X('압박 질문이나 갑작스러운 요구(다른 곡·무표정 요청 등) 상황에서의 태도 훈련', 'Stay composed under pressure questions or sudden requests', '圧迫質問や突然の要求への対応訓練', '面對壓力提問或突發要求時的態度訓練')],
        [X('최종 비공개 오디션 시뮬레이션', 'Final closed-audition simulation', '最終非公開オーディション', '最終非公開試鏡模擬'), X('실제 오디션장 분위기에서 촬영 및 피드백, 개인별 ‘최종 합격 가이드라인’ 전달', 'Filmed mock audition, feedback and your personal final-pass guideline', '本番さながらの撮影とフィードバック、個別の「最終合格ガイドライン」', '實境拍攝與回饋，提供個人「最終合格指南」')],
      ]],
    ],
    points: X(['일일 권장 루틴 제공 — 매일 아침 거울 앞 5분 페이스 스트레칭으로 근육의 기억력을 높입니다.', '비포 & 애프터 영상 제작 — 1주차와 12주차를 비교해 스스로 변화를 체감하고 자신감을 얻습니다.'], ['Daily routine — 5 minutes of face stretching in the mirror every morning builds muscle memory.', 'Before & after video — compare week 1 and week 12 to see your own change.'], ['毎日のルーティン — 毎朝鏡の前で5分のフェイスストレッチ。', 'ビフォー＆アフター映像 — 1週目と12週目を比較して変化を実感。'], ['每日練習 — 每天早上對鏡5分鐘臉部伸展，強化肌肉記憶。', '前後對比影片 — 比較第1週與第12週，親身感受改變。']),
  },
];

/* ------------------------------------------------------------------ render */
const priceCard = (p) => `
  <div class="price-card ${p.featured ? 'featured' : ''} reveal">
    ${p.tag ? `<span class="tag badge open" style="animation:none">${esc(L(p.tag))}</span>` : ''}
    <h4>${esc(L(p.name))}</h4><div class="sub">${esc(L(p.sub))}</div>
    <div class="price">${p.price == null ? '<b style="font-size:28px">—</b>' : document.documentElement.lang === 'en'
      ? `<b>${fmtMan(p.price)}</b><span>${p.from ? '~' : ''} ${esc(L(M))}</span>`
      : `<span>${esc(L(M))}</span><b>${fmtMan(p.price)}</b><span>${p.from ? '~' : ''}</span>`}</div>
    <ul>${p.items.map((i) => `<li>${esc(L(i))}</li>`).join('')}</ul>
    ${p.link ? `<a class="btn btn-ghost btn-sm" href="${p.link}">${t('c.more')} ${ICON.arrow}</a>` : p.price != null ? `<a class="btn btn-ghost btn-sm" href="/contact">${t('c.consult')} ${ICON.arrow}</a>` : ''}
  </div>`;

function fmtMan(v) {
  const won = Math.round(v * 10000);
  const l = document.documentElement.lang;
  if (l === 'ko') return `${v}<small style="font-size:.5em;margin-left:2px">만원</small>`;
  if (l === 'ja') return `${v}<small style="font-size:.5em;margin-left:2px">万ウォン</small>`;
  return `₩${(won / 1000).toLocaleString('en-US')}k`;
}

function trackHead(tr) {
  return `<div class="sec-head reveal"><div><p class="eyebrow">${tr.no} · ${esc(L(tr.label))}</p><h2 class="h1">${L(tr.title)}</h2></div><p class="lead">${esc(L(tr.lead))}</p></div>`;
}

function renderAudition(tr) {
  return `${trackHead(tr)}<div class="price-grid">${tr.prices.map(priceCard).join('')}</div>`;
}

function renderEntrance(tr) {
  const ko = (o) => esc(L(o));
  return `${trackHead(tr)}
    <h3 class="h3 reveal" style="margin-bottom:20px">${ko(X('이런 학생 & 학부모에게 추천합니다', 'Recommended for students & parents who…', 'こんな生徒・保護者におすすめ', '推薦給這樣的學生與家長'))}</h3>
    <div class="for-list">${tr.forList.map(([h, p], i) => `<div class="for-item reveal"><span class="n">${i + 1}</span><div><h5>${ko(h)}</h5><p>${ko(p)}</p></div></div>`).join('')}</div>
    <h3 class="h3 reveal" style="margin:72px 0 20px">${ko(X('분야별 입시 커리큘럼', 'Curriculum by major', '分野別受験カリキュラム', '各領域升學課程'))}</h3>
    <div class="field-grid">${tr.fields.map((f) => `<div class="field reveal"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${f.icon}</svg></div><span class="idx">${f.k}</span><h4 class="h3" style="margin-top:6px">${ko(f.t)}</h4><p class="dept">${ko(f.dept)}</p><ol>${L(f.li).map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div>`).join('')}</div>
    <h3 class="h3 reveal" style="margin:72px 0 20px">${ko(X('이제, 진짜 입시할 시간', 'Time for the real thing', 'いよいよ、本当の受験', '真正升學的時刻'))}</h3>
    <div class="grid g2">${tr.tracks.map((k, i) => `<div class="card reveal ${i ? '' : 'soft'}">
        <span class="badge ${i ? 'ink' : 'open'}" style="animation:none">${ko(k.t)}</span>
        <p style="margin:12px 0 22px;color:var(--ink-2)">${ko(k.who)}</p>
        <div class="grid g2" style="gap:14px">
          <div><b style="font-size:14px">${ko(X('입시 예비반', 'Pre-course', '受験予備クラス', '升學預備班'))}</b><ul class="steps-list" style="margin-top:10px">${L(tr.pre).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
          <div><b style="font-size:14px">${ko(X('입시 정규반', 'Regular course', '受験正規クラス', '升學正規班'))}</b><ul class="steps-list" style="margin-top:10px">${L(tr.reg).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
        </div></div>`).join('')}</div>
    <p class="muted reveal" style="margin-top:24px;font-size:14px">※ ${ko(X('입시 준비생의 전공에 따라 수업 커리큘럼 및 횟수가 시기에 맞춰 맞춤형으로 적용되며, 모든 입시 수업은 상담 후 진행됩니다.', 'Curriculum and frequency are tailored to each major and timeline; all admissions classes start after consultation.', '専攻と時期に合わせて内容・回数をカスタマイズし、すべて相談後に開始します。', '依主修與時程客製課程內容與次數，所有升學課程皆於諮詢後開始。'))}</p>`;
}

function renderOnline(tr) {
  const ko = (o) => esc(L(o));
  return `${trackHead(tr)}
    <div class="grid g4 reveal" style="margin-bottom:56px">${L(tr.feats).map((f) => `<div class="card soft" style="padding:24px"><span class="mint-text" style="font-size:18px">★</span><p style="margin:8px 0 0;font-weight:600">${esc(f)}</p></div>`).join('')}</div>
    <div class="price-grid">${tr.prices.map(priceCard).join('')}</div>
    <div class="flow reveal" style="margin:72px 0 0">${L(tr.approach).map((a, i) => `<div><h5>${esc(a)}</h5></div>`).join('')}<div><h5>${ko(X('연습 → 점검 → 개선 → 결과', 'Practise → check → improve → result', '練習 → 点検 → 改善 → 結果', '練習 → 檢查 → 改善 → 成果'))}</h5></div></div>
    ${tr.systems.map((s, i) => `<div class="split reveal" style="margin-top:80px">
      <div class="media" style="aspect-ratio:4/5;${i % 2 ? 'order:2' : ''}"><img src="/img/curriculum/${s.img}.webp" alt="" loading="lazy" style="object-fit:contain;background:#efefef"></div>
      <div><span class="idx">SYSTEM 0${i + 1}</span><h3 class="h2" style="margin-top:10px">${ko(s.t)}</h3><ul class="steps-list" style="margin-top:20px;font-size:16px">${L(s.li).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    </div>`).join('')}`;
}

function renderSecond(tr) {
  const ko = (o) => esc(L(o));
  return `${trackHead(tr)}
    <div class="fit reveal">
      <div class="yes"><b>${ko(X('이런 분을 위한 프로그램입니다', 'This programme is for', 'こんな方のためのプログラム', '適合對象'))}</b><ul>${L(tr.yes).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class="no"><b>${ko(X('아래의 경우는 적합하지 않습니다', 'Not a fit if', '次の場合は適しません', '不適合的情況'))}</b><ul>${L(tr.notFit).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    </div>
    <h3 class="h3 reveal" style="margin:72px 0 20px">${ko(X('최종 합격을 만드는 핵심 커리큘럼', 'Core curriculum for the final pass', '最終合格をつくるコアカリキュラム', '打造最終合格的核心課程'))}</h3>
    <div class="core-list">${tr.core.map(([h, p, s], i) => `<div class="core reveal"><span class="idx">0${i + 1}</span><h5>${ko(h)}</h5><p>${ko(p)}</p><small>${ko(s)}</small></div>`).join('')}</div>
    <h3 class="h3 reveal" style="margin:72px 0 8px">${ko(X('3개월 코스 · 12주 커리큘럼', '3-month course · 12 weeks', '3か月コース・12週', '3個月課程・12週'))}</h3>
    <div class="weeks">${tr.months.map(([h, goal, weeks], mi) => `<div class="month reveal">
      <div><span class="idx">MONTH ${mi + 1}</span><h4>${ko(h)}</h4><p class="goal">${ko(goal)}</p></div>
      <div class="week-row">${weeks.map(([w, d], wi) => `<div class="week"><span class="w">WEEK ${String(mi * 4 + wi + 1).padStart(2, '0')}</span><b>${ko(w)}</b><p>${ko(d)}</p></div>`).join('')}</div>
    </div>`).join('')}</div>
    <div class="card soft reveal" style="margin-top:40px"><b class="mint-text">!! ${ko(X('실전 역량 강화 포인트', 'Key boosters', '実戦力強化ポイント', '實戰強化重點'))} !!</b><ul class="steps-list" style="margin-top:14px">${L(tr.points).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
}

const RENDER = { audition: renderAudition, entrance: renderEntrance, online: renderOnline, second: renderSecond };

function render() {
  fillCopy(C);
  $('#subnav').innerHTML = TRACKS.map((tr) => `<a class="chip" href="#${tr.id}">${tr.no} ${esc(L(tr.label))}</a>`).join('');
  $('#tracks').innerHTML = TRACKS.map((tr) => `<section class="track" id="${tr.id}"><div class="container">${RENDER[tr.id](tr)}</div></section>`).join('');
  $('#review-list').innerHTML = REVIEWS.map((r) => `<article class="review"><span class="q">“</span><p>${esc(r.text)}</p><div class="who"><span class="muted" style="font-size:13px">${esc(L(X('지망생', 'Trainee', '志望生', '練習生')))}</span><span class="badge open" style="animation:none">${esc(r.agency)} · ${esc(L(X('최종합격', 'FINAL PASS', '最終合格', '最終合格')))}</span></div></article>`).join('');
  reveal();
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
}
render();
onLang(render);
