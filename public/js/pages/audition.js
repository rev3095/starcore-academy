import { init, $, $$, esc, reveal, onLang, fillCopy, modal, lightbox, ICON } from '../core/app.js';
import { t, L, price } from '../core/i18n.js';
import { CONTACT, EVENTS, FESTIVAL_PACKAGES, CAMPS } from '../data/content.js';
import { evTitle, evDate, year, photo, poster } from '../data/helpers.js';

init('audition');

const X = (ko, en, ja, zh) => ({ ko, en, ja, zh });
const C = {
  hero: {
    sub: X('무대 위에서, 기획사가 직접 선발합니다', 'On stage, agencies scout you in person', '舞台の上で、事務所が直接選抜します', '在舞台上，由經紀公司親自選拔'),
    lead: X('공연형 연합오디션 페스티벌, 매달 열리는 기획사 내방오디션, 글로벌 캠프까지 — 스타코어의 모든 오디션 일정을 시간순으로 확인하세요.', 'Showcase festivals, monthly in-house auditions and global camps — every STARCORE audition, in chronological order.', '公演型合同オーディション、毎月の来訪オーディション、グローバルキャンプまで。すべての日程を時系列で確認できます。', '演出型聯合試鏡音樂節、每月到府試鏡與全球訓練營——依時間順序查看所有試鏡日程。'),
  },
  sched: { title: X('오디션 일정', 'Audition schedule', 'オーディション日程', '試鏡日程') },
  inhouse: {
    title: X('매달 6–8회, 기획사가 직접 찾아오는 내방오디션', '6–8 times a month, agencies come to you', '毎月6〜8回、事務所が直接訪れる来訪オーディション', '每月6–8次，經紀公司親自來訪的到府試鏡'),
    lead: X('스타코어는 학생이 찾아가는 오디션이 아니라, 기획사 A&R·신인개발팀이 직접 방문해 실력·이미지·가능성을 현장에서 평가하는 내방오디션 시스템을 운영합니다.', 'Instead of you chasing auditions, agency A&R and new-talent teams visit STARCORE and evaluate skills, image and potential on site.', '学生が訪ねるのではなく、事務所のA&R・新人開発チームが直接訪れ、実力・イメージ・可能性を現場で評価する来訪オーディションを運営しています。', 'STARCORE 營運由經紀公司A&R與新人開發團隊親自到訪、現場評估實力、形象與潛力的到府試鏡系統。'),
  },
  guide: {
    title: X('페스티벌 참가 안내', 'How the festival works', 'フェスティバル参加案内', '音樂節參加說明'),
    lead: X('오디션이 처음이어도 괜찮습니다. 온라인 피드백 시스템으로 3주간 트레이닝을 받고, 오프라인 피드백·리허설로 무대 적응력을 높인 뒤 국내 최대 규모의 공연형 연합오디션 무대에 오릅니다. 매회 100건 이상의 캐스팅이 이루어집니다.', 'First audition? No problem. Train for 3 weeks through our online feedback system, sharpen your stage readiness with offline feedback and rehearsal, then perform at one of Korea’s largest showcase auditions — with 100+ castings each edition.', 'オーディションが初めてでも大丈夫。オンラインフィードバックで3週間トレーニングし、オフラインのフィードバック・リハーサルで舞台に慣れてから、国内最大級の公演型合同オーディションに立ちます。毎回100件以上のキャスティング。', '第一次試鏡也沒關係。透過線上回饋系統訓練3週，再以線下回饋與彩排提升舞台適應力，登上國內最大規模的演出型聯合試鏡舞台。每屆超過100次選角。'),
    steps: [
      [X('신청 · 결제', 'Apply & pay', '申込・決済', '報名付款'), X('스토어에서 패키지를 선택하고 카드 · 간편결제로 신청합니다.', 'Choose a package in the store and pay by card or easy-pay.', 'ストアでパッケージを選び、カード・簡単決済で申し込みます。', '在商店選擇方案，以信用卡或行動支付報名。')],
      [X('안내 문자 수신', 'Welcome message', '案内SMS受信', '收到通知簡訊'), X('1–2일 이내 참가 안내 MMS가 발송됩니다.', 'A participation guide arrives by text within 1–2 days.', '1〜2日以内に参加案内のMMSが届きます。', '1–2天內寄送參加說明簡訊。')],
      [X('3주 온라인 트레이닝', '3 weeks online training', '3週間オンライン練習', '3週線上訓練'), X('오픈 채팅방 참여 후 ZOOM · 영상 피드백으로 트레이닝합니다.', 'Join the group chat and train with ZOOM and video feedback.', 'オープンチャット参加後、ZOOM・映像フィードバックで練習します。', '加入群組後以ZOOM與影片回饋訓練。')],
      [X('오프라인 피드백 · 공연', 'Offline feedback & stage', 'オフラインFB・本番', '線下回饋與演出'), X('잠실점 오프라인 피드백 · 리허설 후 페스티벌 무대에 오릅니다.', 'Offline feedback & rehearsal at Jamsil, then the festival stage.', '蚕室校でのフィードバック・リハーサル後、本番の舞台へ。', '於蠶室校線下回饋與彩排後登上音樂節舞台。')],
    ],
    need: X('온라인 트레이닝 준비물', 'For online training', 'オンライン練習の準備物', '線上訓練準備'),
    needs: X(['ZOOM 사용이 가능한 태블릿 등 모바일 기기', '개인 영상 촬영이 가능한 집 공간 또는 연습실', '줌 링크를 확인할 수 있는 개인 모바일 카카오톡'], ['A tablet or mobile device that runs ZOOM', 'A space at home or a studio to film yourself', 'Personal KakaoTalk to receive ZOOM links'], ['ZOOMが使えるタブレットなどのモバイル機器', '個人映像を撮影できる自宅スペースまたは練習室', 'ZOOMリンクを確認できる個人のカカオトーク'], ['可使用ZOOM的平板等行動裝置', '可拍攝個人影片的居家空間或練習室', '可接收ZOOM連結的個人KakaoTalk']),
    day: X('오프라인 피드백 & 공연 당일', 'Offline days', 'オフライン当日', '線下與演出當天'),
    days: X(['스타코어 잠실점으로 직접 방문', '페스티벌 의상 · 신발 · 액세서리 모두 지참', '그동안 준비했던 끼를 마음껏 방출!'], ['Come to STARCORE Jamsil in person', 'Bring your outfit, shoes and accessories', 'Show everything you’ve prepared!'], ['STARCORE蚕室校へ直接来校', '衣装・靴・アクセサリーをすべて持参', '準備してきた魅力を思いきり発揮！'], ['親自到 STARCORE 蠶室校', '攜帶服裝、鞋子與配件', '盡情展現你準備的一切！']),
    note: X('유의사항', 'Please note', 'ご注意', '注意事項'),
    notes: X(['본 페스티벌은 3주 트레이닝과 1주 오프라인 피드백으로 진행되어, 피드백 시작 후에는 환불이 불가합니다.', '공연 당일 참석이 불가능한 경우 페스티벌 진행이 어렵습니다.', '기획사 라인업은 페스티벌 1주 전 참가자에게 먼저 공지한 후 포스터로 공개합니다.', '이후 2차 오디션은 본인이 직접 회사에 방문해 진행합니다. 오프라인 수강 문의는 사이트 실시간 상담으로 해주세요.'], ['Fees are non-refundable once feedback has started (3 weeks training + 1 week offline feedback).', 'If you can’t attend on show day, we can’t run your festival participation.', 'The agency line-up is shared with participants a week before, then published on the poster.', 'Any 2nd-round audition afterwards takes place at the agency. Ask about offline classes via the live chat on this site.'], ['3週間の練習と1週間のオフラインFBで進行するため、FB開始後は返金できません。', '公演当日に参加できない場合、フェスの進行が困難です。', '事務所ラインナップはフェス1週間前に参加者へ先に告知し、その後ポスターで公開します。', 'その後の2次オーディションはご本人が事務所を訪問して行います。オフライン受講のお問い合わせはサイトのライブチャットへ。'], ['本音樂節含3週訓練與1週線下回饋，回饋開始後不予退款。', '若演出當天無法出席，將無法參加音樂節。', '經紀公司名單於音樂節前1週先通知參加者，再以海報公開。', '之後的二次試鏡需本人親自前往公司。實體課程請透過網站即時諮詢洽詢。']),
    pkg: X('2025 페스티벌 패키지 (23rd 기준)', 'Festival packages (as of the 23rd)', 'フェスパッケージ（第23回基準）', '音樂節方案（以第23屆為準）'),
    pkgNames: { basic: X('기본 패키지', 'Basic', '基本パッケージ', '基本方案'), dance: X('댄스 퍼포먼스', 'Dance performance', 'ダンスパフォーマンス', '舞蹈表演'), vocal: X('보컬 퍼포먼스', 'Vocal performance', 'ボーカルパフォーマンス', '聲樂表演'), full: X('댄스 + 보컬 FULL', 'Dance + vocal FULL', 'ダンス＋ボーカル FULL', '舞蹈＋聲樂 FULL') },
  },
  camp: {
    title: X('STARCORE GLOBAL CAMP', 'STARCORE GLOBAL CAMP', 'STARCORE GLOBAL CAMP', 'STARCORE GLOBAL CAMP'),
    lead: X('STARCORE CAMP는 아이돌 지망생을 위한 글로벌 트레이닝 프로그램입니다. K-POP 기획사 캐스팅 기회와 현직 K-POP 안무가 트레이닝으로, 짧은 기간 실력과 무대 경쟁력을 끌어올리고 기획사와 연결될 수 있는 캐스팅 기회를 제공합니다. 한국어 · 영어 · 일본어 · 중국어 과정으로 운영됩니다.', 'A global training programme for aspiring idols: agency casting opportunities and training with working K-POP choreographers raise your skills and stage power fast — run in Korean, English, Japanese and Chinese.', 'アイドル志望生のためのグローバルトレーニングプログラム。事務所キャスティングの機会と現役振付師のトレーニングで、短期間に実力と舞台力を高めます。韓・英・日・中コースで運営。', '為偶像練習生打造的全球訓練計畫。透過經紀公司選角機會與現役編舞師訓練，短期提升實力與舞台競爭力。提供韓、英、日、中文班。'),
    list: X(['캠프 트레이닝', '페스티벌 & 피드백', '캠프 데일리', '아이돌 헤어 · 메이크업 제공'], ['Camp training', 'Festival & feedback', 'Camp daily', 'Idol hair & make-up included'], ['キャンプトレーニング', 'フェス＆フィードバック', 'キャンプデイリー', 'ヘアメイク付き'], ['營隊訓練', '音樂節與回饋', '營隊日常', '提供偶像妝髮']),
    site: X('캠프 사이트', 'Camp website', 'キャンプサイト', '訓練營網站'),
    store: X('캠프 신청', 'Register', 'キャンプ申込', '報名訓練營'),
  },
  posters: { title: X('역대 페스티벌 포스터', 'Festival poster archive', '歴代フェスポスター', '歷屆音樂節海報') },
  faq: {
    title: X('자주 묻는 질문', 'FAQ', 'よくある質問', '常見問題'),
    items: [
      [X('오디션 경험이 없어도 참여할 수 있나요?', 'Can I join without any audition experience?', 'オーディション経験がなくても参加できますか？', '沒有試鏡經驗也能參加嗎？'), X('네. 페스티벌은 3주 온라인 트레이닝과 1주 오프라인 피드백 · 리허설을 거쳐 무대에 오르기 때문에 처음이어도 충분히 준비할 수 있어요.', 'Yes. You get 3 weeks of online training and a week of offline feedback & rehearsal before the stage.', 'はい。3週間のオンライン練習と1週間のオフラインFB・リハを経て舞台に立つので、初めてでも十分に準備できます。', '可以。登台前有3週線上訓練與1週線下回饋與彩排，第一次也能充分準備。')],
      [X('어떤 기획사가 참석하나요?', 'Which agencies attend?', 'どの事務所が参加しますか？', '有哪些經紀公司參加？'), X('매회 국내 60–70개 기획사의 A&R · 신인개발팀이 참석합니다. 라인업은 페스티벌 1주 전 참가자에게 먼저 공지됩니다.', 'A&R teams from 60–70 agencies attend each edition. The line-up is announced to participants a week before.', '毎回国内60〜70社のA&R・新人開発チームが参加します。ラインナップは1週間前に参加者へ告知します。', '每屆有60–70家經紀公司的A&R與新人開發團隊出席，名單於1週前通知參加者。')],
      [X('지방이나 해외에 살아도 참여 가능한가요?', 'Can I join from outside Seoul or abroad?', '地方や海外在住でも参加できますか？', '住在外地或海外也能參加嗎？'), X('온라인 트레이닝은 어디서나 가능합니다. 오프라인 피드백과 공연 당일에는 스타코어 잠실점 방문이 필요해요.', 'Online training works anywhere; you’ll need to come to STARCORE Jamsil for the offline feedback and show day.', 'オンライン練習はどこからでも可能です。オフラインFBと公演当日は蚕室校への来校が必要です。', '線上訓練隨處可參加；線下回饋與演出當天需到蠶室校。')],
      [X('합격하면 어떻게 진행되나요?', 'What happens if I’m scouted?', '合格したらどうなりますか？', '被選中後如何進行？'), X('현장 캐스팅 또는 미팅 제안을 받으면, 이후 2차 오디션은 본인이 직접 기획사에 방문해 진행합니다. 스타코어가 준비 과정을 함께 관리해 드려요.', 'After an on-site casting or meeting offer, the 2nd-round audition takes place at the agency — STARCORE helps you prepare.', '現場キャスティングやミーティング提案を受けた後、2次オーディションは本人が事務所で受けます。準備はSTARCOREがサポートします。', '獲得現場選角或面談邀約後，二次試鏡需本人到公司進行，STARCORE 會協助準備。')],
      [X('내방오디션은 누구나 볼 수 있나요?', 'Who can take in-house auditions?', '来訪オーディションは誰でも受けられますか？', '到府試鏡誰都能參加嗎？'), X('스타코어 수강생을 대상으로 매달 6–8회 진행되며, 온라인 수강생은 영상으로 참여할 수 있습니다.', 'They’re for STARCORE students (6–8 a month); online students take part by video.', 'STARCORE受講生を対象に毎月6〜8回実施し、オンライン受講生は映像で参加できます。', '以 STARCORE 學員為對象，每月6–8次，線上學員可用影片參加。')],
      [X('환불은 어떻게 되나요?', 'What is the refund policy?', '返金はどうなりますか？', '退款如何處理？'), X('페스티벌은 피드백(트레이닝) 시작 후 환불이 불가합니다. 정규 클래스는 학원법 시행령의 교습비 반환 기준을 따릅니다.', 'Festival fees are non-refundable once feedback starts. Regular classes follow the statutory tuition-refund rules.', 'フェスはFB開始後の返金不可。定期クラスは学院法施行令の返金基準に従います。', '音樂節於回饋開始後不予退款；常態課程依補習班法施行令之退費標準。')],
    ],
  },
};

/* ------------------------------------------------------------------ helpers */
const statusBadge = (s) => `<span class="badge ${s === 'open' ? 'open' : s === 'soon' ? 'soon' : 'line'}">${t(`s.${s}`)}</span>`;
const typeBadge = (e) => `<span class="badge ${e.type === 'camp' ? 'soon' : ''}">${t(`type.${e.type}`)}</span>`;
let filter = 'all', sortDesc = true;

function eventModal(e) {
  const img = e.poster ? poster(e.poster) : photo(e.photo);
  const isFest = ['festival', 'global', 'summer'].includes(e.type);
  modal(`
    <div class="p-modal">
      <div class="ph" style="aspect-ratio:${e.poster ? '3/4' : '4/3'}">${img ? `<img src="${img}" alt="${esc(evTitle(e))}" style="object-fit:cover">` : ''}</div>
      <div>
        <div class="chip-row">${typeBadge(e)}${statusBadge(e.status)}</div>
        <h3>${esc(evTitle(e))}</h3>
        <p class="mono muted">${esc(evDate(e))}</p>
        ${e.note ? `<p class="desc">${esc(L(e.note))}</p>` : ''}
        <p class="desc">${t(isFest ? 'st.desc.festival' : e.type === 'camp' ? 'st.desc.camp' : 'st.desc.event')}</p>
        ${e.photo && e.poster ? `<img src="${photo(e.photo)}" alt="" style="border-radius:14px;margin:12px 0" loading="lazy">` : ''}
        <div class="btn-row" style="margin-top:20px">
          ${e.status === 'open' ? `<a class="btn btn-mint" href="/store?cat=${isFest ? 'festival' : 'camp'}">${t('c.apply')} ${ICON.arrow}</a>` : ''}
          <a class="btn btn-ghost" href="/contact">${t('c.consult')}</a>
        </div>
      </div>
    </div>`, { label: evTitle(e) });
}

/* ------------------------------------------------------------------ sections */
function renderFeature() {
  const fest = EVENTS.find((x) => x.status === 'open' && x.type === 'festival');
  const camp = CAMPS.find((c) => c.status === 'open');
  let html = '';
  if (fest) html += `
    <article class="feature-ev reveal">
      <div class="media"><img src="/img/festival/f24.webp" alt="" style="height:100%"></div>
      <div class="body">
        <div class="chip-row">${statusBadge('open')}<span class="badge" style="background:rgba(255,255,255,.08);color:#cfd8d5">NEXT FESTIVAL</span></div>
        <h3>${esc(evTitle(fest))}</h3>
        <p>${esc(L(X('국내 60–70개 기획사가 현장에서 직접 선발하는 공연형 연합오디션. 3주 온라인 트레이닝과 오프라인 피드백 · 리허설 후 무대에 오릅니다.', 'A showcase audition where 60–70 agencies scout on site — 3 weeks online training, offline feedback & rehearsal, then the stage.', '国内60〜70社が現場で選抜する公演型合同オーディション。3週間の練習とオフラインFB・リハ後に本番。', '由60–70家經紀公司現場選拔的演出型聯合試鏡，3週線上訓練與線下回饋彩排後登台。')))}</p>
        <div class="meta">
          <div><b>DATE</b>${esc(L(X('2026년 11월', 'November 2026', '2026年11月', '2026年11月')))}</div>
          <div><b>SEATS</b>${esc(L(X('매회 약 100명 · 선착순', '~100 per edition', '毎回約100名・先着順', '每屆約100名・額滿為止')))}</div>
          <div><b>AGENCIES</b>60–70</div>
        </div>
        <div class="btn-row"><a class="btn btn-mint" href="/store?cat=festival">${t('c.apply')} ${ICON.arrow}</a><a class="btn btn-ghost" style="--fg:#fff;--bd:rgba(255,255,255,.25)" href="#festival-guide">${t('c.more')}</a></div>
      </div>
    </article>`;
  if (camp) html += `
    <article class="feature-ev light reveal">
      <div class="media"><img src="/img/camp/${camp.id}-0.webp" alt="${esc(camp.title)}" style="height:100%"></div>
      <div class="body">
        <div class="chip-row"><span class="badge open">${t('s.open')}</span><span class="badge soon">GLOBAL CAMP</span></div>
        <h3>${esc(camp.title)}</h3>
        <p class="muted" style="color:var(--ink-2)">${esc(L(camp.note))}</p>
        <div class="meta" style="color:var(--ink-2)">
          <div><b style="color:var(--mint-600)">CAMP</b>${esc(campDate(camp))}</div>
          <div><b style="color:var(--mint-600)">APPLY</b>${esc(camp.apply)}</div>
          <div><b style="color:var(--mint-600)">FEE</b>${esc(camp.price)}</div>
        </div>
        <div class="btn-row"><a class="btn btn-mint" href="${camp.url}" target="_blank" rel="noopener">${t('c.apply')} ↗</a><button class="btn btn-ghost" type="button" data-camp="${camp.id}">${t('c.more')}</button></div>
      </div>
    </article>`;
  $('#feature').innerHTML = html;
  $$('#feature [data-camp]').forEach((b) => b.addEventListener('click', () => campModal(CAMPS.find((c) => c.id === b.dataset.camp))));
}

const campDate = (c) => (c.end ? `${c.date.replaceAll('-', '.')} – ${c.end.slice(5).replace('-', '.')}` : c.date.replaceAll('-', '.'));
const CL = {
  apply: X('접수 기간', 'Applications', '受付期間', '報名期間'), fee: X('참가비', 'Fee', '参加費', '費用'), parent: X('보호자 동반 추가', 'Parent add-on', '保護者同伴追加', '家長同行加購'),
  tracks: X('운영 언어', 'Language tracks', '言語コース', '語言班別'), place: X('장소', 'Venue', '会場', '地點'), benefits: X('캠프 혜택', 'What’s included', 'キャンプ特典', '營隊內容'),
  hl: X('하이라이트', 'Highlights', 'ハイライト', '精彩重點'), site: X('캠프 사이트에서 보기', 'View on the camp site', 'キャンプサイトで見る', '前往營隊網站'),
  title: X('역대 글로벌 캠프 한눈에 보기', 'Every global camp at a glance', '歴代グローバルキャンプ一覧', '歷屆全球訓練營一覽'),
  lead: X('캠프 사이트(starcorecamp.com)에 접속하기 전에, 회차별 일정 · 참가비 · 운영 언어 · 프로그램을 여기서 먼저 확인하세요.', 'Check each camp’s dates, fees, language tracks and programme here before visiting starcorecamp.com.', 'キャンプサイト（starcorecamp.com）へ移動する前に、回ごとの日程・参加費・言語・プログラムをここで確認できます。', '前往營隊網站（starcorecamp.com）之前，可先在此查看各期日程、費用、語言與內容。'),
  source: X('출처: starcorecamp.com (2026.11 기준 요약)', 'Source: starcorecamp.com (summary as of Nov 2026)', '出典：starcorecamp.com（2026.11時点）', '資料來源：starcorecamp.com（2026.11 整理）'),
};

function campModal(c) {
  const imgs = Array.from({ length: c.imgs }, (_, i) => `/img/camp/${c.id}-${i}.webp`);
  const cover = c.poster || imgs[0] || '';
  const row = (k, v) => (v ? `<div class="sum-row" style="gap:16px"><span class="muted">${esc(L(k))}</span><span style="text-align:right">${esc(v)}</span></div>` : '');
  modal(`
    <div class="p-modal">
      <div>
        <div class="ph" style="aspect-ratio:auto;background:#fff">${cover ? `<img src="${cover}" alt="${esc(c.title)}" style="object-fit:contain;max-height:520px;margin:auto">` : ''}</div>
        ${imgs.length > 1 ? `<div class="grid g3" style="gap:8px;margin-top:10px">${imgs.slice(1).map((src) => `<img src="${src}" alt="" loading="lazy" style="border-radius:10px;aspect-ratio:4/3;object-fit:cover;cursor:zoom-in" data-zoom="${src}">`).join('')}</div>` : ''}
      </div>
      <div>
        <div class="chip-row">${statusBadge(c.status)}<span class="badge soon">${esc(L(c.season))}</span></div>
        <h3>${esc(c.title)}</h3>
        <p class="mono muted">${esc(campDate(c))}</p>
        <div style="margin:18px 0">
          ${row(CL.apply, c.apply)}${row(CL.fee, c.price)}${row(CL.parent, c.parent)}${c.place ? row(CL.place, L(c.place)) : ''}${c.tracks ? row(CL.tracks, c.tracks.join(' · ')) : ''}
        </div>
        <b style="font-size:14px">${esc(L(CL.benefits))}</b>
        <ul class="steps-list" style="margin:10px 0 18px">${c.benefits.map((b) => `<li>${esc(L(b))}</li>`).join('')}</ul>
        ${c.highlights ? `<b style="font-size:14px">${esc(L(CL.hl))}</b><p class="desc" style="margin-top:8px">${esc(L(c.highlights))}</p>` : ''}
        ${c.note ? `<p class="hint">${esc(L(c.note))}</p>` : ''}
        <div class="btn-row" style="margin-top:20px"><a class="btn btn-mint" href="${c.url}" target="_blank" rel="noopener">${esc(L(CL.site))} ↗</a><button class="btn btn-ghost" type="button" data-livechat>${t('c.live')}</button></div>
        <p class="hint" style="margin-top:14px">${esc(L(CL.source))}</p>
      </div>
    </div>`, { label: c.title }).el.querySelectorAll('[data-zoom]').forEach((im) => im.addEventListener('click', () => lightbox(im.dataset.zoom)));
}

function renderCampEditions() {
  $('#camp-editions').innerHTML = `
    <div class="sec-head reveal" style="margin-bottom:32px"><div><p class="eyebrow">Camp Archive</p><h3 class="h2">${esc(L(CL.title))}</h3></div><p class="lead" style="font-size:16px">${esc(L(CL.lead))}</p></div>
    <div class="camp-grid">${CAMPS.map((c) => `
      <article class="camp-card reveal" data-camp="${c.id}" tabindex="0" role="button" aria-label="${esc(c.title)}">
        <div class="ph"><img src="${c.poster || `/img/camp/${c.id}-0.webp`}" alt="" loading="lazy"></div>
        <div class="bd">
          <div class="chip-row" style="gap:6px">${statusBadge(c.status)}<span class="badge line">${esc(L(c.season))}</span></div>
          <h4>${esc(c.title)}</h4>
          <p class="mono" style="font-size:13px;margin:0;color:var(--mint-700)">${esc(campDate(c))}</p>
          <dl>${c.apply ? `<div><dt>${esc(L(CL.apply))}</dt><dd>${esc(c.apply)}</dd></div>` : ''}${c.price ? `<div><dt>${esc(L(CL.fee))}</dt><dd>${esc(c.price)}</dd></div>` : ''}${c.tracks ? `<div><dt>${esc(L(CL.tracks))}</dt><dd>${esc(c.tracks.join(' · '))}</dd></div>` : ''}</dl>
          <span class="link" style="font-size:14px">${t('c.more')} →</span>
        </div>
      </article>`).join('')}</div>
    <p class="hint" style="margin-top:20px">${esc(L(CL.source))}</p>`;
  $$('#camp-editions [data-camp]').forEach((el) => {
    const open = () => campModal(CAMPS.find((c) => c.id === el.dataset.camp));
    el.addEventListener('click', open);
    el.addEventListener('keydown', (e) => e.key === 'Enter' && open());
  });
}

function renderTimeline() {
  const groups = { all: () => true, festival: (e) => ['festival', 'global', 'summer'].includes(e.type), camp: (e) => e.type === 'camp' };
  $('#filters').innerHTML = [['all', t('type.all')], ['festival', t('type.festival')], ['camp', t('type.camp')]]
    .map(([k, lab]) => `<button class="chip" type="button" data-filter="${k}" aria-pressed="${filter === k}">${esc(lab)} <span class="mono" style="font-size:11px;opacity:.6">${EVENTS.filter(groups[k]).length}</span></button>`).join('');
  $('#sort').innerHTML = `<button type="button" data-sort="desc" aria-pressed="${sortDesc}">${esc(L(X('최신순', 'Newest', '新しい順', '最新')))}</button><button type="button" data-sort="asc" aria-pressed="${!sortDesc}">${esc(L(X('과거순', 'Oldest', '古い順', '最早')))}</button>`;
  const list = EVENTS.filter(groups[filter]).sort((a, b) => (sortDesc ? -1 : 1) * String(a.date).localeCompare(String(b.date)));
  let lastYear = null;
  $('#timeline').innerHTML = list.map((e) => {
    const y = year(e);
    const head = y !== lastYear ? `<div class="tl-year">${y}</div>` : '';
    lastYear = y;
    return `${head}<div class="tl" data-ev="${e.id}" tabindex="0" role="button">
      <span class="date">${esc(e.type === 'founded' ? 'SINCE 2013' : evDate(e))}</span>
      <span class="type">${typeBadge(e)}</span>
      <span class="title">${esc(evTitle(e))}${e.note ? `<small>${esc(L(e.note))}</small>` : ''}</span>
      <span>${statusBadge(e.status)}</span>
      <span class="thumb">${e.photo ? `<img src="${photo(e.photo)}" alt="" loading="lazy">` : ''}</span>
    </div>`;
  }).join('');
  $$('[data-filter]').forEach((b) => b.addEventListener('click', () => { filter = b.dataset.filter; renderTimeline(); }));
  $$('[data-sort]').forEach((b) => b.addEventListener('click', () => { sortDesc = b.dataset.sort === 'desc'; renderTimeline(); }));
  $$('[data-ev]').forEach((el) => {
    const ev = EVENTS.find((x) => x.id === el.dataset.ev);
    if (ev.type === 'founded') { el.style.cursor = 'default'; return; }
    const camp = CAMPS.find((c) => c.id === ev.id);
    const open = () => (camp ? campModal(camp) : eventModal(ev));
    el.addEventListener('click', open);
    el.addEventListener('keydown', (k) => k.key === 'Enter' && open());
  });
}

function renderInhouse() {
  $('#inhouse-body').innerHTML = `
    <div class="compare reveal" style="margin-top:0">
      <div class="a"><h5>${esc(L(X('일반 오디션', 'Typical audition', '一般オーディション', '一般試鏡')))}</h5>→ ${esc(L(X('학생이 영상 보내고', 'You send a video', '映像を送る', '寄出影片')))}<br>→ ${esc(L(X('연락 기다리지만', 'You wait for a call', '連絡を待つ', '等待聯絡')))}<br>→ ${esc(L(X('거의 답 없음', 'Rarely hear back', 'ほぼ返事なし', '幾乎沒有回音')))}</div>
      <div class="b"><h5 class="mint-text">${esc(L(X('스타코어 내방오디션', 'STARCORE in-house', 'STARCORE来訪オーディション', 'STARCORE 到府試鏡')))}</h5>→ ${esc(L(X('기획사 A&R · 신인개발팀이 직접 방문', 'Agency A&R teams visit in person', '事務所A&Rが直接来訪', 'A&R團隊親自到訪')))}<br>→ ${esc(L(X('실력 · 이미지 · 가능성을 현장에서 평가', 'Skills, image & potential judged on site', '実力・イメージ・可能性を現場で評価', '現場評估實力、形象與潛力')))}<br>→ ${esc(L(X('연습생 · 추가 미팅 · 오디션 제안', 'Trainee, meeting & audition offers', '練習生・追加ミーティング・オーディション提案', '練習生、面談與試鏡邀約')))}</div>
    </div>`;
}

function renderGuide() {
  const g = C.guide;
  $('#flow').innerHTML = g.steps.map(([h, p]) => `<div class="reveal"><h5>${esc(L(h))}</h5><p>${esc(L(p))}</p></div>`).join('');
  $('#guide-cards').innerHTML = [[g.need, g.needs], [g.day, g.days], [g.note, g.notes]].map(([h, li], i) => `
    <div class="card ${i === 2 ? '' : 'soft'} reveal"><h4 class="h3">${esc(L(h))}</h4><ul class="steps-list" style="margin-top:14px">${L(li).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
  $('#pkg-title').textContent = L(g.pkg);
  $('#packages').innerHTML = FESTIVAL_PACKAGES.map((p, i) => `
    <div class="price-card ${i === 3 ? 'featured' : ''} reveal">
      <h4>${esc(L(g.pkgNames[p.key]))}</h4>
      <div class="price"><b style="font-size:30px">${price(p.price)}</b></div>
      <s class="muted" style="font-size:13px;margin-top:-12px;margin-bottom:12px">${price(p.regular)}</s>
      <ul>${L(p.items).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <a class="btn btn-ghost btn-sm" href="/store?cat=festival">${t('c.apply')} ${ICON.arrow}</a>
    </div>`).join('');
}

function renderCamp() {
  const camps = EVENTS.filter((e) => e.type === 'camp');
  $('#camp-body').innerHTML = `
    <div class="split">
      <div class="media reveal" style="aspect-ratio:3/2"><img src="/img/curriculum/camp.webp" alt="STARCORE CAMP" loading="lazy"></div>
      <div class="reveal">
        <p class="eyebrow">Global Camp</p>
        <h2 class="h1" style="font-family:var(--f-display);font-weight:300">${esc(L(C.camp.title))}</h2>
        <p class="lead">${esc(L(C.camp.lead))}</p>
        <div class="chip-row" style="margin:24px 0">${L(C.camp.list).map((x) => `<span class="chip" style="cursor:default">${esc(x)}</span>`).join('')}</div>
        <div class="events" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:28px">${camps.map((e) => `<span class="ev"><span class="d">${esc(evDate(e))}</span>${esc(e.label || '')}</span>`).join('')}</div>
        <div class="btn-row"><a class="btn btn-mint" href="${CONTACT.camp}" target="_blank" rel="noopener">${esc(L(C.camp.site))} ${ICON.arrow}</a><a class="btn btn-ghost" href="/store?cat=camp">${esc(L(C.camp.store))}</a></div>
      </div>
    </div>`;
}

function renderPosters() {
  const list = EVENTS.filter((e) => e.poster).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  $('#poster-grid').innerHTML = list.map((e) => `<figure class="reveal" data-src="${poster(e.poster)}"><img src="${poster(e.poster)}" alt="${esc(evTitle(e))}" loading="lazy"><figcaption><span class="badge ink">${esc(evTitle(e, true))}</span></figcaption></figure>`).join('');
  $$('#poster-grid figure').forEach((f) => f.addEventListener('click', () => lightbox(f.dataset.src)));
}

function renderFaq() {
  $('#faq-list').innerHTML = C.faq.items.map(([q, a]) => `<details class="reveal"><summary>${esc(L(q))}</summary><div class="a">${esc(L(a))}</div></details>`).join('');
}

function render() {
  fillCopy(C);
  renderFeature(); renderTimeline(); renderInhouse(); renderGuide(); renderCamp(); renderCampEditions(); renderPosters(); renderFaq();
  reveal();
}
render();
onLang(render);
