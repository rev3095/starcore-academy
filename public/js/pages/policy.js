import { init, $ } from '../core/app.js';
import { getLang } from '../core/i18n.js';

init('policy');

/* NOTE for the academy: fill in the bracketed business details before launch. */
const NOTE = {
  ko: '',
  en: '<p class="hint" style="margin-bottom:24px">These policies are provided in Korean, which is the governing version.</p>',
  ja: '<p class="hint" style="margin-bottom:24px">本ポリシーは韓国語版が正本となります。</p>',
  zh: '<p class="hint" style="margin-bottom:24px">本政策以韓文版本為準。</p>',
};

const HTML = `
<p class="eyebrow">Policy</p>
<h1 class="h1">약관 및 정책</h1>
${'{note}'}
<div class="chip-row" style="margin-bottom:48px"><a class="chip" href="#privacy">개인정보처리방침</a><a class="chip" href="#terms">이용약관</a><a class="chip" href="#refund">환불정책</a></div>

<section id="privacy" style="scroll-margin-top:100px">
  <h2 class="h2">개인정보처리방침</h2>
  <p class="muted">스타코어 아카데미(이하 “학원”)는 「개인정보 보호법」에 따라 이용자의 개인정보를 보호하고 관련 고충을 원활하게 처리하기 위하여 다음과 같이 개인정보처리방침을 수립·공개합니다.</p>
  <h3 class="h3">1. 수집하는 개인정보 항목 및 수집 방법</h3>
  <ul class="steps-list">
    <li>상담 예약 · 문의: 이름, 연락처, 이메일, 학생 나이/학년, 관심 클래스, 희망 일시, 문의 내용</li>
    <li>회원가입: 이메일, 이름, 비밀번호(암호화 저장), 연락처(선택) / Google 로그인 시 이메일·이름</li>
    <li>결제: 주문자 이름·이메일·연락처, 결제 승인 정보(카드번호 등 결제수단 정보는 결제대행사(토스페이먼츠)가 처리하며 학원은 저장하지 않습니다)</li>
    <li>실시간 채팅 상담: 이름, 연락처(전화 또는 이메일), 상담 대화 내용</li>
    <li>서비스 이용 과정에서 자동 생성: 접속 로그, 쿠키(로그인 유지 목적)</li>
  </ul>
  <h3 class="h3" style="margin-top:28px">2. 이용 목적</h3>
  <p>상담 예약 확인 및 안내, 수강·참가 신청 처리, 결제 및 환불, 커뮤니티 서비스 제공, 고객 문의 응대</p>
  <h3 class="h3" style="margin-top:28px">3. 보유 및 이용 기간</h3>
  <ul class="steps-list">
    <li>상담 예약 · 채팅 상담 정보: 상담 완료 후 1년</li>
    <li>회원 정보: 회원 탈퇴 시까지</li>
    <li>계약·결제 기록: 「전자상거래 등에서의 소비자보호에 관한 법률」에 따라 5년</li>
  </ul>
  <h3 class="h3" style="margin-top:28px">4. 제3자 제공 및 처리 위탁</h3>
  <p>학원은 이용자의 동의 없이 개인정보를 제3자에게 제공하지 않습니다. 결제 처리를 위해 토스페이먼츠(주)에 결제 정보 처리를, 이메일 발송을 위해 이메일 발송 서비스 사업자에게 발송 업무를 위탁할 수 있습니다.</p>
  <h3 class="h3" style="margin-top:28px">5. 이용자의 권리</h3>
  <p>이용자는 언제든지 개인정보 열람·정정·삭제·처리정지를 요청할 수 있으며, 학원은 지체 없이 조치합니다.</p>
  <h3 class="h3" style="margin-top:28px">6. 개인정보 보호책임자</h3>
  <p>성명: [개인정보 보호책임자 성명] · 연락처: 02-2038-0081 · 이메일: 2013stc@naver.com</p>
  <p class="hint">시행일: 2026년 11월 [ ]일</p>
</section>

<hr style="border:0;border-top:1px solid var(--line);margin:64px 0">

<section id="terms" style="scroll-margin-top:100px">
  <h2 class="h2">이용약관</h2>
  <h3 class="h3">제1조 (목적)</h3>
  <p>이 약관은 스타코어 아카데미가 운영하는 웹사이트(이하 “사이트”)에서 제공하는 상담 예약, 수강·참가 신청, 결제, 커뮤니티 등 서비스의 이용 조건과 절차를 정함을 목적으로 합니다.</p>
  <h3 class="h3" style="margin-top:28px">제2조 (회원가입 및 계정)</h3>
  <p>이용자는 사이트가 정한 절차에 따라 회원가입을 신청하며, 타인의 정보를 도용하거나 허위 정보를 입력해서는 안 됩니다. 만 14세 미만 아동은 법정대리인의 동의를 받아 가입해야 합니다.</p>
  <h3 class="h3" style="margin-top:28px">제3조 (서비스 이용)</h3>
  <ul class="steps-list">
    <li>스토어에서 신청·결제한 클래스, 페스티벌, 캠프, 온라인 강의는 각 상품 안내에 따라 제공됩니다.</li>
    <li>수강생 전용 상품 및 게시판은 수강 등록이 확인된 회원만 이용할 수 있습니다.</li>
    <li>커뮤니티에 타인의 개인정보, 명예훼손·음란·광고성 게시물을 게시할 수 없으며, 학원은 해당 게시물을 삭제할 수 있습니다.</li>
  </ul>
  <h3 class="h3" style="margin-top:28px">제4조 (저작권)</h3>
  <p>사이트의 강의 영상, 연습일지, 교재, 이미지 등 콘텐츠의 저작권은 학원 또는 원저작자에게 있으며, 사전 동의 없이 복제·배포할 수 없습니다.</p>
  <h3 class="h3" style="margin-top:28px">제5조 (사업자 정보)</h3>
  <p>상호: (주)이룬아이티 (스타코어 아카데미) · 대표자: [대표자명] · 사업자등록번호: 578-87-01158 · 통신판매업 신고번호: 2020-서울노원-2201 · 학원 등록번호: [제0000호] · 주소: 서울 송파구 가락로 147, 송현빌딩 2층·5층 · 전화: 02-2038-0081 · 이메일: 2013stc@naver.com</p>
</section>

<hr style="border:0;border-top:1px solid var(--line);margin:64px 0">

<section id="refund" style="scroll-margin-top:100px">
  <h2 class="h2">환불정책</h2>
  <p class="muted">정규 클래스의 교습비 반환은 「학원의 설립·운영 및 과외교습에 관한 법률」 시행령 제18조(교습비등의 반환 등) 기준을 따릅니다.</p>
  <div class="table-wrap" style="margin:20px 0"><table class="table" style="min-width:0">
    <thead><tr><th>반환 사유 발생 시점</th><th>반환 금액</th></tr></thead>
    <tbody>
      <tr><td>교습 시작 전</td><td>이미 납부한 교습비 전액</td></tr>
      <tr><td>총 교습시간의 1/3 경과 전</td><td>이미 납부한 교습비의 2/3 해당액</td></tr>
      <tr><td>총 교습시간의 1/2 경과 전</td><td>이미 납부한 교습비의 1/2 해당액</td></tr>
      <tr><td>총 교습시간의 1/2 경과 후</td><td>반환하지 않음</td></tr>
    </tbody>
  </table></div>
  <ul class="steps-list">
    <li>교습기간이 1개월을 초과하는 경우, 반환 사유가 발생한 해당 월의 반환 대상 교습비(위 기준) + 나머지 월의 교습비 전액을 반환합니다.</li>
    <li>페스티벌은 3주 온라인 트레이닝과 1주 오프라인 피드백으로 진행되므로, 피드백(트레이닝) 시작 후에는 환불이 불가합니다.</li>
    <li>글로벌 캠프 및 온라인 강의(VOD)의 환불 기준은 각 상품 안내를 따르며, 강의 열람 이후에는 환불이 제한될 수 있습니다.</li>
    <li>환불 요청: 02-2038-0081 또는 사이트 실시간 상담 / 상담 예약 폼</li>
  </ul>
</section>`;

$('#policy').innerHTML = HTML.replace('{note}', NOTE[getLang()] || '');
if (location.hash) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView(), 50);
