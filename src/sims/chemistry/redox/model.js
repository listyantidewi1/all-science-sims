// Pure redox & oxidation-number stoichiometry model for six classic school reactions.
export const REDOX_REACTIONS = {
  zncu: {
    name: { en: 'Zinc + Copper(II) ion (Daniell displacement)', id: 'Seng + Ion Tembaga(II) (reaksi pendesakan)' },
    equation: 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)',
    oxSpecies: { sym: 'Zn', coeff: 1, from: 0, to: +2, half: 'Zn(s) → Zn²⁺(aq) + 2e⁻' },
    redSpecies: { sym: 'Cu', coeff: 1, from: +2, to: 0, half: 'Cu²⁺(aq) + 2e⁻ → Cu(s)' },
    reducingAgent: 'Zn',
    oxidizingAgent: 'Cu²⁺',
    electronsPerMol: 2,
    note: { en: 'Zinc metal dissolves while reddish copper plates out.', id: 'Logam seng melarut sementara tembaga kemerahan mengendap.' },
  },
  mgo: {
    name: { en: 'Burning Magnesium in Oxygen', id: 'Pembakaran Magnesium di Oksigen' },
    equation: '2Mg(s) + O₂(g) → 2MgO(s)',
    oxSpecies: { sym: 'Mg', coeff: 2, from: 0, to: +2, half: '2Mg → 2Mg²⁺ + 4e⁻' },
    redSpecies: { sym: 'O', coeff: 2, from: 0, to: -2, half: 'O₂ + 4e⁻ → 2O²⁻' },
    reducingAgent: 'Mg',
    oxidizingAgent: 'O₂',
    electronsPerMol: 4,
    note: { en: 'Each Mg atom loses 2e⁻; O₂ gains 4e⁻ total to form white MgO.', id: 'Tiap atom Mg melepas 2e⁻; O₂ menerima total 4e⁻ membentuk MgO putih.' },
  },
  cuag: {
    name: { en: 'Copper + Silver ion (Silver tree)', id: 'Tembaga + Ion Perak (pohon perak)' },
    equation: 'Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s)',
    oxSpecies: { sym: 'Cu', coeff: 1, from: 0, to: +2, half: 'Cu(s) → Cu²⁺(aq) + 2e⁻' },
    redSpecies: { sym: 'Ag', coeff: 2, from: +1, to: 0, half: '2Ag⁺(aq) + 2e⁻ → 2Ag(s)' },
    reducingAgent: 'Cu',
    oxidizingAgent: 'Ag⁺',
    electronsPerMol: 2,
    note: { en: 'Solution turns blue (Cu²⁺) as shiny silver crystals grow on the copper.', id: 'Larutan membiru (Cu²⁺) saat kristal perak berkilau tumbuh di tembaga.' },
  },
  feco: {
    name: { en: 'Blast Furnace: Iron(III) oxide + Carbon monoxide', id: 'Tanur Tinggi: Besi(III) oksida + Karbon monoksida' },
    equation: 'Fe₂O₃(s) + 3CO(g) → 2Fe(s) + 3CO₂(g)',
    oxSpecies: { sym: 'C', coeff: 3, from: +2, to: +4, half: '3CO + 3O²⁻ → 3CO₂ + 6e⁻' },
    redSpecies: { sym: 'Fe', coeff: 2, from: +3, to: 0, half: '2Fe³⁺ + 6e⁻ → 2Fe' },
    reducingAgent: 'CO',
    oxidizingAgent: 'Fe₂O₃',
    electronsPerMol: 6,
    note: { en: 'Oxygen stays −2 throughout; carbon rises +2 → +4 while iron drops +3 → 0.', id: 'Oksigen tetap −2; karbon naik +2 → +4 sedangkan besi turun +3 → 0.' },
  },
  hcl: {
    name: { en: 'Hydrogen + Chlorine synthesis', id: 'Sintesis Hidrogen + Klorin' },
    equation: 'H₂(g) + Cl₂(g) → 2HCl(g)',
    oxSpecies: { sym: 'H', coeff: 2, from: 0, to: +1, half: 'H₂ → 2H⁺ + 2e⁻ (formal)' },
    redSpecies: { sym: 'Cl', coeff: 2, from: 0, to: -1, half: 'Cl₂ + 2e⁻ → 2Cl⁻ (formal)' },
    reducingAgent: 'H₂',
    oxidizingAgent: 'Cl₂',
    electronsPerMol: 2,
    note: { en: 'Oxidation numbers assign shared electrons to the more electronegative Cl atom.', id: 'Bilangan oksidasi menempatkan elektron bersama ke atom Cl yang lebih elektronegatif.' },
  },
  mnfe: {
    name: { en: 'Permanganate + Iron(II) in acid', id: 'Permanganat + Besi(II) dalam asam' },
    equation: 'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O',
    oxSpecies: { sym: 'Fe', coeff: 5, from: +2, to: +3, half: '5Fe²⁺ → 5Fe³⁺ + 5e⁻' },
    redSpecies: { sym: 'Mn', coeff: 1, from: +7, to: +2, half: 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O' },
    reducingAgent: 'Fe²⁺',
    oxidizingAgent: 'MnO₄⁻',
    electronsPerMol: 5,
    note: { en: 'Deep purple MnO₄⁻ (+7) fades to nearly colourless Mn²⁺ (+2) as 5e⁻ transfer.', id: 'Ungu pekat MnO₄⁻ (+7) memudar menjadi Mn²⁺ (+2) saat 5e⁻ berpindah.' },
  },
};

export function evaluateRedox(key, moles = 1, progress = 0.5) {
  const rxn = REDOX_REACTIONS[key] || REDOX_REACTIONS.zncu;
  const n = Math.max(0.5, Number(moles) || 1);
  const p = Math.min(1, Math.max(0, Number(progress) || 0));
  const dOx = rxn.oxSpecies.to - rxn.oxSpecies.from;
  const dRed = rxn.redSpecies.to - rxn.redSpecies.from;
  const eLost = rxn.oxSpecies.coeff * dOx;
  const eGained = rxn.redSpecies.coeff * Math.abs(dRed);
  const totalMolE = rxn.electronsPerMol * n;
  const transferredMolE = totalMolE * p;
  const chargeC = transferredMolE * 96485; // Faraday constant C/mol e-
  return {
    rxn,
    moles: n,
    progress: p,
    dOx,
    dRed,
    eLost,
    eGained,
    balanced: eLost === eGained && eLost === rxn.electronsPerMol,
    totalMolE,
    transferredMolE,
    chargeC,
  };
}

export function fmtOx(v) {
  return v > 0 ? `+${v}` : v < 0 ? `−${Math.abs(v)}` : '0';
}
