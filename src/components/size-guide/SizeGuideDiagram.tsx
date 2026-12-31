import React, { useRef } from 'react';
import { motion } from 'motion/react';
import {
  type CrochetFitPreference,
  type HairVolumeOption,
  type MeasurementUnit,
  type SizeGuideCategory,
  formatMeasure,
} from '../../utils/sizeGuide';

export type SilhouetteAngle = 'face' | 'trois-quarts' | 'profil' | 'dos';

export const SILHOUETTE_ANGLES: { id: SilhouetteAngle; label: string; deg: string }[] = [
  { id: 'face', label: 'Face', deg: '0°' },
  { id: 'trois-quarts', label: '3/4', deg: '45°' },
  { id: 'profil', label: 'Profil', deg: '90°' },
  { id: 'dos', label: 'Dos', deg: '180°' },
];

export const YARN_PREVIEW_SWATCHES: { id: string; label: string; hex: string }[] = [
  { id: 'lilas', label: 'Lilas', hex: '#9A78BD' },
  { id: 'prune', label: 'Prune', hex: '#6F3F86' },
  { id: 'terracotta', label: 'Terracotta', hex: '#B5654B' },
  { id: 'soleil', label: 'Soleil', hex: '#D9A929' },
  { id: 'ecru', label: 'Écru', hex: '#E6DCC8' },
  { id: 'bleu', label: 'Bleu roi', hex: '#2B69B8' },
];

interface SizeGuideDiagramProps {
  category: SizeGuideCategory;
  activeField: string | null;
  unit: MeasurementUnit;
  fit?: CrochetFitPreference;
  yarnColor?: string;
  viewAngle?: SilhouetteAngle;
  showComparison?: boolean;
  onChangeAngle?: (angle: SilhouetteAngle) => void;
  values: {
    bust: number;
    underbust: number;
    topLength: number;
    head: number;
    hatHeight: number;
    hairVolume: HairVolumeOption;
    waist: number;
    hips: number;
    skirtLength: number;
    bagFormatCode: string;
  };
}

const TAPE_SPRING = { type: 'spring' as const, stiffness: 250, damping: 28 };

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = Number.parseInt(full, 16);
  if (!Number.isFinite(num)) return [154, 120, 189];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function mixColor(hex: string, target: [number, number, number], ratio: number): string {
  const [r, g, b] = hexToRgb(hex);
  const nr = Math.round(r + (target[0] - r) * ratio);
  const ng = Math.round(g + (target[1] - g) * ratio);
  const nb = Math.round(b + (target[2] - b) * ratio);
  return `rgb(${nr}, ${ng}, ${nb})`;
}

function easeOffsetPx(fit: CrochetFitPreference): number {
  if (fit === 'ajuste') return -3.5;
  if (fit === 'ample') return 7.5;
  return 1.5;
}

const TurntableBase: React.FC<{ angle: SilhouetteAngle; cy?: number; rx?: number; ry?: number }> = ({
  angle,
  cy = 232,
  rx = 82,
  ry = 12,
}) => {
  const radMap: Record<SilhouetteAngle, number> = {
    face: Math.PI / 2,
    'trois-quarts': Math.PI / 4,
    profil: 0,
    dos: -Math.PI / 2,
  };
  const rad = radMap[angle];
  const dotX = 140 + Math.cos(rad) * rx;
  const dotY = cy + Math.sin(rad) * ry;

  return (
    <g aria-hidden="true">
      <ellipse
        cx="140"
        cy={cy}
        rx={rx}
        ry={ry}
        fill="#FCF9F4"
        fillOpacity="0.03"
        stroke="#B8A4CD"
        strokeOpacity="0.28"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <motion.circle
        animate={{ cx: dotX, cy: dotY }}
        transition={TAPE_SPRING}
        r="3.4"
        fill="#E8DCF5"
      />
      <text
        x="140"
        y={cy + ry + 14}
        textAnchor="middle"
        fontSize="8"
        letterSpacing="0.12em"
        fill="#B8A4CD"
        fillOpacity="0.72"
      >
        {SILHOUETTE_ANGLES.find((a) => a.id === angle)?.label.toUpperCase()} ·{' '}
        {SILHOUETTE_ANGLES.find((a) => a.id === angle)?.deg}
      </text>
    </g>
  );
};

export const SizeGuideDiagram: React.FC<SizeGuideDiagramProps> = ({
  category,
  activeField,
  unit,
  fit = 'equilibre',
  yarnColor = '#9A78BD',
  viewAngle = 'face',
  showComparison = false,
  onChangeAngle,
  values,
}) => {
  const dragStartXRef = useRef<number | null>(null);
  const dragConsumedRef = useRef(false);

  const isActive = (key: string) => activeField === key;
  const lineColor = (key: string) => (isActive(key) ? '#F3ECFA' : '#C2AED8');
  const lineOpacity = (key: string) => (activeField ? (isActive(key) ? 1 : 0.32) : 0.88);
  const strokeWidth = (key: string) => (isActive(key) ? 2.2 : 1.35);

  const lightYarn = mixColor(yarnColor, [252, 248, 242], 0.34);
  const baseYarn = yarnColor;
  const darkYarn = mixColor(yarnColor, [26, 15, 34], 0.46);
  const stitchStroke = mixColor(yarnColor, [255, 252, 248], 0.55);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!onChangeAngle) return;
    dragStartXRef.current = e.clientX;
    dragConsumedRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!onChangeAngle || dragStartXRef.current === null || dragConsumedRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) >= 34) {
      const idx = SILHOUETTE_ANGLES.findIndex((a) => a.id === viewAngle);
      const step = dx > 0 ? 1 : -1;
      const nextIdx = (idx + step + SILHOUETTE_ANGLES.length) % SILHOUETTE_ANGLES.length;
      onChangeAngle(SILHOUETTE_ANGLES[nextIdx].id);
      dragStartXRef.current = e.clientX;
      dragConsumedRef.current = false;
    }
  };

  const handlePointerUp = () => {
    dragStartXRef.current = null;
    dragConsumedRef.current = false;
  };

  const wrapClass = onChangeAngle
    ? 'w-full select-none cursor-grab active:cursor-grabbing touch-pan-y'
    : 'w-full select-none';

  // ==================== TOPS ====================
  if (category === 'tops') {
    const bustT = Math.max(0, Math.min(1, (values.bust - 70) / 62));
    const underT = Math.max(0, Math.min(1, (values.underbust - 60) / 58));
    const lenT = Math.max(0, Math.min(1, (values.topLength - 26) / 32));
    const cupDiff = Math.max(6, Math.min(24, values.bust - values.underbust));
    const cupDepth = 8 + ((cupDiff - 6) / 18) * 18;

    const ease = easeOffsetPx(fit);
    const bodyBustHalf = 40 + bustT * 22;
    const bodyUnderHalf = 34 + underT * 19;
    const shoulderHalf = 30 + bustT * 10;
    const hemY = Math.round(150 + lenT * 62);
    const garmentBustHalf = bodyBustHalf + ease;
    const garmentUnderHalf = bodyUnderHalf + ease;

    // Comparison outlines (ajustée vs ample)
    const snugBust = bodyBustHalf - 3.5;
    const snugUnder = bodyUnderHalf - 3.5;
    const looseBust = bodyBustHalf + 7.5;
    const looseUnder = bodyUnderHalf + 7.5;

    const gradId = `topYarnGrad-${viewAngle}`;
    const meshId = `topMesh-${viewAngle}`;

    const frontGarmentPath = (bH: number, uH: number, hY: number, skew = 0) => {
      const topL = 140 - bH * 0.52 + skew;
      const topR = 140 + bH * 0.52 + skew;
      const bL = 140 - bH + skew;
      const bR = 140 + bH + skew;
      const uL = 140 - uH + skew * 0.6;
      const uR = 140 + uH + skew * 0.6;
      return `M${topL} 72 Q${140 + skew} 96 ${topR} 72 L${bR} 118 Q${bR - 3} 142 ${uR} 152 L${uR + 2} ${hY} Q${
        140 + skew * 0.5
      } ${hY + 8} ${uL - 2} ${hY} L${uL} 152 Q${bL + 3} 142 ${bL} 118 Z`;
    };

    const profileBustX = 142 + 18 + cupDepth + ease * 0.55;
    const profileUnderX = 142 + 12 + underT * 8 + ease * 0.45;
    const profileBackX = 142 - (22 + underT * 10);

    return (
      <div
        className={wrapClass}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <svg
          viewBox="-16 0 312 296"
          className="w-full max-w-[300px] h-auto mx-auto"
          role="img"
          aria-label={`Silhouette interactive top au crochet, vue ${viewAngle}`}
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={darkYarn} stopOpacity="0.9" />
              <stop offset="32%" stopColor={baseYarn} stopOpacity="0.92" />
              <stop offset="56%" stopColor={lightYarn} stopOpacity="0.96" />
              <stop offset="100%" stopColor={darkYarn} stopOpacity="0.9" />
            </linearGradient>
            <pattern id={meshId} width="10" height="10" patternUnits="userSpaceOnUse">
              <path
                d="M5 0.8 L9.2 5 L5 9.2 L0.8 5 Z"
                fill="none"
                stroke={stitchStroke}
                strokeWidth="0.65"
                strokeOpacity="0.34"
              />
            </pattern>
            <radialGradient id="topGlow" cx="50%" cy="42%" r="46%">
              <stop offset="0%" stopColor={yarnColor} stopOpacity="0.26" />
              <stop offset="100%" stopColor={yarnColor} stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="140" cy="128" rx="108" ry="96" fill="url(#topGlow)" />

          <TurntableBase angle={viewAngle} cy={234} rx={78} ry={10} />

          {/* ---- FACE & 3/4 ---- */}
          {(viewAngle === 'face' || viewAngle === 'trois-quarts') && (
            <g>
              {/* Mannequin body outline */}
              <motion.path
                animate={{
                  d:
                    viewAngle === 'face'
                      ? `M${140 - 16} 34 C${140 - 14} 46 ${140 + 14} 46 ${140 + 16} 34 L${
                          140 + shoulderHalf
                        } 54 C${140 + bodyBustHalf + 14} 72 ${140 + bodyBustHalf + 12} 96 ${
                          140 + bodyBustHalf + 5
                        } 118 C${140 + bodyUnderHalf + 6} 144 ${140 + bodyUnderHalf} 166 ${
                          140 + bodyUnderHalf + 8
                        } 226 L${140 - bodyUnderHalf - 8} 226 C${140 - bodyUnderHalf} 166 ${
                          140 - bodyUnderHalf - 6
                        } 144 ${140 - bodyBustHalf - 5} 118 C${140 - bodyBustHalf - 12} 96 ${
                          140 - bodyBustHalf - 14
                        } 72 ${140 - shoulderHalf} 54 Z`
                      : `M124 34 C128 46 154 46 158 34 L${144 + shoulderHalf * 0.92} 54 C${
                          146 + bodyBustHalf * 0.98 + cupDepth * 0.45
                        } 78 ${146 + bodyBustHalf * 0.92 + cupDepth * 0.55} 102 ${
                          144 + bodyBustHalf * 0.85
                        } 122 C${140 + bodyUnderHalf * 0.82} 146 ${140 + bodyUnderHalf * 0.8} 170 ${
                          142 + bodyUnderHalf * 0.88
                        } 226 L${140 - bodyUnderHalf * 0.82} 226 C${140 - bodyUnderHalf * 0.72} 168 ${
                          140 - bodyUnderHalf * 0.72
                        } 144 ${140 - bodyBustHalf * 0.68} 118 C${140 - bodyBustHalf * 0.72} 92 ${
                          140 - bodyBustHalf * 0.74
                        } 70 ${140 - shoulderHalf * 0.78} 54 Z`,
                }}
                transition={TAPE_SPRING}
                fill="#FCF9F4"
                fillOpacity="0.045"
                stroke="#FCF9F4"
                strokeOpacity="0.2"
                strokeWidth="1"
              />

              {/* Fit Comparison Ghost Outlines */}
              {showComparison && (
                <g aria-hidden="true">
                  <path
                    d={frontGarmentPath(
                      snugBust * (viewAngle === 'trois-quarts' ? 0.88 : 1),
                      snugUnder * (viewAngle === 'trois-quarts' ? 0.84 : 1),
                      hemY - 3,
                      viewAngle === 'trois-quarts' ? 5 : 0
                    )}
                    fill="none"
                    stroke="#F4D3D9"
                    strokeOpacity="0.7"
                    strokeWidth="1.15"
                    strokeDasharray="3 3"
                  />
                  <path
                    d={frontGarmentPath(
                      looseBust * (viewAngle === 'trois-quarts' ? 0.9 : 1),
                      looseUnder * (viewAngle === 'trois-quarts' ? 0.86 : 1),
                      hemY + 5,
                      viewAngle === 'trois-quarts' ? 7 : 0
                    )}
                    fill="none"
                    stroke="#B8E4C9"
                    strokeOpacity="0.75"
                    strokeWidth="1.25"
                    strokeDasharray="5 3"
                  />
                </g>
              )}

              {/* Halter straps */}
              <motion.path
                animate={{
                  d:
                    viewAngle === 'face'
                      ? `M126 44 L154 44 M126 44 L${140 - garmentBustHalf * 0.52} 72 M154 44 L${
                          140 + garmentBustHalf * 0.52
                        } 72`
                      : `M129 44 L155 44 M129 44 L${146 - garmentBustHalf * 0.44} 72 M155 44 L${
                          146 + garmentBustHalf * 0.46
                        } 72`,
                }}
                transition={TAPE_SPRING}
                fill="none"
                stroke="#F2E9F9"
                strokeWidth="1.9"
                strokeLinecap="round"
              />

              {/* Peeking side tie on 3/4 */}
              {viewAngle === 'trois-quarts' && (
                <path
                  d={`M${140 - garmentUnderHalf * 0.82} 146 C${140 - garmentUnderHalf * 0.82 - 14} 152 ${
                    140 - garmentUnderHalf * 0.82 - 12
                  } 166 ${140 - garmentUnderHalf * 0.82 - 8} 174`}
                  fill="none"
                  stroke="#E8DCF5"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              )}

              {/* Main Crochet Top Silhouette */}
              <motion.path
                animate={{
                  d: frontGarmentPath(
                    garmentBustHalf * (viewAngle === 'trois-quarts' ? 0.9 : 1),
                    garmentUnderHalf * (viewAngle === 'trois-quarts' ? 0.85 : 1),
                    hemY,
                    viewAngle === 'trois-quarts' ? 6 : 0
                  ),
                }}
                transition={TAPE_SPRING}
                fill={`url(#${gradId})`}
                stroke="#FCF9F4"
                strokeOpacity="0.88"
                strokeWidth="1.45"
                strokeLinejoin="round"
              />
              {/* Mesh texture overlay */}
              <motion.path
                animate={{
                  d: frontGarmentPath(
                    garmentBustHalf * (viewAngle === 'trois-quarts' ? 0.9 : 1),
                    garmentUnderHalf * (viewAngle === 'trois-quarts' ? 0.85 : 1),
                    hemY,
                    viewAngle === 'trois-quarts' ? 6 : 0
                  ),
                }}
                transition={TAPE_SPRING}
                fill={`url(#${meshId})`}
                pointerEvents="none"
              />

              {/* Signature central granny square diamond */}
              <motion.path
                animate={{
                  d:
                    viewAngle === 'face'
                      ? 'M140 108 L158 126 L140 144 L122 126 Z'
                      : 'M148 108 L164 126 L148 144 L132 126 Z',
                }}
                transition={TAPE_SPRING}
                fill={lightYarn}
                fillOpacity="0.3"
                stroke="#FCF9F4"
                strokeOpacity="0.72"
                strokeWidth="1"
              />

              {/* Bust tape guide */}
              <motion.g animate={{ opacity: lineOpacity('bust') }} transition={{ duration: 0.2 }}>
                <path
                  d={`M${140 - bodyBustHalf - 6} 118 Q140 130 ${140 + bodyBustHalf + 6} 118`}
                  fill="none"
                  stroke={lineColor('bust')}
                  strokeWidth={strokeWidth('bust')}
                  strokeDasharray="5 3"
                />
                <circle cx={140 - bodyBustHalf - 6} cy="118" r="2.8" fill={lineColor('bust')} />
                <circle cx={140 + bodyBustHalf + 6} cy="118" r="2.8" fill={lineColor('bust')} />
                <rect
                  x="206"
                  y="102"
                  width="68"
                  height="21"
                  rx="4"
                  fill={isActive('bust') ? '#C9B5E0' : '#2C1D35'}
                  stroke="#B8A4CD"
                  strokeOpacity={isActive('bust') ? 1 : 0.45}
                />
                <text
                  x="240"
                  y="115.5"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="600"
                  fill={isActive('bust') ? '#1E1324' : '#FCF9F4'}
                >
                  {formatMeasure(values.bust, unit)}
                </text>
                <text x="240" y="96" textAnchor="middle" fontSize="7.6" fill="#B8A4CD" letterSpacing="0.06em">
                  POITRINE
                </text>
              </motion.g>

              {/* Underbust tape guide */}
              <motion.g
                animate={{ opacity: lineOpacity('underbust') }}
                transition={{ duration: 0.2 }}
              >
                <path
                  d={`M${140 - bodyUnderHalf - 2} 150 Q140 158 ${140 + bodyUnderHalf + 2} 150`}
                  fill="none"
                  stroke={lineColor('underbust')}
                  strokeWidth={strokeWidth('underbust')}
                  strokeDasharray="4 3"
                />
                <rect
                  x="6"
                  y="148"
                  width="68"
                  height="21"
                  rx="4"
                  fill={isActive('underbust') ? '#C9B5E0' : '#2C1D35'}
                  stroke="#B8A4CD"
                  strokeOpacity={isActive('underbust') ? 1 : 0.45}
                />
                <text
                  x="40"
                  y="161.5"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="600"
                  fill={isActive('underbust') ? '#1E1324' : '#FCF9F4'}
                >
                  {formatMeasure(values.underbust, unit)}
                </text>
                <text x="40" y="142" textAnchor="middle" fontSize="7.4" fill="#B8A4CD" letterSpacing="0.05em">
                  SOUS-POIT.
                </text>
              </motion.g>

              {/* Length badge */}
              <motion.g animate={{ opacity: lineOpacity('length') }} transition={{ duration: 0.2 }}>
                <motion.line
                  x1="140"
                  y1="56"
                  x2="140"
                  animate={{ y2: hemY }}
                  transition={TAPE_SPRING}
                  stroke={lineColor('length')}
                  strokeWidth={strokeWidth('length')}
                  strokeDasharray="4 3"
                />
                <rect
                  x="100"
                  y="270"
                  width="80"
                  height="19"
                  rx="4"
                  fill={isActive('length') ? '#C9B5E0' : '#2C1D35'}
                  stroke="#B8A4CD"
                  strokeOpacity={isActive('length') ? 1 : 0.4}
                />
                <text
                  x="140"
                  y="283"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="600"
                  fill={isActive('length') ? '#1E1324' : '#FCF9F4'}
                >
                  H. {formatMeasure(values.topLength, unit)}
                </text>
              </motion.g>
            </g>
          )}

          {/* ---- PROFIL ---- */}
          {viewAngle === 'profil' && (
            <g>
              {/* Side torso mannequin */}
              <motion.path
                animate={{
                  d: `M130 34 C132 46 148 46 148 34 L154 56 C158 76 ${
                    profileBustX + 10
                  } 98 ${profileBustX} 122 C${profileUnderX + 2} 142 ${profileUnderX} 158 ${
                    profileUnderX + 6
                  } 226 L${profileBackX} 226 C${profileBackX + 4} 170 ${profileBackX + 6} 136 ${
                    profileBackX + 2
                  } 96 C${profileBackX} 70 116 54 130 34 Z`,
                }}
                transition={TAPE_SPRING}
                fill="#FCF9F4"
                fillOpacity="0.045"
                stroke="#FCF9F4"
                strokeOpacity="0.22"
                strokeWidth="1.1"
              />

              {/* Halter strap wrapping over shoulder */}
              <path
                d={`M136 44 Q158 52 ${profileBustX - 6} 78`}
                fill="none"
                stroke="#F2E9F9"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Profile Crochet Top */}
              <motion.path
                animate={{
                  d: `M144 74 Q${profileBustX + 12} 102 ${profileBustX + 2} 126 Q${
                    profileUnderX + 4
                  } 142 ${profileUnderX + 4} ${hemY} L${profileBackX + 8} ${hemY} L${
                    profileBackX + 8
                  } 138 Q130 132 144 74 Z`,
                }}
                transition={TAPE_SPRING}
                fill={`url(#${gradId})`}
                stroke="#FCF9F4"
                strokeOpacity="0.88"
                strokeWidth="1.45"
                strokeLinejoin="round"
              />
              <motion.path
                animate={{
                  d: `M144 74 Q${profileBustX + 12} 102 ${profileBustX + 2} 126 Q${
                    profileUnderX + 4
                  } 142 ${profileUnderX + 4} ${hemY} L${profileBackX + 8} ${hemY} L${
                    profileBackX + 8
                  } 138 Q130 132 144 74 Z`,
                }}
                transition={TAPE_SPRING}
                fill={`url(#${meshId})`}
              />

              {/* Back bow ties */}
              <path
                d={`M${profileBackX + 8} 146 C${profileBackX - 10} 138 ${profileBackX - 12} 154 ${
                  profileBackX + 8
                } 152 M${profileBackX + 8} 152 C${profileBackX - 6} 166 ${
                  profileBackX - 8
                } 182 ${profileBackX - 4} 192`}
                fill="none"
                stroke="#F2E9F9"
                strokeWidth="1.6"
                strokeLinecap="round"
              />

              {/* Projection callout */}
              <line
                x1={profileBackX}
                y1="118"
                x2={profileBustX + 6}
                y2="118"
                stroke="#C9B5E0"
                strokeWidth="1.3"
                strokeDasharray="4 3"
              />
              <rect
                x="198"
                y="108"
                width="74"
                height="24"
                rx="4"
                fill="#2C1D35"
                stroke="#B8A4CD"
                strokeOpacity="0.55"
              />
              <text x="235" y="123" textAnchor="middle" fontSize="9" fontWeight="600" fill="#FCF9F4">
                Prof. +{Math.round(cupDiff)} cm
              </text>
              <text x="235" y="102" textAnchor="middle" fontSize="7.5" fill="#B8A4CD" letterSpacing="0.06em">
                GALBE BUSTE
              </text>
            </g>
          )}

          {/* ---- DOS ---- */}
          {viewAngle === 'dos' && (
            <g>
              {/* Back torso outline */}
              <motion.path
                animate={{
                  d: `M124 34 C126 46 154 46 156 34 L${140 + shoulderHalf} 54 C${
                    140 + bodyBustHalf + 12
                  } 74 ${140 + bodyBustHalf + 10} 98 ${140 + bodyBustHalf + 4} 120 C${
                    140 + bodyUnderHalf + 5
                  } 146 ${140 + bodyUnderHalf} 168 ${140 + bodyUnderHalf + 8} 226 L${
                    140 - bodyUnderHalf - 8
                  } 226 C${140 - bodyUnderHalf} 168 ${140 - bodyUnderHalf - 5} 146 ${
                    140 - bodyBustHalf - 4
                  } 120 C${140 - bodyBustHalf - 10} 98 ${140 - bodyBustHalf - 12} 74 ${
                    140 - shoulderHalf
                  } 54 Z`,
                }}
                transition={TAPE_SPRING}
                fill="#FCF9F4"
                fillOpacity="0.045"
                stroke="#FCF9F4"
                strokeOpacity="0.2"
                strokeWidth="1"
              />

              {/* Side wings wrapping to the open back */}
              <motion.path
                animate={{
                  d: `M${140 - garmentBustHalf} 118 L${140 - 20} 122 L${140 - 20} ${hemY} L${
                    140 - garmentUnderHalf - 2
                  } ${hemY} Z M${140 + garmentBustHalf} 118 L${140 + 20} 122 L${140 + 20} ${hemY} L${
                    140 + garmentUnderHalf + 2
                  } ${hemY} Z`,
                }}
                transition={TAPE_SPRING}
                fill={`url(#${gradId})`}
                stroke="#FCF9F4"
                strokeOpacity="0.88"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />

              {/* Halter tie behind neck */}
              <path
                d="M126 44 Q140 50 154 44 M140 48 C128 38 122 50 138 50 M140 48 C152 38 158 50 142 50 M139 50 L132 72 M141 50 L149 74"
                fill="none"
                stroke="#F2E9F9"
                strokeWidth="1.65"
                strokeLinecap="round"
              />

              {/* Crisscross corset lacing */}
              <path
                d={`M120 124 L160 136 M160 124 L120 136 M120 136 L160 148 M160 136 L120 148 M120 148 L160 ${Math.min(
                  hemY - 8,
                  162
                )} M160 148 L120 ${Math.min(hemY - 8, 162)}`}
                fill="none"
                stroke="#F5ECF9"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              {/* Bottom tie bow */}
              <path
                d={`M140 ${Math.min(hemY - 6, 164)} C124 ${Math.min(hemY - 14, 156)} 120 ${Math.min(
                  hemY + 4,
                  174
                )} 138 ${Math.min(hemY - 4, 166)} M140 ${Math.min(hemY - 6, 164)} C156 ${Math.min(
                  hemY - 14,
                  156
                )} 160 ${Math.min(hemY + 4, 174)} 142 ${Math.min(hemY - 4, 166)} M138 ${Math.min(
                  hemY - 4,
                  166
                )} L130 ${hemY + 20} M142 ${Math.min(hemY - 4, 166)} L151 ${hemY + 20}`}
                fill="none"
                stroke="#F2E9F9"
                strokeWidth="1.7"
                strokeLinecap="round"
              />

              <text
                x="140"
                y="26"
                textAnchor="middle"
                fontSize="8.5"
                letterSpacing="0.08em"
                fill="#E8DCF5"
              >
                DOS NU LACÉ AJUSTABLE
              </text>
            </g>
          )}

          {showComparison && (viewAngle === 'face' || viewAngle === 'trois-quarts') && (
            <g aria-hidden="true" fontSize="8">
              <line x1="2" y1="279" x2="18" y2="279" stroke="#F4D3D9" strokeDasharray="3 2" strokeWidth="1.2" />
              <text x="22" y="282" fill="#F4D3D9">
                Ajustée
              </text>
              <line x1="210" y1="279" x2="226" y2="279" stroke="#B8E4C9" strokeDasharray="4 2" strokeWidth="1.2" />
              <text x="230" y="282" fill="#B8E4C9">
                Ample
              </text>
            </g>
          )}
        </svg>
      </div>
    );
  }

  // ==================== CHAPEAUX ====================
  if (category === 'chapeaux') {
    const headT = Math.max(0, Math.min(1, (values.head - 48) / 16));
    const hairHaloExtra =
      values.hairVolume === 'court_lisse' ? 0 : values.hairVolume === 'tresses_moyennes' ? 11 : 19;
    const heightShift = Math.max(-12, Math.min(20, (values.hatHeight - 21) * 3.1));
    const brimY = Math.round(156 + heightShift);
    const halfW = Math.round(54 + headT * 18);
    const gradId = `hatYarnGrad-${viewAngle}`;

    return (
      <div
        className={wrapClass}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <svg
          viewBox="-16 0 312 296"
          className="w-full max-w-[300px] h-auto mx-auto"
          role="img"
          aria-label={`Silhouette bonnet oreilles de chat au crochet, vue ${viewAngle}`}
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={darkYarn} stopOpacity="0.95" />
              <stop offset="38%" stopColor={baseYarn} stopOpacity="0.96" />
              <stop offset="60%" stopColor={lightYarn} stopOpacity="0.96" />
              <stop offset="100%" stopColor={darkYarn} stopOpacity="0.95" />
            </linearGradient>
          </defs>

          <TurntableBase angle={viewAngle} cy={234} rx={76} ry={10} />

          {/* Hair volume halo */}
          <motion.ellipse
            cx={viewAngle === 'profil' ? 132 : 140}
            cy="146"
            animate={{
              rx: halfW + 10 + hairHaloExtra,
              ry: 68 + hairHaloExtra * 0.65,
              opacity: values.hairVolume === 'court_lisse' ? 0.14 : 0.45,
            }}
            transition={TAPE_SPRING}
            fill={yarnColor}
            fillOpacity="0.16"
            stroke="#C9B5E0"
            strokeWidth="1.1"
            strokeDasharray="4 4"
          />

          {/* Head contour */}
          {viewAngle === 'profil' ? (
            <path
              d="M96 154 C96 196 112 222 142 222 C164 222 178 206 184 186 L190 176 L184 166 L184 154"
              fill="#FCF9F4"
              fillOpacity="0.05"
              stroke="#FCF9F4"
              strokeOpacity="0.24"
              strokeWidth="1.2"
            />
          ) : (
            <motion.path
              animate={{
                d: `M${140 - halfW + 12} 156 C${140 - halfW + 12} 198 112 224 140 224 C168 224 ${
                  140 + halfW - 12
                } 198 ${140 + halfW - 12} 156`,
              }}
              transition={TAPE_SPRING}
              fill="#FCF9F4"
              fillOpacity="0.05"
              stroke="#FCF9F4"
              strokeOpacity="0.24"
              strokeWidth="1.2"
            />
          )}

          {/* Cat-ear beanie body per angle */}
          <motion.path
            animate={{
              d:
                viewAngle === 'face'
                  ? `M${140 - halfW} ${brimY} L${140 - halfW + 3} 68 L112 92 Q140 84 168 92 L${
                      140 + halfW - 3
                    } 68 L${140 + halfW} ${brimY} Z`
                  : viewAngle === 'trois-quarts'
                    ? `M${140 - halfW + 2} ${brimY} L${140 - halfW + 6} 64 L118 90 Q146 84 172 94 L${
                        140 + halfW - 8
                      } 76 L${140 + halfW} ${brimY} Z`
                    : viewAngle === 'profil'
                      ? `M${140 - halfW + 6} ${brimY} C${140 - halfW + 2} 112 108 72 134 66 C164 68 ${
                          140 + halfW - 2
                        } 110 ${140 + halfW} ${brimY} Z`
                      : `M${140 - halfW} ${brimY} L${140 - halfW + 3} 68 L112 92 Q140 86 168 92 L${
                          140 + halfW - 3
                        } 68 L${140 + halfW} ${brimY} Z`,
            }}
            transition={TAPE_SPRING}
            fill={`url(#${gradId})`}
            stroke="#FCF9F4"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Contrast crochet stripes */}
          <path
            d={`M${140 - halfW + 3} ${brimY - 26} Q140 ${brimY - 34} ${140 + halfW - 3} ${brimY - 26}`}
            fill="none"
            stroke="#F4EEF9"
            strokeOpacity="0.6"
            strokeWidth="5.5"
          />
          <path
            d={`M${140 - halfW + 2} ${brimY - 11} Q140 ${brimY - 17} ${140 + halfW - 2} ${brimY - 11}`}
            fill="none"
            stroke={darkYarn}
            strokeOpacity="0.72"
            strokeWidth="3.2"
          />

          {/* Back seam indicator for DOS view */}
          {viewAngle === 'dos' && (
            <line
              x1="140"
              y1="88"
              x2="140"
              y2={brimY}
              stroke="#FCF9F4"
              strokeOpacity="0.45"
              strokeWidth="1.1"
              strokeDasharray="3 3"
            />
          )}

          {/* Head circumference tape guide */}
          <motion.g animate={{ opacity: lineOpacity('head') }} transition={{ duration: 0.2 }}>
            <path
              d={`M${140 - halfW - 8} ${brimY} Q140 ${brimY + 13} ${140 + halfW + 8} ${brimY}`}
              fill="none"
              stroke={lineColor('head')}
              strokeWidth={strokeWidth('head')}
              strokeDasharray="5 3"
            />
            <rect
              x="92"
              y="269"
              width="96"
              height="20"
              rx="4"
              fill={isActive('head') ? '#C9B5E0' : '#2C1D35'}
              stroke="#B8A4CD"
              strokeOpacity={isActive('head') ? 1 : 0.4}
            />
            <text
              x="140"
              y="282.5"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="600"
              fill={isActive('head') ? '#1E1324' : '#FCF9F4'}
            >
              Tour {formatMeasure(values.head, unit)}
            </text>
          </motion.g>

          {/* Height guide */}
          <motion.g animate={{ opacity: lineOpacity('height') }} transition={{ duration: 0.2 }}>
            <motion.line
              x1="228"
              y1="82"
              x2="228"
              animate={{ y2: brimY }}
              transition={TAPE_SPRING}
              stroke={lineColor('height')}
              strokeWidth={strokeWidth('height')}
              strokeDasharray="4 3"
            />
            <rect
              x="212"
              y="46"
              width="60"
              height="20"
              rx="4"
              fill={isActive('height') ? '#C9B5E0' : '#2C1D35'}
              stroke="#B8A4CD"
              strokeOpacity={isActive('height') ? 1 : 0.4}
            />
            <text
              x="242"
              y="59.5"
              textAnchor="middle"
              fontSize="9.2"
              fontWeight="600"
              fill={isActive('height') ? '#1E1324' : '#FCF9F4'}
            >
              {formatMeasure(values.hatHeight, unit)}
            </text>
          </motion.g>

          <text
            x="140"
            y="30"
            textAnchor="middle"
            fontSize="8.5"
            letterSpacing="0.08em"
            fill="#E8DCF5"
          >
            {values.hairVolume === 'court_lisse'
              ? 'BASE CHEVEUX COURTS / LISSES'
              : values.hairVolume === 'tresses_moyennes'
                ? 'AISANCE TRESSES / VANILLES (+2 CM)'
                : 'AISANCE LOCKS / VOLUME (+3,5 CM)'}
          </text>
        </svg>
      </div>
    );
  }

  // ==================== JUPES ====================
  if (category === 'jupes') {
    const waistT = Math.max(0, Math.min(1, (values.waist - 58) / 50));
    const hipsT = Math.max(0, Math.min(1, (values.hips - 82) / 56));
    const ease = easeOffsetPx(fit);
    const waistHalf = 30 + waistT * 18 + ease * 0.5;
    const hipsHalf = 48 + hipsT * 26 + ease;
    const skirtHemY = Math.round(142 + ((values.skirtLength - 30) / 42) * 76);
    const gradId = `skirtYarnGrad-${viewAngle}`;

    const skirtPath = (wH: number, hH: number, skew = 0) =>
      `M${140 - wH + skew * 0.3} 66 L${140 + wH + skew * 0.3} 66 C${140 + hH + skew} 98 ${
        140 + hH + 6 + skew
      } 126 ${140 + hH + 8 + skew} ${skirtHemY} Q${140 + skew * 0.5} ${skirtHemY + 7} ${
        140 - hH - 8 + skew
      } ${skirtHemY} C${140 - hH - 6 + skew} 126 ${140 - hH + skew} 98 ${140 - wH + skew * 0.3} 66 Z`;

    return (
      <div
        className={wrapClass}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <svg
          viewBox="-16 0 312 296"
          className="w-full max-w-[300px] h-auto mx-auto"
          role="img"
          aria-label={`Silhouette interactive jupe au crochet, vue ${viewAngle}`}
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={darkYarn} stopOpacity="0.92" />
              <stop offset="34%" stopColor={baseYarn} stopOpacity="0.92" />
              <stop offset="56%" stopColor={lightYarn} stopOpacity="0.95" />
              <stop offset="100%" stopColor={darkYarn} stopOpacity="0.92" />
            </linearGradient>
          </defs>

          <TurntableBase angle={viewAngle} cy={234} rx={78} ry={10} />

          {/* Ghost comparison outlines */}
          {showComparison && viewAngle !== 'profil' && (
            <g aria-hidden="true">
              <path
                d={skirtPath(waistHalf - ease * 0.5 - 3, hipsHalf - ease - 4, 0)}
                fill="none"
                stroke="#F4D3D9"
                strokeWidth="1.15"
                strokeDasharray="3 3"
              />
              <path
                d={skirtPath(waistHalf - ease * 0.5 + 6, hipsHalf - ease + 8, 0)}
                fill="none"
                stroke="#B8E4C9"
                strokeWidth="1.25"
                strokeDasharray="5 3"
              />
            </g>
          )}

          {/* Skirt silhouette */}
          <motion.path
            animate={{
              d:
                viewAngle === 'profil'
                  ? `M122 66 L158 66 C168 94 176 122 178 ${skirtHemY} L102 ${skirtHemY} C92 126 98 98 122 66 Z`
                  : skirtPath(
                      waistHalf * (viewAngle === 'trois-quarts' ? 0.92 : 1),
                      hipsHalf * (viewAngle === 'trois-quarts' ? 0.9 : 1),
                      viewAngle === 'trois-quarts' ? 5 : 0
                    ),
            }}
            transition={TAPE_SPRING}
            fill={`url(#${gradId})`}
            stroke="#FCF9F4"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />

          {/* Horizontal crochet stripes */}
          {[0.24, 0.44, 0.64, 0.84].map((t, idx) => {
            const y = 66 + (skirtHemY - 66) * t;
            const halfW =
              viewAngle === 'profil'
                ? 22 + t * 18
                : (waistHalf + (hipsHalf - waistHalf) * t) * (viewAngle === 'trois-quarts' ? 0.9 : 1);
            const cx = viewAngle === 'trois-quarts' ? 140 + t * 5 : 140;
            return (
              <line
                key={idx}
                x1={cx - halfW}
                x2={cx + halfW}
                y1={y}
                y2={y}
                stroke={idx % 2 === 0 ? '#F4EEF9' : darkYarn}
                strokeOpacity={idx % 2 === 0 ? 0.42 : 0.42}
                strokeWidth={idx % 2 === 0 ? 3.5 : 2.2}
              />
            );
          })}

          {/* Front drawstring bow or back seam */}
          {viewAngle !== 'dos' && viewAngle !== 'profil' ? (
            <path
              d={`M${viewAngle === 'trois-quarts' ? 146 : 140} 66 C${
                viewAngle === 'trois-quarts' ? 136 : 130
              } 56 ${viewAngle === 'trois-quarts' ? 130 : 124} 68 ${
                viewAngle === 'trois-quarts' ? 146 : 140
              } 69 C${viewAngle === 'trois-quarts' ? 162 : 156} 68 ${
                viewAngle === 'trois-quarts' ? 156 : 150
              } 56 ${viewAngle === 'trois-quarts' ? 146 : 140} 66`}
              fill="none"
              stroke="#F2E9F9"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          ) : viewAngle === 'dos' ? (
            <line
              x1="140"
              y1="66"
              x2="140"
              y2={skirtHemY}
              stroke="#FCF9F4"
              strokeOpacity="0.45"
              strokeWidth="1.1"
              strokeDasharray="3 3"
            />
          ) : null}

          {/* Waist badge */}
          <motion.g animate={{ opacity: lineOpacity('waist') }} transition={{ duration: 0.2 }}>
            <rect
              x="100"
              y="22"
              width="80"
              height="21"
              rx="4"
              fill={isActive('waist') ? '#C9B5E0' : '#2C1D35'}
              stroke="#B8A4CD"
              strokeOpacity={isActive('waist') ? 1 : 0.45}
            />
            <text
              x="140"
              y="35.5"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="600"
              fill={isActive('waist') ? '#1E1324' : '#FCF9F4'}
            >
              Taille {formatMeasure(values.waist, unit)}
            </text>
          </motion.g>

          {/* Hips badge */}
          <motion.g animate={{ opacity: lineOpacity('hips') }} transition={{ duration: 0.2 }}>
            <rect
              x="-12"
              y="108"
              width="66"
              height="21"
              rx="4"
              fill={isActive('hips') ? '#C9B5E0' : '#2C1D35'}
              stroke="#B8A4CD"
              strokeOpacity={isActive('hips') ? 1 : 0.45}
            />
            <text
              x="21"
              y="121.5"
              textAnchor="middle"
              fontSize="9.3"
              fontWeight="600"
              fill={isActive('hips') ? '#1E1324' : '#FCF9F4'}
            >
              {formatMeasure(values.hips, unit)}
            </text>
            <text x="21" y="102" textAnchor="middle" fontSize="7.4" fill="#B8A4CD" letterSpacing="0.06em">
              HANCHES
            </text>
          </motion.g>

          {/* Length badge */}
          <motion.g animate={{ opacity: lineOpacity('length') }} transition={{ duration: 0.2 }}>
            <motion.line
              x1="236"
              y1="66"
              x2="236"
              animate={{ y2: skirtHemY }}
              transition={TAPE_SPRING}
              stroke={lineColor('length')}
              strokeWidth={strokeWidth('length')}
              strokeDasharray="4 3"
            />
            <rect
              x="200"
              y="269"
              width="78"
              height="20"
              rx="4"
              fill={isActive('length') ? '#C9B5E0' : '#2C1D35'}
              stroke="#B8A4CD"
              strokeOpacity={isActive('length') ? 1 : 0.45}
            />
            <text
              x="239"
              y="282.5"
              textAnchor="middle"
              fontSize="9.2"
              fontWeight="600"
              fill={isActive('length') ? '#1E1324' : '#FCF9F4'}
            >
              L. {formatMeasure(values.skirtLength, unit)}
            </text>
          </motion.g>
        </svg>
      </div>
    );
  }

  // ==================== SACS ====================
  const bagScale =
    values.bagFormatCode === 'MINI'
      ? { w: 84, h: 66, depth: 18, label: '22 × 16 cm', strapH: 52 }
      : values.bagFormatCode === 'STUDIO'
        ? { w: 108, h: 84, depth: 24, label: '28 × 21 cm', strapH: 58 }
        : { w: 132, h: 108, depth: 32, label: '36 × 30 cm', strapH: 64 };

  const bagX = viewAngle === 'face' ? Math.round(108 - bagScale.w / 2) : Math.round(140 - bagScale.w / 2);
  const bagY = 216 - bagScale.h;
  const gradId = `bagYarnGrad-${viewAngle}`;

  return (
    <div
      className={wrapClass}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      <svg
        viewBox="0 0 280 278"
        className="w-full max-w-[290px] h-auto mx-auto"
        role="img"
        aria-label={`Comparaison visuelle de la taille des sacs, vue ${viewAngle}`}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={darkYarn} stopOpacity="0.94" />
            <stop offset="45%" stopColor={baseYarn} stopOpacity="0.95" />
            <stop offset="100%" stopColor={lightYarn} stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <TurntableBase angle={viewAngle} cy={224} rx={84} ry={10} />

        {viewAngle === 'profil' ? (
          <g>
            {/* Side strap */}
            <path
              d={`M136 ${bagY} C126 ${bagY - bagScale.strapH} 154 ${bagY - bagScale.strapH} 144 ${bagY}`}
              fill="none"
              stroke="#F2E9F9"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <rect
              x={140 - bagScale.depth}
              y={bagY}
              width={bagScale.depth * 2}
              height={bagScale.h}
              rx="10"
              fill={`url(#${gradId})`}
              stroke="#FCF9F4"
              strokeWidth="1.5"
            />
            <text x="140" y={bagY + bagScale.h / 2 + 4} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#FCF9F4">
              Prof.
            </text>
          </g>
        ) : (
          <g>
            {/* Strap */}
            <path
              d={`M${bagX + 22} ${bagY} C${bagX + 22} ${bagY - bagScale.strapH} ${
                bagX + bagScale.w - 22
              } ${bagY - bagScale.strapH} ${bagX + bagScale.w - 22} ${bagY}`}
              fill="none"
              stroke="#F2E9F9"
              strokeWidth="3.4"
              strokeLinecap="round"
            />

            {/* 3D Side Gusset on 3/4 view */}
            {viewAngle === 'trois-quarts' && (
              <polygon
                points={`${bagX + bagScale.w},${bagY + 4} ${bagX + bagScale.w + bagScale.depth},${
                  bagY + 12
                } ${bagX + bagScale.w + bagScale.depth},${bagY + bagScale.h - 4} ${
                  bagX + bagScale.w
                },${bagY + bagScale.h - 2}`}
                fill={darkYarn}
                stroke="#FCF9F4"
                strokeOpacity="0.7"
                strokeWidth="1.2"
              />
            )}

            <rect
              x={bagX}
              y={bagY}
              width={bagScale.w}
              height={bagScale.h}
              rx="10"
              fill={`url(#${gradId})`}
              stroke="#FCF9F4"
              strokeWidth="1.55"
            />

            {/* Ruffle rim */}
            <line
              x1={bagX + 6}
              x2={bagX + bagScale.w - 6}
              y1={bagY + 10}
              y2={bagY + 10}
              stroke="#FCF9F4"
              strokeOpacity="0.75"
              strokeWidth="3"
              strokeDasharray="6 4"
              strokeLinecap="round"
            />

            <text
              x={bagX + bagScale.w / 2}
              y={bagY + bagScale.h / 2 + 5}
              textAnchor="middle"
              fontSize="10.2"
              fontWeight="600"
              fill="#FCF9F4"
            >
              {bagScale.label}
            </text>
          </g>
        )}

        {/* Scale references visible in Face view */}
        {viewAngle === 'face' && (
          <>
            <g opacity="0.9">
              <rect
                x="176"
                y="142"
                width="48"
                height="74"
                rx="3"
                fill="#FCF9F4"
                fillOpacity="0.06"
                stroke="#C9B5E0"
                strokeDasharray="3 2"
                strokeWidth="1.1"
              />
              <text x="200" y="176" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#E8DCF5">
                A5
              </text>
              <text x="200" y="189" textAnchor="middle" fontSize="7.5" fill="#B8A4CD">
                21 cm
              </text>
            </g>
            <g opacity="0.94">
              <rect
                x="234"
                y="162"
                width="28"
                height="54"
                rx="4"
                fill="#1E1324"
                stroke="#FCF9F4"
                strokeOpacity="0.6"
                strokeWidth="1.1"
              />
              <circle cx="248" cy="209" r="1.5" fill="#B8A4CD" />
              <text x="248" y="191" textAnchor="middle" fontSize="6.8" fill="#D7C7EA">
                15 cm
              </text>
            </g>
          </>
        )}
      </svg>
    </div>
  );
};
