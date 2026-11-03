"""Generates the HTML shells for all sub pages (shared <head>, header & footer mount points).
Run: python tools/build_pages.py
"""
import subprocess, sys, tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent

def hero(eyebrow, title):
    return f"""    <section class="page-hero">
      <canvas class="ascii-canvas" aria-hidden="true"></canvas>
      <div class="container">
        <p class="eyebrow">{eyebrow}</p>
        <h1 class="h-display">{title}<small data-c="hero.sub"></small></h1>
        <p class="lead" data-c="hero.lead"></p>
      </div>
    </section>"""

CTA = """    <section class="section tight" style="padding-top:0">
      <div class="container"><div class="cta-band reveal">
        <div><p class="eyebrow">Consultation</p><h2 class="h2" data-c="cta.title"></h2><p class="lead" data-c="cta.lead"></p>
          <div class="btn-row" style="margin-top:28px"><a class="btn btn-mint btn-lg" href="/contact" data-i18n="c.consult">상담 문의하기</a><button class="btn btn-ghost btn-lg" type="button" data-livechat data-i18n="c.live">실시간 채팅 상담</button></div></div>
        <img class="otter" src="/img/brand/otter.png" alt="" width="170" height="170">
      </div></div>
    </section>"""

PAGES = {
    "curriculum": ("CURRICULUM — STARCORE 스타코어 아카데미", "스타코어 커리큘럼 — 오디션 클래스, 예고·예대 입시 클래스, 온라인 클래스, 2차 오디션 클래스. 수강료와 주차별 커리큘럼 안내.", f"""  <main>
{hero('Curriculum', 'CURRICULUM')}
    <div class="subnav"><div class="container" id="subnav"></div></div>
    <div id="tracks"></div>
    <section class="section" id="reviews">
      <div class="container">
        <div class="sec-head reveal"><div><p class="eyebrow">Student Stories</p><h2 class="h1" data-c="rev.title"></h2></div><p class="lead" data-c="rev.lead"></p></div>
        <div class="reviews" id="review-list"></div>
      </div>
    </section>
{CTA}
  </main>"""),

    "audition": ("AUDITION — STARCORE 스타코어 오디션 · 페스티벌 · 캠프", "스타코어 오디션 일정 — 공연형 연합오디션 페스티벌, 매달 기획사 내방오디션, 글로벌 캠프. 시간순 오디션 타임라인과 참가 안내.", f"""  <main>
{hero('Audition', 'AUDITION')}
    <section class="section" id="schedule">
      <div class="container">
        <div id="feature"></div>
        <div class="sec-head reveal" style="margin-bottom:28px"><div><p class="eyebrow">Timeline</p><h2 class="h1" data-c="sched.title"></h2></div></div>
        <div class="toolbar"><div class="chip-row" id="filters"></div><div class="seg" id="sort"></div></div>
        <div class="timeline" id="timeline"></div>
      </div>
    </section>
    <section class="section paper" id="inhouse">
      <div class="container">
        <div class="sec-head reveal"><div><p class="eyebrow">In-house Audition</p><h2 class="h1" data-c="inhouse.title"></h2></div><p class="lead" data-c="inhouse.lead"></p></div>
        <div id="inhouse-body"></div>
      </div>
    </section>
    <section class="section" id="festival-guide">
      <div class="container">
        <div class="sec-head reveal"><div><p class="eyebrow">Festival Guide</p><h2 class="h1" data-c="guide.title"></h2></div><p class="lead" data-c="guide.lead"></p></div>
        <div class="flow" id="flow"></div>
        <div class="grid g3" id="guide-cards" style="margin-top:48px"></div>
        <h3 class="h3 reveal" id="pkg-title" style="margin:72px 0 20px"></h3>
        <div class="pkg-grid" id="packages"></div>
      </div>
    </section>
    <section class="section paper" id="camp">
      <div class="container" id="camp-body"></div>
      <div class="container" id="camp-editions" style="margin-top:72px"></div>
    </section>
    <section class="section" id="posters">
      <div class="container">
        <div class="sec-head reveal"><div><p class="eyebrow">Archive</p><h2 class="h1" data-c="posters.title"></h2></div></div>
        <div class="poster-grid" id="poster-grid"></div>
      </div>
    </section>
    <section class="section paper" id="faq">
      <div class="container narrow">
        <p class="eyebrow">FAQ</p><h2 class="h1" data-c="faq.title"></h2>
        <div class="faq" id="faq-list" style="margin-top:32px"></div>
      </div>
    </section>
  </main>"""),

    "passers": ("PASSERS — STARCORE 합격자 · 출신 아티스트", "스타코어 합격자 — 누적 오디션 합격 27,864건+, 기간별 합격 현황, 최종 합격 기획사, 스타코어 출신 아티스트와 합격 후기.", f"""  <main>
{hero('Results', 'PASSERS')}
    <section class="section" id="periods">
      <div class="container">
        <div class="counter-wrap reveal"><div><p class="big-count"><span id="count">27,864</span><sup>+</sup></p><p class="big-count-label" data-i18n="home.ph.count"></p></div><p class="muted" style="max-width:26em" data-c="period.note"></p></div>
        <h2 class="h2 reveal" style="margin:56px 0 24px" data-c="period.title"></h2>
        <div class="period-cards" id="period-cards"></div>
      </div>
    </section>
    <section class="section paper" id="final">
      <div class="container">
        <div class="sec-head reveal"><div><p class="eyebrow">Final Pass</p><h2 class="h1" data-c="wall.title"></h2></div><p class="lead" data-c="wall.lead"></p></div>
        <div class="chip-row" id="wall-filter" style="margin-bottom:24px"></div>
        <div class="wall" id="wall"></div>
      </div>
    </section>
    <section class="section" id="alumni">
      <div class="container">
        <div class="sec-head reveal"><div><p class="eyebrow">Alumni</p><h2 class="h1" data-c="alumni.title"></h2></div><p class="lead" data-c="alumni.lead"></p></div>
        <div class="alumni-grid" id="alumni-grid"></div>
      </div>
    </section>
    <section class="section paper" id="stories">
      <div class="container">
        <div class="sec-head reveal"><div><p class="eyebrow">Stories</p><h2 class="h1" data-c="rev.title"></h2></div></div>
        <div class="reviews" id="review-list"></div>
      </div>
    </section>
    <section class="section tight"><div class="container"></div></section>
{CTA}
  </main>"""),

    "community": ("COMMUNITY — STARCORE 스타코어 커뮤니티", "스타코어 커뮤니티 — 페스티벌 공지사항, 연습일지, 1:1 피드백, 페스티벌 피드백, 수강후기.", """  <main>
    <section class="page-hero" style="padding-bottom:64px">
      <canvas class="ascii-canvas" aria-hidden="true"></canvas>
      <div class="container"><p class="eyebrow">Community</p><h1 class="h-display" data-i18n="cm.title">COMMUNITY</h1><p class="lead" data-i18n="cm.lead"></p></div>
    </section>
    <section class="section" style="padding-top:56px"><div class="container" id="board"></div></section>
  </main>"""),

    "store": ("STORE — STARCORE 스타코어 스토어", "스타코어 스토어 — 글로벌 캠프, 페스티벌, 오프라인 클래스, 온라인 강의 신청 및 결제.", """  <main>
    <section class="page-hero" style="padding-bottom:64px">
      <canvas class="ascii-canvas" aria-hidden="true"></canvas>
      <div class="container"><p class="eyebrow">Store</p><h1 class="h-display" data-i18n="st.title">STARCORE STORE</h1><p class="lead" data-i18n="st.lead"></p></div>
    </section>
    <section class="section" style="padding-top:56px">
      <div class="container store-layout">
        <aside class="store-side" id="store-side"></aside>
        <div>
          <div class="toolbar"><span class="muted mono" id="store-count"></span><select class="select" id="store-sort" style="width:auto;height:44px" aria-label="sort"></select></div>
          <div class="product-grid" id="grid"><p class="muted" data-i18n="c.loading"></p></div>
        </div>
      </div>
    </section>
  </main>"""),

    "checkout": ("CHECKOUT — STARCORE", "주문 / 결제", """  <main>
    <section class="section" style="padding-top:calc(var(--header-h) + 56px)">
      <div class="container"><p class="eyebrow">Checkout</p><h1 class="h1" data-i18n="co.title">주문 / 결제</h1><div id="checkout" style="margin-top:32px"><p class="muted" data-i18n="c.loading"></p></div></div>
    </section>
  </main>"""),

    "payment-success": ("결제 완료 — STARCORE", "결제 완료", """  <main><section class="section" style="padding-top:calc(var(--header-h) + 56px)"><div class="container narrow" id="result"></div></section></main>"""),
    "payment-fail": ("결제 실패 — STARCORE", "결제 실패", """  <main><section class="section" style="padding-top:calc(var(--header-h) + 56px)"><div class="container narrow" id="result"></div></section></main>"""),

    "login": ("LOGIN — STARCORE", "스타코어 로그인 · 회원가입", """  <main><section class="section" style="padding-top:calc(var(--header-h) + 72px)"><div class="container" id="auth"></div></section></main>"""),

    "mypage": ("MY PAGE — STARCORE", "마이페이지", """  <main><section class="section" style="padding-top:calc(var(--header-h) + 56px)"><div class="container" id="my"><p class="muted" data-i18n="c.loading"></p></div></section></main>"""),

    "contact": ("CONTACT — STARCORE 상담 예약 · 문의", "스타코어 상담 예약 — 방문·전화·온라인 상담 신청서. 접수 즉시 확인 메일 발송.", """  <main>
    <section class="page-hero" style="padding-bottom:64px">
      <canvas class="ascii-canvas" aria-hidden="true"></canvas>
      <div class="container"><p class="eyebrow">Contact</p><h1 class="h-display">CONTACT<small data-i18n="ct.title">상담 예약 · 문의</small></h1><p class="lead" data-i18n="ct.lead"></p></div>
    </section>
    <section class="section" style="padding-top:64px"><div class="container" id="contact"></div></section>
  </main>"""),

    "admin": ("ADMIN — STARCORE", "관리자", """  <main><section class="section" style="padding-top:calc(var(--header-h) + 56px)"><div class="container" id="admin" style="width:min(1360px,100% - 48px)"><p class="muted">불러오는 중…</p></div></section></main>"""),

    "policy": ("POLICY — STARCORE 개인정보처리방침 · 이용약관 · 환불정책", "스타코어 개인정보처리방침, 이용약관, 환불정책", """  <main>
    <section class="section" style="padding-top:calc(var(--header-h) + 56px)">
      <div class="container narrow" id="policy"></div>
    </section>
  </main>"""),

    "404": ("404 — STARCORE", "페이지를 찾을 수 없습니다", """  <main>
    <section class="hero" style="height:80svh;min-height:520px">
      <canvas class="ascii-canvas" id="ascii" aria-hidden="true"></canvas>
      <div class="hero-center"><div class="inner">
        <p class="h-display" style="font-size:clamp(80px,14vw,180px)">404</p>
        <p class="lead" style="margin:16px auto 28px">페이지를 찾을 수 없어요 · Page not found</p>
        <a class="btn" href="/">HOME</a>
      </div></div>
    </section>
  </main>"""),
}

for name, (title, desc, body) in PAGES.items():
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8") as f:
        f.write(body)
        tmp = f.name
    subprocess.run([sys.executable, str(HERE / "make_page.py"), name, title, desc, name, tmp], check=True)
    Path(tmp).unlink()
