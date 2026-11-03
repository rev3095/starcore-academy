# 3D Pixelate 배경 제작 가이드 — STARCORE 리뉴얼

> 대상: starcore.team 리뉴얼 사이트의 배경 / 인터랙션 / 애니메이션
> 컨셉: White tone + Mint key color(#1AB1B1) · 다이아몬드 심볼 · 메인 로고 · 수달 아이콘 · Audition / K-POP / Idol
> 함께 보는 파일: `index.html`(시안 선택 페이지), `backgrounds/pixel-1-gem.html`, `pixel-2-led-stage.html`, `pixel-3-voxel-otter.html`

---

## 0. 한눈에 보기

| 단계 | 하는 일 | 결과물 |
|---|---|---|
| 1 | 레퍼런스 수집·분석 | 레퍼런스 노트 (무엇을 가져올지) |
| 2 | 브랜드 토큰·에셋 준비 | 팔레트, 로고/심볼/수달 PNG |
| 3 | 3D 소스 만들기 | Three.js 씬 / glTF / 복셀 데이터 |
| 4 | 픽셀화 방식 고르기 + 셰이더 | P1 블록 디더 / P2 LED 도트 / P3 복셀 |
| 5 | 인터랙션·애니메이션 | 마우스, 스크롤, 비트, 클릭 |
| 6 | 사이트에 배경으로 넣기 | 고정 캔버스 + 콘텐츠 레이어 |
| 7 | 성능·접근성 처리 | 모바일 대응, 모션 줄이기, 대체 이미지 |
| 8 | 검수·배포 | 기기 테스트, Lighthouse, 배포 |

### 3D Pixelate와 ASCII는 무엇이 다른가

두 방식은 **"3D 장면을 렌더 → 화면을 칸으로 나눔 → 칸마다 대표값 하나로 다시 그림"** 이라는 같은 뼈대를 씁니다. 다른 점은 *칸을 무엇으로 채우느냐* 입니다.

| | 3D Pixelate | ASCII |
|---|---|---|
| 칸을 채우는 것 | 색이 칠해진 사각형, 원형 도트, 3D 큐브 | 글자 (`. : - = + * # @`) |
| 밝기 표현 | 팔레트 단계 + 디더 패턴, 또는 도트 크기 | 글자의 잉크 양 (밀도) |
| 읽히는 느낌 | 무대 LED, 게임, 굿즈 같은 **감각적·팝** | 코드, 데이터, 에디토리얼 같은 **지적·미니멀** |
| 브랜드 메시지 | 형태(로고, 수달)를 크게 보여주기 좋음 | 키워드(AUDITION, IDOL)를 글자로 직접 넣을 수 있음 |
| 핵심 기술 | 후처리 셰이더 / InstancedMesh 복셀 | 글리프 아틀라스 셰이더 / Canvas 2D / DOM 텍스트 |

ASCII 쪽 절차는 `ascii_guide.md`에 따로 정리했습니다.

---

## 1단계. 레퍼런스 수집·분석

### 목적
레퍼런스에서 **무엇을 가져올지**(픽셀 크기, 색 수, 움직임, 인터랙션)를 문장으로 정리합니다. 코드나 이미지를 복사하는 단계가 아닙니다.

### 이번 작업에서 확인한 레퍼런스

| 레퍼런스 | 상태 | 가져올 포인트 |
|---|---|---|
| Emotionized · Sonicform (3D pixelate 섹션) | **공개 페이지를 찾지 못함** (검색·도메인 조회 결과 없음) | URL이나 영상·스크린샷을 주시면 이 단계를 다시 진행합니다. 지금 시안은 일반적인 3D pixelate 표현(블록 + 디더 + 제한 팔레트, 해상도 전환)을 기준으로 만들었습니다 |
| [@praveenisomer "ASCII Web Section"](https://x.com/praveenisomer/status/2114680944196264294) | 영상 확인함 | 흰 배경 + 단색 계열 글자, 회전하는 3D 형태(지구본·토러스·나선), 카드 그리드 안에 작은 3D 오브젝트. 픽셀 시안에도 "흰 바탕 + 단색 그라데이션 + 3D 회전"이라는 톤을 똑같이 적용 |
| [starcore.team](https://starcore.team/) (기존 사이트) | 분석함 | 키 컬러 `rgb(26,177,177)` = **#1AB1B1**, 본문 폰트 **Noto Sans KR**, 흰 배경. 로고 = 검정 STARCORE + 민트 다이아몬드(O 자리), R이 뒤집힌 형태. 메뉴: 스타코어 소개 / 커리큘럼 / 연합오디션 / 페스티벌 / 캠프 / 합격자 / 커뮤니티 / 스토어 |

### 도구
- **Claude 내장 브라우저(Browser MCP)**: 페이지 열기, 스크린샷, 색·폰트 추출, 영상 프레임 캡처
- **REA MCP**(이 세션에 연결됨): `capture_browser_scenario`, `analyze_web_bundle`, `inspect_web_page`로 레퍼런스 사이트가 어떤 라이브러리(Three.js, OGL, GSAP 등)와 셰이더 구조를 쓰는지 **분석만** 합니다. 남의 코드를 그대로 옮기지는 않습니다
- **Figma MCP**(연결됨): 레퍼런스 캡처를 무드보드로 정리

### 프롬프트 예시
```text
아래 레퍼런스를 분석해서 "가져올 것 / 버릴 것"을 표로 정리해줘.
- 레퍼런스: https://(Emotionized Sonicform 프로젝트 URL)
- 볼 것: 픽셀 크기 변화, 사용 색 수, 디더 패턴 유무, 마우스/스크롤 반응, 로딩 연출
- 내장 브라우저로 열어서 3초 간격으로 스크린샷 4장을 찍고,
  REA MCP로 어떤 WebGL 라이브러리를 쓰는지 확인해줘.
- 코드는 복사하지 말고 기법 이름과 파라미터만 정리해줘.
```

```text
starcore.team 메인에서 브랜드 컬러, 폰트, 로고 파일 경로를 추출해서
brand-tokens.md로 정리해줘.
```

### 사용 예시 (결과 정리 형식)
```md
| 항목 | 레퍼런스 | STARCORE 적용 |
|---|---|---|
| 픽셀 크기 | 24px → 4px로 줄어들며 선명해짐 | 첫 로딩 1.8초 동안 56px → 8px |
| 색 | 3색 + 흰 바탕 | 민트 4단계(deep/mint/light/pale) + 흰 바탕 |
| 인터랙션 | 마우스 근처만 고해상도 | 반경 180px 렌즈 |
```

---

## 2단계. 브랜드 토큰·에셋 준비

### 팔레트 (시안에서 쓰는 값)
| 토큰 | 값 | 용도 |
|---|---|---|
| white | `#FFFFFF` | 배경 |
| pale | `#DDF3F2` | 가장 밝은 픽셀, 배경 도트 |
| light | `#9FDEDC` | 하이라이트 |
| **mint** | `#1AB1B1` | 키 컬러 (starcore.team에서 추출) |
| deep | `#0B7E83` | 그림자 픽셀 |
| ink | `#0F2B2E` | 텍스트, 로고 검정부 |

픽셀 아트는 **색 수를 4~5개로 제한**할 때 가장 예쁩니다. 민트 계열 4단 + 흰색이면 충분합니다.

### 에셋
| 파일 | 출처 | 메모 |
|---|---|---|
| `assets/logo.png` | `_source/images/2020/03/스타코어_로고_9.png` | 메인 로고 (투명 배경) |
| `assets/symbol.png` | `_source/images/2020/03/스타코어-파비콘_워드프레스용.png` | 다이아몬드 심볼 |
| `assets/otter.png` | **아직 없음** | 수달 아이콘을 넣으면 P3·A3가 자동으로 실제 아이콘을 씁니다. 지금은 코드로 그린 임시 수달이 나옵니다 |

수달 아이콘 준비 요령: **정사각형 PNG, 투명 배경, 단색(검정 또는 민트) 실루엣**, 눈·코는 구멍(투명)으로 처리하면 복셀/ASCII로 바꿨을 때 얼굴이 잘 읽힙니다. 최소 512×512.

### 프롬프트 예시
```text
assets 폴더에 otter.png(수달 아이콘)를 넣었어.
P3 Voxel Otter와 A3 ASCII Otter에서 잘 보이는지 확인하고,
눈이 안 보이면 마스크 임계값을 조정해줘.
```

```text
수달 아이콘을 복셀용으로 단순화한 버전을 만들어줘.
- 48×48 격자에서 읽혀야 함
- 귀 2개, 둥근 머리, 눈·코는 구멍
- 오른쪽 위에 작은 별 (K-POP 스타 의미)
- SVG로 만들고 assets/otter.svg, otter.png로 저장
```

---

## 3단계. 3D 소스 만들기

픽셀화할 "원본 3D"를 만드는 단계입니다. 방법은 세 가지입니다.

| 방법 | 언제 | 도구 |
|---|---|---|
| A. 코드로 기본 도형 조합 | 다이아몬드, 별, 링, 막대처럼 단순한 형태 | Three.js (`ConeGeometry`, `ExtrudeGeometry`, `InstancedMesh`) |
| B. 3D 툴로 모델링 → glTF | 수달 캐릭터 3D, 마이크, 무대 세트 | [Spline](https://spline.design/), Blender → `.glb` 내보내기 |
| C. 이미지 → 복셀 | 로고·아이콘을 큐브로 쌓기 | 코드로 PNG 샘플링(P3 방식), 또는 MagicaVoxel |

시안에서는 A와 C를 썼습니다.
- P1: 다이아몬드 = 사각뿔 2개(`makeGem`), 별 = `ExtrudeGeometry(starShape)`, 링 = `TorusGeometry`
- P2: 30×16개 막대 = `InstancedMesh` 1개 (그리기 호출 1번)
- P3: `shapeMask()`로 PNG를 격자로 샘플링 → 칸마다 큐브 2~4층

### 프롬프트 예시
```text
스타코어 다이아몬드 심볼(assets/symbol.png)을 Three.js 3D로 만들어줘.
- 위: 사각뿔, 아래: 뒤집힌 사각뿔, 사이에 로고처럼 웃는 모양 틈
- flatShading으로 면이 보이게
- 크기 단위 1 = 화면 높이의 약 1/8
```

```text
Blender에서 만든 수달 캐릭터(otter.glb)를 Three.js 씬에 불러와서
P1과 같은 픽셀 셰이더를 적용해줘.
- GLTFLoader + DRACOLoader 사용
- 파일이 2MB를 넘으면 gltf-transform으로 압축하는 명령어도 알려줘
```

### 사용 예시
```js
// shared/three-post.js
const gem = makeGem(new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true }));
scene.add(gem);

// P3: PNG → 복셀 좌표
const m = await shapeMask('otter', 40, 40);   // { cover: Float32Array, mint: Uint8Array }
m.cover.forEach((v, i) => { if (v > 0.5) addCube(i % 40, Math.floor(i / 40)); });
```

> **팁**: 픽셀화 셰이더에서는 원본 재질을 **흰색**으로 두고 밝기만 쓰는 게 좋습니다. 색은 셰이더 팔레트가 정하므로 브랜드 컬러가 정확히 유지됩니다(P1·P2 방식).

---

## 4단계. 픽셀화 방식 고르기 + 셰이더

### 공통 구조 (P1·P2)
```
3D 씬 ──render──▶ 렌더 타깃(텍스처) ──전체화면 셰이더──▶ 화면
                                    └ 칸 나누기 → 칸 중심 샘플 → 팔레트/도트로 칠하기
```
`shared/three-post.js`의 `createPost()`가 이 파이프라인을 만듭니다.

### 방식 A — 블록 픽셀 + Bayer 디더 (P1 Pixel Gem)
```glsl
float ps = 12.0;                                  // 픽셀 크기(px)
vec2 cell = floor(gl_FragCoord.xy / ps);          // 칸 번호
vec4 s = texture2D(tScene, (cell + 0.5) * ps / uRes);   // 칸 중심 색
float th = bayer4(cell);                          // 4×4 디더 임계값
float q = lum * 3.0 + (th - 0.5);                 // 밝기 → 4단계
col = q < 0.5 ? cDeep : q < 1.5 ? cMint : q < 2.5 ? cLight : cPale;
```
- **디더**를 넣으면 4색만으로도 그라데이션이 보입니다
- 마우스 렌즈: 픽셀 크기를 거리로 바꾸되 `exp2(floor(log2(ps)))`로 **2의 거듭제곱**에 맞춰야 칸 경계가 어긋나지 않습니다

### 방식 B — LED 도트 / 하프톤 (P2 LED Stage)
```glsl
vec2 c = floor(frag / cell);  vec2 ctr = (c + 0.5) * cell;
float d = length((frag - ctr) / cell);        // 칸 중심까지 거리
float r = mix(0.14, 0.48, brightness);        // 밝을수록 큰 점
col = mix(bg, dotColor, smoothstep(r, r - aa, d));
```
- 무대 LED 월 느낌이 나서 **페스티벌·연합오디션** 섹션에 잘 어울립니다
- 흰 배경에서는 하프톤 인쇄물처럼 보여서 화이트 톤 컨셉과 맞습니다

### 방식 C — 복셀(진짜 3D 픽셀) (P3 Voxel Otter)
- 셰이더 대신 **큐브 수천 개를 `InstancedMesh` 1개로** 그립니다
- 모핑: 큐브 i번이 모양 A의 i번째 점 → 모양 B의 i번째 점으로 이동. 점을 위→아래로 정렬해 두면 쓸어내리듯 바뀝니다
- 큐브 수가 모양마다 다르면, 남는 큐브는 크기를 0으로 줄입니다

### 라이브러리 대안 (직접 셰이더를 안 짤 때)
| 도구 | 기능 |
|---|---|
| Three.js `RenderPixelatedPass` (examples/jsm/postprocessing) | 픽셀화 + 외곽선. 공식 예제 `webgl_postprocessing_pixel` |
| [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) `PixelationEffect` | `granularity` 하나로 픽셀 크기 조절 |
| React Three Fiber + `@react-three/postprocessing` | 리액트로 만들 때 `<Pixelation granularity={8} />` |
| [Unicorn Studio](https://www.unicorn.studio/) | 노코드 WebGL. 디더·ASCII 효과를 레이어로 쌓고 임베드. 상업 사이트는 유료 플랜 필요 |

### 프롬프트 예시
```text
P1 Pixel Gem 셰이더를 수정해줘.
- 팔레트를 민트 4단 → 민트 3단 + 연보라 1단으로
- 디더를 4×4 Bayer → 8×8 Bayer로 (더 부드럽게)
- 픽셀 크기 기본값 12px → 10px
수정 후 내장 브라우저에서 스크린샷으로 비교해줘.
```

```text
P2 LED Stage를 "LED 월" 느낌이 더 나게 바꿔줘.
- 도트 사이에 아주 옅은 격자선
- 비트가 칠 때 화면 전체 도트가 5% 커졌다 돌아오게
- 흰 배경은 유지
```

```text
pmndrs/postprocessing의 PixelationEffect로 P1을 다시 만들면
코드가 얼마나 줄어드는지 비교 버전을 만들어줘. (pixel-1-gem-lib.html)
```

---

## 5단계. 인터랙션·애니메이션

| 인터랙션 | 시안 | 구현 핵심 |
|---|---|---|
| 첫 로딩 해상도 전환 | P1 | `px = 8 + intro² × 48` (1.8초 동안 거친 픽셀 → 선명) |
| 마우스 렌즈 | P1 | 셰이더 uniform `uMouse`, 거리로 픽셀 크기 변경 |
| 마우스로 바닥 올리기 | P2 | Raycaster로 마우스 → 바닥 평면 좌표, 가까운 막대 높이 + |
| 클릭 파동 | P2 | 클릭 시각 기록 → 반경 `age × 5` 링 위 막대를 올림 |
| 비트 | P2 | `kick = exp(-fract(t × BPM / 60) × 5)` (118 BPM) |
| 복셀 밀어내기 | P3 | 큐브마다 스프링(속도·감쇠)으로 마우스 반대 방향 |
| 스크롤 | 전부 | `scrollProgress()` 0~1 → 픽셀 크기 / 카메라 / 회전 |

### 실제 음악에 반응시키기 (선택)
```js
const audio = new Audio('assets/starcore-theme.mp3');
const ctx = new AudioContext();
const analyser = ctx.createAnalyser();
ctx.createMediaElementSource(audio).connect(analyser).connect(ctx.destination);
const bins = new Uint8Array(analyser.frequencyBinCount);
// 매 프레임: analyser.getByteFrequencyData(bins); 막대 높이 = bins[i] / 255
```
브라우저 정책상 **사용자가 클릭한 뒤에만** 소리를 재생할 수 있습니다. "사운드 ON" 버튼을 따로 두세요.

### 스크롤 연출을 정교하게 할 때
[GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)로 섹션마다 값을 지정합니다.
```js
gsap.to(fx.post.uniforms.uPx, { value: 32, scrollTrigger: { trigger: '#festival', scrub: true } });
```

### 프롬프트 예시
```text
P3 Voxel Otter의 모핑 순서를 바꿔줘.
- 첫 화면: 수달 → 스크롤 30%에서 다이아몬드 → 70%에서 STARCORE 로고
- 시간 자동 전환은 끄고 스크롤에만 반응하게
- GSAP ScrollTrigger 사용
```

```text
P2에 "사운드 ON" 버튼을 추가하고, 켜면 assets/theme.mp3의 주파수에 맞춰
막대가 움직이게 해줘. 꺼져 있을 때는 지금처럼 118 BPM 가상 비트로.
```

---

## 6단계. 사이트에 배경으로 넣기

### 레이어 구조
```html
<canvas id="bg" aria-hidden="true"></canvas>   <!-- position: fixed; z-index: 0 -->
<main class="content">…</main>                  <!-- position: relative; z-index: 1 -->
```
```css
#bg { position: fixed; inset: 0; width: 100vw; height: 100vh; }
.content { position: relative; z-index: 1; }
```

### 가독성 지키기 (중요)
- **콘텐츠 안전 영역**: P2처럼 텍스트가 놓이는 영역은 셰이더에서 배경색으로 페이드 (`uSafe`)
- 오브젝트는 **텍스트 반대편**에 배치 (P1·P3은 넓은 화면에서 오른쪽으로 이동)
- 카드·버튼 뒤에는 `background: rgba(255,255,255,.72); backdrop-filter: blur(8px);`

### 섹션별 추천
| 섹션 | 추천 시안 | 이유 |
|---|---|---|
| 메인 히어로 | P1 Pixel Gem | 심볼이 주인공, 텍스트 영역이 깨끗함 |
| 페스티벌 / 연합오디션 | P2 LED Stage | 무대·비트 느낌 |
| 브랜드 인트로, 404, 로딩 | P3 Voxel Otter | 수달→심볼→로고로 브랜드를 한 번에 소개 |

### 기술 스택별 적용
| 리뉴얼 방식 | 적용법 |
|---|---|
| 지금처럼 WordPress | 테마 `footer.php`에 `<canvas>` + `<script type="module">` 추가하거나, 커스텀 HTML 블록에 넣기. Three.js는 CDN(importmap) 그대로 사용 |
| Next.js / React | React Three Fiber 컴포넌트로 옮기고 `dynamic(() => import(...), { ssr: false })` |
| Astro / 정적 사이트 | 시안 HTML의 `<script type="module">`을 그대로 컴포넌트에 넣으면 됨 |
| Framer / Webflow | 코드 임베드, 또는 Unicorn Studio로 다시 만들어 임베드 |

### 프롬프트 예시
```text
P1 Pixel Gem을 메인 히어로 배경으로 쓰는 index.html을 만들어줘.
- 히어로 이후 섹션(오디션 클래스, 연합오디션, 페스티벌)은 흰 배경
- 히어로를 벗어나면 배경 애니메이션 정지 (IntersectionObserver)
- 시안의 shared/brand.js, three-post.js 재사용
```

```text
리뉴얼은 Next.js로 할 거야. P2 LED Stage를 React Three Fiber 컴포넌트
<LedStageBackground />로 옮겨줘. 셰이더는 그대로 쓰고 props로 bpm, cellSize, palette를 받게.
```

---

## 7단계. 성능·접근성

시안에 이미 들어간 것:
- **DPR 상한 2** (썸네일은 1): 고해상도 화면에서 픽셀 수 폭증 방지
- 탭이 안 보이면 렌더 정지 (`document.hidden`)
- `prefers-reduced-motion: reduce`면 **한 프레임만** 그리고 정지
- 캔버스에 `aria-hidden="true"` (장식 요소)

추가로 할 것:
| 항목 | 방법 |
|---|---|
| 모바일 | P3 큐브 수 절반, P2 막대 18×10, 픽셀 크기 크게. 저사양이면 정지 이미지 |
| WebGL 미지원 | `try { new THREE.WebGLRenderer() } catch { 대체 이미지 }` |
| 대체 이미지 | 각 시안의 첫 프레임 PNG/WebP를 만들어 `<canvas>` 뒤에 깔기 |
| 배터리 | 화면 밖 섹션 배경은 `IntersectionObserver`로 정지 |
| 대비 | 텍스트 대비 4.5:1 이상 (민트 #1AB1B1 위 흰 글씨는 부족 → 버튼 글씨는 굵게, 또는 deep #0B7E83 사용) |

### 프롬프트 예시
```text
세 가지 픽셀 시안에 모바일 최적화를 넣어줘.
- 화면 폭 700px 미만: 픽셀 크기 1.5배, 인스턴스 수 50%
- 30fps 상한
- Chrome DevTools 성능 탭 기준으로 전후 프레임 시간을 비교해줘
```

---

## 8단계. 검수·배포

1. 시안 선택 페이지(`index.html`)에서 고르기 → 채팅에 "P1, A2로 진행해줘"
2. 실제 페이지에 적용 후 데스크톱 / 태블릿 / 모바일 스크린샷 비교
3. Lighthouse로 성능 점수 확인 (배경 때문에 LCP가 늦어지지 않게, 캔버스는 텍스트 뒤에 로드)
4. 배포: Vercel / Netlify / 기존 WordPress 호스팅

### 프롬프트 예시
```text
선택한 P1을 적용한 메인 페이지를 데스크톱(1440), 태블릿(768), 모바일(375)에서
스크린샷 찍고, 텍스트가 배경 때문에 안 읽히는 곳이 있으면 고쳐줘.
```

---

## 부록 A. 도구 · API · MCP 정리

| 분류 | 이름 | 용도 |
|---|---|---|
| 3D 엔진 | [Three.js](https://threejs.org/) (시안: r170, CDN importmap) | 씬, 렌더 타깃, ShaderMaterial, InstancedMesh |
| 3D 엔진 (React) | React Three Fiber, drei | Next.js 리뉴얼 시 |
| 후처리 | [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) | `PixelationEffect`, `ASCIIEffect` |
| 3D 제작 | [Spline](https://spline.design/), Blender | 수달 3D, 무대 세트 → glTF |
| 복셀 제작 | MagicaVoxel | 수달을 직접 큐브로 모델링 |
| 픽셀 아트 | Aseprite | 수달 아이콘 픽셀 버전 |
| 셰이더 연습 | [Shadertoy](https://www.shadertoy.com/), [The Book of Shaders](https://thebookofshaders.com/) | GLSL 학습·실험 |
| 애니메이션 | [GSAP + ScrollTrigger](https://gsap.com/) | 스크롤 연출 |
| 오디오 | Web Audio API `AnalyserNode` | 음악 반응 |
| 노코드 | [Unicorn Studio](https://www.unicorn.studio/) | 디더·픽셀 계열 효과를 노코드로 만들고 임베드 |
| MCP | Claude 내장 브라우저 | 레퍼런스 캡처, 시안 검수 스크린샷 |
| MCP | REA (reverse-engineer) | 레퍼런스 사이트의 라이브러리·셰이더 구조 분석 (분석 전용) |
| MCP | Figma | 무드보드, 에셋 정리, 디자인 시안 |

## 부록 B. 참고 자료
- Three.js 공식 예제 `webgl_postprocessing_pixel` (RenderPixelatedPass): https://threejs.org/examples/#webgl_postprocessing_pixel
- Maxime Heckel, "The Art of Dithering and Retro Shading for the Web": https://blog.maximeheckel.com/posts/the-art-of-dithering-and-retro-shading-web
- pmndrs/postprocessing `PixelationEffect` 문서: https://pmndrs.github.io/postprocessing/public/docs/class/src/effects/PixelationEffect.js~PixelationEffect.html
- Codrops, "WebGL for Designers" (Unicorn Studio 활용): https://tympanus.net/codrops/2026/03/04/webgl-for-designers-creating-interactive-shader-driven-graphics-directly-in-the-browser/
- ASCII 레퍼런스 (톤 참고): https://x.com/praveenisomer/status/2114680944196264294
- 기존 사이트: https://starcore.team/
- Emotionized Sonicform: **URL 확인 필요**

## 부록 C. 복사해서 쓰는 프롬프트 템플릿
```text
[픽셀 배경 새로 만들기]
스타코어 배경을 3D pixelate로 하나 더 만들어줘.
- 오브젝트: (예: 마이크 / 수달 3D / 별)
- 픽셀 방식: (블록+디더 / LED 도트 / 복셀)
- 팔레트: white, pale #DDF3F2, light #9FDEDC, mint #1AB1B1, deep #0B7E83
- 인터랙션: (마우스 / 스크롤 / 클릭 / 비트)
- 배치: 넓은 화면에서 오른쪽, 텍스트 영역은 비움
- 파일: backgrounds/pixel-4-(이름).html, shared/ 모듈 재사용
- 완성 후 index.html 시안 목록에 카드 추가
```
```text
[레퍼런스 맞추기]
(레퍼런스 URL/영상)의 (몇 초 장면)처럼 보이게 P(번호)를 조정해줘.
차이점을 먼저 3줄로 정리하고, 수정 전후 스크린샷을 비교해줘.
```
