// The numbers of this sim, without any picture. All amounts are whole coins of Rp1,000.
export const MOST = 100; // coins that one friend can have
export const COIN = 1000; // rupiah

export const sum = (list) => list.reduce((a, b) => a + b, 0);
export const mean = (list) => sum(list) / list.length;
export function median(list) {
  const s = [...list].sort((a, b) => a - b), m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/** Both groups start with a mean and a median of 10 coins. Raka is the one to change. */
export const GROUPS = {
  5: [['Ani', 8], ['Budi', 9], ['Gita', 10], ['Eko', 11], ['Raka', 12]],
  10: [['Ani', 8], ['Tio', 8], ['Budi', 9], ['Sari', 9], ['Gita', 10], ['Ida', 10], ['Eko', 11], ['Lia', 11], ['Wati', 12], ['Raka', 12]],
};

/**
 * Three lists that somebody wrote down, each with one number far from the others. Lists 1 and 2 hold the same numbers:
 * only the friend can say whether the number is a mistake. `right`: what to do with it, `then`: the number after that.
 */
export const LISTS = {
  raka: { who: 'Raka', friends: [['Ani', 8], ['Budi', 9], ['Gita', 11], ['Eko', 12], ['Raka', 100]], right: 'correct', then: 10 },
  sari: { who: 'Sari', friends: [['Ani', 8], ['Budi', 9], ['Gita', 11], ['Eko', 12], ['Sari', 100]], right: 'keep' },
  budi: { who: 'Budi', friends: [['Ani', 8], ['Gita', 9], ['Eko', 11], ['Raka', 12], ['Budi', 0]], right: 'leave' },
};
