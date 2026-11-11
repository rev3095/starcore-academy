import { init, $, esc, reveal, onLang } from '../core/app.js';
import { t, L } from '../core/i18n.js';
import { logo } from '../core/logo.js';
import { mountAscii } from '../core/ascii.js';
import { CONTACT, STATS, EVENTS, PERIODS, FINAL_PASSES, PROGRAM_PASSES, ALUMNI, PARTNERS } from '../data/content.js';
import { evTitle, evDate, year, photo } from '../data/helpers.js';

init('home');

/* ---------- hero ---------- */
$('#hero-logo').innerHTML = logo({ spark: true });
mountAscii($('#ascii'), { mode: 'hero' });

// partner logos floating in the whitespace around the wordmark
const SLOTS_WIDE = [[10, 24], [25, 15], [41, 17], [59, 17], [75, 15], [90, 24], [6, 45], [19, 37], [81, 37], [94, 45], [17, 59], [83, 59], [9, 70], [23, 81], [39, 86], [61, 86], [77, 81], [91, 70]];
const SLOTS_NARROW = [[16, 17], [50, 13], [84, 17], [12, 31], [88, 31], [14, 68], [86, 68], [24, 81], [76, 81], [50, 73]];
const FEATURED = [0, 1, 2, 3, 4, 5, 8, 16, 12, 11, 20, 7, 14, 19, 29, 35, 27, 6];

function placePartners() {
  const wrap = $('#hero-partners');
  const slots = innerWidth < 760 ? SLOTS_NARROW : SLOTS_WIDE;
  wrap.innerHTML = slots.map(([x, y], i) => {
    const p = PARTNERS[FEATURED[i % FEATURED.length]];
    const o = (0.42 + ((i * 37) % 23) / 100).toFixed(2);
    return `<a class="partner" href="/about#partners" style="left:${x}%;top:${y}%;--o:${o};--dur:${11 + (i % 5) * 2}s;--delay:-${(i * 1.7) % 9}s;--dx:${(i % 2 ? 1 : -1) * (4 + (i % 4))}px;--dy:${(i % 3 ? -1 : 1) * (5 + (i % 5))}px">
      <img src="/img/partners/${p.id}.png" alt="${esc(p.name)}" loading="lazy"></a>`;
  }).join('');
  wrap.querySelectorAll('img').forEach((img) => {
    const fit = () => {
      const ar = img.naturalWidth / img.naturalHeight || 3;
      const area = innerWidth < 760 ? 1300 : 2500;
      img.style.setProperty('--h', `${Math.round(Math.max(16, Math.min(46, Math.sqrt(area / ar))))}px`);
    };
    img.complete ? fit() : img.addEventListener('load', fit, { once: true });
  });
  setTimeout(() => wrap.classList.add('is-in'), 500);
}
placePartners();
let lastW = innerWidth;
addEventListener('resize', () => { if ((innerWidth < 760) !== (lastW < 760)) placePartners(); lastW = innerWidth; });

// fade the hero backdrop as you scroll away
const hero = $('.hero');
addEventListener('scroll', () => {
  const p = Math.min(1, scrollY / (hero.offsetHeight * 0.8));
  hero.style.setProperty('opacity', String(1 - p * 0.35));
}, { passive: true });

/* ---------- counter ---------- */
const countEl = $('#count');
const io = new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) return;
  io.disconnect();
  const target = STATS.totalPasses, dur = 1800, t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / dur);
    countEl.textContent = Math.round(target * (1 - Math.pow(1 - k, 4))).toLocaleString('en-US');
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}, { threshold: 0.4 });
io.observe(countEl);

/* ---------- periods / years ---------- */
// The long early archive (≤ 2022) starts folded; visitors open it on demand.
const FOLD_UNTIL = 2022;
const openPeriods = new Set(); // survives re-render on language change

function renderPeriods() {
  $('#periods').innerHTML = PERIODS.map((p) => {
    const evs = EVENTS.filter((e) => year(e) >= p.from && year(e) <= p.to && e.status !== 'open');
    const years = [...new Set(evs.map(year))].sort((a, b) => b - a);
    const nFest = evs.filter((e) => ['festival', 'global', 'summer'].includes(e.type)).length;
    const foldable = p.to <= FOLD_UNTIL;
    const open = !foldable || openPeriods.has(p.from);
    const listId = `years-${p.from}`;
    return `
    <article class="period reveal${foldable ? ' foldable' : ''}" data-from="${p.from}">
      <div class="period-head">
        <p class="period-range">${p.range}</p>
        <span class="period-count"><b class="num">${p.count.toLocaleString('en-US')}</b>${t('home.ph.passes')}</span>
        <p class="period-note">${t('home.ph.festivals', { n: nFest })}</p>
      </div>
      <div class="years-wrap">
      ${foldable ? `<button type="button" class="period-toggle" aria-expanded="${open}" aria-controls="${listId}">
        <span>${open ? t('home.ph.collapse') : t('home.ph.expand', { n: years.length })}</span><i aria-hidden="true"></i>
      </button>` : ''}
      <div class="years" id="${listId}"${open ? '' : ' hidden'}>
        ${years.map((y) => {
          const ye = evs.filter((e) => year(e) === y).sort((a, b) => String(a.date).localeCompare(String(b.date)));
          const ph = [...ye].reverse().find((e) => e.photo && e.type !== 'camp')?.photo;
          return `<div class="year-row">
            <span class="yr">${y}</span>
            <div class="events">${ye.map((e) => `<span class="ev"><span class="d">${esc(e.type === 'founded' ? 'SINCE' : evDate(e).slice(5) || evDate(e))}</span>${esc(evTitle(e, true))}</span>`).join('')}</div>
            <div class="thumb">${ph ? `<img src="${photo(ph)}" alt="${esc(evTitle(ye.find((e) => e.photo === ph)))}" loading="lazy">` : ''}</div>
          </div>`;
        }).join('')}
      </div>
      </div>
    </article>`;
  }).join('');
  reveal($('#periods'));
}

$('#periods').addEventListener('click', (e) => {
  const btn = e.target.closest('.period-toggle');
  if (!btn) return;
  const period = btn.closest('.period');
  const from = Number(period.dataset.from);
  const open = !openPeriods.has(from);
  open ? openPeriods.add(from) : openPeriods.delete(from);
  const list = $(`#${btn.getAttribute('aria-controls')}`);
  list.hidden = !open;
  btn.setAttribute('aria-expanded', String(open));
  btn.querySelector('span').textContent = open ? t('home.ph.collapse') : t('home.ph.expand', { n: list.children.length });
  // after folding a long list, bring the period back into view instead of leaving the reader far below it
  if (!open && period.getBoundingClientRect().top < 0) period.scrollIntoView({ block: 'start', behavior: 'smooth' });
});

/* ---------- final passes marquee ---------- */
function pill(p) {
  return `<span class="pass-pill"><i class="dm"></i>${esc(L(p.name))}${p.n > 1 ? ` <em>×${p.n}</em>` : ''}<em>${p.type === 'program' ? 'TV' : 'FINAL'}</em></span>`;
}
function renderMarquee() {
  const all = [...FINAL_PASSES, ...PROGRAM_PASSES];
  const half = Math.ceil(all.length / 2);
  const a = all.slice(0, half).map(pill).join(''), b = all.slice(half).map(pill).join('');
  $('#mq1').innerHTML = a + a;
  $('#mq2').innerHTML = b + b;
}

/* ---------- alumni ---------- */
function renderAlumni() {
  $('#alumni-row').innerHTML = ALUMNI.slice(0, 14).map((a, i) => `
    <div class="alumni reveal ${['', 'd1', 'd2', 'd3'][i % 4]}">
      <div class="ph"><img src="/img/alumni/${a.id}.webp" alt="${esc(a.name)}" loading="lazy"></div>
      <b>${esc(a.name)}</b><span>${esc(a.group)}</span>
    </div>`).join('');
  reveal($('#alumni-row'));
}

/* ---------- CTA ---------- */
$('#cta-tel').href = CONTACT.tel;

function renderAll() { renderPeriods(); renderMarquee(); renderAlumni(); }
renderAll();
onLang(renderAll);
