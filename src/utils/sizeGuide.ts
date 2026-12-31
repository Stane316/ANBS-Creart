export type SizeGuideCategory = 'tops' | 'chapeaux' | 'jupes' | 'sacs';

export type MeasurementUnit = 'cm' | 'in';

export type CrochetFitPreference = 'ajuste' | 'equilibre' | 'ample';

export type HairVolumeOption = 'court_lisse' | 'tresses_moyennes' | 'volume_locks';

export interface SizeChartRow {
  code: string;
  label: string;
  rangesCm: Record<string, [number, number]>;
  note?: string;
}

export interface MeasurementFieldSpec {
  key: string;
  label: string;
  helper: string;
  minCm: number;
  maxCm: number;
  defaultCm: number;
  stepCm: number;
}

export interface TopRecommendation {
  sizeCode: string;
  label: string;
  cupHint: string;
  easeCm: number;
  finishedBandCm: number;
  summaryText: string;
  fitAdvice: string;
}

export interface HatRecommendation {
  sizeCode: string;
  label: string;
  effectiveHeadCm: number;
  hairAllowanceCm: number;
  finishedBeanieCm: number;
  finishedBucketCm: number;
  summaryText: string;
  fitAdvice: string;
}

export interface SkirtRecommendation {
  sizeCode: string;
  label: string;
  easeCm: number;
  finishedWaistCm: number;
  finishedHipsCm: number;
  lengthLabel: string;
  summaryText: string;
  fitAdvice: string;
}

export interface BagRecommendation {
  formatCode: string;
  label: string;
  dimensionsCm: string;
  strapDropCm: number;
  capacityHint: string;
  summaryText: string;
}

export const CM_PER_INCH = 2.54;

export function cmToIn(cm: number): number {
  return Math.round((cm / CM_PER_INCH) * 10) / 10;
}

export function inToCm(inches: number): number {
  return Math.round(inches * CM_PER_INCH * 10) / 10;
}

export function formatMeasure(cm: number, unit: MeasurementUnit): string {
  if (unit === 'in') {
    const val = cmToIn(cm);
    return `${val.toFixed(1).replace('.', ',')} po`;
  }
  const rounded = Number.isInteger(cm) ? cm.toString() : cm.toFixed(1).replace('.', ',');
  return `${rounded} cm`;
}

export function formatRange(minCm: number, maxCm: number, unit: MeasurementUnit): string {
  if (unit === 'in') {
    return `${cmToIn(minCm).toFixed(1).replace('.', ',')} – ${cmToIn(maxCm).toFixed(1).replace('.', ',')} po`;
  }
  return `${Math.round(minCm)}–${Math.round(maxCm)} cm`;
}

export const SIZE_GUIDE_TABS: { id: SizeGuideCategory; label: string; shortLabel: string; subtitle: string }[] = [
  {
    id: 'tops',
    label: 'Tops & Dos-nu',
    shortLabel: 'Tops',
    subtitle: 'Bandana granny, dos-nu lacés & brassières crochetées',
  },
  {
    id: 'chapeaux',
    label: 'Bonnets, Bobs & Cagoules',
    shortLabel: 'Chapeaux',
    subtitle: 'Oreilles de chat, bobs volantés & cagoules convertibles',
  },
  {
    id: 'jupes',
    label: 'Jupes & Ensembles',
    shortLabel: 'Jupes',
    subtitle: 'Mini-jupes rayées ajustées avec cordon de maintien',
  },
  {
    id: 'sacs',
    label: 'Sacs & Formats',
    shortLabel: 'Sacs',
    subtitle: 'Proportions épaule, anses nuage & contenance réelle',
  },
];

export const TOP_FIELDS: MeasurementFieldSpec[] = [
  {
    key: 'bust',
    label: 'Tour de poitrine',
    helper: 'Mesurez bien à l’horizontale, au point le plus fort, sans serrer le mètre ruban.',
    minCm: 70,
    maxCm: 132,
    defaultCm: 88,
    stepCm: 1,
  },
  {
    key: 'underbust',
    label: 'Tour sous-poitrine',
    helper: 'Juste sous la poitrine : permet d’ajuster le maintien de la bande inférieure.',
    minCm: 60,
    maxCm: 118,
    defaultCm: 74,
    stepCm: 1,
  },
  {
    key: 'length',
    label: 'Longueur souhaitée',
    helper: 'De l’épaule ou de la base du cou jusqu’au bas du haut (court, taille ou hanche).',
    minCm: 26,
    maxCm: 58,
    defaultCm: 36,
    stepCm: 1,
  },
];

export const HAT_FIELDS: MeasurementFieldSpec[] = [
  {
    key: 'head',
    label: 'Tour de tête',
    helper: 'Passez le ruban au-dessus des sourcils et juste au-dessus des oreilles, bien droit.',
    minCm: 48,
    maxCm: 64,
    defaultCm: 56,
    stepCm: 0.5,
  },
  {
    key: 'height',
    label: 'Hauteur souhaitée',
    helper: 'Du sommet du crâne jusqu’au bas du bonnet ou au bord du bob volanté.',
    minCm: 17,
    maxCm: 27,
    defaultCm: 21,
    stepCm: 0.5,
  },
];

export const SKIRT_FIELDS: MeasurementFieldSpec[] = [
  {
    key: 'waist',
    label: 'Tour de taille',
    helper: 'Au creux naturel de la taille, sans rentrer le ventre ni comprimer le fil.',
    minCm: 58,
    maxCm: 108,
    defaultCm: 70,
    stepCm: 1,
  },
  {
    key: 'hips',
    label: 'Tour de hanches',
    helper: 'À l’endroit le plus large des hanches et des fesses, ruban parallèle au sol.',
    minCm: 82,
    maxCm: 138,
    defaultCm: 96,
    stepCm: 1,
  },
  {
    key: 'length',
    label: 'Longueur de jupe',
    helper: 'De la taille jusqu’à la longueur désirée (mini, mi-cuisse ou genou).',
    minCm: 30,
    maxCm: 72,
    defaultCm: 40,
    stepCm: 1,
  },
];

export const TOP_CHART: SizeChartRow[] = [
  { code: 'XS', label: 'XS', rangesCm: { bust: [71, 79], underbust: [62, 69] }, note: 'Bonnet A / petit B' },
  { code: 'S', label: 'S', rangesCm: { bust: [80, 87], underbust: [70, 75] }, note: 'Bonnet A–B' },
  { code: 'M', label: 'M', rangesCm: { bust: [88, 96], underbust: [76, 83] }, note: 'Bonnet B–C' },
  { code: 'L', label: 'L', rangesCm: { bust: [97, 106], underbust: [84, 92] }, note: 'Bonnet C–D' },
  { code: 'XL', label: 'XL', rangesCm: { bust: [107, 117], underbust: [93, 102] }, note: 'Bonnet D+' },
  { code: '2XL', label: '2XL+', rangesCm: { bust: [118, 132], underbust: [103, 118] }, note: 'Sur mesure complet' },
];

export const HAT_CHART: SizeChartRow[] = [
  { code: 'ENF', label: 'Enfant', rangesCm: { head: [48, 52], finished: [45, 49] }, note: '3 à 10 ans' },
  { code: 'A-S', label: 'Adulte S/M', rangesCm: { head: [53, 56], finished: [50, 53] }, note: 'Standard cheveux courts' },
  { code: 'A-M', label: 'Adulte M/L', rangesCm: { head: [57, 59], finished: [54, 56] }, note: 'Confort & tresses fines' },
  { code: 'A-XL', label: 'Adulte XL', rangesCm: { head: [60, 64], finished: [57, 61] }, note: 'Tresses épaisses / locks' },
];

export const SKIRT_CHART: SizeChartRow[] = [
  { code: 'XS', label: 'XS', rangesCm: { waist: [59, 64], hips: [84, 90] }, note: 'Mini : 35–38 cm' },
  { code: 'S', label: 'S', rangesCm: { waist: [65, 70], hips: [91, 96] }, note: 'Mini : 37–40 cm' },
  { code: 'M', label: 'M', rangesCm: { waist: [71, 78], hips: [97, 104] }, note: 'Mini : 39–43 cm' },
  { code: 'L', label: 'L', rangesCm: { waist: [79, 88], hips: [105, 114] }, note: 'Mini : 42–46 cm' },
  { code: 'XL', label: 'XL', rangesCm: { waist: [89, 100], hips: [115, 126] }, note: 'Mini : 44–49 cm' },
  { code: '2XL', label: '2XL+', rangesCm: { waist: [101, 108], hips: [127, 138] }, note: 'Sur mesure complet' },
];

export const BAG_FORMATS: BagRecommendation[] = [
  {
    formatCode: 'MINI',
    label: 'Mini pochette épaule',
    dimensionsCm: '22 × 16 × 6 cm',
    strapDropCm: 24,
    capacityHint: 'Téléphone, clés, gloss, mini porte-cartes.',
    summaryText: 'Sac Mini (22 × 16 × 6 cm, tombé d’anse 24 cm)',
  },
  {
    formatCode: 'STUDIO',
    label: 'Épaule signature (type Terracotta)',
    dimensionsCm: '28 × 21 × 8 cm',
    strapDropCm: 28,
    capacityHint: 'Téléphone, portefeuille, lunettes, brume et carnet A5.',
    summaryText: 'Sac Signature (28 × 21 × 8 cm, tombé d’anse 28 cm)',
  },
  {
    formatCode: 'CABAS',
    label: 'Cabas quotidien ample',
    dimensionsCm: '36 × 30 × 11 cm',
    strapDropCm: 31,
    capacityHint: 'Tablette ou cahier A4, gourde légère, trousse et essentiels.',
    summaryText: 'Cabas quotidien (36 × 30 × 11 cm, tombé d’anse 31 cm)',
  },
];

function matchSizeRow(value: number, rows: SizeChartRow[], rangeKey: string): SizeChartRow {
  for (const row of rows) {
    const [min, max] = row.rangesCm[rangeKey];
    if (value >= min && value <= max) return row;
  }
  if (value < rows[0].rangesCm[rangeKey][0]) return rows[0];
  return rows[rows.length - 1];
}

export function recommendTopSize(
  bustCm: number,
  underbustCm: number,
  lengthCm: number,
  fit: CrochetFitPreference,
  unit: MeasurementUnit
): TopRecommendation {
  const safeBust = Math.max(70, Math.min(132, bustCm));
  const safeUnder = Math.max(60, Math.min(118, underbustCm));
  const safeLength = Math.max(26, Math.min(58, lengthCm));

  const row = matchSizeRow(safeBust, TOP_CHART, 'bust');
  const diff = safeBust - safeUnder;

  let cupHint = 'Bonnet A–B';
  if (diff >= 20) cupHint = 'Bonnet E+ (couvrance renforcée)';
  else if (diff >= 16) cupHint = 'Bonnet D';
  else if (diff >= 13) cupHint = 'Bonnet C';
  else if (diff >= 10) cupHint = 'Bonnet B';

  // Crochet stretches naturally: negative ease for fitted tops, zero/slight positive for relaxed
  const easeCm = fit === 'ajuste' ? -4 : fit === 'equilibre' ? -2 : 2;
  const finishedBandCm = Math.max(52, Math.round(safeUnder + easeCm));

  const fitAdvice =
    fit === 'ajuste'
      ? 'Aisance négative (-4 cm) : la maille épouse le buste avec maintien grâce aux lacets croisés.'
      : fit === 'equilibre'
        ? 'Aisance douce (-2 cm) : maintien équilibré et confortable pour la chaleur.'
        : 'Aisance souple (+2 cm) : tombé plus détendu, idéal pour un dos-nu fluide.';

  const fitLabel =
    fit === 'ajuste' ? 'ajustée' : fit === 'equilibre' ? 'équilibrée' : 'ample';

  const summaryText = `Taille ${row.code} sur mesure (${cupHint.split(' (')[0]}) · poitrine ${formatMeasure(
    safeBust,
    unit
  )}, sous-poitrine ${formatMeasure(safeUnder, unit)}, longueur ${formatMeasure(
    safeLength,
    unit
  )}, coupe ${fitLabel}`;

  return {
    sizeCode: row.code,
    label: `Taille ${row.code}`,
    cupHint,
    easeCm,
    finishedBandCm,
    summaryText,
    fitAdvice,
  };
}

export function recommendHatSize(
  headCm: number,
  heightCm: number,
  hairVolume: HairVolumeOption,
  unit: MeasurementUnit
): HatRecommendation {
  const safeHead = Math.max(48, Math.min(64, headCm));
  const safeHeight = Math.max(17, Math.min(27, heightCm));

  const hairAllowanceCm =
    hairVolume === 'court_lisse' ? 0 : hairVolume === 'tresses_moyennes' ? 2 : 3.5;

  const effectiveHeadCm = Math.round((safeHead + hairAllowanceCm) * 10) / 10;
  const row = matchSizeRow(effectiveHeadCm, HAT_CHART, 'head');

  // Beanies use -3 cm negative ease so cat-ear shape stays sculpted; bucket hats use 0 to +0.5 cm
  const finishedBeanieCm = Math.max(44, Math.round((effectiveHeadCm - 3) * 10) / 10);
  const finishedBucketCm = Math.round((effectiveHeadCm + 0.5) * 10) / 10;

  const hairLabel =
    hairVolume === 'court_lisse'
      ? 'cheveux courts / lisses'
      : hairVolume === 'tresses_moyennes'
        ? 'tresses / vanilles moyennes (+2 cm)'
        : 'locks / volume important (+3,5 cm)';

  const fitAdvice = `Pour les bonnets oreilles de chat et cagoules, nous travaillons avec -3 cm d’aisance négative (${formatMeasure(
    finishedBeanieCm,
    unit
  )} à plat) pour un bon maintien. Pour les bobs volantés, la calotte est plus structurée (${formatMeasure(
    finishedBucketCm,
    unit
  )}).`;

  const summaryText = `${row.label} · tour de tête ${formatMeasure(safeHead, unit)} (${hairLabel}), hauteur ${formatMeasure(
    safeHeight,
    unit
  )}`;

  return {
    sizeCode: row.code,
    label: row.label,
    effectiveHeadCm,
    hairAllowanceCm,
    finishedBeanieCm,
    finishedBucketCm,
    summaryText,
    fitAdvice,
  };
}

export function recommendSkirtSize(
  waistCm: number,
  hipsCm: number,
  lengthCm: number,
  fit: CrochetFitPreference,
  unit: MeasurementUnit
): SkirtRecommendation {
  const safeWaist = Math.max(58, Math.min(108, waistCm));
  const safeHips = Math.max(82, Math.min(138, hipsCm));
  const safeLength = Math.max(30, Math.min(72, lengthCm));

  // Pick the larger size between waist and hips so the crochet skirt slips comfortably over hips
  const waistRow = matchSizeRow(safeWaist, SKIRT_CHART, 'waist');
  const hipsRow = matchSizeRow(safeHips, SKIRT_CHART, 'hips');
  const waistIdx = SKIRT_CHART.indexOf(waistRow);
  const hipsIdx = SKIRT_CHART.indexOf(hipsRow);
  const row = waistIdx >= hipsIdx ? waistRow : hipsRow;

  const easeCm = fit === 'ajuste' ? -2 : fit === 'equilibre' ? 0 : 3;
  const finishedWaistCm = Math.round(safeWaist + easeCm);
  const finishedHipsCm = Math.round(safeHips + easeCm);

  let lengthLabel = 'Mini';
  if (safeLength >= 58) lengthLabel = 'Midi';
  else if (safeLength >= 46) lengthLabel = 'Au-dessus du genou';

  const fitAdvice =
    'Le fil au crochet peut légèrement se détendre à l’usage : nous prévoyons un cordon discret à la taille pour garantir un maintien parfait.';

  const summaryText = `Taille ${row.code} (${lengthLabel}) · taille ${formatMeasure(
    safeWaist,
    unit
  )}, hanches ${formatMeasure(safeHips, unit)}, longueur ${formatMeasure(safeLength, unit)}`;

  return {
    sizeCode: row.code,
    label: `Taille ${row.code}`,
    easeCm,
    finishedWaistCm,
    finishedHipsCm,
    lengthLabel,
    summaryText,
    fitAdvice,
  };
}
