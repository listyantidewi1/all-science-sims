// The coding strand of the human beta-globin gene without its introns (NM_000518): 147 codons and a stop, then the bases after the stop.
export const GENE = 'ATGGTGCATCTGACTCCTGAGGAGAAGTCTGCCGTTACTGCCCTGTGGGGCAAGGTGAACGTGGATGAAGTTGGTGGTGAGGCCCTGGGCAGGCTGCTGGTGGTCTACCCTTGGACCCAGAGGTTCTTTGAGTCCTTTGGGGATCTGTCCACTCCTGATGCTGTTATGGGCAACCCTAAGGTGAAGGCTCATGGCAAGAAAGTGCTCGGTGCCTTTAGTGATGGCCTGGCTCACCTGGACAACCTCAAGGGCACCTTTGCCACACTGAGTGAGCTGCACTGTGACAAGCTGCACGTGGATCCTGAGAACTTCAGGCTCCTGGGCAACGTGCTGGTCTGTGTGCTGGCCCATCACTTTGGCAAAGAATTCACCCCACCAGTGCAGGCTGCCTATCAGAAAGTGGTGGCTGGTGTGGCTAATGCCCTGGCCCACAAGTATCACTAA';
const AFTER = 'GCTCGCTTTCTTGCTGTCCAATTTCTATTAAAGGTTCCTTTGTTCCCTAAGTCCAACTACTAAACTGGGGGATATTATGAAGGGCCTTGAGCATCTGGATTCTGCCTAATAAAAAACATTTATTTTCATTGC';
export const CODONS = 147;
const CODE = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG', ORDER = 'TCAG';
const NAMES = { A: 'Ala', R: 'Arg', N: 'Asn', D: 'Asp', C: 'Cys', Q: 'Gln', E: 'Glu', G: 'Gly', H: 'His', I: 'Ile', L: 'Leu', K: 'Lys', M: 'Met', F: 'Phe', P: 'Pro', S: 'Ser', T: 'Thr', W: 'Trp', Y: 'Tyr', V: 'Val', '*': 'STOP' };
export const amino = (codon) => (codon.length < 3 ? '' : NAMES[CODE[16 * ORDER.indexOf(codon[0]) + 4 * ORDER.indexOf(codon[1]) + ORDER.indexOf(codon[2])]]);
export const codon = (dna, n) => dna.slice(3 * n - 3, 3 * n);
export function protein(dna) {
  const chain = [];
  for (let n = 1; 3 * n <= dna.length; n++) { const a = amino(codon(dna, n)); if (a === 'STOP') break; chain.push(a); }
  return chain;
}
export function change(kind, n, place, base) {
  const dna = GENE + AFTER, i = 3 * (n - 1) + place - 1;
  if (kind === 'swap') return dna.slice(0, i) + base + dna.slice(i + 1);
  if (kind === 'add') return dna.slice(0, i) + base + dna.slice(i);
  return dna.slice(0, i) + dna.slice(i + { cut1: 1, cut2: 2, cut3: 3 }[kind]);
}
const HEALTHY = protein(GENE + AFTER);
export function compare(dna) {
  const chain = protein(dna);
  let same = 0; while (same < chain.length && same < CODONS && chain[same] === HEALTHY[same]) same++;
  // A piece of the end that is unchanged but moved (after a loss of whole codons) also counts as healthy.
  let tail = 0; while (tail < Math.min(chain.length, CODONS) - same && chain[chain.length - 1 - tail] === HEALTHY[CODONS - 1 - tail]) tail++;
  const other = chain.length - same - tail;
  return { dna, chain, length: chain.length, same, tail, other };
}
// Three real changes of this gene that occur in Indonesia. Codons counted with the start codon.
export const PEOPLE = { a: ['swap', 27, 1, 'A'], b: ['cut1', 36, 3, 'A'], c: ['swap', 16, 2, 'A'] };
export function mutate(s) {
  if (s.part === 'people') return { ...compare(change(...PEOPLE[s.person])), at: null };
  return { ...compare(change(s.kind, s.codon, Number(s.place.slice(1)), s.base)), at: 3 * (s.codon - 1) + Number(s.place.slice(1)) - 1 };
}
