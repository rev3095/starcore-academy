# ASCII 배경 제작 가이드 — STARCORE 리뉴얼

> 대상: starcore.team 리뉴얼 사이트의 배경 / 인터랙션 / 애니메이션
> 컨셉: White tone + Mint key color(#1AB1B1) · 다이아몬드 심볼 · 메인 로고 · 수달 아이콘 · Audition / K-POP / Idol
> 함께 보는 파일: `index.html`(시안 선택 페이지), `backgrounds/ascii-1-star-globe.html`, `ascii-2-logo-wave.html`, `ascii-3-otter-text.html`

---

## 0. 한눈에 보기

| 단계 | 하는 일 | 결과물 |
|---|---|---|
| 1 | 레퍼런스 수집·분석 | 레퍼런스 노트 |
| 2 | 문자 세트·폰트·팔레트 정하기 | 밀도 램프, 브랜드 문자, 모노스페이스 폰트 |
| 3 | 소스 만들기 (무엇을 ASCII로 바꿀지) | 3D 씬 / 로고 마스크 / 수달 마스크 |
| 4 | 렌더링 방식 고르기 | A1 GPU 셰이더 / A2 Canvas 2D / A3 DOM 텍스트 |
| 5 | 인터랙션·애니메이션 | 스크램블, 디코딩, 스포트라이트, 비, 점프 |
| 6 | 사이트에 배경으로 넣기 | 고정 레이어 + 콘텐츠 |
| 7 | 성능·접근성 처리 | 칸 수 제한, 모션 줄이기, 스크린리더 숨김 |
| 8 | 검수·배포 | 기기 테스트, 배포 |

### ASCII와 3D Pixelate의 차이 (요약)
- 둘 다 **화면을 칸으로 나누고 칸마다 대표 밝기를 구하는** 구조는 같습니다
- Pixelate는 칸을 **색 블록**으로, ASCII는 칸을 **글자**로 채웁니다
- ASCII는 글자 자체에 의미를 담을 수 있습니다. `AUDITION`, `IDOL`, `STARCORE`를 배경에 직접 흘릴 수 있는 게 가장 큰 장점입니다
- 대신 칸이 작으면 회색 노이즈처럼 보이고, 형태를 크게 읽히게 하기는 Pixelate보다 어렵습니다

자세한 비교와 Pixelate 절차는 `pixelate_guide.md`에 있습니다.

### 구현 방식 3가지 비교 (이번 시안에서 일부러 다르게 만듦)

| | A1 GPU 셰이더 | A2 Canvas 2D | A3 DOM `<pre>` |
|---|---|---|---|
| 원리 | 3D 씬을 텍스처로 렌더 → 셰이더가 칸마다 글리프 아틀라스에서 글자를 골라 그림 | JS가 칸마다 문자를 골라 `fillText` | JS가 문자열을 만들어 `<pre>`의 `textContent`에 넣음 |
| 3D 회전 | ◎ 실제 3D | △ 2D 계산 위주 | △ 2D 계산 위주 |
| 칸 수 한계 | 수만~수십만 칸도 가능 | 약 1~2만 칸 (30fps) | 약 1만 칸 (24fps) |
| 글자 색 | 칸마다 자유롭게 | 색 묶음(레이어)마다 | `<pre>` 레이어마다 (CSS) |
| 필요 기술 | WebGL, GLSL | Canvas API | HTML/CSS만 |
| 장점 | 가장 빠르고 레퍼런스(ASCII 지구본)와 같은 느낌 | 로고 디코딩 같은 글자 연출이 쉬움 | 가장 가볍고 디버깅 쉬움, 폰트·색을 CSS로 제어 |
| 단점 | 셰이더를 모르면 수정이 어려움 | 칸 수가 많으면 CPU 부담 | 칸마다 색을 바꾸기 어려움 |

---

## 1단계. 레퍼런스 수집·분석

### 이번 작업에서 확인한 레퍼런스

| 레퍼런스 | 상태 | 가져올 포인트 |
|---|---|---|
| [@praveenisomer "ASCII Web Section"](https://x.com/praveenisomer/status/2114680944196264294) | 30초 영상 프레임 확인 | ① 흰 배경 + 파란 계열 단색 글자 ② 3D 지구본·토러스·나선이 **천천히 회전** ③ 밝은 면은 촘촘한 글자, 어두운 면은 성긴 글자 ④ 큰 히어로 오브젝트 + 아래 카드 그리드 안의 작은 3D 오브젝트 ⑤ 배경에 옅은 점 격자 |
| [starcore.team](https://starcore.team/) | 분석함 | 키 컬러 **#1AB1B1**, 폰트 Noto Sans KR, 로고(검정 STARCORE + 민트 다이아몬드), 슬로건 "별이 되는 지름길" |
| Emotionized · Sonicform | 공개 페이지 찾지 못함 | URL·영상 주시면 반영 |

레퍼런스 → 시안 적용
| 레퍼런스 요소 | 시안 |
|---|---|
| 회전하는 ASCII 지구본 | A1 (지구본 표면에 STARCORE·AUDITION 글자를 감아 "대륙"처럼 보이게 함) |
| 파란 단색 그라데이션 | 민트 → 딥민트 세로 그라데이션 |
| 옅은 점 격자 배경 | A1 반짝이는 점, A2 흐르는 점 필드 |
| 카드 속 작은 3D | 리뉴얼 시 카드마다 A1 셰이더를 작게 재사용 가능 (5단계 참고) |

### 도구
- **Claude 내장 브라우저**: X 영상은 `api.fxtwitter.com`으로 영상 주소를 찾은 뒤 브라우저에서 원하는 초로 이동해 프레임을 캡처했습니다
- **REA MCP**: 레퍼런스 사이트가 실제로 있다면 `analyze_web_bundle`, `trace_javascript_semantics`로 ASCII를 셰이더로 그리는지, Canvas로 그리는지 **분석만** 합니다
- **Figma MCP**: 프레임 캡처를 무드보드로 정리

### 프롬프트 예시
```text
이 X 영상(https://x.com/praveenisomer/status/2114680944196264294)을
3초, 12초, 22초에서 캡처해서 ASCII 표현 특징을 표로 정리해줘.
- 문자 종류, 문자 크기(px 추정), 색, 배경, 움직임, 오브젝트 종류
- 스타코어에 적용할 때 바꿀 점도 같이
```

```text
(레퍼런스 사이트 URL)이 ASCII를 어떻게 렌더링하는지 확인해줘.
WebGL 셰이더인지, Canvas 2D인지, DOM 텍스트인지 판별하고
쓰는 라이브러리 이름만 알려줘. 코드는 복사하지 마.
```

---

## 2단계. 문자 세트·폰트·팔레트

### 밀도 램프 (밝기 → 문자)
| 이름 | 문자열 | 쓰는 곳 |
|---|---|---|
| 기본 | `" .·:-=+*#%@"` | A1 지구본 (잉크 적음 → 많음 순서) |
| 소프트 | `" .:-=+*"` | A3 수달 안쪽 면 |
| 흐름 | `" .·:-="` | A2 배경 필드 |
| 스크램블 | `"!<>-_/\\[]{}=+*^?#"` | A2 로고 디코딩, 클릭 파동 |
| 브랜드 | `"STARCOREIDOL*+"` | A1 마우스 스크램블, 별 오브젝트 |
| 키워드 | `AUDITION, IDOL, K-POP, DEBUT, VOCAL, DANCE, RAP, STAGE, STARCORE` | A2 스포트라이트, A3 키워드 비 |

**흰 배경**에서는 "잉크가 많은 문자 = 어두움"입니다. 검정 배경 ASCII 예제를 가져올 때는 램프 순서를 뒤집어야 합니다.

### 폰트
- 반드시 **고정폭(monospace)** 폰트. 시안은 [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (Google Fonts)
- 대안: IBM Plex Mono, Space Mono, Departure Mono(픽셀 느낌)
- **한글 주의**: 한글은 영문 2칸 폭이라 격자가 어긋납니다. 배경 ASCII에는 영문·기호만 쓰고, 한글은 위에 올라가는 콘텐츠에 쓰세요. 꼭 한글을 넣고 싶다면 한글 전용 행을 만들어 2칸씩 차지하게 합니다
- Canvas·셰이더에서 쓸 때는 **폰트가 다 로드된 뒤** 그려야 합니다
  ```js
  await document.fonts.load('700 32px "JetBrains Mono"');
  ```

### 팔레트
| 토큰 | 값 | ASCII에서 |
|---|---|---|
| white | `#FFFFFF` | 배경 |
| pale | `#DDF3F2` | 흐름 필드, 가장 옅은 글자 |
| light | `#9FDEDC` | 키워드 비, 스크램블 중 글자 |
| **mint** | `#1AB1B1` | 로고 다이아몬드, 반짝이 |
| deep | `#0B7E83` | 수달, 스포트라이트 글자 |
| ink | `#0F2B2E` | 로고 STARCORE 글자 |

### 프롬프트 예시
```text
ASCII 램프를 스타코어 느낌으로 3가지 만들어줘.
1) 기본 밀도용 2) 반짝이(별) 느낌 3) 음악/사운드 느낌
각각 흰 배경 기준으로 옅은 문자 → 진한 문자 순서로 정렬하고,
JetBrains Mono에서 폭이 일정한 문자만 써줘.
```

---

## 3단계. 소스 만들기 — 무엇을 ASCII로 바꿀까

| 소스 | 시안 | 만드는 법 |
|---|---|---|
| 3D 씬 | A1 | Three.js 구(지구본) + 캔버스 텍스처(STARCORE 글자, 별) + 링 + 별 3개 |
| 로고 PNG | A2 | `shapeMask('logo', cols, rows, { aspect: ch / cw })`로 칸마다 덮임 비율을 구함. 민트 픽셀이면 `mint` 표시 |
| 수달 아이콘 | A3 | `shapeMask('otter', …)`. `assets/otter.png`가 없으면 코드로 그린 임시 수달 사용. 눈 깜빡임용 마스크도 따로 만듦 |
| 영상 / 웹캠 (선택) | — | `<video>`를 Canvas에 그려 밝기 샘플링 → 연습 영상, 무대 영상을 ASCII로 |

### 셀 비율(aspect) 주의
글자 칸은 정사각형이 아닙니다 (예: 10×15px). 이미지를 칸으로 샘플링할 때 세로 비율을 보정하지 않으면 로고가 위아래로 늘어납니다. 시안의 `shapeMask()`는 `aspect = 칸 높이 / 칸 너비`를 받아 보정합니다.

### 프롬프트 예시
```text
스타코어 연습 영상(assets/practice.mp4)을 ASCII로 바꾸는 배경을 만들어줘.
- 영상은 소리 없이 반복 재생
- 사람 실루엣이 진한 민트, 배경은 거의 비게
- Canvas 2D 방식(A2와 같은 구조)으로
```

```text
assets/otter.png를 넣었어. A3에서 수달 얼굴 윤곽은 '@', 안쪽은 옅은 문자로
보이게 하고, 눈이 잘 안 보이면 마스크 임계값(0.4)을 조정해줘.
```

---

## 4단계. 렌더링 방식 고르기

### A1 — GPU ASCII 셰이더 (글리프 아틀라스)
```
3D 씬 → 렌더 타깃 → 셰이더:
  칸 번호 c = floor(frag / cell)
  칸 중심 밝기 → 램프 인덱스
  아틀라스 텍스처에서 그 글자의 픽셀을 읽어 칸 안에 찍기
```
```glsl
float dens = s.a * (0.06 + lum * lum * 0.85);
float idx  = floor(dens * (uRamp - 1.0) + 0.5);
vec2  g    = fract(frag / uCell);                       // 칸 안 좌표
float cov  = texture2D(tAtlas, vec2((idx + g.x) / uCols, 1.0 - (row + 1.0 - g.y) / 2.0)).a;
col = mix(bg, ink, cov);
```
- 글리프 아틀라스: Canvas에 램프 문자를 한 줄로 그려서 `CanvasTexture`로 사용 (1행 = 밀도 램프, 2행 = 브랜드 문자)
- **오브젝트 구분 트릭**: 별·링은 붉은 기가 도는 재질로 렌더하고, 셰이더에서 `r - b > 0.15`면 "별"로 판단해 브랜드 문자로 그림 (ID 버퍼를 따로 안 만들어도 됨)

### A2 — Canvas 2D 문자 격자
```js
for (each cell) {
  if (logo cover > 0.35) → '@' '#' '+' (디코딩 전에는 스크램블 문자)
  else if (spotlight)     → PHRASE[(x + t*12 + y*5) % len]
  else if (wave line)     → '~' '-'
  else if (flow noise)    → '.' '·' ':'
}
// 같은 색끼리 모아서 한 번에 fillText (fillStyle 변경 최소화)
```
- 30fps 상한 (`loop(fn, { fps: 30 })`)
- 칸 크기: 데스크톱 10×15px, 모바일 7×10px

### A3 — DOM `<pre>` 텍스트
```html
<pre id="rain"></pre><pre id="otter"></pre><pre id="spark"></pre>  <!-- 겹쳐서 고정 -->
```
```js
const grid = rows × cols 배열(' ');
put(grid, x, y, '@');
el.textContent = grid.map(r => r.join('')).join('\n');
```
- 레이어(`<pre>`)마다 CSS 색이 다름: 비 = light, 수달 = deep, 반짝이 = mint
- 실제 텍스트라서 폰트 크기·줄 간격·색을 CSS로 바로 바꿀 수 있음
- 칸 폭은 `'M'.repeat(100)` 너비를 재서 구함

### 라이브러리 대안
| 도구 | 설명 |
|---|---|
| Three.js `AsciiEffect` (examples/jsm/effects) | 가장 쉬움. DOM 테이블로 출력. 공식 예제 `webgl_effects_ascii`. 색 제어가 제한적 |
| [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) `ASCIIEffect` | 셀 크기, 색, 반전 옵션이 있는 후처리 효과 |
| R3F + `@react-three/postprocessing` | 리액트에서 `<ASCII />` 형태로 사용 (버전 확인 필요) |
| [Unicorn Studio](https://www.unicorn.studio/) | 노코드. "ASCII Dodecahedron" 같은 ASCII·디더 템플릿. 상업 사이트는 유료 플랜 |
| [play.core (ertdfgcvb)](https://play.ertdfgcvb.xyz/) | 텍스트 모드 ASCII 아트 플레이그라운드. 아이디어 실험용 |
| `ascii-image-converter`, `jp2a` (CLI) | 이미지를 ASCII 텍스트로 변환. 정적 ASCII 아트 제작용 |

### 프롬프트 예시
```text
A1 셰이더를 Codrops "Beyond the Luminance Ramp" 방식처럼
밝기만이 아니라 모양(가장자리 방향)에 맞는 문자를 고르게 개선해줘.
- 가장자리가 가로면 '-', 세로면 '|', 대각이면 '/' '\'
- 나머지는 지금 램프 유지
```

```text
A2를 Canvas 2D 대신 A1처럼 GPU 셰이더 방식으로 바꿔서
칸 크기 6px에서도 60fps가 나오게 해줘. (ascii-2-logo-wave-gpu.html)
```

```text
Three.js AsciiEffect로 A1과 같은 장면을 만들면 무엇이 달라지는지
비교 페이지를 만들어줘. 색 표현과 성능 차이를 표로 정리해줘.
```

---

## 5단계. 인터랙션·애니메이션

| 인터랙션 | 시안 | 구현 핵심 |
|---|---|---|
| 마우스 스크램블 | A1 | 마우스 거리 → 확률적으로 브랜드 문자 행으로 교체, `hash(c + floor(t*14))` |
| 로고 디코딩 등장 | A2 | 칸마다 공개 시각 `reveal[i]` (왼쪽→오른쪽 + 랜덤). 그 전에는 스크램블 문자 |
| 오디션 스포트라이트 | A2 | 마우스 반경 안 칸을 키워드 문장으로 바꾸고 거리만큼 투명도 |
| 클릭 파동 | A2 | 클릭 지점에서 커지는 링 위 칸 = 스크램블, 로고 다시 디코딩 |
| 사운드 웨이브 | A2 | 사인파 3개, 진폭을 118 BPM 킥에 맞춰 키움 |
| 키워드 비 | A3 | 세로로 떨어지는 단어 (`AUDITION`, `IDOL` …) |
| 수달 둥실 + 깜빡임 | A3 | `sin(t)`로 위아래, 3.6초마다 0.16초 동안 깜빡임 마스크 |
| 클릭 점프 + 별 폭죽 | A3 | 점프 속도 + 중력, 원형으로 퍼지는 `* + ·` |
| 스크롤 | 전부 | A1 칸 크기·회전, A2 로고가 중앙으로, A3 수면이 내려감 |

### 카드 안 미니 ASCII (레퍼런스의 카드 그리드)
```js
// 카드마다 작은 canvas + 같은 셰이더, 화면에 보이는 카드만 렌더
new IntersectionObserver(es => es.forEach(e => e.target.dataset.on = e.isIntersecting));
```

### 프롬프트 예시
```text
리뉴얼 메인의 "오디션 클래스 / 연합오디션 / 페스티벌" 카드 3개에
레퍼런스처럼 작은 ASCII 3D 오브젝트를 넣어줘.
- 오디션 클래스: 마이크, 연합오디션: 별, 페스티벌: 다이아몬드
- A1 셰이더 재사용, 카드에 마우스를 올릴 때만 회전
```

```text
A2 로고 디코딩을 페이지 로딩 인트로로 쓰고 싶어.
- 디코딩이 끝나면 로고가 위로 올라가며 헤더 로고 자리로 이동
- 총 2.5초 이내, 다시 방문하면 생략(sessionStorage)
```

---

## 6단계. 사이트에 배경으로 넣기

### 레이어
```html
<canvas id="bg" aria-hidden="true"></canvas>          <!-- A1, A2 -->
<div class="ascii-stack" aria-hidden="true">…</div>   <!-- A3 -->
<main class="content">…</main>
```
```css
#bg, .ascii-stack pre { position: fixed; inset: 0; pointer-events: none; }
.content { position: relative; z-index: 1; }
```

### 가독성
- ASCII는 **글자 위에 글자**가 올라가는 구조라서 Pixelate보다 가독성 관리가 중요합니다
- 배경 글자는 `pale`, `light`처럼 옅게, 콘텐츠 텍스트는 `ink`로 진하게
- 히어로 텍스트 쪽에는 오브젝트를 두지 않음 (A1은 넓은 화면에서 오른쪽, A2 로고는 히어로 아래, A3 수면은 수달 아래만)

### 섹션별 추천
| 섹션 | 추천 | 이유 |
|---|---|---|
| 메인 히어로 | A1 Star Globe | 레퍼런스와 가장 가까움, 글로벌 이미지 |
| 오디션 클래스 / 섹션 전환 / 인트로 | A2 Logo Wave | 로고 디코딩 + 사운드 웨이브 |
| 커뮤니티, 합격자, 캠프 | A3 Otter | 친근한 캐릭터, 가장 가벼움 |

### 프롬프트 예시
```text
A3 ASCII Otter를 WordPress 커뮤니티 페이지 배경으로 넣는 방법을 알려줘.
- 테마 파일을 직접 수정하지 않고 커스텀 HTML 블록 + 플러그인 없이
- 모바일에서는 키워드 비만 남기고 수달은 숨기기
```

---

## 7단계. 성능·접근성

시안에 이미 들어간 것:
- 배경 요소에 `aria-hidden="true"`. 스크린리더가 수천 개의 문자를 읽지 않게 합니다
- A3 `<pre>`에 `user-select: none`, `pointer-events: none`
- 탭이 안 보이면 정지, `prefers-reduced-motion`이면 한 프레임만
- 프레임 상한: A2 30fps, A3 24fps (ASCII는 낮은 fps가 오히려 "텍스트 모드" 느낌)
- 칸 크기를 모바일에서 줄이고, 수달 크기를 화면 높이에 맞춤

추가로 할 것:
| 항목 | 방법 |
|---|---|
| 칸 수 상한 | `cols × rows`가 2만을 넘으면 칸 크기를 키움 |
| 폰트 로딩 지연 | 폰트 로드 전에는 그리지 않거나 시스템 monospace로 먼저 그림 |
| 대비 | 배경 글자 대비는 낮게(장식), 콘텐츠 글자는 4.5:1 이상 |
| SEO | 배경 ASCII 텍스트는 의미 없는 문자라 `aria-hidden` + 실제 콘텐츠는 별도 HTML |

### 프롬프트 예시
```text
ASCII 시안 3개에 성능 모니터(fps, 칸 수)를 개발용으로 띄우고,
모바일 375px에서 30fps 아래로 떨어지면 칸 크기를 자동으로 키우게 해줘.
```

---

## 8단계. 검수·배포

1. `index.html`에서 시안 선택 → 채팅에 붙여넣기
2. 데스크톱 / 태블릿 / 모바일 스크린샷 비교, 텍스트 가독성 확인
3. 폰트가 늦게 로드되는 환경(느린 3G)에서 깨지지 않는지 확인
4. 배포

### 프롬프트 예시
```text
선택한 A1을 메인 히어로에 적용하고 1440 / 768 / 375 폭에서 스크린샷을 찍어줘.
지구본이 히어로 텍스트와 겹치는 폭이 있으면 위치를 조정해줘.
```

---

## 부록 A. 도구 · API · MCP 정리

| 분류 | 이름 | 용도 |
|---|---|---|
| 3D 엔진 | [Three.js](https://threejs.org/) r170 | A1 씬·렌더 타깃·셰이더 |
| 후처리 | pmndrs/postprocessing `ASCIIEffect` | 라이브러리로 ASCII 후처리 |
| 내장 효과 | Three.js `AsciiEffect` | 가장 빠른 프로토타입 |
| 브라우저 API | Canvas 2D (`fillText`), `document.fonts`, `IntersectionObserver` | A2, 폰트 로딩, 화면 밖 정지 |
| 브라우저 API | Web Audio `AnalyserNode` | 음악·목소리에 반응하는 웨이브 |
| 폰트 | JetBrains Mono (Google Fonts) | 고정폭 문자 |
| 노코드 | [Unicorn Studio](https://www.unicorn.studio/) | ASCII·디더 템플릿, 임베드 |
| 실험 | [play.core](https://play.ertdfgcvb.xyz/) | ASCII 아이디어 스케치 |
| 변환 CLI | ascii-image-converter, jp2a | 정적 ASCII 아트 |
| MCP | Claude 내장 브라우저 | 레퍼런스 영상 프레임 캡처, 시안 검수 |
| MCP | REA (reverse-engineer) | 레퍼런스 사이트 렌더링 방식 분석 (분석 전용) |
| MCP | Figma | 무드보드, 아이콘 정리 |

## 부록 B. 참고 자료
- ASCII 레퍼런스: https://x.com/praveenisomer/status/2114680944196264294
- Codrops, "Beyond the Luminance Ramp: A Shape-Aware ASCII Renderer in Three.js": https://tympanus.net/codrops/2026/09/04/beyond-the-luminance-ramp-a-shape-aware-ascii-renderer-in-three-js/
- Codrops, "Creating an ASCII Shader Using OGL": https://tympanus.net/codrops/2024/11/13/creating-an-ascii-shader-using-ogl/
- pmndrs/postprocessing `ASCIIEffect` 문서: https://pmndrs.github.io/postprocessing/public/docs/class/src/effects/ASCIIEffect.js~ASCIIEffect.html
- Three.js 공식 예제 `webgl_effects_ascii`: https://threejs.org/examples/#webgl_effects_ascii
- Unicorn Studio 예제 프로젝트: https://www.unicorn.studio/docs/example-projects/
- 기존 사이트: https://starcore.team/

## 부록 C. 복사해서 쓰는 프롬프트 템플릿
```text
[ASCII 배경 새로 만들기]
스타코어 ASCII 배경을 하나 더 만들어줘.
- 소스: (3D 오브젝트 / 로고 / 수달 / 영상)
- 렌더링: (GPU 셰이더 / Canvas 2D / DOM pre)
- 문자: 램프 " .·:-=+*#%@", 키워드 AUDITION IDOL K-POP DEBUT
- 색: white 배경, pale #DDF3F2, light #9FDEDC, mint #1AB1B1, deep #0B7E83
- 인터랙션: (스크램블 / 스포트라이트 / 디코딩 / 클릭 파동)
- 파일: backgrounds/ascii-4-(이름).html, shared/ 모듈 재사용
- 완성 후 index.html 시안 목록에 카드 추가
```
```text
[레퍼런스 맞추기]
(레퍼런스)의 (장면)처럼 A(번호)를 조정해줘.
문자 크기, 색, 밀도, 회전 속도 차이를 먼저 정리하고 수정 전후를 비교해줘.
```
