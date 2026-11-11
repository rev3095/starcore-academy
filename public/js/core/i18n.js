/* ==========================================================================
   i18n — ko (default) · en · ja · zh (Traditional)
   Static markup:  data-i18n="key"  data-i18n-html="key"  data-i18n-ph="key"  data-i18n-aria="key"
   Scripts:        t('key', {var})   L({ko,en,ja,zh})
   ========================================================================== */
export const LANGS = ['ko', 'ja', 'zh', 'en'];
export const LANG_LABEL = { ko: 'KO', ja: 'JA', zh: 'ZH', en: 'EN' };
const ORDER = ['ko', 'en', 'ja', 'zh']; // column order in DICT rows

const D = {
  /* nav & common */
  'nav.login': ['로그인', 'Log in', 'ログイン', '登入'],
  'nav.logout': ['로그아웃', 'Log out', 'ログアウト', '登出'],
  'nav.mypage': ['마이페이지', 'My page', 'マイページ', '會員中心'],
  'nav.cart': ['장바구니', 'Cart', 'カート', '購物車'],
  'nav.menu': ['메뉴', 'Menu', 'メニュー', '選單'],
  'nav.contact': ['상담 예약', 'Book a consultation', '相談予約', '預約諮詢'],
  'nav.passers': ['합격자', 'Results', '合格者', '合格者'],
  'nav.admin': ['관리자', 'Admin', '管理者', '管理員'],
  'c.close': ['닫기', 'Close', '閉じる', '關閉'],
  'c.consult': ['상담 문의하기', 'Book a consultation', '相談を予約する', '預約諮詢'],
  'c.live': ['실시간 채팅 상담', 'Live chat with us', 'ライブチャット相談', '線上即時諮詢'],
  'c.call': ['전화 상담', 'Call us', '電話で相談', '電話諮詢'],
  'c.apply': ['신청하기', 'Apply now', '申し込む', '立即報名'],
  'c.more': ['자세히 보기', 'Learn more', '詳しく見る', '了解更多'],
  'c.viewAll': ['전체 보기', 'View all', 'すべて見る', '查看全部'],
  'c.back': ['목록으로', 'Back to list', '一覧へ戻る', '返回列表'],
  'c.loading': ['불러오는 중…', 'Loading…', '読み込み中…', '載入中…'],
  'c.error': ['일시적인 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.', 'Something went wrong. Please try again.', 'エラーが発生しました。しばらくしてから再度お試しください。', '發生暫時性錯誤，請稍後再試。'],
  'c.won': ['원', 'KRW', 'ウォン', '韓元'],
  'c.month': ['월', '/ month', '月', '每月'],
  'c.free': ['무료', 'Free', '無料', '免費'],
  's.open': ['접수중', 'Open', '受付中', '報名中'],
  's.closed': ['종료', 'Closed', '終了', '已結束'],
  's.soon': ['오픈 예정', 'Coming soon', '近日公開', '即將開放'],
  's.soldout': ['판매종료', 'Sold out', '販売終了', '已售完'],
  's.members': ['수강생 전용', 'Students only', '受講生専用', '學員專用'],
  's.sale': ['할인', 'Sale', 'セール', '特價'],

  /* footer */
  'f.tagline': ['별이 되는 지름길, STARCORE', 'The shortest path to becoming a star.', 'スターへの近道、STARCORE', '成為明星的捷徑，STARCORE'],
  'f.address': ['서울 송파구 가락로 147, 송현빌딩 2층·5층', '2F & 5F Songhyeon Bldg., 147 Garak-ro, Songpa-gu, Seoul', 'ソウル特別市 松坡区 可楽路147 松峴ビル 2F・5F', '首爾特別市松坡區可樂路147 松峴大樓 2樓・5樓'],
  'f.hours': ['상담 가능 시간', 'Consultation hours', '相談受付時間', '諮詢時間'],
  'f.weekday': ['월–금 13:00 – 21:30', 'Mon–Fri 13:00 – 21:30', '月–金 13:00 – 21:30', '週一至週五 13:00 – 21:30'],
  'f.sat': ['토 12:00 – 18:00', 'Sat 12:00 – 18:00', '土 12:00 – 18:00', '週六 12:00 – 18:00'],
  'f.closed': ['일요일 · 공휴일 휴무', 'Closed on Sundays & public holidays', '日曜・祝日は休業', '週日及國定假日休息'],
  'f.menu': ['바로가기', 'Explore', 'メニュー', '快速連結'],
  'f.contact': ['문의', 'Contact', 'お問い合わせ', '聯絡'],
  'f.privacy': ['개인정보처리방침', 'Privacy policy', '個人情報保護方針', '隱私權政策'],
  'f.terms': ['이용약관', 'Terms of use', '利用規約', '使用條款'],
  'f.refund': ['환불정책', 'Refund policy', '返金ポリシー', '退款政策'],
  'f.copy': ['© 2013–2026 STARCORE Academy. All rights reserved.', '© 2013–2026 STARCORE Academy. All rights reserved.', '© 2013–2026 STARCORE Academy. All rights reserved.', '© 2013–2026 STARCORE Academy. All rights reserved.'],

  /* event naming */
  'ev.festival': ['{n}th 스타코어 페스티벌', '{n}th STARCORE Festival', '第{n}回 STARCOREフェスティバル', '第{n}屆 STARCORE 音樂節'],
  'ev.global': ['스타코어 글로벌 페스티벌', 'STARCORE Global Festival', 'STARCOREグローバルフェスティバル', 'STARCORE 全球音樂節'],
  'ev.summer': ['스타코어 썸머 페스티벌', 'STARCORE Summer Festival', 'STARCOREサマーフェスティバル', 'STARCORE 夏日音樂節'],
  'ev.camp': ['스타코어 글로벌 캠프', 'STARCORE Global Camp', 'STARCOREグローバルキャンプ', 'STARCORE 全球訓練營'],
  'ev.founded': ['스타코어 설립', 'STARCORE founded', 'STARCORE設立', 'STARCORE 成立'],
  'ev.short.festival': ['{n}th 페스티벌', '{n}th Festival', '第{n}回フェス', '第{n}屆音樂節'],
  'ev.short.global': ['글로벌 페스티벌', 'Global Festival', 'グローバルフェス', '全球音樂節'],
  'ev.short.summer': ['썸머 페스티벌', 'Summer Festival', 'サマーフェス', '夏日音樂節'],
  'ev.short.camp': ['글로벌 캠프', 'Global Camp', 'グローバルキャンプ', '全球訓練營'],
  'ev.short.founded': ['아카데미 설립', 'Academy founded', 'アカデミー設立', '學院成立'],
  'type.festival': ['페스티벌', 'Festival', 'フェスティバル', '音樂節'],
  'type.camp': ['캠프', 'Camp', 'キャンプ', '訓練營'],
  'type.global': ['글로벌', 'Global', 'グローバル', '全球'],
  'type.summer': ['썸머', 'Summer', 'サマー', '夏日'],
  'type.founded': ['설립', 'Founded', '設立', '成立'],
  'type.all': ['전체', 'All', 'すべて', '全部'],

  /* home */
  'home.scroll': ['SCROLL', 'SCROLL', 'SCROLL', 'SCROLL'],
  'home.ph.title': ['합격으로 증명합니다', 'Proven by results', '合格で証明します', '用合格證明實力'],
  'home.ph.lead': ['2014년 첫 무대부터 지금까지 — 스타코어 수강생들이 기획사 앞에서 증명해 온 오디션 합격의 기록입니다.', 'From our first stage in 2014 to today — the audition record our trainees have proven in front of agencies.', '2014年の初ステージから現在まで。STARCOREの受講生が事務所の前で証明してきたオーディション合格の記録です。', '從2014年的第一個舞台至今——STARCORE 學員在經紀公司面前證明實力的試鏡合格紀錄。'],
  'home.ph.count': ['누적 오디션 합격 건수', 'Cumulative audition passes', '累計オーディション合格数', '累計試鏡合格次數'],
  'home.ph.since': ['2013 — 2026 · 연합오디션·내방오디션 합격 포함', '2013 — 2026 · incl. showcase & in-house auditions', '2013 — 2026 · 合同・来訪オーディション含む', '2013 — 2026 · 含聯合試鏡與到府試鏡'],
  'home.ph.passes': ['누적 합격', 'passes', '件の合格', '次合格'],
  'home.ph.festivals': ['페스티벌 {n}회 개최', '{n} festivals held', 'フェスティバル{n}回開催', '舉辦{n}場音樂節'],
  'home.ph.expand': ['연도별 기록 펼쳐보기 ({n}년)', 'Show the year-by-year record ({n} years)', '年度別の記録を見る（{n}年分）', '展開年度紀錄（{n}年）'],
  'home.ph.collapse': ['기록 접기', 'Hide the record', '記録を閉じる', '收合紀錄'],
  'home.ph.final': ['최종 합격 기획사', 'Final-round passes', '最終合格した事務所', '最終合格經紀公司'],
  'home.ph.finalNote': ['2022.01 – 2025.12 · 수강생 개인정보 보호를 위해 기획사명만 표기합니다.', '2022.01 – 2025.12 · Only agency names are shown to protect our students’ privacy.', '2022.01 – 2025.12 · 受講生の個人情報保護のため事務所名のみ表記しています。', '2022.01 – 2025.12 · 為保護學員個資，僅標示經紀公司名稱。'],
  'home.ph.alumni': ['스타코어 출신 아티스트', 'STARCORE alumni artists', 'STARCORE出身アーティスト', 'STARCORE 出身藝人'],
  'home.ph.more': ['더 많은 합격자 확인하기', 'See all results', 'もっと合格者を見る', '查看更多合格者'],
  'home.cta.title': ['당신의 데뷔 로드맵,<br>지금 함께 설계해요', 'Your debut roadmap —<br>let’s design it together', 'あなたのデビューロードマップ、<br>今いっしょに設計しましょう', '你的出道藍圖，<br>現在一起規劃'],
  'home.cta.lead': ['실력 진단부터 목표 기획사 맞춤 커리큘럼까지, 1:1 오디션 컨설팅으로 시작합니다.', 'From a skills diagnosis to a curriculum tailored to your target agency — it starts with 1:1 audition consulting.', '実力診断から志望事務所に合わせたカリキュラムまで。1:1オーディションコンサルティングから始まります。', '從實力診斷到配合目標經紀公司的客製課程，從1:1試鏡諮詢開始。'],

  /* forms — contact */
  'ct.title': ['상담 예약 · 문의', 'Book a consultation', '相談予約・お問い合わせ', '預約諮詢・洽詢'],
  'ct.lead': ['신청서를 남겨주시면 담당 매니저가 영업일 기준 1일 이내에 연락드립니다. 방문 상담은 예약제로 운영됩니다.', 'Leave your details and our manager will contact you within one business day. Visits are by appointment.', 'お申込みいただくと、担当マネージャーが1営業日以内にご連絡します。来校相談は予約制です。', '留下資料後，專員將於1個工作天內與您聯繫。到校諮詢採預約制。'],
  'ct.name': ['이름', 'Name', 'お名前', '姓名'],
  'ct.phone': ['연락처', 'Phone', '電話番号', '聯絡電話'],
  'ct.email': ['이메일', 'Email', 'メール', '電子郵件'],
  'ct.age': ['학생 나이 / 학년', 'Student age / grade', '生徒の年齢・学年', '學生年齡／年級'],
  'ct.agePh': ['예) 15세 / 중2', 'e.g. 15 / Grade 8', '例）15歳／中2', '例）15歲／國二'],
  'ct.classes': ['관심 클래스', 'Interested in', '興味のあるクラス', '感興趣的課程'],
  'ct.method': ['상담 방식', 'Consultation type', '相談方法', '諮詢方式'],
  'ct.date': ['희망 날짜', 'Preferred date', '希望日', '希望日期'],
  'ct.time': ['희망 시간', 'Preferred time', '希望時間', '希望時段'],
  'ct.timeAny': ['시간 협의', 'Flexible', '時間は相談', '時間可協調'],
  'ct.msg': ['문의 내용', 'Message', 'お問い合わせ内容', '洽詢內容'],
  'ct.msgPh': ['목표 기획사, 현재 준비 상황, 궁금한 점을 자유롭게 적어주세요.', 'Tell us your goals, current level and any questions.', '志望事務所、現在の準備状況、気になることなどご自由にどうぞ。', '請自由填寫目標經紀公司、目前準備情況與疑問。'],
  'ct.agree': ['[필수] 개인정보 수집·이용에 동의합니다.', '[Required] I agree to the collection and use of my personal information.', '［必須］個人情報の収集・利用に同意します。', '［必填］我同意蒐集與使用個人資料。'],
  'ct.consent': ['수집 항목: 이름, 연락처, 이메일, 학생 나이/학년, 문의 내용 · 이용 목적: 상담 예약 및 안내 · 보유 기간: 상담 완료 후 1년 (관계 법령에 따라 보관이 필요한 경우 해당 기간). 동의를 거부할 수 있으나, 거부 시 상담 예약이 제한됩니다.', 'Items: name, phone, email, student age/grade, message · Purpose: consultation booking & guidance · Retention: 1 year after consultation (or as required by law). You may refuse, but booking will not be possible.', '収集項目：氏名、電話番号、メール、生徒の年齢/学年、内容 · 目的：相談予約・案内 · 保有期間：相談完了後1年（法令による場合はその期間）。同意を拒否できますが、その場合は予約できません。', '蒐集項目：姓名、電話、電子郵件、學生年齡／年級、內容 · 目的：預約諮詢與通知 · 保存期間：諮詢結束後1年（依法令需保存者從其規定）。您可拒絕同意，但將無法預約。'],
  'ct.submit': ['예약 신청하기', 'Send request', '予約を申し込む', '送出預約'],
  'ct.sending': ['전송 중…', 'Sending…', '送信中…', '傳送中…'],
  'ct.doneTitle': ['신청이 접수되었습니다', 'Request received', 'お申込みを受け付けました', '已收到您的申請'],
  'ct.doneLead': ['입력하신 이메일로 접수 확인 메일을 보내드렸습니다.\n담당 매니저가 곧 연락드릴게요.', 'A confirmation email is on its way.\nOur manager will contact you shortly.', 'ご入力のメールに受付確認をお送りしました。\n担当マネージャーよりご連絡します。', '確認信已寄至您的電子郵件。\n專員將盡快與您聯繫。'],
  'ct.code': ['접수번호', 'Reference no.', '受付番号', '受理編號'],
  'ct.sunday': ['일요일은 휴무입니다. 다른 날짜를 선택해 주세요.', 'We are closed on Sundays. Please choose another date.', '日曜日は休業です。別の日をお選びください。', '週日休息，請選擇其他日期。'],
  'cls.audition': ['오디션 클래스', 'Audition class', 'オーディションクラス', '試鏡班'],
  'cls.entrance': ['입시 클래스 (예고·예대)', 'Arts school admissions', '受験クラス（芸高・芸大）', '升學班（藝高・藝大）'],
  'cls.online': ['온라인 클래스', 'Online class', 'オンラインクラス', '線上課程'],
  'cls.second': ['2차 오디션 클래스', '2nd-round audition class', '2次オーディションクラス', '二次試鏡班'],
  'cls.festival': ['연합오디션 · 페스티벌', 'Showcase audition · Festival', '合同オーディション・フェス', '聯合試鏡・音樂節'],
  'cls.camp': ['글로벌 캠프', 'Global camp', 'グローバルキャンプ', '全球訓練營'],
  'cls.private': ['개인 레슨', 'Private lesson', '個人レッスン', '個人課'],
  'cls.etc': ['기타 문의', 'Other', 'その他', '其他'],
  'mt.visit': ['방문 상담', 'Visit in person', '来校相談', '到校諮詢'],
  'mt.phone': ['전화 상담', 'Phone call', '電話相談', '電話諮詢'],
  'mt.online': ['온라인(ZOOM)', 'Online (ZOOM)', 'オンライン（ZOOM）', '線上（ZOOM）'],

  /* errors */
  'err.INVALID_NAME': ['이름을 2자 이상 입력해 주세요.', 'Please enter your name.', 'お名前を入力してください。', '請輸入姓名。'],
  'err.INVALID_PHONE': ['연락처를 정확히 입력해 주세요.', 'Please enter a valid phone number.', '電話番号を正しく入力してください。', '請輸入正確的電話號碼。'],
  'err.INVALID_EMAIL': ['이메일 주소를 확인해 주세요.', 'Please check your email address.', 'メールアドレスをご確認ください。', '請確認電子郵件地址。'],
  'err.CONSENT_REQUIRED': ['필수 동의 항목에 체크해 주세요.', 'Please agree to the required terms.', '必須項目に同意してください。', '請勾選必填同意項目。'],
  'err.CLOSED_DAY': ['일요일은 휴무입니다. 다른 날짜를 선택해 주세요.', 'We are closed on Sundays.', '日曜日は休業です。', '週日休息。'],
  'err.TOO_MANY_REQUESTS': ['요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.', 'Too many requests. Please wait a moment.', 'リクエストが多すぎます。しばらくお待ちください。', '請求過多，請稍後再試。'],
  'err.WEAK_PASSWORD': ['비밀번호는 8자 이상이어야 합니다.', 'Password must be at least 8 characters.', 'パスワードは8文字以上で入力してください。', '密碼至少需8個字元。'],
  'err.EMAIL_TAKEN': ['이미 가입된 이메일입니다.', 'This email is already registered.', '既に登録済みのメールです。', '此電子郵件已註冊。'],
  'err.INVALID_CREDENTIALS': ['이메일 또는 비밀번호가 일치하지 않습니다.', 'Incorrect email or password.', 'メールまたはパスワードが正しくありません。', '電子郵件或密碼錯誤。'],
  'err.LOGIN_REQUIRED': ['로그인이 필요합니다.', 'Please log in first.', 'ログインが必要です。', '請先登入。'],
  'err.SOLD_OUT': ['판매가 종료된 상품이 포함되어 있습니다.', 'An item in your cart is sold out.', '販売終了の商品が含まれています。', '購物車內含已售完商品。'],
  'err.EMPTY_CART': ['장바구니가 비어 있습니다.', 'Your cart is empty.', 'カートが空です。', '購物車是空的。'],
  'err.EMPTY_POST': ['제목과 내용을 입력해 주세요.', 'Please enter a title and content.', 'タイトルと内容を入力してください。', '請輸入標題與內容。'],
  'err.FORBIDDEN': ['권한이 없습니다.', 'You don’t have permission.', '権限がありません。', '沒有權限。'],
  'err.SECRET_POST': ['비밀글입니다. 작성자와 담당 선생님만 볼 수 있어요.', 'This is a private post.', '非公開の投稿です。', '這是私密文章。'],

  /* auth */
  'au.login': ['로그인', 'Log in', 'ログイン', '登入'],
  'au.register': ['회원가입', 'Sign up', '会員登録', '註冊'],
  'au.email': ['이메일', 'Email', 'メール', '電子郵件'],
  'au.password': ['비밀번호', 'Password', 'パスワード', '密碼'],
  'au.passwordHint': ['8자 이상', 'At least 8 characters', '8文字以上', '至少8個字元'],
  'au.name': ['이름', 'Name', 'お名前', '姓名'],
  'au.phone': ['연락처 (선택)', 'Phone (optional)', '電話番号（任意）', '電話（選填）'],
  'au.agree': ['[필수] 이용약관 및 개인정보 수집·이용에 동의합니다.', '[Required] I agree to the Terms and Privacy Policy.', '［必須］利用規約および個人情報の取扱いに同意します。', '［必填］我同意使用條款與隱私權政策。'],
  'au.google': ['Google 계정으로 계속하기', 'Continue with Google', 'Googleで続ける', '使用 Google 帳號繼續'],
  'au.or': ['또는', 'OR', 'または', '或'],
  'au.noAccount': ['아직 회원이 아니신가요?', 'New to STARCORE?', 'まだ会員ではありませんか？', '還不是會員嗎？'],
  'au.hasAccount': ['이미 계정이 있으신가요?', 'Already have an account?', 'すでにアカウントをお持ちですか？', '已經有帳號了嗎？'],
  'au.welcome': ['환영합니다!', 'Welcome!', 'ようこそ！', '歡迎！'],
  'au.lead': ['스타코어 회원이 되면 스토어 결제, 커뮤니티 글쓰기, 상담 내역 확인을 이용할 수 있어요.', 'Members can check out in the store, post in the community and track consultations.', '会員になるとストア決済、コミュニティ投稿、相談履歴の確認がご利用いただけます。', '成為會員即可使用商店結帳、社群發文及查看諮詢紀錄。'],

  /* mypage */
  'my.title': ['마이페이지', 'My page', 'マイページ', '會員中心'],
  'my.orders': ['주문 내역', 'Orders', '注文履歴', '訂單紀錄'],
  'my.inquiries': ['상담 예약 내역', 'Consultations', '相談予約履歴', '諮詢紀錄'],
  'my.empty': ['내역이 없습니다.', 'Nothing here yet.', '履歴はありません。', '尚無紀錄。'],
  'my.status.received': ['접수', 'Received', '受付', '已受理'],
  'my.status.contacted': ['연락 완료', 'Contacted', '連絡済み', '已聯繫'],
  'my.status.done': ['상담 완료', 'Completed', '相談完了', '已完成'],
  'my.status.canceled': ['취소', 'Canceled', 'キャンセル', '已取消'],
  'my.status.PAID': ['결제 완료', 'Paid', '決済完了', '已付款'],
  'my.status.FAILED': ['결제 실패', 'Failed', '決済失敗', '付款失敗'],
  'my.status.CANCELED': ['결제 취소', 'Canceled', 'キャンセル', '已取消'],

  /* store */
  'st.title': ['STARCORE STORE', 'STARCORE STORE', 'STARCORE STORE', 'STARCORE STORE'],
  'st.lead': ['클래스 등록, 페스티벌 참가, 글로벌 캠프, 온라인 강의를 한 곳에서 신청하고 결제하세요.', 'Enrol in classes, festivals, global camps and online courses — all in one place.', 'クラス登録、フェス参加、グローバルキャンプ、オンライン講座をここで申込・決済できます。', '課程報名、音樂節、全球訓練營、線上課程，一站完成報名與付款。'],
  'st.cat.all': ['전체', 'All', 'すべて', '全部'],
  'st.cat.camp': ['글로벌 캠프', 'Global camp', 'グローバルキャンプ', '全球訓練營'],
  'st.cat.festival': ['페스티벌', 'Festival', 'フェスティバル', '音樂節'],
  'st.cat.offline': ['오프라인 클래스', 'Offline class', 'オフラインクラス', '實體課程'],
  'st.cat.online': ['온라인 강의', 'Online course', 'オンライン講座', '線上課程'],
  'st.cat.event': ['이벤트', 'Event', 'イベント', '活動'],
  'st.onSale': ['판매중만 보기', 'Available only', '販売中のみ', '僅顯示販售中'],
  'st.sort.reco': ['추천순', 'Featured', 'おすすめ順', '推薦'],
  'st.sort.low': ['낮은 가격순', 'Price: low to high', '価格の安い順', '價格由低到高'],
  'st.sort.high': ['높은 가격순', 'Price: high to low', '価格の高い順', '價格由高到低'],
  'st.count': ['{n}개 상품', '{n} items', '{n}件', '{n} 項商品'],
  'st.qty': ['수량', 'Qty', '数量', '數量'],
  'st.addCart': ['장바구니 담기', 'Add to cart', 'カートに入れる', '加入購物車'],
  'st.buyNow': ['바로 구매', 'Buy now', '今すぐ購入', '立即購買'],
  'st.added': ['장바구니에 담았습니다.', 'Added to cart.', 'カートに追加しました。', '已加入購物車。'],
  'st.cart': ['장바구니', 'Cart', 'カート', '購物車'],
  'st.cartEmpty': ['장바구니가 비어 있어요.', 'Your cart is empty.', 'カートは空です。', '購物車是空的。'],
  'st.remove': ['삭제', 'Remove', '削除', '刪除'],
  'st.total': ['총 결제 금액', 'Total', 'お支払い合計', '應付總額'],
  'st.checkout': ['결제하기', 'Checkout', '決済へ進む', '前往結帳'],
  'st.membersNote': ['수강생 전용 상품입니다. 수강 등록 후 이용할 수 있어요.', 'For enrolled students only.', '受講生専用の商品です。', '僅限已報名學員。'],
  'st.desc.camp': ['K-POP 기획사 캐스팅 기회와 현직 K-POP 안무가 트레이닝을 통해 짧은 기간 실력과 무대 경쟁력을 끌어올리는 실전형 트레이닝 & 쇼케이스 캠프입니다.\n· 캠프 트레이닝 · 페스티벌 & 피드백 · 아이돌 헤어·메이크업 제공', 'A hands-on training & showcase camp: casting opportunities with K-POP agencies and training with working K-POP choreographers.\n· Camp training · Festival & feedback · Idol hair & make-up included', 'K-POP事務所のキャスティング機会と現役振付師のトレーニングで、短期間に実力と舞台力を高める実践型トレーニング＆ショーケースキャンプです。\n· キャンプトレーニング · フェス＆フィードバック · ヘアメイク付き', '透過K-POP經紀公司選角機會與現役編舞師訓練，短期提升實力與舞台競爭力的實戰訓練與展演營。\n· 營隊訓練 · 音樂節與回饋 · 提供偶像妝髮'],
  'st.desc.festival': ['국내 60–70개 기획사 A&R·신인개발팀이 현장에서 직접 선발하는 공연형 연합오디션입니다.\n3주 온라인 트레이닝 → 1주 오프라인 피드백·리허설 → 페스티벌 무대 순으로 진행됩니다.', 'A showcase audition where A&R and new-talent teams from 60–70 agencies scout on site.\n3 weeks online training → 1 week offline feedback & rehearsal → festival stage.', '国内60〜70社のA&R・新人開発チームが現場で直接選抜する公演型合同オーディションです。\n3週間のオンライン練習 → 1週間のオフラインフィードバック・リハ → 本番。', '由國內60–70家經紀公司A&R與新人開發團隊現場選拔的演出型聯合試鏡。\n3週線上訓練 → 1週線下回饋與彩排 → 音樂節舞台。'],
  'st.desc.offline': ['스타코어 잠실점에서 진행되는 정규 오프라인 클래스입니다.\n단체 댄스 · 개인 보컬 · 아이돌 카메라 트레이닝 · 비쥬얼 포커스 트레이닝 · 월말평가 · 내방오디션이 포함됩니다.', 'Regular offline classes at STARCORE Jamsil.\nGroup dance · private vocal · idol camera training · visual focus training · monthly evaluation · in-house auditions.', 'STARCORE蚕室校で行う定期オフラインクラスです。\nグループダンス・個人ボーカル・カメラトレーニング・ビジュアルトレーニング・月末評価・来訪オーディション。', '於STARCORE蠶室校進行的常態實體課程。\n團體舞蹈・個人聲樂・偶像鏡頭訓練・形象訓練・月底評量・到府試鏡。'],
  'st.desc.online': ['아이돌 출신·현직 K-POP 트레이너가 직접 지도하는 고화질 VOD 강의입니다. 레벨별 커리큘럼으로 언제 어디서나 반복 수강할 수 있어요.', 'High-quality VOD lessons taught by working K-POP trainers. Level-based, watch anytime, anywhere.', '現役K-POPトレーナーによる高画質VOD講座。レベル別カリキュラムでいつでもどこでも繰り返し受講できます。', '由現役K-POP導師親自指導的高畫質VOD課程，分級設計，隨時隨地重複觀看。'],
  'st.desc.event': ['기간 한정 이벤트 상품입니다.', 'Limited-time event.', '期間限定イベントです。', '期間限定活動。'],

  /* checkout */
  'co.title': ['주문 / 결제', 'Checkout', 'ご注文・お支払い', '訂單／付款'],
  'co.items': ['주문 상품', 'Order items', 'ご注文商品', '訂購商品'],
  'co.buyer': ['주문자 정보', 'Buyer', 'ご注文者情報', '訂購人資訊'],
  'co.method': ['결제 수단', 'Payment method', 'お支払い方法', '付款方式'],
  'co.pay': ['{amount} 결제하기', 'Pay {amount}', '{amount} を支払う', '支付 {amount}'],
  'co.agree': ['[필수] 주문 내용을 확인했으며 결제 및 환불 규정에 동의합니다.', '[Required] I confirm my order and agree to the payment & refund policy.', '［必須］注文内容を確認し、決済・返金規定に同意します。', '［必填］我已確認訂單內容並同意付款及退款規定。'],
  'co.mock': ['테스트(모의) 결제 모드입니다. 실제 금액이 청구되지 않습니다.', 'Test (simulated) payment mode — you will not be charged.', 'テスト（模擬）決済モードです。実際には請求されません。', '測試（模擬）付款模式，不會實際扣款。'],
  'co.test': ['Toss Payments 테스트 환경입니다. 실제 금액이 청구되지 않습니다.', 'Toss Payments test environment — no real charge.', 'Toss Paymentsのテスト環境です。実際には請求されません。', 'Toss Payments 測試環境，不會實際扣款。'],
  'co.successTitle': ['결제가 완료되었습니다', 'Payment complete', 'お支払いが完了しました', '付款完成'],
  'co.successLead': ['주문 확인 메일을 보내드렸어요. 수강·참가 안내는 담당 매니저가 개별 연락드립니다.', 'A confirmation email has been sent. Our manager will contact you with details.', '確認メールをお送りしました。詳細は担当マネージャーよりご連絡します。', '確認信已寄出，專員將個別聯繫說明細節。'],
  'co.failTitle': ['결제가 완료되지 않았습니다', 'Payment was not completed', 'お支払いが完了しませんでした', '付款未完成'],
  'co.orderNo': ['주문번호', 'Order no.', '注文番号', '訂單編號'],
  'co.confirming': ['결제를 확인하고 있어요…', 'Confirming your payment…', '決済を確認しています…', '正在確認付款…'],
  'co.receipt': ['영수증 보기', 'View receipt', '領収書を見る', '查看收據'],

  /* community */
  'cm.title': ['COMMUNITY', 'COMMUNITY', 'COMMUNITY', 'COMMUNITY'],
  'cm.lead': ['공지사항부터 연습일지, 1:1 피드백, 수강 후기까지 — 스타코어 수강생들의 성장 기록이 모이는 곳입니다.', 'Notices, practice logs, 1:1 feedback and reviews — where our trainees’ growth is recorded.', 'お知らせから練習日誌、1:1フィードバック、受講レビューまで。受講生の成長記録が集まる場所です。', '從公告、練習日誌、1:1回饋到學員心得——記錄學員成長的地方。'],
  'cm.b.notice': ['페스티벌 공지사항', 'Festival notices', 'フェスお知らせ', '音樂節公告'],
  'cm.b.log': ['연습일지', 'Practice log', '練習日誌', '練習日誌'],
  'cm.b.feedback': ['피드백', '1:1 Feedback', 'フィードバック', '1:1 回饋'],
  'cm.b.ffeedback': ['페스티벌 피드백', 'Festival feedback', 'フェスフィードバック', '音樂節回饋'],
  'cm.b.review': ['수강후기', 'Reviews', '受講レビュー', '學員心得'],
  'cm.d.notice': ['페스티벌·캠프 일정, 음원, 영상 제출 방법 등 참가자 필독 공지입니다.', 'Must-read notices for festival and camp participants.', 'フェス・キャンプ参加者必読のお知らせです。', '音樂節與訓練營參加者必讀公告。'],
  'cm.d.log': ['매월 배부되는 스타코어 연습일지와 수업 자료를 받아보세요.', 'Monthly practice logs and class materials.', '毎月配布される練習日誌と授業資料です。', '每月發放的練習日誌與課程資料。'],
  'cm.d.feedback': ['수강생 전용 1:1 피드백 게시판입니다. 모든 글은 비밀글로 작성됩니다.', 'Students-only 1:1 feedback board. All posts are private.', '受講生専用の1:1フィードバック掲示板です。投稿はすべて非公開です。', '學員專用1:1回饋版，所有文章皆為私密。'],
  'cm.d.ffeedback': ['페스티벌 의상·무대 컨셉 피드백을 요청하는 게시판입니다.', 'Ask for feedback on festival outfits and stage concepts.', 'フェスの衣装・ステージコンセプトへのフィードバック掲示板です。', '音樂節服裝與舞台概念回饋版。'],
  'cm.d.review': ['스타코어에서 성장한 수강생들의 이야기입니다.', 'Stories from trainees who grew with STARCORE.', 'STARCOREで成長した受講生のストーリーです。', '在STARCORE成長的學員故事。'],
  'cm.no': ['번호', 'No.', '番号', '編號'],
  'cm.subject': ['제목', 'Title', 'タイトル', '標題'],
  'cm.author': ['작성자', 'Author', '投稿者', '作者'],
  'cm.date': ['작성일', 'Date', '投稿日', '日期'],
  'cm.views': ['조회', 'Views', '閲覧', '瀏覽'],
  'cm.likes': ['추천', 'Likes', 'いいね', '推薦'],
  'cm.noticeTag': ['공지', 'Notice', 'お知らせ', '公告'],
  'cm.write': ['글쓰기', 'Write', '投稿する', '發文'],
  'cm.search': ['검색', 'Search', '検索', '搜尋'],
  'cm.searchPh': ['검색어를 입력하세요', 'Search…', 'キーワードを入力', '輸入關鍵字'],
  'cm.scope.all': ['전체', 'All', 'すべて', '全部'],
  'cm.scope.title': ['제목', 'Title', 'タイトル', '標題'],
  'cm.scope.content': ['내용', 'Content', '内容', '內容'],
  'cm.scope.author': ['작성자', 'Author', '投稿者', '作者'],
  'cm.empty': ['게시글이 없습니다.', 'No posts yet.', '投稿はありません。', '目前沒有文章。'],
  'cm.loginToRead': ['수강생 전용 게시판입니다. 로그인 후 이용해 주세요.', 'Students only. Please log in.', '受講生専用です。ログインしてください。', '學員專用，請登入後使用。'],
  'cm.secret': ['비밀글', 'Private', '非公開', '私密'],
  'cm.like': ['추천', 'Like', 'いいね', '推薦'],
  'cm.delete': ['삭제', 'Delete', '削除', '刪除'],
  'cm.confirmDelete': ['정말 삭제할까요?', 'Delete this post?', '本当に削除しますか？', '確定要刪除嗎？'],
  'cm.comments': ['댓글', 'Comments', 'コメント', '留言'],
  'cm.commentPh': ['댓글을 남겨주세요', 'Write a comment', 'コメントを入力', '留下留言'],
  'cm.commentLogin': ['로그인 후 댓글을 작성할 수 있어요.', 'Log in to comment.', 'ログインするとコメントできます。', '登入後即可留言。'],
  'cm.post': ['등록', 'Post', '登録', '送出'],
  'cm.writeTitle': ['새 글 작성', 'New post', '新規投稿', '撰寫新文章'],
  'cm.titlePh': ['제목을 입력하세요', 'Title', 'タイトルを入力', '輸入標題'],
  'cm.contentPh': ['내용을 입력하세요. 연락처·주소 등 개인정보는 작성하지 마세요.', 'Write your post. Please don’t include personal contact details.', '内容を入力してください。連絡先・住所などの個人情報は書かないでください。', '輸入內容，請勿填寫電話、地址等個人資料。'],
  'cm.asSecret': ['비밀글로 작성', 'Post as private', '非公開で投稿', '設為私密'],
  'cm.asNotice': ['공지로 등록', 'Pin as notice', 'お知らせとして登録', '設為公告'],
  'cm.adminOnly': ['이 게시판은 운영진만 작성할 수 있습니다.', 'Only staff can post on this board.', 'この掲示板は運営のみ投稿できます。', '此版僅限營運人員發文。'],
  'cm.posted': ['게시글이 등록되었습니다.', 'Your post is up.', '投稿しました。', '文章已發佈。'],
};

let lang = (() => {
  const q = new URLSearchParams(location.search).get('lang');
  const saved = localStorage.getItem('sc_lang');
  const l = q || saved || 'ko';
  return LANGS.includes(l) ? l : 'ko';
})();

export const getLang = () => lang;

export function t(key, vars) {
  const row = D[key];
  let s = row ? (row[ORDER.indexOf(lang)] ?? row[0]) : key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
}

/** Localise an object {ko, en, ja, zh} (falls back to en → ko). */
export function L(obj) {
  if (obj == null) return '';
  if (typeof obj === 'string' || typeof obj === 'number') return String(obj);
  if (Array.isArray(obj)) return obj;
  return obj[lang] ?? obj.en ?? obj.ko ?? '';
}

export function htmlLang(l = lang) { return l === 'zh' ? 'zh-Hant' : l; }

export function apply(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  root.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
}

export function setLang(l) {
  if (!LANGS.includes(l) || l === lang) return;
  lang = l;
  localStorage.setItem('sc_lang', l);
  document.documentElement.lang = htmlLang(l);
  apply();
  window.dispatchEvent(new CustomEvent('langchange', { detail: l }));
}

/** Price formatting per language. */
export function price(n) {
  const v = Number(n || 0);
  if (v === 0) return t('c.free');
  const num = v.toLocaleString('ko-KR');
  if (lang === 'ko') return `${num}원`;
  if (lang === 'ja') return `${num}ウォン`;
  if (lang === 'zh') return `₩${num}`;
  return `₩${num}`;
}

/** Date formatting: '2025-11-09' → 2025.11.09 */
export function fdate(s) {
  if (!s) return '';
  return String(s).slice(0, 10).replaceAll('-', '.');
}

document.documentElement.lang = htmlLang(lang);
