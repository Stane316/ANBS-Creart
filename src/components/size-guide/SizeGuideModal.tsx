import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, ChevronDown, Copy, MoveHorizontal, Ruler, Sparkles, X } from 'lucide-react';
import {
  BAG_FORMATS,
  HAT_CHART,
  HAT_FIELDS,
  SIZE_GUIDE_TABS,
  SKIRT_CHART,
  SKIRT_FIELDS,
  TOP_CHART,
  TOP_FIELDS,
  cmToIn,
  formatMeasure,
  formatRange,
  inToCm,
  recommendHatSize,
  recommendSkirtSize,
  recommendTopSize,
  type CrochetFitPreference,
  type HairVolumeOption,
  type MeasurementFieldSpec,
  type MeasurementUnit,
  type SizeGuideCategory,
} from '../../utils/sizeGuide';
import {
  SILHOUETTE_ANGLES,
  SizeGuideDiagram,
  YARN_PREVIEW_SWATCHES,
  type SilhouetteAngle,
} from './SizeGuideDiagram';

interface SizeGuideModalProps {
  open: boolean;
  initialCategory?: SizeGuideCategory;
  onClose: () => void;
  onApply: (summaryText: string, category: SizeGuideCategory) => void;
  onCopySuccess?: () => void;
}

const FIT_OPTIONS: { id: CrochetFitPreference; label: string; hint: string }[] = [
  { id: 'ajuste', label: 'Ajustée', hint: 'Maintien sculpté' },
  { id: 'equilibre', label: 'Équilibrée', hint: 'Confort atelier' },
  { id: 'ample', label: 'Ample', hint: 'Tombé détendu' },
];

const HAIR_OPTIONS: { id: HairVolumeOption; label: string; hint: string }[] = [
  { id: 'court_lisse', label: 'Courts / lisses', hint: '+0 cm' },
  { id: 'tresses_moyennes', label: 'Tresses / vanilles', hint: '+2 cm' },
  { id: 'volume_locks', label: 'Locks / volume', hint: '+3,5 cm' },
];

const TOP_PRESETS = [
  { code: 'XS', bust: 76, underbust: 66, topLength: 33 },
  { code: 'S', bust: 84, underbust: 72, topLength: 35 },
  { code: 'M', bust: 92, underbust: 79, topLength: 37 },
  { code: 'L', bust: 102, underbust: 88, topLength: 40 },
  { code: 'XL', bust: 112, underbust: 98, topLength: 43 },
];

const HAT_PRESETS = [
  { code: 'ENF', label: 'Enfant', head: 50, hatHeight: 19 },
  { code: 'A-S', label: 'S/M', head: 55, hatHeight: 20.5 },
  { code: 'A-M', label: 'M/L', head: 58, hatHeight: 21.5 },
  { code: 'A-XL', label: 'XL', head: 62, hatHeight: 23 },
];

const SKIRT_PRESETS = [
  { code: 'XS', waist: 62, hips: 87, skirtLength: 36 },
  { code: 'S', waist: 68, hips: 94, skirtLength: 39 },
  { code: 'M', waist: 74, hips: 101, skirtLength: 41 },
  { code: 'L', waist: 83, hips: 110, skirtLength: 44 },
  { code: 'XL', waist: 94, hips: 120, skirtLength: 47 },
];

interface SliderControlProps {
  field: MeasurementFieldSpec;
  valueCm: number;
  unit: MeasurementUnit;
  onChangeCm: (nextCm: number) => void;
  onHighlight: (key: string | null) => void;
  active: boolean;
}

const SliderControl: React.FC<SliderControlProps> = ({
  field,
  valueCm,
  unit,
  onChangeCm,
  onHighlight,
  active,
}) => {
  const displayMin = unit === 'in' ? cmToIn(field.minCm) : field.minCm;
  const displayMax = unit === 'in' ? cmToIn(field.maxCm) : field.maxCm;
  const displayVal = unit === 'in' ? cmToIn(valueCm) : valueCm;
  const displayStep = unit === 'in' ? 0.2 : field.stepCm;

  const pct = Math.max(0, Math.min(100, ((valueCm - field.minCm) / (field.maxCm - field.minCm)) * 100));

  const handleNumberChange = (raw: string) => {
    const parsed = Number(raw.replace(',', '.'));
    if (!Number.isFinite(parsed)) return;
    const cmVal = unit === 'in' ? inToCm(parsed) : parsed;
    onChangeCm(Math.max(field.minCm, Math.min(field.maxCm, cmVal)));
  };

  return (
    <div
      onMouseEnter={() => onHighlight(field.key)}
      onMouseLeave={() => onHighlight(null)}
      onFocus={() => onHighlight(field.key)}
      className={`p-3.5 rounded-[6px] border transition-colors ${
        active
          ? 'border-plum/60 bg-lavender-tint/45'
          : 'border-taupe/60 bg-linen/70 hover:border-taupe'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={`sg-${field.key}`} className="text-sm font-medium text-ink">
          {field.label}
        </label>
        <div className="inline-flex items-center gap-1.5 bg-parchment border border-taupe/80 rounded-[4px] px-2.5 py-1 shrink-0">
          <input
            type="number"
            inputMode="decimal"
            aria-label={`${field.label} en ${unit === 'in' ? 'pouces' : 'centimètres'}`}
            min={displayMin}
            max={displayMax}
            step={displayStep}
            value={displayVal}
            onChange={(e) => handleNumberChange(e.target.value)}
            className="w-14 text-right text-sm font-semibold text-plum tabular-nums font-lining bg-transparent focus:outline-none"
          />
          <span className="text-xs text-earth">{unit === 'in' ? 'po' : 'cm'}</span>
        </div>
      </div>

      <p className="mt-1 mb-2 text-[11.5px] leading-snug text-earth">
        {field.helper}
      </p>

      <div className="relative flex items-center h-6">
        <div className="w-full h-1.5 bg-sand rounded-full overflow-hidden">
          <div
            className="h-full bg-plum rounded-full transition-[width] duration-75"
            style={{ width: `${pct}%` }}
          />
        </div>
        <input
          id={`sg-${field.key}`}
          type="range"
          min={field.minCm}
          max={field.maxCm}
          step={field.stepCm}
          value={valueCm}
          onChange={(e) => onChangeCm(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <span
          aria-hidden="true"
          style={{ left: `${pct}%` }}
          className="pointer-events-none absolute -translate-x-1/2 w-4 h-4 rounded-full bg-parchment border-2 border-plum shadow-xs transition-[left] duration-75"
        />
      </div>

      <div className="flex items-center justify-between text-[11px] text-earth/85 tabular-nums font-lining mt-0.5">
        <span>{formatMeasure(field.minCm, unit)}</span>
        <span>{formatMeasure(field.maxCm, unit)}</span>
      </div>
    </div>
  );
};

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({
  open,
  initialCategory = 'tops',
  onClose,
  onApply,
  onCopySuccess,
}) => {
  const prefersReduced = useReducedMotion();
  const [category, setCategory] = useState<SizeGuideCategory>(initialCategory);
  const [unit, setUnit] = useState<MeasurementUnit>('cm');
  const [activeField, setActiveField] = useState<string | null>(null);
  const [showChart, setShowChart] = useState(true);
  const [copied, setCopied] = useState(false);

  // Interactive Silhouette Studio controls
  const [viewAngle, setViewAngle] = useState<SilhouetteAngle>('face');
  const [yarnColor, setYarnColor] = useState<string>(YARN_PREVIEW_SWATCHES[0].hex);
  const [showComparison, setShowComparison] = useState(false);

  // Tops state
  const [bust, setBust] = useState(88);
  const [underbust, setUnderbust] = useState(74);
  const [topLength, setTopLength] = useState(36);
  const [topFit, setTopFit] = useState<CrochetFitPreference>('equilibre');

  // Hats state
  const [head, setHead] = useState(56);
  const [hatHeight, setHatHeight] = useState(21);
  const [hairVolume, setHairVolume] = useState<HairVolumeOption>('court_lisse');

  // Skirts state
  const [waist, setWaist] = useState(70);
  const [hips, setHips] = useState(96);
  const [skirtLength, setSkirtLength] = useState(40);
  const [skirtFit, setSkirtFit] = useState<CrochetFitPreference>('equilibre');

  // Bags state
  const [bagFormatCode, setBagFormatCode] = useState<string>('STUDIO');

  useEffect(() => {
    if (open) {
      setCategory(initialCategory);
      setActiveField(null);
      setCopied(false);
      setViewAngle('face');
    }
  }, [open, initialCategory]);

  // Escape key & body scroll lock
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const topRec = useMemo(
    () => recommendTopSize(bust, underbust, topLength, topFit, unit),
    [bust, underbust, topLength, topFit, unit]
  );

  const hatRec = useMemo(
    () => recommendHatSize(head, hatHeight, hairVolume, unit),
    [head, hatHeight, hairVolume, unit]
  );

  const skirtRec = useMemo(
    () => recommendSkirtSize(waist, hips, skirtLength, skirtFit, unit),
    [waist, hips, skirtLength, skirtFit, unit]
  );

  const bagRec = useMemo(
    () => BAG_FORMATS.find((b) => b.formatCode === bagFormatCode) ?? BAG_FORMATS[1],
    [bagFormatCode]
  );

  const currentSummary =
    category === 'tops'
      ? topRec.summaryText
      : category === 'chapeaux'
        ? hatRec.summaryText
        : category === 'jupes'
          ? skirtRec.summaryText
          : bagRec.summaryText;

  const currentHeadline =
    category === 'tops'
      ? topRec.label
      : category === 'chapeaux'
        ? hatRec.label
        : category === 'jupes'
          ? `${skirtRec.label} · ${skirtRec.lengthLabel}`
          : bagRec.label;

  const currentMeta =
    category === 'tops'
      ? `${topRec.cupHint} · Bande finie ~ ${formatMeasure(topRec.finishedBandCm, unit)}`
      : category === 'chapeaux'
        ? `Tour effectif ${formatMeasure(hatRec.effectiveHeadCm, unit)} · Bonnet à plat ${formatMeasure(
            hatRec.finishedBeanieCm,
            unit
          )}`
        : category === 'jupes'
          ? `Taille finie ~ ${formatMeasure(skirtRec.finishedWaistCm, unit)} · Hanches ~ ${formatMeasure(
              skirtRec.finishedHipsCm,
              unit
            )}`
          : `${bagRec.dimensionsCm} · Tombé d’anse ${formatMeasure(bagRec.strapDropCm, unit)}`;

  const currentAdvice =
    category === 'tops'
      ? topRec.fitAdvice
      : category === 'chapeaux'
        ? hatRec.fitAdvice
        : category === 'jupes'
          ? skirtRec.fitAdvice
          : bagRec.capacityHint;

  const activeTabInfo =
    SIZE_GUIDE_TABS.find((t) => t.id === category) ?? SIZE_GUIDE_TABS[0];

  const activeFit: CrochetFitPreference = category === 'jupes' ? skirtFit : topFit;
  const activeSwatchLabel =
    YARN_PREVIEW_SWATCHES.find((s) => s.hex === yarnColor)?.label ?? 'Lilas';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentSummary);
      setCopied(true);
      onCopySuccess?.();
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onCopySuccess?.();
    }
  };

  const handleApply = () => {
    onApply(currentSummary, category);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="size-guide-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-plum-deep/78 p-2.5 sm:p-5 overflow-y-auto"
        >
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-5xl max-h-[92vh] bg-parchment border border-taupe/80 rounded-[8px] shadow-2xl overflow-y-auto lg:overflow-hidden flex flex-col lg:grid lg:grid-cols-12"
          >
            {/* Mobile Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer le guide des tailles"
              className="lg:hidden absolute top-3.5 right-3.5 z-20 w-9 h-9 inline-flex items-center justify-center rounded-full bg-parchment/95 border border-taupe/70 text-ink hover:bg-oat transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            {/* LEFT: Darkroom Plum Interactive Silhouette Studio */}
            <div className="lg:col-span-5 bg-plum-deep text-parchment p-5 sm:p-6 flex flex-col justify-between gap-3.5 border-b lg:border-b-0 lg:border-r border-parchment/15">
              <div className="pr-8 lg:pr-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-lavender-light">
                    <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Atelier sur mesure</span>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[10.5px] text-parchment/60">
                    <MoveHorizontal className="w-3 h-3" aria-hidden="true" />
                    <span>Glisser pour pivoter</span>
                  </span>
                </div>
                <h2
                  id="size-guide-title"
                  className="mt-1.5 font-display text-2xl sm:text-[1.85rem] font-semibold leading-[1.08] text-parchment"
                >
                  Guide des tailles interactif
                </h2>
                <p className="mt-1 text-xs text-parchment/72 leading-relaxed">
                  {activeTabInfo.subtitle}
                </p>
              </div>

              {/* Multi-angle Silhouette Turntable Selector */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div
                  role="group"
                  aria-label="Angle de la silhouette"
                  className="inline-flex items-center gap-0.5 p-0.5 rounded-[5px] bg-parchment/[0.08] border border-parchment/18"
                >
                  {SILHOUETTE_ANGLES.map((ang) => {
                    const active = viewAngle === ang.id;
                    return (
                      <button
                        key={ang.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setViewAngle(ang.id)}
                        className={`px-2.5 py-1 text-[11px] font-medium rounded-[4px] transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-lavender-light text-plum-deep font-semibold'
                            : 'text-parchment/78 hover:text-parchment'
                        }`}
                      >
                        {ang.label}
                      </button>
                    );
                  })}
                </div>

                {(category === 'tops' || category === 'jupes') && (
                  <button
                    type="button"
                    aria-pressed={showComparison}
                    onClick={() => setShowComparison((prev) => !prev)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-[4px] border transition-colors cursor-pointer whitespace-nowrap ${
                      showComparison
                        ? 'bg-parchment/18 border-lavender-light/70 text-parchment'
                        : 'bg-transparent border-parchment/22 text-parchment/72 hover:text-parchment'
                    }`}
                  >
                    Comparer le tombé
                  </button>
                )}
              </div>

              {/* Live Morphing Silhouette */}
              <div className="flex items-center justify-center min-h-[210px] sm:min-h-[238px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={category}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                    transition={{ duration: prefersReduced ? 0.01 : 0.2 }}
                    className="w-full"
                  >
                    <SizeGuideDiagram
                      category={category}
                      activeField={activeField}
                      unit={unit}
                      fit={activeFit}
                      yarnColor={yarnColor}
                      viewAngle={viewAngle}
                      showComparison={showComparison}
                      onChangeAngle={setViewAngle}
                      values={{
                        bust,
                        underbust,
                        topLength,
                        head,
                        hatHeight,
                        hairVolume,
                        waist,
                        hips,
                        skirtLength,
                        bagFormatCode,
                      }}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Yarn Color Preview Swatches */}
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-parchment/12">
                <span className="text-[10.5px] uppercase tracking-[0.1em] text-parchment/68 whitespace-nowrap">
                  Fil : <strong className="text-parchment font-medium normal-case tracking-normal">{activeSwatchLabel}</strong>
                </span>
                <div role="group" aria-label="Aperçu de couleur de fil" className="flex items-center gap-1.5">
                  {YARN_PREVIEW_SWATCHES.map((sw) => {
                    const selected = sw.hex === yarnColor;
                    return (
                      <button
                        key={sw.id}
                        type="button"
                        onClick={() => setYarnColor(sw.hex)}
                        aria-label={`Aperçu couleur ${sw.label}`}
                        aria-pressed={selected}
                        title={sw.label}
                        style={{ backgroundColor: sw.hex }}
                        className={`w-5 h-5 rounded-full cursor-pointer transition-transform ${
                          selected
                            ? 'ring-2 ring-parchment ring-offset-2 ring-offset-plum-deep scale-110'
                            : 'border border-parchment/35 hover:scale-105'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Live Recommendation Card */}
              <div className="bg-parchment/[0.06] border border-parchment/18 rounded-[6px] p-3.5 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase tracking-[0.12em] text-lavender-light font-medium">
                    Rendu estimé · Recommandation
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-lavender-light shrink-0" aria-hidden="true" />
                </div>
                <p className="font-display text-2xl font-semibold text-parchment leading-tight">
                  {currentHeadline}
                </p>
                <p className="text-xs text-lavender-light tabular-nums font-lining">
                  {currentMeta}
                </p>
                <p className="text-[11px] leading-relaxed text-parchment/75 pt-1 border-t border-parchment/12">
                  {currentAdvice}
                </p>
              </div>
            </div>

            {/* RIGHT: Scrollable Interactive Workspace */}
            <div className="lg:col-span-7 flex flex-col min-h-0 lg:max-h-[92vh]">
              {/* Top Controls Bar */}
              <div className="p-3 sm:px-6 sm:pt-5 sm:pb-4 border-b border-taupe/60 bg-parchment shrink-0">
                <div className="flex items-center justify-between gap-2 sm:gap-3">
                  <div
                    role="tablist"
                    aria-label="Catégorie de vêtement"
                    className="inline-flex flex-nowrap items-center gap-0.5 sm:gap-1 p-1 bg-oat/75 border border-taupe/60 rounded-[5px] overflow-x-auto max-w-full"
                  >
                    {SIZE_GUIDE_TABS.map((tab) => {
                      const active = category === tab.id;
                      return (
                        <button
                          key={tab.id}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => {
                            setCategory(tab.id);
                            setActiveField(null);
                            setViewAngle('face');
                          }}
                          className={`relative px-2 sm:px-3 py-1.5 text-[11.5px] sm:text-[13px] font-medium rounded-[4px] transition-colors cursor-pointer whitespace-nowrap ${
                            active ? 'text-parchment' : 'text-ink-soft hover:text-ink'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="sizeGuideActiveTab"
                              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                              className="absolute inset-0 bg-plum rounded-[4px] shadow-xs"
                            />
                          )}
                          <span className="relative z-10">{tab.shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    {category !== 'sacs' && (
                      <div
                        role="group"
                        aria-label="Unité de mesure"
                        className="inline-flex items-center p-0.5 bg-linen border border-taupe rounded-[4px]"
                      >
                        {(['cm', 'in'] as MeasurementUnit[]).map((u) => (
                          <button
                            key={u}
                            type="button"
                            aria-pressed={unit === u}
                            onClick={() => setUnit(u)}
                            className={`px-2 sm:px-2.5 py-1 text-[11.5px] sm:text-xs font-semibold rounded-[3px] transition-colors cursor-pointer ${
                              unit === u
                                ? 'bg-plum text-parchment'
                                : 'text-ink-soft hover:text-ink'
                            }`}
                          >
                            {u === 'cm' ? 'cm' : 'po'}
                          </button>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Fermer le guide des tailles"
                      className="hidden lg:inline-flex w-9 h-9 items-center justify-center rounded-full bg-linen border border-taupe/70 text-ink hover:bg-oat transition-colors cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Scrollable Interactive Content */}
              <div className="flex-1 lg:overflow-y-auto p-4 sm:p-6 space-y-4">
                {category === 'tops' && (
                  <>
                    {/* Quick Size Presets */}
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-earth mb-2">
                        Essayer une taille type
                      </p>
                      <div className="grid grid-cols-5 gap-1.5">
                        {TOP_PRESETS.map((preset) => {
                          const active = topRec.sizeCode === preset.code;
                          return (
                            <button
                              key={preset.code}
                              type="button"
                              aria-pressed={active}
                              onClick={() => {
                                setBust(preset.bust);
                                setUnderbust(preset.underbust);
                                setTopLength(preset.topLength);
                              }}
                              className={`py-2 text-xs font-semibold rounded-[4px] border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-plum text-parchment border-plum'
                                  : 'bg-linen text-ink-soft border-taupe/70 hover:border-plum/60'
                              }`}
                            >
                              {preset.code}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-3">
                      {TOP_FIELDS.map((field) => (
                        <SliderControl
                          key={field.key}
                          field={field}
                          unit={unit}
                          active={activeField === field.key}
                          onHighlight={setActiveField}
                          valueCm={
                            field.key === 'bust'
                              ? bust
                              : field.key === 'underbust'
                                ? underbust
                                : topLength
                          }
                          onChangeCm={(val) => {
                            if (field.key === 'bust') setBust(val);
                            else if (field.key === 'underbust') setUnderbust(val);
                            else setTopLength(val);
                          }}
                        />
                      ))}
                    </div>

                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.1em] text-earth mb-2">
                        Aisance crochet souhaitée
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {FIT_OPTIONS.map((opt) => {
                          const active = topFit === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setTopFit(opt.id)}
                              className={`p-2.5 text-left rounded-[5px] border transition-colors cursor-pointer ${
                                active
                                  ? 'border-plum bg-lavender-tint/75 text-plum'
                                  : 'border-taupe/70 bg-linen text-ink-soft hover:border-plum/50'
                              }`}
                            >
                              <span className="block text-xs font-semibold">{opt.label}</span>
                              <span className="block text-[10.5px] opacity-80 mt-0.5">
                                {opt.hint}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {category === 'chapeaux' && (
                  <>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-earth mb-2">
                        Essayer une taille type
                      </p>
                      <div className="grid grid-cols-4 gap-1.5">
                        {HAT_PRESETS.map((preset) => {
                          const active = hatRec.sizeCode === preset.code;
                          return (
                            <button
                              key={preset.code}
                              type="button"
                              aria-pressed={active}
                              onClick={() => {
                                setHead(preset.head);
                                setHatHeight(preset.hatHeight);
                              }}
                              className={`py-2 text-xs font-semibold rounded-[4px] border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-plum text-parchment border-plum'
                                  : 'bg-linen text-ink-soft border-taupe/70 hover:border-plum/60'
                              }`}
                            >
                              {preset.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-3">
                      {HAT_FIELDS.map((field) => (
                        <SliderControl
                          key={field.key}
                          field={field}
                          unit={unit}
                          active={activeField === field.key}
                          onHighlight={setActiveField}
                          valueCm={field.key === 'head' ? head : hatHeight}
                          onChangeCm={(val) => {
                            if (field.key === 'head') setHead(val);
                            else setHatHeight(val);
                          }}
                        />
                      ))}
                    </div>

                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.1em] text-earth mb-2">
                        Volume capillaire habituel
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {HAIR_OPTIONS.map((opt) => {
                          const active = hairVolume === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setHairVolume(opt.id)}
                              className={`p-2.5 text-left rounded-[5px] border transition-colors cursor-pointer ${
                                active
                                  ? 'border-plum bg-lavender-tint/75 text-plum'
                                  : 'border-taupe/70 bg-linen text-ink-soft hover:border-plum/50'
                              }`}
                            >
                              <span className="block text-xs font-semibold">{opt.label}</span>
                              <span className="block text-[10.5px] opacity-80 mt-0.5 tabular-nums font-lining">
                                {opt.hint}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {category === 'jupes' && (
                  <>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-earth mb-2">
                        Essayer une taille type
                      </p>
                      <div className="grid grid-cols-5 gap-1.5">
                        {SKIRT_PRESETS.map((preset) => {
                          const active = skirtRec.sizeCode === preset.code;
                          return (
                            <button
                              key={preset.code}
                              type="button"
                              aria-pressed={active}
                              onClick={() => {
                                setWaist(preset.waist);
                                setHips(preset.hips);
                                setSkirtLength(preset.skirtLength);
                              }}
                              className={`py-2 text-xs font-semibold rounded-[4px] border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-plum text-parchment border-plum'
                                  : 'bg-linen text-ink-soft border-taupe/70 hover:border-plum/60'
                              }`}
                            >
                              {preset.code}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-3">
                      {SKIRT_FIELDS.map((field) => (
                        <SliderControl
                          key={field.key}
                          field={field}
                          unit={unit}
                          active={activeField === field.key}
                          onHighlight={setActiveField}
                          valueCm={
                            field.key === 'waist'
                              ? waist
                              : field.key === 'hips'
                                ? hips
                                : skirtLength
                          }
                          onChangeCm={(val) => {
                            if (field.key === 'waist') setWaist(val);
                            else if (field.key === 'hips') setHips(val);
                            else setSkirtLength(val);
                          }}
                        />
                      ))}
                    </div>

                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.1em] text-earth mb-2">
                        Tombé souhaité
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {FIT_OPTIONS.map((opt) => {
                          const active = skirtFit === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setSkirtFit(opt.id)}
                              className={`p-2.5 text-left rounded-[5px] border transition-colors cursor-pointer ${
                                active
                                  ? 'border-plum bg-lavender-tint/75 text-plum'
                                  : 'border-taupe/70 bg-linen text-ink-soft hover:border-plum/50'
                              }`}
                            >
                              <span className="block text-xs font-semibold">{opt.label}</span>
                              <span className="block text-[10.5px] opacity-80 mt-0.5">
                                {opt.hint}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {category === 'sacs' && (
                  <div className="space-y-3">
                    <p className="text-xs font-medium uppercase tracking-[0.1em] text-earth">
                      Comparez les formats à l’échelle d’un carnet A5 et d’un téléphone
                    </p>
                    {BAG_FORMATS.map((bag) => {
                      const active = bagFormatCode === bag.formatCode;
                      return (
                        <button
                          key={bag.formatCode}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setBagFormatCode(bag.formatCode)}
                          className={`w-full p-4 rounded-[6px] border text-left transition-all cursor-pointer ${
                            active
                              ? 'border-plum bg-lavender-tint/65 ring-1 ring-plum/25'
                              : 'border-taupe/70 bg-linen hover:border-plum/55'
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="font-display text-xl font-semibold text-ink">
                              {bag.label}
                            </span>
                            <span className="text-xs font-semibold text-plum tabular-nums font-lining whitespace-nowrap">
                              {bag.dimensionsCm}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs text-ink-soft leading-relaxed">
                            {bag.capacityHint}
                          </p>
                          <p className="mt-1 text-[11px] text-earth">
                            Tombé d’anse estimé : {bag.strapDropCm} cm (ajustable sur demande).
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Collapsible Reference Chart Table */}
                {category !== 'sacs' && (
                  <div className="border-t border-taupe/60 pt-4">
                    <button
                      type="button"
                      aria-expanded={showChart}
                      onClick={() => setShowChart((s) => !s)}
                      className="w-full flex items-center justify-between text-xs font-semibold uppercase tracking-[0.1em] text-earth hover:text-ink cursor-pointer"
                    >
                      <span>Tableau des correspondances atelier</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${showChart ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    {showChart && (
                      <div className="mt-3 overflow-x-auto rounded-[5px] border border-taupe/60 bg-linen/60">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="border-b border-taupe/60 text-[11px] uppercase tracking-[0.06em] text-earth">
                              <th className="py-2.5 px-3 font-medium">Taille</th>
                              <th className="py-2.5 px-3 font-medium">
                                {category === 'tops'
                                  ? 'Poitrine'
                                  : category === 'chapeaux'
                                    ? 'Tour de tête'
                                    : 'Tour de taille'}
                              </th>
                              <th className="py-2.5 px-3 font-medium">
                                {category === 'tops'
                                  ? 'Sous-poit.'
                                  : category === 'chapeaux'
                                    ? 'Bonnet fini'
                                    : 'Hanches'}
                              </th>
                              <th className="py-2.5 px-3 font-medium hidden sm:table-cell">
                                Repère
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-taupe/40 tabular-nums font-lining">
                            {(category === 'tops'
                              ? TOP_CHART
                              : category === 'chapeaux'
                                ? HAT_CHART
                                : SKIRT_CHART
                            ).map((row) => {
                              const active =
                                (category === 'tops' && row.code === topRec.sizeCode) ||
                                (category === 'chapeaux' && row.code === hatRec.sizeCode) ||
                                (category === 'jupes' && row.code === skirtRec.sizeCode);
                              const firstKey =
                                category === 'tops'
                                  ? 'bust'
                                  : category === 'chapeaux'
                                    ? 'head'
                                    : 'waist';
                              const secondKey =
                                category === 'tops'
                                  ? 'underbust'
                                  : category === 'chapeaux'
                                    ? 'finished'
                                    : 'hips';

                              return (
                                <tr
                                  key={row.code}
                                  className={
                                    active
                                      ? 'bg-lavender-tint text-plum font-semibold'
                                      : 'text-ink-soft'
                                  }
                                >
                                  <td className="py-2 px-3 whitespace-nowrap font-sans font-semibold">
                                    {row.label}
                                  </td>
                                  <td className="py-2 px-3 whitespace-nowrap">
                                    {formatRange(
                                      row.rangesCm[firstKey][0],
                                      row.rangesCm[firstKey][1],
                                      unit
                                    )}
                                  </td>
                                  <td className="py-2 px-3 whitespace-nowrap">
                                    {formatRange(
                                      row.rangesCm[secondKey][0],
                                      row.rangesCm[secondKey][1],
                                      unit
                                    )}
                                  </td>
                                  <td className="py-2 px-3 font-sans text-[11px] opacity-85 hidden sm:table-cell">
                                    {row.note}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}

                <p className="text-[11px] text-earth leading-relaxed">
                  Ces recommandations et le rendu visuel sont indicatifs : la maille au crochet
                  s’adapte naturellement à votre morphologie. Vos mesures exactes sont toujours
                  confirmées avec Vina avant la mise en fabrication.
                </p>
              </div>

              {/* Sticky Footer Action Bar */}
              <div className="p-4 sm:px-6 border-t border-taupe/70 bg-parchment flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-ink border border-taupe rounded-[4px] hover:bg-oat transition-colors cursor-pointer whitespace-nowrap min-h-[42px]"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
                      <span>Mesures copiées</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Copier mes mensurations</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleApply}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-deep transition-colors cursor-pointer whitespace-nowrap min-h-[42px]"
                >
                  <Ruler className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Appliquer à ma commande</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
