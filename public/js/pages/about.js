import { init, $, $$, esc, reveal, onLang, fillCopy, modal, lightbox, ICON } from '../core/app.js';
import { t, L } from '../core/i18n.js';
import { CONTACT, STATS, TEACHERS, ROLE_LABEL, PARTNERS } from '../data/content.js';

init('about');

const C = {
  hero: {
    sub: { ko: '합격의 중심을 만드는 곳, STARCORE', en: 'Where the core of every pass is designed.', ja: '合格の中心をつくる場所、STARCORE', zh: '打造合格核心的地方，STARCORE' },
    lead: { ko: 'STARCORE는 온·오프라인 통합 시스템을 기반으로, 각 학생의 가능성을 전략적으로 설계하는 오디션 전문 아카데미입니다.', en: 'STARCORE is an audition academy that strategically designs each student’s potential on an integrated online + offline system.', ja: 'STARCOREはオン・オフライン統合システムをもとに、一人ひとりの可能性を戦略的に設計するオーディション専門アカデミーです。', zh: 'STARCORE 以線上線下整合系統為基礎，為每位學生策略性地設計潛力的試鏡專門學院。' },
  },
  nav: {
    philosophy: { ko: '철학', en: 'Philosophy', ja: '理念', zh: '理念' },
    system: { ko: '트레이닝 시스템', en: 'Training', ja: 'トレーニング', zh: '訓練系統' },
    roadmap: { ko: '로드맵', en: 'Roadmap', ja: 'ロードマップ', zh: '藍圖' },
    people: { ko: '강사진', en: 'Trainers', ja: '講師陣', zh: '師資' },
    partners: { ko: '제휴 기획사', en: 'Partners', ja: '提携事務所', zh: '合作經紀公司' },
    gallery: { ko: '스토리', en: 'Story', ja: 'ストーリー', zh: '故事' },
    location: { ko: '오시는 길', en: 'Location', ja: 'アクセス', zh: '交通方式' },
  },
  manifesto: { ko: '스타는 만들어지는 것이 아니라,<br><span class="mint-text">코어가 설계될 때</span> 완성됩니다.<br><span class="soft">수업이 아니라 관리, 훈련이 아니라 설계.</span>', en: 'Stars aren’t simply made —<br>they’re complete <span class="mint-text">when the core is designed.</span><br><span class="soft">Management, not just lessons. Design, not just drills.</span>', ja: 'スターはつくられるのではなく、<br><span class="mint-text">コアが設計されたとき</span>完成します。<br><span class="soft">授業ではなく管理、訓練ではなく設計。</span>', zh: '明星不是被製造出來的，<br>而是在<span class="mint-text">核心被設計時</span>才得以完成。<br><span class="soft">不只是上課，而是管理；不只是訓練，而是設計。</span>' },
  philo1: { ko: '우리는 막연한 꿈이나 감각적인 훈련에 의존하지 않습니다. 온·오프라인 통합 관리 시스템을 기반으로 각 학생의 현재 실력과 성장 가능성을 체계적으로 진단하고, 목표 기획사에 맞춘 맞춤형 트레이닝 전략을 설계합니다.', en: 'We don’t rely on vague dreams or instinct-driven drills. Our integrated management system diagnoses each student’s current level and growth potential, then designs a training strategy tailored to their target agency.', ja: '私たちは漠然とした夢や感覚的な訓練に頼りません。統合管理システムで一人ひとりの現在の実力と成長可能性を体系的に診断し、志望事務所に合わせたトレーニング戦略を設計します。', zh: '我們不依賴模糊的夢想或憑感覺的訓練。透過整合管理系統，有系統地診斷每位學生的現有實力與成長潛力，並依目標經紀公司設計客製訓練策略。' },
  philo2: { ko: '모든 과정은 하나의 구조 안에서 움직입니다. 단계별 실력 분석, 개인별 전문 피드백, 실전 오디션 시뮬레이션, 그리고 반복 검증. STARCORE는 학생 한 명 한 명을 전략적으로 성장시키며 합격 가능성을 높입니다.', en: 'Everything moves within one structure: step-by-step skill analysis, personal expert feedback, real audition simulations and repeated verification. STARCORE grows every student strategically to raise their chance of passing.', ja: 'すべての過程は一つの構造の中で動きます。段階別の実力分析、個別の専門フィードバック、実戦オーディションシミュレーション、そして反復検証。STARCOREは一人ひとりを戦略的に成長させ、合格の可能性を高めます。', zh: '所有過程都在同一個架構中運作：階段式實力分析、個人專業回饋、實戰試鏡模擬，以及反覆驗證。STARCORE 策略性地培養每位學生，提高合格機率。' },
  stats: [
    [STATS.totalPasses.toLocaleString('en-US'), '+', { ko: '누적 오디션 합격 건수', en: 'Cumulative audition passes', ja: '累計オーディション合格数', zh: '累計試鏡合格次數' }],
    ['60–70', '', { ko: '페스티벌 참여 기획사', en: 'Agencies at each festival', ja: 'フェス参加事務所', zh: '每屆參與經紀公司' }],
    ['6–8', { ko: '회', en: '×', ja: '回', zh: '次' }, { ko: '매달 기획사 내방오디션', en: 'In-house auditions monthly', ja: '毎月の来訪オーディション', zh: '每月到府試鏡' }],
    ['2013', '', { ko: '스타코어 설립', en: 'Founded', ja: '設立', zh: '成立' }],
  ],
  sys: {
    title: { ko: '스타코어에서는 이렇게 교육합니다', en: 'How we train at STARCORE', ja: 'STARCOREはこう教えます', zh: 'STARCORE 這樣教' },
    lead: { ko: '어떻게 해야 K-POP 아이돌이 될 수 있을까? 오디션 합격의 이유는 스타코어만의 오디션 전문 양성 프로그램에 있습니다.', en: 'How do you become a K-POP idol? The reason our students pass lies in STARCORE’s specialised audition programme.', ja: 'どうすればK-POPアイドルになれるのか？合格の理由はSTARCORE独自のオーディション専門育成プログラムにあります。', zh: '要怎麼成為K-POP偶像？合格的理由，就在 STARCORE 獨有的試鏡專業培訓課程。' },
  },
  methods: [
    { img: 'training-01', k: 'Idol Camera Training', t: { ko: '아이돌 카메라 트레이닝', en: 'Idol camera training', ja: 'アイドルカメラトレーニング', zh: '偶像鏡頭訓練' },
      q: { ko: '“우리는 춤만 가르치지 않습니다. 스타로 보이게 만듭니다.”', en: '“We don’t just teach dance. We make you look like a star.”', ja: '「ダンスだけを教えるのではありません。スターに見えるようにします。」', zh: '「我們不只教舞蹈，而是讓你看起來像明星。」' },
      d: { ko: '학생을 촬영 → 모니터링 → 분석 → 교정하는 기획사식 카메라 트레이닝 수업입니다.', en: 'Agency-style camera training: we film, monitor, analyse and correct.', ja: '撮影 → モニタリング → 分析 → 矯正する事務所式のカメラトレーニングです。', zh: '拍攝 → 監看 → 分析 → 修正的經紀公司式鏡頭訓練。' } },
    { img: 'training-02', k: 'Visual Focus Training', t: { ko: '비쥬얼 포커스 트레이닝', en: 'Visual focus training', ja: 'ビジュアルフォーカストレーニング', zh: '形象聚焦訓練' },
      q: { ko: '“아이돌은 옷을 입는 것이 아니라, 이미지를 설계합니다.”', en: '“Idols don’t just wear clothes — they design an image.”', ja: '「アイドルは服を着るのではなく、イメージを設計します。」', zh: '「偶像不只是穿衣服，而是設計形象。」' },
      d: { ko: '학생이 직접 준비한 의상·메이크업을 무대·오디션 기준으로 분석하고, 곡·이미지·포지션에 맞게 가장 스타처럼 보이도록 다시 디자인합니다.', en: 'We analyse the outfit and make-up you prepare by stage and audition standards, then redesign it for your song, image and position.', ja: '自分で準備した衣装・メイクを舞台・オーディション基準で分析し、曲・イメージ・ポジションに合わせて最もスターらしく見えるよう再デザインします。', zh: '以舞台與試鏡標準分析學生準備的服裝與妝容，依歌曲、形象與定位重新設計，讓你最像明星。' } },
    { img: 'training-03', k: 'In-house Audition', t: { ko: '내방오디션', en: 'In-house auditions', ja: '来訪オーディション', zh: '到府試鏡' },
      q: { ko: '“학생이 찾아가는 오디션이 아니라, 기획사가 직접 방문합니다.”', en: '“You don’t chase the audition — the agencies come to you.”', ja: '「学生が訪ねるのではなく、事務所が直接訪れます。」', zh: '「不是學生去找試鏡，而是經紀公司親自來訪。」' },
      d: { ko: '매달 6–8회 정기적으로 기획사 A&R·신인개발팀이 직접 방문해 평가하는 내방오디션 시스템을 운영합니다.', en: 'Every month, 6–8 agency A&R and new-talent teams visit to evaluate our students.', ja: '毎月6〜8回、事務所のA&R・新人開発チームが直接訪れて評価する来訪オーディションを運営しています。', zh: '每月固定6–8次，由經紀公司A&R與新人開發團隊親自到訪評鑑。' },
      cmp: [{ ko: '일반 오디션', en: 'Typical audition', ja: '一般オーディション', zh: '一般試鏡' }, { ko: '영상 보내고 → 연락 기다리지만 → 거의 답 없음', en: 'Send a video → wait → rarely hear back', ja: '映像を送る → 連絡を待つ → ほぼ返事なし', zh: '寄出影片 → 等待聯絡 → 幾乎沒有回音' }, { ko: '스타코어 내방오디션', en: 'STARCORE in-house', ja: 'STARCORE来訪オーディション', zh: 'STARCORE 到府試鏡' }, { ko: 'A&R 직접 방문 → 현장 평가 → 연습생·미팅·오디션 제안', en: 'A&R visits → on-site evaluation → trainee / meeting / audition offers', ja: 'A&Rが来訪 → 現場評価 → 練習生・ミーティング・オーディション提案', zh: 'A&R親訪 → 現場評估 → 練習生・面談・試鏡邀約' }] },
    { img: 'training-04', k: 'Showcase Audition · Festival', t: { ko: '공연형 연합오디션, 페스티벌', en: 'Showcase audition: the Festival', ja: '公演型合同オーディション・フェス', zh: '演出型聯合試鏡・音樂節' },
      q: { ko: '“무대 위에서, 국내 60–70개 기획사가 직접 선발합니다.”', en: '“On stage, 60–70 agencies scout you in person.”', ja: '「舞台の上で、国内60〜70社が直接選抜します。」', zh: '「在舞台上，由國內60–70家經紀公司親自選拔。」' },
      li: { ko: ['K-POP 아이돌 지망생들의 무대 공연', '기획사 A&R·신인개발팀 현장 참석', '실력 · 이미지 · 무대 장악력 평가', '현장 캐스팅 또는 미팅 제안', '연습생 · 데뷔 루트 연결'], en: ['Live performances by aspiring idols', 'Agency A&R and new-talent teams attend', 'Skills, image and stage presence evaluated', 'On-site casting or meeting offers', 'Paths to trainee contracts and debut'], ja: ['K-POPアイドル志望生の舞台公演', '事務所A&R・新人開発チームが現場参加', '実力・イメージ・舞台掌握力を評価', '現場キャスティングまたはミーティング提案', '練習生・デビュールートへ'], zh: ['K-POP偶像練習生舞台演出', '經紀公司A&R與新人開發團隊到場', '評估實力、形象與舞台掌控力', '現場選角或面談邀約', '連結練習生與出道之路'] },
      cta: ['/audition', { ko: '페스티벌 일정 보기', en: 'See festival dates', ja: 'フェス日程を見る', zh: '查看音樂節日程' }] },
    { img: 'camp', k: 'STARCORE Camp', t: { ko: '스타코어 글로벌 캠프', en: 'STARCORE Global Camp', ja: 'STARCOREグローバルキャンプ', zh: 'STARCORE 全球訓練營' },
      q: { ko: '“짧은 기간, 무대 경쟁력과 캐스팅 기회를 동시에.”', en: '“In a short time: stage power and casting chances, together.”', ja: '「短期間で、舞台競争力とキャスティング機会を同時に。」', zh: '「短時間內，同時獲得舞台競爭力與選角機會。」' },
      d: { ko: 'K-POP 기획사 캐스팅 기회와 K-POP 안무가 트레이닝을 통한 성장을 목표로 한 실전형 트레이닝 & 쇼케이스 캠프입니다. ① 참가자의 실력과 무대 경쟁력을 끌어올리고 ② 기획사와 연결될 수 있는 캐스팅 기회를 제공합니다.', en: 'A hands-on training & showcase camp built around agency casting and training with K-POP choreographers. ① Raise your skills and stage competitiveness ② Get casting opportunities with agencies.', ja: 'K-POP事務所のキャスティング機会と振付師によるトレーニングで成長を目指す実践型トレーニング＆ショーケースキャンプ。① 実力と舞台競争力を高め ② 事務所とつながるキャスティング機会を提供します。', zh: '以經紀公司選角機會與K-POP編舞師訓練為核心的實戰訓練與展演營。① 提升實力與舞台競爭力 ② 提供連結經紀公司的選角機會。' },
      cta: [CONTACT.camp, { ko: '캠프 사이트 바로가기', en: 'Visit the camp site', ja: 'キャンプサイトへ', zh: '前往訓練營網站' }] },
  ],
  road: {
    title: { ko: 'K-POP 아이돌 오디션은 “로드맵”이 필요합니다', en: 'A K-POP audition needs a roadmap', ja: 'K-POPオーディションには「ロードマップ」が必要です', zh: 'K-POP 試鏡需要一張「藍圖」' },
    lead: { ko: '무작정 도전하는 오디션이 아니라, 기획사 캐스팅까지 이어지는 6단계 시스템을 따라 움직입니다.', en: 'Not random attempts — a 6-step system that leads all the way to agency casting.', ja: 'やみくもな挑戦ではなく、事務所キャスティングまでつながる6段階のシステムに沿って動きます。', zh: '不是盲目挑戰，而是依循直達經紀公司選角的6階段系統前進。' },
    steps: [
      [{ ko: '등원 안내 및 상담', en: 'Welcome & consultation', ja: '入学案内・相談', zh: '入學說明與諮詢' }, { ko: '실력 진단 및 개인 맞춤형 1:1 오디션 컨설팅 상담', en: 'Skills diagnosis and personalised 1:1 audition consulting', ja: '実力診断と個別1:1オーディションコンサルティング', zh: '實力診斷與個人化1:1試鏡諮詢' }],
      [{ ko: '강사 / 수업 매칭', en: 'Trainer & class matching', ja: '講師・授業マッチング', zh: '師資與課程配對' }, { ko: 'K-POP 기획사 트레이너와 함께하는 고퀄리티 수업 진행', en: 'High-quality classes with K-POP agency trainers', ja: 'K-POP事務所トレーナーによる高品質な授業', zh: '與K-POP經紀公司導師進行高品質課程' }],
      [{ ko: '오디션 합격 분석', en: 'Pass analysis', ja: '合格分析', zh: '合格分析' }, { ko: '지망생들의 문제점 보안 및 해결 솔루션 제안', en: 'Identify weak points and propose solutions', ja: '課題の補完と解決ソリューションを提案', zh: '找出弱點並提出解決方案' }],
      [{ ko: '맞춤형 커리큘럼 설계', en: 'Tailored curriculum', ja: 'オーダーメイドカリキュラム', zh: '客製課程設計' }, { ko: '합격 노하우 데이터를 바탕으로 1:1 맞춤형 커리큘럼 설계', en: 'A 1:1 curriculum built on our pass know-how data', ja: '合格ノウハウデータに基づく1:1カリキュラム設計', zh: '以合格經驗數據設計1:1客製課程' }],
      [{ ko: '오디션 평가 및 관리', en: 'Evaluation & care', ja: 'オーディション評価・管理', zh: '試鏡評估與管理' }, { ko: '오디션 프로그램을 통한 결과 분석과 개별 관리케어', en: 'Result analysis through audition programmes and personal care', ja: 'オーディションプログラムによる結果分析と個別ケア', zh: '透過試鏡計畫分析結果並個別照護' }],
      [{ ko: '개인목표 달성', en: 'Reach your goal', ja: '個人目標の達成', zh: '達成個人目標' }, { ko: '연습일지를 통한 목표 분석 및 분기별 달성률 평가', en: 'Goal tracking with practice logs and quarterly reviews', ja: '練習日誌による目標分析と四半期ごとの達成率評価', zh: '以練習日誌分析目標並每季評估達成率' }],
    ],
  },
  people: {
    title: { ko: '실력과 가능성을 완성시키는 전문가들', en: 'The experts who complete your potential', ja: '実力と可能性を完成させる専門家たち', zh: '完成你實力與潛力的專家們' },
    lead: { ko: '단순히 수업을 진행하는 강사가 아니라, 오디션 합격을 책임지는 전문 트레이너입니다. 엔터테인먼트 현장 경력을 쌓아온 전문가들이 가장 빠른 합격 경로를 설계합니다.', en: 'Not just instructors — professional trainers accountable for your pass. Industry veterans design the fastest route to success.', ja: '授業をするだけの講師ではなく、オーディション合格に責任を持つ専門トレーナーです。現場経験豊富な専門家が最短の合格ルートを設計します。', zh: '不只是授課講師，而是對試鏡合格負責的專業導師。擁有娛樂產業現場經驗的專家為你設計最快的合格路徑。' },
    all: { ko: '전체', en: 'All', ja: 'すべて', zh: '全部' },
    vocal: { ko: '보컬', en: 'Vocal', ja: 'ボーカル', zh: '聲樂' },
    dance: { ko: '댄스', en: 'Dance', ja: 'ダンス', zh: '舞蹈' },
    style: { ko: '스타일 · 메이크업', en: 'Styling & make-up', ja: 'スタイル・メイク', zh: '造型・彩妝' },
  },
  partners: {
    title: { ko: '엔터테인먼트 파트너십', en: 'Entertainment partnership', ja: 'エンターテインメント・パートナーシップ', zh: '娛樂產業合作夥伴' },
    lead: { ko: '내방오디션과 페스티벌을 통해 스타코어 수강생을 직접 만나는 국내 엔터테인먼트 제휴사입니다.', en: 'Agencies that meet our students directly through in-house auditions and festivals.', ja: '来訪オーディションとフェスを通じてSTARCORE受講生と直接出会う国内提携事務所です。', zh: '透過到府試鏡與音樂節直接與 STARCORE 學員見面的國內合作經紀公司。' },
  },
  gallery: {
    title: { ko: '스타코어 아카데미 STORY', en: 'STARCORE Academy story', ja: 'STARCOREアカデミーSTORY', zh: 'STARCORE 學院故事' },
    lead: { ko: '수업, 내방오디션, 페스티벌, 업무협약까지 — 스타코어의 일상을 담았습니다.', en: 'Classes, in-house auditions, festivals and partnerships — everyday life at STARCORE.', ja: '授業、来訪オーディション、フェス、業務提携まで。STARCOREの日常です。', zh: '課程、到府試鏡、音樂節到合作簽約——STARCORE 的日常。' },
  },
  loc: {
    title: { ko: '스타코어 잠실점 오시는 길', en: 'Visit STARCORE Jamsil', ja: 'STARCORE蚕室校へのアクセス', zh: 'STARCORE 蠶室校交通方式' },
    address: { ko: '주소', en: 'Address', ja: '住所', zh: '地址' },
    subway: { ko: '지하철', en: 'Subway', ja: '地下鉄', zh: '地鐵' },
    subwayD: { ko: '석촌역(8·9호선) 4번 출구 → 오른쪽 가락로 방면으로 직진, 도보 약 10분 · 송현빌딩 2층', en: 'Seokchon Stn. (Line 8 · 9) Exit 4 → turn right toward Garak-ro, ~10 min walk · Songhyeon Bldg. 2F', ja: '石村駅（8・9号線）4番出口 → 右へ可楽路方面に直進、徒歩約10分・松峴ビル2F', zh: '石村站（8・9號線）4號出口 → 右轉往可樂路方向直走，步行約10分鐘・松峴大樓2樓' },
    bus: { ko: '버스', en: 'Bus', ja: 'バス', zh: '公車' },
    busD: { ko: '석촌역(중) 정류장 하차 후 가락로 방향 도보 7–10분 · 301, 302, 303, 320, 345, 2311, 2412, 3217, 3314, 3317', en: 'Get off at Seokchon Stn. (central), 7–10 min walk toward Garak-ro · 301, 302, 303, 320, 345, 2311, 2412, 3217, 3314, 3317', ja: '石村駅（中央）停留所で下車、可楽路方面へ徒歩7〜10分・301, 302, 303, 320, 345, 2311, 2412, 3217, 3314, 3317', zh: '石村站（中）站下車，往可樂路方向步行7–10分鐘・301, 302, 303, 320, 345, 2311, 2412, 3217, 3314, 3317' },
    contact: { ko: '상담 예약', en: 'Booking', ja: '相談予約', zh: '預約諮詢' },
  },
};

fillCopy(C);

/* sub nav */
function renderNav() {
  $('#subnav').innerHTML = Object.entries(C.nav).map(([id, lab]) => `<a class="chip" href="#${id}">${esc(L(lab))}</a>`).join('');
}

/* stats */
function renderStats() {
  $('#stats').innerHTML = C.stats.map(([v, unit, k]) => `<div class="stat"><div class="v">${v}<small>${esc(L(unit))}</small></div><div class="k">${esc(L(k))}</div></div>`).join('');
}

/* methods */
function renderMethods() {
  $('#methods').innerHTML = C.methods.map((m, i) => `
    <article class="method reveal">
      <div class="method-media"><img src="/img/curriculum/${m.img}.webp" alt="${esc(L(m.t))}" loading="lazy"></div>
      <div>
        <span class="idx">0${i + 1} — ${m.k.toUpperCase()}</span>
        <h3 class="h2" style="margin-top:12px">${esc(L(m.t))}</h3>
        <p class="quote">${esc(L(m.q))}</p>
        ${m.d ? `<p class="muted" style="margin:0">${esc(L(m.d))}</p>` : ''}
        ${m.li ? `<ul>${L(m.li).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        ${m.cmp ? `<div class="compare"><div class="a"><h5>${esc(L(m.cmp[0]))}</h5>${esc(L(m.cmp[1]))}</div><div class="b"><h5 class="mint-text">${esc(L(m.cmp[2]))}</h5>${esc(L(m.cmp[3]))}</div></div>` : ''}
        ${m.cta ? `<a class="btn btn-ghost btn-sm" style="margin-top:24px" href="${m.cta[0]}" ${m.cta[0].startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${esc(L(m.cta[1]))} ${ICON.arrow}</a>` : ''}
      </div>
    </article>`).join('');
}

/* roadmap */
function renderRoad() {
  $('#road').innerHTML = C.road.steps.map(([h, p], i) => `<div class="road"><div class="n">0${i + 1}</div><h4>${esc(L(h))}</h4><p>${esc(L(p))}</p></div>`).join('');
}

/* people */
let filter = 'all';
function personModal(p) {
  const lines = (document.documentElement.lang === 'ko' ? p.career : p.careerEn);
  modal(`
    <div class="p-modal">
      <div class="ph" style="aspect-ratio:4/5"><img src="/img/teachers/${p.img}.webp" alt="${esc(L(p.name))}" style="object-fit:cover;object-position:top"></div>
      <div>
        <span class="badge open" style="animation:none">${esc(L(ROLE_LABEL[p.title]))}</span>
        <h3>${esc(L(p.name))}${document.documentElement.lang === 'ko' && p.name.ko !== p.name.en ? ` <small class="muted" style="font-size:15px;font-weight:500">${esc(p.name.en)}</small>` : ''}</h3>
        <ul class="steps-list" style="margin-top:20px">${lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
        <a class="btn btn-mint" href="/contact" style="margin-top:32px">${t('c.consult')} ${ICON.arrow}</a>
      </div>
    </div>`, { label: L(p.name) });
}
function renderPeople() {
  const ko = document.documentElement.lang === 'ko';
  const leads = TEACHERS.filter((p) => p.role === 'lead');
  $('#directors').innerHTML = leads.map((p) => `
    <div class="director reveal" data-p="${p.img}" style="cursor:pointer">
      <div class="ph"><img src="/img/teachers/${p.img}.webp" alt="${esc(L(p.name))}" loading="lazy"></div>
      <div><span class="badge open" style="animation:none">${esc(L(ROLE_LABEL[p.title]))}</span>
        <h4 style="margin:10px 0 0;font-size:20px">${esc(L(p.name))}</h4>
        <ul>${(ko ? p.career : p.careerEn).slice(0, 3).map((l) => `<li>${esc(l)}</li>`).join('')}</ul></div>
    </div>`).join('');
  $('#people-filter').innerHTML = ['all', 'vocal', 'dance', 'style'].map((k) => `<button class="chip" type="button" data-f="${k}" aria-pressed="${filter === k}">${esc(L(C.people[k]))} <span class="mono" style="font-size:11px;opacity:.6">${k === 'all' ? TEACHERS.length - leads.length : TEACHERS.filter((p) => p.role === k).length}</span></button>`).join('');
  const list = TEACHERS.filter((p) => p.role !== 'lead' && (filter === 'all' || p.role === filter));
  $('#people-grid').innerHTML = list.map((p) => `
    <article class="person reveal" data-p="${p.img}" tabindex="0" role="button" aria-label="${esc(L(p.name))}">
      <div class="ph"><img src="/img/teachers/${p.img}.webp" alt="" loading="lazy"><span class="role badge" style="background:rgba(255,255,255,.9)">${esc(L(ROLE_LABEL[p.title]))}</span></div>
      <h4>${esc(L(p.name))}</h4>
      <p>${esc((ko ? p.career : p.careerEn)[0])}</p>
    </article>`).join('');
  $$('[data-f]').forEach((b) => b.addEventListener('click', () => { filter = b.dataset.f; renderPeople(); }));
  $$('[data-p]').forEach((el) => {
    const open = () => personModal(TEACHERS.find((p) => p.img === el.dataset.p));
    el.addEventListener('click', open);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
  });
  reveal($('#people'));
}

/* partners */
function renderPartners() {
  $('#partner-grid').innerHTML = PARTNERS.map((p) => `<div class="cell"><img src="/img/partners/${p.id}.png" alt="${esc(p.name)}" title="${esc(p.name)}" loading="lazy"></div>`).join('');
}

/* gallery */
const GALLERY = ['ac01', 'g01', 'g25', 'g18', 'g04', 'ac03', 'g19', 'g26', 'g02', 'g27', 'g20', 'g17', 'g21', 'ac05', 'g30', 'g22', 'g05', 'g09', 'g29', 'g12', 'g34', 'ac02', 'g38', 'g41'];
function renderGallery() {
  $('#gallery-grid').innerHTML = GALLERY.map((g) => {
    const src = g.startsWith('ac') ? `/img/academy/${g}.webp` : `/img/gallery/${g}.webp`;
    return `<figure class="reveal" data-src="${src}"><img src="${src}" alt="STARCORE" loading="lazy"></figure>`;
  }).join('');
  $$('#gallery-grid figure').forEach((f) => f.addEventListener('click', () => lightbox(f.dataset.src)));
}

/* location */
function renderLoc() {
  $('#map').src = `https://maps.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&z=16&output=embed&hl=${document.documentElement.lang === 'zh-Hant' ? 'zh-TW' : document.documentElement.lang}`;
  $('#loc-info').innerHTML = `
    <div><dt>${esc(L(C.loc.address))}</dt><dd>${t('f.address')}</dd></div>
    <div><dt>${esc(L(C.loc.subway))}</dt><dd>${esc(L(C.loc.subwayD))}</dd></div>
    <div><dt>${esc(L(C.loc.bus))}</dt><dd>${esc(L(C.loc.busD))}</dd></div>
    <div><dt>${t('f.hours')}</dt><dd>${t('f.weekday')}<br>${t('f.sat')}<br><span class="muted">${t('f.closed')}</span></dd></div>
    <div><dt>${esc(L(C.loc.contact))}</dt><dd><a class="link" href="${CONTACT.tel}">${CONTACT.phone}</a></dd></div>
    <div class="btn-row"><a class="btn btn-mint" href="/contact">${t('c.consult')} ${ICON.arrow}</a><button class="btn btn-ghost" type="button" data-livechat>${t('c.live')}</button></div>`;
}

function renderAll() { fillCopy(C); renderNav(); renderStats(); renderMethods(); renderRoad(); renderPeople(); renderPartners(); renderGallery(); renderLoc(); reveal(); }
renderAll();
onLang(renderAll);
