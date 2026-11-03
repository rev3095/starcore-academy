/* ==========================================================================
   STARCORE wordmark — "STARC◆ЯE"
   The 'O' is the brand diamond: a rounded rhombus split by a smile curve
   (same shape as the original mark, redrawn with soft pastel-mint facets).
   ========================================================================== */
let uid = 0;

export function diamond({ spark = false, cls = 'lg-o' } = {}) {
  const id = `dg${++uid}`;
  return `<svg class="${cls}" viewBox="0 0 100 124" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="${id}t" x1=".2" y1="0" x2=".8" y2="1">
      <stop offset="0" stop-color="#d4f3ea"/><stop offset=".55" stop-color="#8fd9c4"/><stop offset="1" stop-color="#55c0a3"/>
    </linearGradient>
    <linearGradient id="${id}b" x1=".5" y1="0" x2=".5" y2="1">
      <stop offset="0" stop-color="#46b597"/><stop offset="1" stop-color="#238a70"/>
    </linearGradient>
  </defs>
  <path class="top" fill="url(#${id}t)" d="M46.5 8.5Q50 4 53.5 8.5L91.5 57.5Q95 62 92.3 65.5Q50 88 7.7 65.5Q5 62 8.5 57.5Z"/>
  <path class="bot" fill="url(#${id}b)" d="M12.2 71.3Q50 96 87.8 71.3L54 114.8Q50 120 46 114.8Z"/>
  <path d="M50 13 L70 39" stroke="#fff" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round" fill="none"/>
  ${spark ? '<path class="spark" fill="#9adcc8" d="M93 2l2.2 6.3L101.5 10.5l-6.3 2.2L93 19l-2.2-6.3L84.5 10.5l6.3-2.2Z"/>' : ''}
</svg>`;
}

/** Full wordmark HTML. */
export function logo({ size = '', spark = false, tag = 'span', href = '' } = {}) {
  const inner = `<span class="lg-txt">STARC</span>${diamond({ spark })}<span class="lg-r">R</span><span class="lg-txt">E</span>`;
  if (tag === 'a') return `<a class="logo ${size}" href="${href || '/'}" aria-label="STARCORE home">${inner}</a>`;
  return `<span class="logo ${size}" role="img" aria-label="STARCORE">${inner}</span>`;
}
