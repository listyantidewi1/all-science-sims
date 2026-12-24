/**
 * The time in digits and in words. A time is a number of minutes: 0 … 1439 for a whole day; for the hands of a clock
 * 0 … 719 is enough.
 */
const DAY = 1440, HALF = 720;
export const wrap = (min, size = DAY) => ((min % size) + size) % size;
const pad = (n) => String(n).padStart(2, '0');

/** 15:30 in English, 15.30 in Indonesian school books. */
export function digits(min, lang) {
  const t = wrap(min);
  return `${pad(Math.floor(t / 60))}${lang === 'id' ? '.' : ':'}${pad(t % 60)}`;
}
/** 3:30 p.m. (only English uses it). Twelve gets its name, because books do not agree on 12 a.m. and 12 p.m. */
export function ampm(min) {
  const t = wrap(min), h = Math.floor(t / 60);
  if (t % HALF === 0) return t ? '12 noon' : '12 midnight';
  return `${h % 12 || 12}:${pad(t % 60)} ${h < 12 ? 'a.m.' : 'p.m.'}`;
}

const EN = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const ID = 'nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas'.split(' ');
/** A number from 0 to 59 in words. */
function word(n, lang) {
  const ones = n % 10;
  if (lang === 'id') {
    if (n < 12) return ID[n];
    if (n < 20) return `${ID[ones]} belas`;
    return `${ID[Math.floor(n / 10)]} puluh${ones ? ` ${ID[ones]}` : ''}`;
  }
  if (n < 20) return EN[n];
  return ['twenty', 'thirty', 'forty', 'fifty'][Math.floor(n / 10) - 2] + (ones ? `-${EN[ones]}` : '');
}

/** The time as people say it, without the part of the day: "half past three", "setengah empat". */
export function spoken(min, lang) {
  const t = wrap(min, HALF), h = Math.floor(t / 60) || 12, m = t % 60, next = (h % 12) + 1, say = (n) => word(n, lang);
  if (lang === 'id') {
    if (m === 0) return `pukul ${say(h)}`;
    if (m === 30) return `pukul setengah ${say(next)}`; // half way TO the next hour
    if (m === 15) return `pukul ${say(h)} lewat seperempat`;
    if (m === 45) return `pukul ${say(next)} kurang seperempat`;
    return m < 30 ? `pukul ${say(h)} lewat ${say(m)} menit` : `pukul ${say(next)} kurang ${say(60 - m)} menit`;
  }
  if (m === 0) return `${say(h)} o’clock`;
  if (m === 30) return `half past ${say(h)}`;
  if (m === 15) return `quarter past ${say(h)}`;
  if (m === 45) return `quarter to ${say(next)}`;
  const n = m < 30 ? m : 60 - m, minutes = n % 5 === 0 ? say(n) : `${say(n)} ${n === 1 ? 'minute' : 'minutes'}`;
  return m < 30 ? `${minutes} past ${say(h)}` : `${minutes} to ${say(next)}`;
}

/** The part of the day. Indonesian: the hours that KBBI gives for siang (11 to 14), petang (from 15 to sunset) and dini hari (3 to 5). */
export function dayPart(min, lang) {
  const h = wrap(min) / 60;
  if (lang === 'id') return h < 3 ? 'malam' : h < 5 ? 'dini hari' : h < 11 ? 'pagi' : h < 15 ? 'siang' : h <= 18 ? 'sore' : 'malam';
  return h < 1 ? 'at night' : h < 12 ? 'in the morning' : h < 17 ? 'in the afternoon' : h < 21 ? 'in the evening' : 'at night';
}

/** The whole sentence: "Half past three in the afternoon", "Pukul setengah empat sore". */
export function sentence(min, lang) {
  const t = wrap(min), m = t % 60, part = dayPart(t, lang), first = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  if (t === 0) return lang === 'id' ? 'Pukul dua belas malam (tengah malam)' : 'Twelve o’clock at night (midnight)';
  if (t === HALF) return lang === 'id' ? 'Pukul dua belas siang (tengah hari)' : 'Twelve o’clock in the middle of the day (noon)';
  if (lang !== 'id') return first(`${spoken(t, lang)} ${part}`);
  if (m === 0 || m === 30) return first(`${spoken(t, lang)} ${part}`);
  return first(`${spoken(t, lang)}, ${part === 'dini hari' ? part : `${part} hari`}`);
}

/** 105 minutes as "1 hour 45 minutes". */
export function duration(min, lang) {
  const h = Math.floor(min / 60), m = min % 60, id = lang === 'id';
  const hours = h ? (id ? `${h} jam` : `${h} hour${h === 1 ? '' : 's'}`) : '', minutes = m || !h ? (id ? `${m} menit` : `${m} minute${m === 1 ? '' : 's'}`) : '';
  return [hours, minutes].filter(Boolean).join(' ');
}
