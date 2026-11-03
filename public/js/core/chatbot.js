/* ==========================================================================
   STARCORE chatbot "CORE" 🦦
   Rule-based (no external AI/API): keyword intent matching + guided flows.
   Covers: introduction · pricing · class recommendation · FAQ · human hand-off.
   ========================================================================== */
import { getLang } from './i18n.js';
import { CONTACT } from '../data/content.js';
import { ICON, esc } from './app.js';

const L = (o) => (o == null ? '' : typeof o === 'string' ? o : o[getLang()] ?? o.en ?? o.ko);

/* ---------- UI strings ---------- */
const UI = {
  name: { ko: '스타코어 도우미 · 코어', en: 'CORE · STARCORE helper', ja: 'STARCOREアシスタント・コア', zh: 'STARCORE 小幫手・CORE' },
  online: { ko: '보통 몇 초 안에 답변해요', en: 'Replies in seconds', ja: '数秒で返信します', zh: '幾秒內回覆' },
  ph: { ko: '궁금한 내용을 입력해 주세요', en: 'Ask me anything…', ja: '質問を入力してください', zh: '請輸入想問的問題' },
  note: { ko: '자동 응답 챗봇입니다 · 정확한 상담은 상담사 연결을 이용해 주세요', en: 'Automated assistant · for detailed advice, connect to a counsellor', ja: '自動応答チャットボットです・詳しくは担当者へ', zh: '自動回覆機器人・詳細請聯繫專員' },
  tip: { ko: '궁금한 점, 코어에게 물어보세요!', en: 'Questions? Ask CORE!', ja: '質問はコアへ！', zh: '有問題問 CORE！' },
  open: { ko: '챗봇 열기', en: 'Open chat', ja: 'チャットを開く', zh: '開啟聊天' },
  send: { ko: '보내기', en: 'Send', ja: '送信', zh: '送出' },
  restart: { ko: '처음으로', en: 'Start over', ja: '最初から', zh: '重新開始' },
};

/* ---------- quick reply labels ---------- */
const Q = {
  about: { ko: '학원 소개', en: 'About us', ja: '学院紹介', zh: '學院介紹' },
  price: { ko: '수강료', en: 'Tuition', ja: '受講料', zh: '學費' },
  recommend: { ko: '클래스 추천', en: 'Find my class', ja: 'クラス診断', zh: '推薦課程' },
  festival: { ko: '오디션 · 페스티벌', en: 'Auditions & festival', ja: 'オーディション・フェス', zh: '試鏡・音樂節' },
  location: { ko: '위치 · 운영시간', en: 'Location & hours', ja: 'アクセス・営業時間', zh: '位置・營業時間' },
  agent: { ko: '상담사 연결', en: 'Talk to a person', ja: '担当者につなぐ', zh: '聯繫專員' },
  inhouse: { ko: '내방오디션', en: 'In-house audition', ja: '来訪オーディション', zh: '到府試鏡' },
  camp: { ko: '글로벌 캠프', en: 'Global camp', ja: 'グローバルキャンプ', zh: '全球訓練營' },
  online: { ko: '온라인 클래스', en: 'Online class', ja: 'オンラインクラス', zh: '線上課程' },
  entrance: { ko: '예고·예대 입시', en: 'Arts school prep', ja: '芸高・芸大受験', zh: '藝高・藝大升學' },
  refund: { ko: '환불 규정', en: 'Refunds', ja: '返金規定', zh: '退款規定' },
  booking: { ko: '상담 예약하기', en: 'Book a consultation', ja: '相談を予約', zh: '預約諮詢' },
};
const MAIN = ['about', 'price', 'recommend', 'festival', 'location', 'agent'];
const LIVE_LABEL = { ko: '💬 사이트에서 상담사와 채팅하기', en: '💬 Chat with a counsellor here', ja: '💬 サイトで担当者とチャット', zh: '💬 在網站與專員聊天' };

/* ---------- link buttons ---------- */
const LINK = {
  about: ['/about', { ko: '학원 소개 보기', en: 'About STARCORE', ja: '学院紹介を見る', zh: '查看學院介紹' }],
  curriculum: ['/curriculum', { ko: '커리큘럼 보기', en: 'View curriculum', ja: 'カリキュラムを見る', zh: '查看課程' }],
  audition: ['/audition', { ko: '오디션 일정 보기', en: 'Audition schedule', ja: 'オーディション日程', zh: '試鏡日程' }],
  store: ['/store', { ko: '스토어 바로가기', en: 'Go to store', ja: 'ストアへ', zh: '前往商店' }],
  storeFest: ['/store?cat=festival', { ko: '페스티벌 신청', en: 'Apply for the festival', ja: 'フェスに申し込む', zh: '報名音樂節' }],
  contact: ['/contact', { ko: '상담 예약 남기기', en: 'Leave a booking request', ja: '相談予約を送る', zh: '留下預約' }],
  map: ['/about#location', { ko: '오시는 길', en: 'Directions', ja: 'アクセス', zh: '交通方式' }],
  passers: ['/passers', { ko: '합격자 보기', en: 'See results', ja: '合格者を見る', zh: '查看合格者' }],
  camp: [CONTACT.camp, { ko: '캠프 사이트', en: 'Camp website', ja: 'キャンプサイト', zh: '訓練營網站' }],
  campInfo: ['/audition#camp', { ko: '역대 캠프 한눈에 보기', en: 'All camps at a glance', ja: '歴代キャンプ一覧', zh: '歷屆營隊一覽' }],
  login: ['/login', { ko: '로그인', en: 'Log in', ja: 'ログイン', zh: '登入' }],
  policy: ['/policy#refund', { ko: '환불정책 보기', en: 'Refund policy', ja: '返金ポリシー', zh: '退款政策' }],
  cAudition: ['/curriculum#audition', { ko: '오디션 클래스', en: 'Audition class', ja: 'オーディションクラス', zh: '試鏡班' }],
  cEntrance: ['/curriculum#entrance', { ko: '입시 클래스', en: 'Admissions class', ja: '受験クラス', zh: '升學班' }],
  cOnline: ['/curriculum#online', { ko: '온라인 클래스', en: 'Online class', ja: 'オンラインクラス', zh: '線上課程' }],
  cSecond: ['/curriculum#second', { ko: '2차 오디션 클래스', en: '2nd-round class', ja: '2次オーディションクラス', zh: '二次試鏡班' }],
  tel: [CONTACT.tel, { ko: `전화 ${CONTACT.phone}`, en: `Call ${CONTACT.phone}`, ja: `電話 ${CONTACT.phone}`, zh: `電話 ${CONTACT.phone}` }],
};

/* ---------- price table ---------- */
const PRICE_ROWS = [
  [{ ko: '오디션 CLASS A', en: 'Audition Class A', ja: 'オーディション A', zh: '試鏡班 A' }, { ko: '월 56만원', en: '₩560,000/mo', ja: '月56万ウォン', zh: '每月 ₩560,000' }],
  [{ ko: '오디션 CLASS B', en: 'Audition Class B', ja: 'オーディション B', zh: '試鏡班 B' }, { ko: '월 60만원', en: '₩600,000/mo', ja: '月60万ウォン', zh: '每月 ₩600,000' }],
  [{ ko: '오디션 CLASS C (주말)', en: 'Audition Class C (weekend)', ja: 'オーディション C（週末）', zh: '試鏡班 C（週末）' }, { ko: '월 48만원', en: '₩480,000/mo', ja: '月48万ウォン', zh: '每月 ₩480,000' }],
  [{ ko: '개인레슨 (댄스/보컬)', en: 'Private lesson', ja: '個人レッスン', zh: '個人課' }, { ko: '월 45만원', en: '₩450,000/mo', ja: '月45万ウォン', zh: '每月 ₩450,000' }],
  [{ ko: '단체 댄스 8회 / 12회', en: 'Group dance 8 / 12', ja: 'グループダンス 8/12回', zh: '團體舞蹈 8/12堂' }, { ko: '28만 / 33만원', en: '₩280k / ₩330k', ja: '28万/33万ウォン', zh: '₩280k / ₩330k' }],
  [{ ko: '온라인 오디션 클래스', en: 'Online audition class', ja: 'オンラインオーディション', zh: '線上試鏡班' }, { ko: '월 26만원', en: '₩260,000/mo', ja: '月26万ウォン', zh: '每月 ₩260,000' }],
  [{ ko: '온라인 보컬반', en: 'Online vocal class', ja: 'オンラインボーカル', zh: '線上聲樂班' }, { ko: '월 17만원', en: '₩170,000/mo', ja: '月17万ウォン', zh: '每月 ₩170,000' }],
];

/* ---------- answers ---------- */
function hoursStatus() {
  const now = new Date(Date.now() + 9 * 3600e3); // KST
  const d = now.getUTCDay(), m = now.getUTCHours() * 60 + now.getUTCMinutes();
  const open = (d >= 1 && d <= 5 && m >= 780 && m < 1290) || (d === 6 && m >= 720 && m < 1080);
  return open
    ? { ko: '🟢 지금은 상담 가능 시간이에요. 바로 연결해 드릴게요!', en: '🟢 We’re open now — you’ll reach us right away.', ja: '🟢 現在は相談受付時間です。すぐにおつなぎします！', zh: '🟢 現在是諮詢時間，可立即聯繫！' }
    : { ko: '🌙 지금은 상담 시간이 아니에요. 메시지나 예약을 남겨주시면 다음 영업일에 먼저 연락드릴게요.', en: '🌙 We’re currently closed. Leave a message or booking and we’ll contact you on the next business day.', ja: '🌙 現在は受付時間外です。メッセージや予約を残していただければ、翌営業日にご連絡します。', zh: '🌙 目前非諮詢時間，留下訊息或預約，我們將於下個工作日優先聯繫您。' };
}

const A = {
  greet: () => ({
    text: { ko: '안녕하세요! 스타코어 아카데미 도우미 코어예요 🦦\n학원 소개, 수강료, 오디션·페스티벌 일정, 상담 예약까지 도와드릴게요.\n무엇이 궁금하신가요?', en: 'Hi! I’m CORE, STARCORE Academy’s helper otter 🦦\nI can help with our programmes, tuition, audition & festival schedules and bookings.\nWhat would you like to know?', ja: 'こんにちは！STARCOREアカデミーのアシスタント、コアです🦦\n学院紹介、受講料、オーディション・フェス日程、相談予約までご案内します。\n何が知りたいですか？', zh: '你好！我是 STARCORE 學院的小幫手 CORE 🦦\n可以為你介紹學院、學費、試鏡與音樂節日程，以及預約諮詢。\n想了解什麼呢？' },
    quick: MAIN,
  }),
  about: () => ({
    text: { ko: '스타코어 아카데미는 2013년부터 K-POP 아이돌 오디션을 전문으로 준비하는 아카데미예요.\n온·오프라인 통합 관리 시스템으로 실력과 가능성을 진단하고, 목표 기획사에 맞춘 트레이닝 전략을 설계합니다.\n\n✦ 누적 오디션 합격 27,864건+\n✦ 매달 6–8회 기획사 내방오디션\n✦ 국내 60–70개 기획사가 참여하는 공연형 연합오디션', en: 'STARCORE Academy has specialised in K-POP idol audition training since 2013.\nWith an integrated online/offline system we diagnose each student and design a strategy for their target agency.\n\n✦ 27,864+ cumulative audition passes\n✦ 6–8 in-house agency auditions every month\n✦ Showcase auditions attended by 60–70 agencies', ja: 'STARCOREアカデミーは2013年からK-POPアイドルオーディションを専門に準備するアカデミーです。\nオン・オフライン統合管理システムで実力と可能性を診断し、志望事務所に合わせた戦略を設計します。\n\n✦ 累計オーディション合格27,864件以上\n✦ 毎月6〜8回の事務所来訪オーディション\n✦ 国内60〜70社が参加する公演型合同オーディション', zh: 'STARCORE 學院自2013年起專注於K-POP偶像試鏡培訓。\n透過線上線下整合管理系統診斷實力與潛力，並依目標經紀公司設計訓練策略。\n\n✦ 累計試鏡合格 27,864 次以上\n✦ 每月6–8次經紀公司到府試鏡\n✦ 國內60–70家經紀公司參與的演出型聯合試鏡' },
    links: ['about', 'curriculum', 'passers'], quick: ['price', 'recommend', 'agent'],
  }),
  price: () => ({
    text: { ko: '수강료 안내예요 💰 (VAT 포함 기준, 월 수강료)', en: 'Here’s our tuition 💰 (monthly)', ja: '受講料のご案内です💰（月額）', zh: '學費說明 💰（每月）' },
    card: PRICE_ROWS,
    after: { ko: '· A·B·C반 모두 아이돌 카메라 트레이닝·비쥬얼 포커스 트레이닝(6주 1회), 월말평가가 포함돼요.\n· 입시 클래스와 2차 오디션 클래스는 상담 후 맞춤 안내해 드려요.', en: '· Classes A/B/C include idol camera training & visual focus training (every 6 weeks) and a monthly evaluation.\n· Admissions and 2nd-round classes are quoted after consultation.', ja: '· A・B・C班はカメラトレーニング・ビジュアルトレーニング（6週に1回）、月末評価込みです。\n· 受験クラス・2次オーディションクラスは相談後にご案内します。', zh: '· A・B・C班皆含偶像鏡頭訓練、形象訓練（每6週1次）與月底評量。\n· 升學班與二次試鏡班將於諮詢後客製報價。' },
    links: ['curriculum', 'contact'], quick: ['recommend', 'agent'],
  }),
  recommend: () => ({
    text: { ko: '딱 맞는 클래스를 찾아드릴게요 ✨\n지금 어떤 상황이신가요?', en: 'Let’s find your class ✨\nWhich sounds most like you?', ja: 'ぴったりのクラスをお探しします✨\n今どんな状況ですか？', zh: '幫你找到最適合的課程 ✨\n你目前的情況是？' },
    choices: [
      ['rec_first', { ko: '오디션 준비가 처음이에요', en: 'I’m new to auditions', ja: 'オーディション準備は初めて', zh: '第一次準備試鏡' }],
      ['rec_second', { ko: '1차는 붙는데 2차에서 떨어져요', en: 'I pass 1st rounds but fail 2nd', ja: '1次は通るが2次で落ちる', zh: '一試會過但二試落榜' }],
      ['rec_entrance', { ko: '예고·예대 입시를 준비해요', en: 'Arts high school / university prep', ja: '芸高・芸大受験の準備', zh: '準備藝高・藝大升學' }],
      ['rec_online', { ko: '지방·해외에 살아요', en: 'I live far away / abroad', ja: '地方・海外に住んでいる', zh: '住在外地或海外' }],
      ['rec_stage', { ko: '단기간에 무대 경험이 필요해요', en: 'I need stage experience fast', ja: '短期間で舞台経験が欲しい', zh: '想短期累積舞台經驗' }],
    ],
  }),
  rec_first: () => ({ text: { ko: '👉 오디션 클래스를 추천해요!\n기초 실력 진단 후 단체 댄스 + 개인 보컬 + 카메라·비쥬얼 트레이닝으로 오디션 로드맵을 따라 성장해요. 주말만 가능하다면 C반(월 48만원), 집중하고 싶다면 B반(월 60만원)이 좋아요.', en: '👉 We recommend the Audition Class!\nAfter a skills check you follow our audition roadmap: group dance + private vocal + camera/visual training. Weekend only? Class C (₩480k). Want intensity? Class B (₩600k).', ja: '👉 オーディションクラスがおすすめです！\n実力診断の後、グループダンス＋個人ボーカル＋カメラ・ビジュアルトレーニングでロードマップに沿って成長します。週末のみならC班（月48万）、集中したいならB班（月60万）。', zh: '👉 推薦試鏡班！\n實力診斷後，依試鏡藍圖進行團體舞蹈＋個人聲樂＋鏡頭／形象訓練。只能週末？C班（每月₩480k）。想密集訓練？B班（每月₩600k）。' }, links: ['cAudition', 'contact'], quick: ['price', 'agent'] }),
  rec_second: () => ({ text: { ko: '👉 2차 오디션 클래스가 딱이에요!\n1차 오디션 3회 이상 합격 경험자를 위한 3개월(12주) 과정으로, 시선·표정·카메라 대응·비공개 오디션 실전까지 “합격 기준”에 맞춰 다듬어요.', en: '👉 The 2nd-Round Audition Class is for you!\nA 3-month (12-week) course for those who’ve passed 1st rounds 3+ times — gaze, expression, camera presence and closed-audition simulations.', ja: '👉 2次オーディションクラスがぴったりです！\n1次合格3回以上の方向けの3か月（12週）コース。視線・表情・カメラ対応・非公開オーディション実戦まで「合格基準」に合わせて磨きます。', zh: '👉 二次試鏡班最適合你！\n專為一試合格3次以上者設計的3個月（12週）課程，從眼神、表情、鏡頭應對到非公開試鏡實戰，全面對準「合格標準」。' }, links: ['cSecond', 'contact'], quick: ['agent'] }),
  rec_entrance: () => ({ text: { ko: '👉 입시 클래스를 추천해요!\n실용음악·실용무용·연기·K-POP학과 진학을 목표로, 예고반(예비 중1~중3)·예대반(예비 고1~고3)으로 운영돼요. 입시와 오디션을 하나의 로드맵으로 함께 준비할 수 있어요.', en: '👉 Try our Admissions Class!\nFor applied music, dance, acting and K-POP departments — arts-high track (grades 7–9) and university track (grades 10–12). Prepare admissions and auditions on one roadmap.', ja: '👉 受験クラスがおすすめです！\n実用音楽・実用舞踊・演技・K-POP学科を目指し、芸高班（中1〜中3）・芸大班（高1〜高3）で運営。受験とオーディションを一つのロードマップで準備できます。', zh: '👉 推薦升學班！\n以實用音樂、實用舞蹈、表演、K-POP科系為目標，分為藝高班（國一～國三）與藝大班（高一～高三），升學與試鏡一次準備。' }, links: ['cEntrance', 'contact'], quick: ['agent'] }),
  rec_online: () => ({ text: { ko: '👉 온라인 클래스를 추천해요!\nZOOM 1:1 보컬 레슨, 수준별 댄스 VOD, 1:1 피드백 시스템, 월 1회 실장님 오디션 상담까지. 온라인 수강생도 영상으로 내방오디션에 참여할 수 있어요.\n· 온라인 오디션 클래스 월 26만원 · 온라인 보컬반 월 17만원', en: '👉 Our Online Class fits best!\n1:1 ZOOM vocal lessons, level-based dance VOD, 1:1 feedback and a monthly audition consultation. Online students can join in-house auditions by video.\n· Online audition class ₩260k/mo · Online vocal ₩170k/mo', ja: '👉 オンラインクラスがおすすめです！\nZOOM 1:1ボーカル、レベル別ダンスVOD、1:1フィードバック、月1回の室長相談。オンライン受講生も映像で来訪オーディションに参加できます。\n· オンラインオーディション月26万 · オンラインボーカル月17万', zh: '👉 推薦線上課程！\nZOOM 1:1聲樂課、分級舞蹈VOD、1:1回饋系統、每月1次試鏡諮詢。線上學員也能以影片參加到府試鏡。\n· 線上試鏡班每月₩260k · 線上聲樂班每月₩170k' }, links: ['cOnline', 'contact'], quick: ['camp', 'agent'] }),
  rec_stage: () => ({ text: { ko: '👉 스타코어 페스티벌 또는 글로벌 캠프를 추천해요!\n페스티벌은 3주 온라인 트레이닝 후 60–70개 기획사 앞에서 공연하는 연합오디션이고, 캠프는 짧은 기간 집중 트레이닝 & 쇼케이스로 진행돼요.', en: '👉 Try the STARCORE Festival or Global Camp!\nThe festival is a showcase audition in front of 60–70 agencies after 3 weeks of online training; the camp is an intensive training & showcase programme.', ja: '👉 STARCOREフェスまたはグローバルキャンプがおすすめ！\nフェスは3週間のオンライン練習後、60〜70社の前で公演する合同オーディション。キャンプは短期集中トレーニング＆ショーケースです。', zh: '👉 推薦 STARCORE 音樂節或全球訓練營！\n音樂節是3週線上訓練後在60–70家經紀公司前演出的聯合試鏡；訓練營則是短期密集訓練與展演。' }, links: ['audition', 'storeFest'], quick: ['festival', 'camp'] }),
  festival: () => ({
    text: { ko: '🎤 스타코어 페스티벌은 국내 60–70개 기획사 A&R·신인개발팀이 현장에서 직접 선발하는 공연형 연합오디션이에요.\n\n① 신청·결제 → ② 1–2일 내 안내 문자 → ③ 3주 온라인 트레이닝 → ④ 1주 오프라인 피드백·리허설 → ⑤ 페스티벌 무대\n\n매회 약 100명 선착순 모집이며, 다음 일정은 28th 페스티벌(2026년 11월)이에요.', en: '🎤 The STARCORE Festival is a showcase audition where A&R teams from 60–70 agencies scout on site.\n\n① Apply & pay → ② Text guide within 1–2 days → ③ 3 weeks online training → ④ 1 week offline feedback & rehearsal → ⑤ Festival stage\n\nAbout 100 places per edition, first come first served. Next up: the 28th Festival (Nov 2026).', ja: '🎤 STARCOREフェスは国内60〜70社のA&Rが現場で直接選抜する公演型合同オーディションです。\n\n① 申込・決済 → ② 1〜2日以内に案内SMS → ③ 3週間オンライン練習 → ④ 1週間オフラインフィードバック・リハ → ⑤ 本番\n\n毎回約100名を先着順で募集。次回は第28回（2026年11月）です。', zh: '🎤 STARCORE 音樂節是由60–70家經紀公司A&R現場選拔的演出型聯合試鏡。\n\n① 報名付款 → ② 1–2天內簡訊通知 → ③ 3週線上訓練 → ④ 1週線下回饋與彩排 → ⑤ 音樂節舞台\n\n每屆約100名、額滿為止。下一屆：第28屆（2026年11月）。' },
    links: ['audition', 'storeFest'], quick: ['inhouse', 'camp', 'refund'],
  }),
  inhouse: () => ({ text: { ko: '🏢 내방오디션은 기획사 A&R·신인개발팀이 스타코어에 직접 방문해 평가하는 오디션이에요. 매달 6–8회 정기적으로 열려요.\n→ 실력·이미지·가능성을 현장에서 평가\n→ 연습생·추가 미팅·오디션 제안\n수강생이라면 참여할 수 있고, 온라인 수강생은 영상으로 참여할 수 있어요.', en: '🏢 In-house auditions: agency A&R and new-talent teams visit STARCORE to evaluate students — 6–8 times every month.\n→ On-site evaluation of skills, image and potential\n→ Trainee offers, follow-up meetings, audition invitations\nOpen to enrolled students; online students join by video.', ja: '🏢 来訪オーディションは事務所のA&R・新人開発チームがSTARCOREを訪れて評価するオーディションです。毎月6〜8回開催。\n→ 実力・イメージ・可能性を現場で評価\n→ 練習生・追加ミーティング・オーディションの提案\n受講生なら参加でき、オンライン受講生は映像で参加できます。', zh: '🏢 到府試鏡：經紀公司A&R與新人開發團隊親自到STARCORE評鑑，每月固定6–8次。\n→ 現場評估實力、形象與潛力\n→ 練習生、後續面談、試鏡邀約\n學員皆可參加，線上學員以影片參加。' }, links: ['about'], quick: ['festival', 'recommend'] }),
  camp: () => ({ text: {
    ko: '🌏 STARCORE GLOBAL CAMP는 국내외 지망생을 위한 실전형 트레이닝 & 쇼케이스 캠프예요. 기획사 캐스팅 기회, 현직 안무가 트레이닝, 페스티벌 무대와 피드백, 헤어·메이크업까지 제공돼요.\n\n✦ 지금 접수 중: 2027 GLOBAL STARCORE CAMP\n· 캠프 기간 2027.01.27 – 02.01\n· 접수 2026.09.01 – 12.12 18:00\n· 참가비 USD 1,900 (보호자 동반 추가 USD 1,100)\n· 한국어 · 繁體中文 · ENGLISH 과정',
    en: '🌏 STARCORE GLOBAL CAMP is a hands-on training & showcase camp for aspiring idols from Korea and abroad — agency casting, choreographer training, a festival stage with feedback, plus hair & make-up.\n\n✦ Now open: 2027 GLOBAL STARCORE CAMP\n· Camp 27 Jan – 1 Feb 2027\n· Apply 1 Sep – 12 Dec 2026, 18:00 KST\n· Fee USD 1,900 (parent add-on USD 1,100)\n· Korean · Traditional Chinese · English tracks',
    ja: '🌏 STARCORE GLOBAL CAMPは国内外の志望生向け実践型トレーニング＆ショーケースキャンプです。事務所キャスティング、振付師トレーニング、フェス出演とフィードバック、ヘアメイク付き。\n\n✦ 受付中：2027 GLOBAL STARCORE CAMP\n· 期間 2027.01.27〜02.01\n· 受付 2026.09.01〜12.12 18:00\n· 参加費 USD 1,900（保護者同伴 USD 1,100）\n· 韓国語・繁體中文・ENGLISH',
    zh: '🌏 STARCORE GLOBAL CAMP 是為國內外練習生打造的實戰訓練與展演營，提供經紀公司選角、編舞師訓練、音樂節舞台與回饋，以及妝髮。\n\n✦ 報名中：2027 GLOBAL STARCORE CAMP\n· 營期 2027.01.27 – 02.01\n· 報名 2026.09.01 – 12.12 18:00\n· 費用 USD 1,900（家長同行 USD 1,100）\n· 韓文・繁體中文・英文班',
  }, links: ['campInfo', 'camp'], quick: ['festival', 'agent'] }),
  online: () => A.rec_online(),
  entrance: () => A.rec_entrance(),
  location: () => ({ text: { ko: '📍 서울 송파구 가락로 147, 송현빌딩 2층·5층\n🚇 석촌역(8·9호선) 4번 출구 → 가락로 방면 도보 약 10분\n🚌 석촌역(중) 정류장 하차 후 도보 7–10분\n\n🕐 상담 가능 시간\n월–금 13:00–21:30 · 토 12:00–18:00 · 일·공휴일 휴무', en: '📍 2F & 5F Songhyeon Bldg., 147 Garak-ro, Songpa-gu, Seoul\n🚇 Seokchon Stn. (Line 8·9) Exit 4 → ~10 min walk toward Garak-ro\n🚌 Seokchon Stn. (central) bus stop, 7–10 min walk\n\n🕐 Hours\nMon–Fri 13:00–21:30 · Sat 12:00–18:00 · Closed Sun & holidays', ja: '📍 ソウル松坡区 可楽路147 松峴ビル2F・5F\n🚇 石村駅（8・9号線）4番出口 → 可楽路方面へ徒歩約10分\n🚌 石村駅（中央）停留所から徒歩7〜10分\n\n🕐 受付時間\n月–金 13:00–21:30 · 土 12:00–18:00 · 日・祝休み', zh: '📍 首爾松坡區可樂路147 松峴大樓2樓・5樓\n🚇 石村站（8・9號線）4號出口 → 往可樂路方向步行約10分鐘\n🚌 石村站（中）公車站下車步行7–10分鐘\n\n🕐 諮詢時間\n週一至五 13:00–21:30・週六 12:00–18:00・週日及國定假日休息' }, links: ['map', 'contact'], quick: ['agent'] }),
  hours: () => ({ text: { ko: `🕐 상담 가능 시간\n월–금 13:00–21:30 · 토 12:00–18:00 · 일·공휴일 휴무\n\n${L(hoursStatus())}`, en: `🕐 Hours\nMon–Fri 13:00–21:30 · Sat 12:00–18:00 · Closed Sun & holidays\n\n${L(hoursStatus())}`, ja: `🕐 受付時間\n月–金 13:00–21:30 · 土 12:00–18:00 · 日・祝休み\n\n${L(hoursStatus())}`, zh: `🕐 諮詢時間\n週一至五 13:00–21:30・週六 12:00–18:00・週日及假日休息\n\n${L(hoursStatus())}` }, quick: ['agent', 'location'] }),
  age: () => ({ text: { ko: '연령 제한 없이 상담 가능해요. 기획사 오디션은 10대~20대 초반 지원이 많아, 현재 나이와 목표에 맞춰 로드맵을 설계해 드려요. 학부모님 동반 상담도 환영합니다 😊', en: 'Anyone can consult with us. Most agency auditions recruit teens to early twenties, so we tailor the roadmap to your age and goals. Parents are welcome to join the consultation 😊', ja: '年齢制限なくご相談いただけます。事務所オーディションは10代〜20代前半が多いため、年齢と目標に合わせてロードマップを設計します。保護者同伴のご相談も歓迎です😊', zh: '不限年齡皆可諮詢。經紀公司試鏡多以10幾歲至20出頭為主，我們會依年齡與目標規劃藍圖，也歡迎家長陪同諮詢 😊' }, quick: ['recommend', 'booking'] }),
  refund: () => ({ text: { ko: '환불은 「학원의 설립·운영 및 과외교습에 관한 법률」 시행령의 교습비 반환 기준에 따라 처리돼요.\n※ 페스티벌은 피드백(트레이닝) 시작 후 환불이 불가하니 신청 전 꼭 확인해 주세요.', en: 'Refunds follow the tuition-refund standards of Korea’s Act on the Establishment and Operation of Private Teaching Institutes.\n※ Festival fees are non-refundable once feedback (training) has started.', ja: '返金は「学院の設立・運営及び課外教習に関する法律」施行令の基準に従って処理されます。\n※ フェスはフィードバック（練習）開始後の返金はできません。', zh: '退款依韓國《補習班設立營運及課外教學相關法律》施行令之學費退還標準辦理。\n※ 音樂節於回饋（訓練）開始後不予退款。' }, links: ['policy'], quick: ['agent'] }),
  trial: () => ({ text: { ko: '방문 상담 시 보컬·댄스·이미지 실력 진단과 1:1 오디션 컨설팅을 함께 진행해요. 원하는 날짜와 시간을 상담 예약으로 남겨주세요!', en: 'A visit includes a vocal/dance/image skills check and 1:1 audition consulting. Leave your preferred date & time in the booking form!', ja: '来校相談ではボーカル・ダンス・イメージの実力診断と1:1オーディションコンサルティングを行います。希望日時を予約フォームからどうぞ！', zh: '到校諮詢包含聲樂、舞蹈、形象實力診斷與1:1試鏡諮詢，請透過預約表單留下希望日期與時間！' }, links: ['contact'], quick: ['location', 'agent'] }),
  foreign: () => ({ text: { ko: '해외 지망생도 환영해요! 🌏 글로벌 캠프는 한국어·영어·일본어·중국어 과정으로 운영되었고, 온라인 클래스로 해외에서도 수강할 수 있어요. 비자 등 체류 관련 문의는 상담사에게 연결해 드릴게요.', en: 'International students are welcome! 🌏 Our global camp has run Korean, English, Japanese and Chinese tracks, and online classes work from anywhere. For visa questions, please talk to a counsellor.', ja: '海外の志望生も大歓迎です！🌏 グローバルキャンプは韓・英・日・中コースで運営され、オンラインクラスなら海外からも受講できます。ビザ等のご相談は担当者におつなぎします。', zh: '歡迎海外學員！🌏 全球訓練營曾開設韓、英、日、中文班，線上課程在海外也能上課。簽證等問題將為你轉接專員。' }, links: ['camp', 'cOnline'], quick: ['agent'] }),
  store: () => ({ text: { ko: '스토어에서 클래스·페스티벌·캠프·온라인 강의를 신청하고 카드·간편결제로 결제할 수 있어요. 결제하려면 로그인이 필요해요.', en: 'In the store you can sign up for classes, festivals, camps and online courses and pay by card or easy-pay. You’ll need to log in to check out.', ja: 'ストアでクラス・フェス・キャンプ・オンライン講座を申し込み、カードや簡単決済でお支払いいただけます。決済にはログインが必要です。', zh: '可在商店報名課程、音樂節、訓練營與線上課程，並以信用卡或行動支付付款。結帳需先登入。' }, links: ['store', 'login'], quick: ['price'] }),
  agent: () => ({ text: { ko: `상담사와 바로 연결해 드릴게요 🙋\n${L(hoursStatus())}`, en: `Let me connect you with a counsellor 🙋\n${L(hoursStatus())}`, ja: `担当者におつなぎします🙋\n${L(hoursStatus())}`, zh: `為你轉接專員 🙋\n${L(hoursStatus())}` }, choices: [['live', LIVE_LABEL]], links: ['tel', 'contact'] }),
  booking: () => ({ text: { ko: '상담 예약 폼으로 원하는 날짜·시간을 남겨주시면, 접수 확인 메일과 함께 담당 매니저가 연락드려요 📅', en: 'Leave your preferred date and time in the booking form — you’ll get a confirmation email and a call from our manager 📅', ja: '予約フォームに希望日時を入力いただくと、確認メールとともに担当者からご連絡します📅', zh: '在預約表單留下希望日期與時間，將寄送確認信並由專員聯繫您 📅' }, links: ['contact'], choices: [['live', LIVE_LABEL]] }),
  thanks: () => ({ text: { ko: '천만에요! 꿈을 향한 첫걸음, 스타코어가 함께할게요 ✨', en: 'You’re welcome! STARCORE is with you on your way ✨', ja: 'どういたしまして！夢への第一歩、STARCOREが一緒です✨', zh: '不客氣！追夢的第一步，STARCORE 與你同行 ✨' }, quick: MAIN }),
  fallback: () => ({ text: { ko: '앗, 제가 정확히 이해하지 못했어요 🦦\n아래에서 궁금한 항목을 골라주시거나, 상담사 연결을 눌러주세요.', en: 'Sorry, I didn’t quite catch that 🦦\nPick a topic below or talk to a counsellor.', ja: 'すみません、うまく理解できませんでした🦦\n下から項目を選ぶか、担当者におつなぎください。', zh: '抱歉，我沒有完全理解 🦦\n請從下方選擇主題，或聯繫專員。' }, quick: MAIN }),
};

/* ---------- intent keywords (ko / en / ja / zh) ---------- */
const INTENTS = [
  ['thanks', ['고마', '감사', 'thank', 'thx', 'ありがと', '謝謝', '感謝']],
  ['price', ['가격', '비용', '수강료', '학원비', '얼마', '금액', '요금', 'price', 'cost', 'fee', 'tuition', 'how much', '料金', '値段', '受講料', 'いくら', '價格', '費用', '學費', '多少錢']],
  ['recommend', ['추천', '어떤 반', '어떤 클래스', '맞는', 'recommend', 'which class', 'suggest', 'おすすめ', '診断', '推薦', '適合']],
  ['second', ['2차', '이차', 'second round', '2nd', '2次', '二次']],
  ['entrance', ['입시', '예고', '예대', '대학', '실용음악', '실용무용', '연기과', 'entrance', 'admission', 'arts school', 'university', '受験', '芸高', '芸大', '升學', '藝高', '藝大', '大學']],
  ['online', ['온라인', '줌', 'zoom', 'online', 'vod', 'オンライン', '線上', '網課']],
  ['camp', ['캠프', 'camp', 'キャンプ', '訓練營', '營隊']],
  ['inhouse', ['내방', '기획사 방문', 'in-house', 'inhouse', 'visit audition', '来訪', '到府']],
  ['festival', ['페스티벌', '연합오디션', '연합', '공연', 'festival', 'showcase', 'フェス', '合同', '公演', '音樂節', '聯合試鏡', '演出']],
  ['location', ['위치', '주소', '오시는', '어디', '지하철', '석촌', '버스', '주차', 'location', 'address', 'where', 'direction', 'subway', '場所', '住所', 'アクセス', '地址', '位置', '怎麼去', '交通']],
  ['hours', ['시간', '운영', '영업', '언제', '휴무', '몇시', 'hours', 'open', 'closed', 'when', '時間', '営業', '何時', '營業', '幾點']],
  ['age', ['나이', '연령', '초등', '중학', '고등학생', '성인', '몇살', 'age', 'old', 'adult', '年齢', '何歳', '年齡', '幾歲']],
  ['refund', ['환불', '취소', '반환', 'refund', 'cancel', '返金', 'キャンセル', '退款', '取消']],
  ['trial', ['체험', '레벨', '테스트', '진단', '방문 상담', 'trial', 'level test', 'assessment', '体験', 'レベル', '體驗', '測驗']],
  ['foreign', ['외국', '해외', '비자', '유학', '외국인', 'foreign', 'visa', 'overseas', 'international', '外国', '海外', 'ビザ', '留学', '外國', '簽證']],
  ['store', ['결제', '구매', '스토어', '카드', 'store', 'shop', 'pay', 'buy', 'checkout', 'ストア', '購入', '決済', '商店', '購買', '付款']],
  ['booking', ['예약', '신청서', '상담 신청', 'book', 'appointment', 'reserve', '予約', '預約']],
  ['agent', ['상담사', '연결', '사람', '직원', '선생님과', '전화', '카톡', '카카오', '문의', '실시간', 'agent', 'human', 'person', 'staff', 'call', 'kakao', 'contact', 'live chat', '担当', '電話', '人と', '專員', '真人', '客服', '聯繫']],
  ['audition', ['오디션', '기획사', 'audition', 'agency', 'オーディション', '事務所', '試鏡', '經紀公司']],
  ['classes', ['클래스', '수업', '커리큘럼', '과정', '반 ', '레슨', 'class', 'curriculum', 'course', 'lesson', 'クラス', 'コース', 'レッスン', '課程', '課']],
  ['about', ['소개', '학원', '스타코어', '어떤 곳', '합격', 'about', 'introduce', 'starcore', 'who are', '紹介', '学院', '介紹', '學院']],
  ['greet', ['안녕', '하이', 'hello', 'hi ', 'hey', 'こんにちは', 'はじめまして', '你好', '哈囉', '嗨']],
];
const ALIAS = { second: 'rec_second', classes: 'recommend', audition: 'festival' };

function detect(text) {
  const s = ` ${text.toLowerCase()} `;
  let best = null, score = 0;
  for (const [id, kws] of INTENTS) {          // earlier intents win ties
    let sc = 0;
    for (const k of kws) if (s.includes(k.toLowerCase())) sc += k.length > 2 ? 2 : 1;
    if (sc > score) { best = id; score = sc; }
  }
  if (!best) return 'fallback';
  return ALIAS[best] || best;
}

/* ---------- widget ---------- */
const STORE_KEY = 'sc_chat';
const LIVE_KEY = 'sc_live';
const LUI = {
  title: { ko: '실시간 상담', en: 'Live consultation', ja: 'ライブ相談', zh: '即時諮詢' },
  on: { ko: '상담사 온라인 · 실시간 답변 중', en: 'Counsellor online', ja: '担当者オンライン', zh: '專員在線' },
  off: { ko: '상담사 부재 중 · 메시지를 남겨주세요', en: 'Counsellor away · leave a message', ja: '担当者不在・メッセージをどうぞ', zh: '專員暫離・請留言' },
  form: { ko: '상담사와 채팅을 시작할게요. 아래 정보를 남겨주시면 바로 연결해 드려요.', en: 'Let’s start a chat with a counsellor. Leave your details below.', ja: '担当者とのチャットを始めます。以下をご入力ください。', zh: '即將為你連線專員，請留下以下資訊。' },
  name: { ko: '이름', en: 'Name', ja: 'お名前', zh: '姓名' },
  contact: { ko: '연락처 (전화 또는 이메일)', en: 'Phone or email', ja: '電話またはメール', zh: '電話或電子郵件' },
  msg: { ko: '상담 내용 (선택)', en: 'Your question (optional)', ja: 'ご相談内容（任意）', zh: '諮詢內容（選填）' },
  agree: { ko: '[필수] 상담을 위한 개인정보(이름·연락처·대화 내용) 수집·이용에 동의합니다. (보관 1년)', en: '[Required] I agree to the collection of my name, contact and chat for consultation (kept 1 year).', ja: '［必須］相談のための個人情報（氏名・連絡先・会話）の収集に同意します（保管1年）。', zh: '［必填］我同意為諮詢蒐集姓名、聯絡方式與對話內容（保存1年）。' },
  start: { ko: '상담 시작하기', en: 'Start chat', ja: '相談を始める', zh: '開始諮詢' },
  toBot: { ko: '← 챗봇', en: '← Bot', ja: '← ボット', zh: '← 機器人' },
  end: { ko: '상담 종료', en: 'End chat', ja: '相談終了', zh: '結束諮詢' },
  again: { ko: '새 상담 시작', en: 'New chat', ja: '新しい相談', zh: '重新諮詢' },
  staff: { ko: 'STARCORE 상담사', en: 'STARCORE counsellor', ja: 'STARCORE担当者', zh: 'STARCORE 專員' },
  ph: { ko: '상담사에게 메시지 보내기', en: 'Message a counsellor…', ja: '担当者へメッセージ', zh: '傳訊息給專員' },
  arrived: { ko: '상담사 답변이 도착했어요!', en: 'A counsellor replied!', ja: '担当者から返信が届きました！', zh: '專員已回覆！' },
  errC: { ko: '이름과 연락처를 확인해 주세요.', en: 'Please check your name and contact.', ja: 'お名前と連絡先をご確認ください。', zh: '請確認姓名與聯絡方式。' },
  errA: { ko: '개인정보 수집·이용에 동의해 주세요.', en: 'Please agree to continue.', ja: '同意が必要です。', zh: '請勾選同意。' },
  errN: { ko: '연결에 실패했어요. 잠시 후 다시 시도해 주세요.', en: 'Couldn’t connect. Please try again.', ja: '接続に失敗しました。', zh: '連線失敗，請稍後再試。' },
  note: { ko: '상담 내용은 응대 품질 관리를 위해 1년간 보관됩니다', en: 'Chats are kept for 1 year for service quality', ja: '相談内容は品質管理のため1年間保管されます', zh: '對話內容為服務品質保存1年' },
};

let el, body, fab, input, log = [];
let mode = 'bot', live = null, es = null, liveMsgs = [], staffOnline = false, liveStatus = 'open';

const saveLog = () => sessionStorage.setItem(STORE_KEY, JSON.stringify(log.slice(-60)));
const getLive = () => { try { return JSON.parse(localStorage.getItem(LIVE_KEY)); } catch { return null; } };

async function chatApi(path, { method = 'GET', body: b } = {}) {
  const headers = { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' };
  if (live) headers['X-Chat-Token'] = live.token;
  const res = await fetch(path, { method, headers, body: b ? JSON.stringify(b) : undefined });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) { const e = new Error(data.error || 'ERR'); e.status = res.status; throw e; }
  return data;
}

/* ---- bot mode ---- */
function renderItem(item) {
  if (item.who === 'me') return `<div class="cb-msg me">${esc(item.text)}</div>`;
  const a = A[item.id]?.();
  if (!a) return '';
  let h = `<div class="cb-msg bot">${esc(L(a.text))}</div>`;
  if (a.card) h += `<div class="cb-card">${a.card.map(([k, v]) => `<div class="r"><span>${esc(L(k))}</span><b>${esc(L(v))}</b></div>`).join('')}</div>`;
  if (a.after) h += `<div class="cb-msg bot">${esc(L(a.after))}</div>`;
  if (item.last) {
    const btns = [];
    (a.choices || []).forEach(([id, lab]) => btns.push(`<button type="button" data-say="${id}" ${id === 'live' ? 'class="live"' : ''}>${esc(L(lab))}</button>`));
    (a.quick || []).forEach((id) => btns.push(`<button type="button" data-say="${id}">${esc(L(Q[id]))}</button>`));
    (a.links || []).forEach((k) => {
      const [href, lab] = LINK[k];
      const ext = /^https?:/.test(href);
      btns.push(`<a href="${esc(href)}" ${ext ? 'target="_blank" rel="noopener"' : ''}>${esc(L(lab))} ↗</a>`);
    });
    if (btns.length) h += `<div class="cb-quick">${btns.join('')}</div>`;
  }
  return h;
}

function renderBot() {
  const lastBot = log.map((m) => m.who).lastIndexOf('bot');
  log.forEach((m, i) => { m.last = i === lastBot; });
  body.innerHTML = log.map(renderItem).join('');
  body.scrollTop = body.scrollHeight;
}

function botSay(id) {
  const typing = document.createElement('div');
  typing.className = 'cb-typing';
  typing.innerHTML = '<i></i><i></i><i></i>';
  body.append(typing);
  body.scrollTop = body.scrollHeight;
  setTimeout(() => { typing.remove(); log.push({ who: 'bot', id }); saveLog(); if (mode === 'bot') renderBot(); }, 420 + Math.random() * 380);
}

function userSay(text, id) {
  if (id === 'live') { startLive(); return; }
  log.push({ who: 'me', text });
  saveLog(); renderBot();
  botSay(id || detect(text));
}

/* ---- live mode (real counsellor) ---- */
function setHead() {
  const b = el.querySelector('.cb-head b'), sm = el.querySelector('.cb-head small');
  if (mode === 'bot') { b.textContent = L(UI.name); sm.textContent = L(UI.online); sm.classList.remove('away'); }
  else { b.textContent = L(LUI.title); sm.textContent = L(staffOnline ? LUI.on : LUI.off); sm.classList.toggle('away', !staffOnline); }
  input.placeholder = L(mode === 'bot' ? UI.ph : LUI.ph);
  el.querySelector('.cb-note').textContent = L(mode === 'bot' ? UI.note : LUI.note);
  el.querySelector('[data-restart]').hidden = mode !== 'bot';
  el.querySelector('[data-tobot]').hidden = mode === 'bot';
}

function liveItem(m) {
  if (m.sender === 'visitor') return `<div class="cb-msg me">${esc(m.body)}</div>`;
  if (m.sender === 'staff') return `<div class="cb-msg staff"><span class="who">${esc(L(LUI.staff))}</span>${esc(m.body)}</div>`;
  if (m.author === 'bot') return '';
  return `<div class="cb-sys">${esc(m.body)}</div>`;
}

function renderLive() {
  const action = liveStatus === 'closed'
    ? `<button type="button" data-live-new>${esc(L(LUI.again))}</button>`
    : `<button type="button" data-live-end>${esc(L(LUI.end))}</button>`;
  body.innerHTML = `<div class="cb-livebar"><span>${esc(L(LUI.title))} #${live.id}</span>${action}</div>${liveMsgs.map(liveItem).join('')}`;
  body.scrollTop = body.scrollHeight;
}

function renderForm(err = '') {
  const old = body.querySelector('.cb-form');
  const prev = old ? Object.fromEntries(new FormData(old)) : {};
  body.querySelector('.cb-form-wrap')?.remove();
  const wrap = document.createElement('div');
  wrap.className = 'cb-form-wrap';
  wrap.innerHTML = `<div class="cb-msg bot">${esc(L(LUI.form))}</div>
    <form class="cb-form" novalidate>
      <input name="name" maxlength="40" placeholder="${esc(L(LUI.name))}" value="${esc(prev.name || '')}" autocomplete="name">
      <input name="contact" maxlength="120" placeholder="${esc(L(LUI.contact))}" value="${esc(prev.contact || '')}" autocomplete="tel">
      <textarea name="message" maxlength="1000" rows="2" placeholder="${esc(L(LUI.msg))}">${esc(prev.message || '')}</textarea>
      <label><input type="checkbox" name="agree" ${prev.agree ? 'checked' : ''}> <span>${esc(L(LUI.agree))}</span></label>
      ${err ? `<p class="err">${esc(err)}</p>` : ''}
      <button type="submit">${esc(L(LUI.start))}</button>
    </form>`;
  body.append(wrap);
  body.scrollTop = body.scrollHeight;
  wrap.querySelector('[name=name]').focus();
  wrap.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    if (!String(f.name || '').trim() || String(f.contact || '').trim().length < 5) { renderForm(L(LUI.errC)); return; }
    if (!f.agree) { renderForm(L(LUI.errA)); return; }
    e.target.querySelector('button').disabled = true;
    const transcript = log.filter((m) => m.who === 'me').map((m) => m.text).slice(-8);
    try {
      const r = await chatApi('/api/chat/threads', { method: 'POST', body: { ...f, agree: true, lang: getLang(), transcript } });
      live = { id: r.id, token: r.token };
      localStorage.setItem(LIVE_KEY, JSON.stringify(live));
      enterLive();
    } catch { renderForm(L(LUI.errN)); }
  });
}

function startLive() {
  live = getLive();
  if (live) { enterLive(); return; }
  if (mode !== 'bot') { mode = 'bot'; setHead(); renderBot(); }
  renderForm();
}

function connect() {
  if (es) es.close();
  es = new EventSource(`/api/chat/threads/${live.id}/stream?token=${encodeURIComponent(live.token)}`);
  es.addEventListener('message', (ev) => {
    const { message } = JSON.parse(ev.data);
    if (liveMsgs.some((m) => m.id === message.id)) return;
    liveMsgs.push(message);
    if (mode === 'live') renderLive();
    if (message.sender === 'staff' && !el.classList.contains('is-open')) {
      fab.querySelector('.dot').hidden = false;
      fab.querySelector('.tip').textContent = L(LUI.arrived);
      fab.classList.add('show-tip');
      setTimeout(() => fab.classList.remove('show-tip'), 5000);
    }
  });
  es.addEventListener('presence', (ev) => { staffOnline = JSON.parse(ev.data).online; if (mode === 'live') setHead(); });
  es.addEventListener('status', (ev) => { liveStatus = JSON.parse(ev.data).status; if (mode === 'live') renderLive(); });
  es.onerror = () => { if (es && es.readyState === EventSource.CLOSED) setTimeout(() => { if (live) connect(); }, 4000); };
}

async function enterLive() {
  try {
    const r = await chatApi(`/api/chat/threads/${live.id}`);
    liveMsgs = r.messages; staffOnline = r.online; liveStatus = r.thread.status;
  } catch (e) {
    if (e.status === 404) { localStorage.removeItem(LIVE_KEY); live = null; es?.close(); es = null; startLive(); return; }
  }
  mode = 'live';
  setHead(); renderLive();
  if (!es) connect();
  setTimeout(() => input.focus(), 100);
}

function backToBot() {
  mode = 'bot';
  setHead();
  if (!log.length) log.push({ who: 'bot', id: 'greet' });
  renderBot();
}

/* ---- mount ---- */
export function mountChatbot() {
  if (document.getElementById('cb-fab')) return;
  const wrap = document.createElement('div');
  wrap.innerHTML = `
  <button class="cb-fab" id="cb-fab" type="button" aria-controls="cb-panel" aria-expanded="false" aria-label="${esc(L(UI.open))}">
    <img src="/img/brand/otter.png" alt="" width="50" height="50"><span class="dot"></span><span class="tip">${esc(L(UI.tip))}</span>
  </button>
  <section class="cb-panel" id="cb-panel" role="dialog" aria-label="${esc(L(UI.name))}">
    <div class="cb-head">
      <div class="av"><img src="/img/brand/otter.png" alt=""></div>
      <div><b></b><small></small></div>
      <button class="cb-tobot" type="button" data-tobot hidden>${esc(L(LUI.toBot))}</button>
      <button class="icon-btn" type="button" data-restart title="${esc(L(UI.restart))}" aria-label="${esc(L(UI.restart))}" style="margin-left:auto"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg></button>
      <button class="icon-btn x" type="button" aria-label="close">${ICON.close}</button>
    </div>
    <div class="cb-body" aria-live="polite"></div>
    <form class="cb-foot" autocomplete="off">
      <input type="text" maxlength="1000" aria-label="message">
      <button type="submit" aria-label="${esc(L(UI.send))}">${ICON.send}</button>
    </form>
    <div class="cb-note"></div>
  </section>`;
  document.body.append(...wrap.children);
  fab = document.getElementById('cb-fab');
  el = document.getElementById('cb-panel');
  body = el.querySelector('.cb-body');
  input = el.querySelector('.cb-foot input');
  setHead();

  try { log = JSON.parse(sessionStorage.getItem(STORE_KEY)) || []; } catch { log = []; }
  live = getLive();
  if (live) connect();                       // keep listening for counsellor replies on every page

  const open = (v) => {
    el.classList.toggle('is-open', v);
    fab.setAttribute('aria-expanded', String(v));
    fab.querySelector('.dot').hidden = true;
    sessionStorage.setItem('sc_chat_seen', '1');
    if (v) {
      if (live && mode !== 'live') enterLive();
      else if (mode === 'bot') { if (!log.length) { log.push({ who: 'bot', id: 'greet' }); saveLog(); } renderBot(); }
      setTimeout(() => input.focus(), 250);
    }
  };
  fab.addEventListener('click', () => open(!el.classList.contains('is-open')));
  el.querySelector('.x').addEventListener('click', () => open(false));
  el.querySelector('[data-restart]').addEventListener('click', () => { log = [{ who: 'bot', id: 'greet' }]; saveLog(); renderBot(); });
  el.querySelector('[data-tobot]').addEventListener('click', backToBot);
  el.querySelector('.cb-foot').addEventListener('submit', async (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) return;
    input.value = '';
    if (mode === 'live') {
      try {
        const r = await chatApi(`/api/chat/threads/${live.id}/messages`, { method: 'POST', body: { body: v } });
        if (!liveMsgs.some((m) => m.id === r.message.id)) liveMsgs.push(r.message);
        liveStatus = 'open';
        renderLive();
      } catch { input.value = v; }
    } else userSay(v);
  });
  body.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-say]');
    if (b) { userSay(b.textContent, b.dataset.say); return; }
    if (e.target.closest('[data-live-end]')) {
      await chatApi(`/api/chat/threads/${live.id}/close`, { method: 'POST' }).catch(() => {});
      liveStatus = 'closed'; renderLive();
      return;
    }
    if (e.target.closest('[data-live-new]')) {
      es?.close(); es = null; localStorage.removeItem(LIVE_KEY); live = null; liveMsgs = [];
      startLive();
    }
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && el.classList.contains('is-open')) open(false); });
  window.addEventListener('sc:livechat', () => { if (!el.classList.contains('is-open')) open(true); startLive(); });

  if (sessionStorage.getItem('sc_chat_seen')) fab.querySelector('.dot').hidden = true;
  else setTimeout(() => { fab.classList.add('show-tip'); setTimeout(() => fab.classList.remove('show-tip'), 4200); }, 2600);

  window.addEventListener('langchange', () => {
    fab.querySelector('.tip').textContent = L(UI.tip);
    el.querySelector('[data-tobot]').textContent = L(LUI.toBot);
    setHead();
    if (mode === 'live') renderLive(); else if (log.length) renderBot();
  });
}
