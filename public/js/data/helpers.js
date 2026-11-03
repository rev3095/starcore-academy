import { t, L, fdate } from '../core/i18n.js';

/** Localised event title. */
export function evTitle(ev, short = false) {
  const p = short ? 'ev.short.' : 'ev.';
  if (ev.type === 'festival') return t(`${p}festival`, { n: ev.n });
  if (ev.type === 'camp') return short ? t('ev.short.camp') : (ev.label || t('ev.camp'));
  return t(`${p}${ev.type}`);
}

/** Localised event date label. */
export function evDate(ev) {
  if (ev.dateLabel) return L(ev.dateLabel);
  const d = fdate(ev.date);
  return ev.end ? `${d} – ${fdate(ev.end).slice(5)}` : d;
}

export const year = (ev) => Number(String(ev.date).slice(0, 4));
export const photo = (key) => (!key ? '' : /^c\d{4}$/.test(key) ? `/img/camp/${key}-1.webp` : `/img/festival/${key}.webp`);
export const poster = (key) => (key ? `/img/festival/posters/${key}.webp` : '');
