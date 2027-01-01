/**
 * Corbel — composant tiers intégré.
 *
 * Source      : 21st.dev
 * Auteur      : @codeandchill
 * Licence     : NON IDENTIFIÉE
 *
 * Usage autorisé par le propriétaire le 26/12/2026 (décision D-18.1).
 * Le composant est conservé tel quel.
 *
 * CONTRAINTE DE PRÉSERVATION — l'effet visuel du composant est l'objet de la
 * recherche. Toute modification doit le préserver dans son intégralité.
 * Ne jamais le réduire, simplifier ou affaiblir pour une préférence
 * esthétique personnelle.
 *
 * Voir LICENSES.md §3 pour le détail.
 */

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import { ArrowUp } from 'lucide-react';

export const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];
export const BACK: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const formatFcfa = (n: number) =>
  `${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')} FCFA`;

export const formatFcfaCompact = (n: number) => {
  if (n >= 1000) {
    const k = n / 1000;
    return `${k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)}k`;
  }
  return String(Math.round(n));
};

export function Count({
  value,
  format,
  duration = 0.9,
  delay = 0,
  className,
}: {
  value: number;
  format: (n: number) => string;
  duration?: number;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(reduce ? value : 0);
  const text = useTransform(mv, (v) => format(v));

  useEffect(() => {
    if (reduce) {
      mv.set(value);
      return;
    }
    const c = animate(mv, value, { duration, delay, ease: [0.33, 1, 0.68, 1] });
    return () => c.stop();
  }, [value, duration, delay, reduce, mv]);

  return <motion.span className={className}>{text}</motion.span>;
}

export function DeltaBadge({ label, down = false }: { label: string; down?: boolean }) {
  return (
    <span className={`cb-delta ${down ? 'is-down' : ''}`}>
      <ArrowUp size={11} strokeWidth={2.4} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function RiseTitle({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  let idx = 0;
  return (
    <h1
      aria-label={text}
      className="whitespace-nowrap text-[26px] font-semibold leading-[1.08] tracking-[-0.025em] lg:text-[clamp(26px,2.2vw,36px)]"
    >
      {words.map((w, wi) => (
        <span key={`${text}-${wi}`} aria-hidden="true">
          <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.06em] align-top">
            {[...w].map((c, ci) => {
              const d = idx++ * 0.018;
              return (
                <motion.span
                  key={ci}
                  className="inline-block"
                  initial={reduce ? false : { y: '108%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.72, ease: EXPO, delay: d }}
                >
                  {c}
                </motion.span>
              );
            })}
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </h1>
  );
}

function DigitRoll({ digit }: { digit: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="relative inline-block h-[1.3em] w-[0.64em] overflow-hidden">
      <motion.span
        className="flex flex-col leading-[1.3]"
        initial={false}
        animate={{ y: `${-digit * 1.3}em` }}
        transition={reduce ? { duration: 0 } : { duration: 0.5, ease: EXPO }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="block h-[1.3em] text-center">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function Odometer({ value }: { value: number }) {
  const str = String(Math.max(0, Math.round(value)));
  return (
    <span className="inline-flex h-[1.3em] items-center overflow-hidden leading-[1.3]" aria-hidden="true">
      {[...str].map((ch, i) =>
        /\d/.test(ch) ? (
          <DigitRoll key={`${str.length - i}`} digit={Number(ch)} />
        ) : (
          <span key={i}>{ch}</span>
        )
      )}
    </span>
  );
}

export function Segmented<T extends string>({
  items,
  value,
  onChange,
  label,
  small = false,
  counts,
}: {
  items: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  small?: boolean;
  counts?: Partial<Record<T, number>>;
}) {
  const i = Math.max(0, items.findIndex((x) => x.id === value));
  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = (i + (e.key === 'ArrowRight' ? 1 : items.length - 1)) % items.length;
    const next = items[n];
    if (!next) return;
    onChange(next.id);
    const btn = e.currentTarget.querySelectorAll('button')[n];
    btn?.focus();
  };

  return (
    <div
      role="group"
      aria-label={label}
      onKeyDown={onKey}
      className="cb-well relative inline-grid auto-cols-fr grid-flow-col rounded-full p-[3px] max-w-full overflow-x-auto cb-noscroll"
    >
      <span
        className="pointer-events-none absolute inset-y-[3px] left-[3px]"
        style={{ width: `calc((100% - 6px) / ${items.length})` }}
        aria-hidden="true"
      >
        <motion.span
          className="block h-full rounded-full bg-[var(--cb-glass-3)] shadow-[0_2px_8px_rgba(31,21,36,0.1)] [.cb[data-theme=dark]_&]:bg-white/15"
          initial={false}
          animate={{ x: `${i * 100}%` }}
          transition={{ duration: 0.45, ease: EXPO }}
        />
      </span>
      {items.map((it) => {
        const on = it.id === value;
        const n = counts?.[it.id];
        return (
          <button
            key={it.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(it.id)}
            className={`relative z-[1] inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-semibold transition-colors ${
              small ? 'h-7 px-3 text-xs' : 'h-8 px-3.5 text-[12.5px]'
            } ${on ? 'text-[var(--cb-text)]' : 'cb-muted hover:text-[var(--cb-text)]'}`}
          >
            {it.label}
            {n !== undefined && (
              <span
                className={`min-w-5 rounded-full px-1.5 text-center text-[11px] font-semibold leading-[18px] transition-colors ${
                  on
                    ? 'bg-[var(--cb-primary-soft)] text-[var(--cb-primary-ink)]'
                    : 'cb-well cb-faint'
                }`}
              >
                {n}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export interface PillItem<T extends string> {
  id: T;
  label: string;
  count?: number;
  attrs?: ButtonHTMLAttributes<HTMLButtonElement>;
}

export function PillTabs<T extends string>({
  items,
  value,
  onSelect,
  label,
  variant = 'ink',
}: {
  items: PillItem<T>[];
  value: T | null;
  onSelect: (v: T) => void;
  label: string;
  variant?: 'ink' | 'glass';
}) {
  const track = useRef<HTMLDivElement>(null);
  const l = useMotionValue(0);
  const r = useMotionValue(0);
  const t = useMotionValue(0);
  const b = useMotionValue(0);
  const op = useMotionValue(0);
  const clip = useTransform([l, r, t, b], ([a, c, d, e]) => `inset(${d}px ${c}px ${e}px ${a}px round 999px)`);
  const prev = useRef<[number, number] | null>(null);
  const reduce = useReducedMotion();

  const place = useCallback(
    (animated: boolean) => {
      const box = track.current;
      if (!box) return;
      const el = value ? box.querySelector<HTMLElement>(`[data-tab="${value}"]`) : null;
      if (!el || !el.offsetWidth) {
        animate(op, 0, { duration: 0.2 });
        prev.current = null;
        return;
      }
      const W = box.scrollWidth;
      const H = box.offsetHeight;
      const L0 = el.offsetLeft;
      const R0 = W - (el.offsetLeft + el.offsetWidth);
      t.set(el.offsetTop);
      b.set(H - (el.offsetTop + el.offsetHeight));
      const p = prev.current;
      prev.current = [L0, R0];
      if (!animated || reduce || !p) {
        l.set(L0);
        r.set(R0);
        animate(op, 1, { duration: p || !animated ? 0 : 0.2 });
        return;
      }
      animate(op, 1, { duration: 0.2 });
      const right = L0 > p[0];
      animate(l, L0, { duration: right ? 0.5 : 0.32, ease: right ? IN_OUT : BACK });
      animate(r, R0, { duration: right ? 0.32 : 0.5, ease: right ? BACK : IN_OUT });
    },
    [value, reduce, l, r, t, b, op]
  );

  useLayoutEffect(() => {
    place(true);
  }, [place]);

  useEffect(() => {
    const box = track.current;
    if (!box) return;
    const ro = new ResizeObserver(() => place(false));
    ro.observe(box);
    return () => ro.disconnect();
  }, [place]);

  const ink = variant === 'ink';
  const row = (copy: boolean) =>
    items.map((it) => {
      const on = it.id === value;
      const inner = (
        <>
          {it.label}
          {it.count !== undefined && it.count > 0 ? (
            <span
              className={`min-w-5 rounded-full px-1.5 text-center text-[11px] font-bold leading-4 ${
                copy
                  ? ink
                    ? 'bg-white/22 [.cb[data-theme=dark]_&]:bg-black/20'
                    : 'cb-well'
                  : 'cb-well'
              }`}
            >
              {it.count}
            </span>
          ) : null}
        </>
      );
      const cls = `inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-semibold ${
        ink ? 'px-4 py-2.5 text-[13.5px]' : 'px-3.5 py-2 text-[13px]'
      }`;
      return copy ? (
        <span key={it.id} className={cls}>
          {inner}
        </span>
      ) : (
        <button
          key={it.id}
          type="button"
          data-tab={it.id}
          aria-current={on ? 'page' : undefined}
          {...it.attrs}
          onClick={() => onSelect(it.id)}
          className={`${cls} relative z-[1] transition-colors ${
            ink
              ? on
                ? ''
                : 'hover:bg-[var(--cb-well)]'
              : on
                ? ''
                : 'cb-muted hover:text-[var(--cb-text)]'
          }`}
        >
          {inner}
        </button>
      );
    });

  return (
    <nav
      aria-label={label}
      className="cb-noscroll min-w-0 max-w-full overflow-x-auto rounded-full bg-[var(--cb-glass)] shadow-[inset_0_0_0_1px_var(--cb-rim),var(--cb-shadow)]"
    >
      <div ref={track} className="relative flex w-max gap-0.5 p-1">
        {row(false)}
        <motion.span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[2] flex gap-0.5 p-1 ${
            ink
              ? 'bg-[var(--cb-pill)] text-[var(--cb-on-pill)]'
              : 'bg-[var(--cb-glass-3)] [.cb[data-theme=dark]_&]:bg-white/15'
          }`}
          style={{ clipPath: clip, opacity: op }}
        >
          {row(true)}
        </motion.span>
      </div>
    </nav>
  );
}

/* ── Small tile micro-visuals ───────────────────────────────────────────── */
export function MiniBars({ values }: { values: number[] }) {
  const max = Math.max(1, ...values);
  return (
    <div className="flex h-8 items-end gap-1" aria-hidden="true">
      {values.map((v, i) => (
        <motion.span
          key={i}
          className="flex-1 rounded-full bg-[var(--cb-c1)]"
          style={{ opacity: 0.25 + (i / Math.max(1, values.length - 1)) * 0.75 }}
          initial={{ height: '14%' }}
          animate={{ height: `${Math.max(16, (v / max) * 100)}%` }}
          transition={{ duration: 0.65, ease: EXPO, delay: i * 0.04 }}
        />
      ))}
    </div>
  );
}

export function Spark({ values }: { values: number[] }) {
  const max = Math.max(1, ...values);
  const min = Math.min(0, ...values);
  const span = Math.max(1, max - min);
  const pts = values
    .map((v, i) => {
      const x = (i / Math.max(1, values.length - 1)) * 100;
      const y = 30 - ((v - min) / span) * 24;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  return (
    <svg viewBox="0 0 100 34" className="h-8 w-full overflow-visible" aria-hidden="true">
      <polyline
        fill="none"
        stroke="var(--cb-c1)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
      />
    </svg>
  );
}

export function MiniRing({ ratio }: { ratio: number }) {
  const clamped = Math.max(0, Math.min(1, ratio));
  const r = 13;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-2.5" aria-hidden="true">
      <svg viewBox="0 0 34 34" className="h-9 w-9 -rotate-90">
        <circle cx="17" cy="17" r={r} fill="none" stroke="var(--cb-c2)" strokeWidth="4" />
        <motion.circle
          cx="17"
          cy="17"
          r={r}
          fill="none"
          stroke="var(--cb-c1)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - clamped) }}
          transition={{ duration: 0.9, ease: EXPO }}
        />
      </svg>
      <span className="text-xs font-semibold cb-muted">{Math.round(clamped * 100)}% soldé</span>
    </div>
  );
}

export function Equaliser({ bars }: { bars: number[] }) {
  return (
    <div className="flex h-8 items-end gap-[3px]" aria-hidden="true">
      {bars.map((v, i) => (
        <motion.span
          key={i}
          className="flex-1 rounded-[3px] bg-[var(--cb-c1)]"
          style={{ opacity: v > 0.6 ? 0.95 : 0.4 }}
          initial={{ height: '18%' }}
          animate={{ height: `${Math.max(18, Math.min(100, v * 100))}%` }}
          transition={{ duration: 0.65, ease: EXPO, delay: i * 0.03 }}
        />
      ))}
    </div>
  );
}

/* ── Ocean Gauge Card ───────────────────────────────────────────────────── */
export function Gauge({ score }: { score: number }) {
  const clamped = Math.max(0, Math.min(100, score));
  const r = 58;
  const startAngle = Math.PI * 0.85;
  const sweep = Math.PI * 1.3;
  const arcLen = r * sweep;

  const cx = 80;
  const cy = 76;
  const polar = (a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
  const [sx, sy] = polar(startAngle);
  const [ex, ey] = polar(startAngle + sweep);
  const d = `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${r} ${r} 0 1 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`;

  return (
    <div className="relative mx-auto w-[176px]">
      <svg viewBox="0 0 160 120" className="w-full" aria-hidden="true">
        <path
          d={d}
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <motion.path
          d={d}
          fill="none"
          stroke="var(--cb-oc-1)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={arcLen}
          initial={{ strokeDashoffset: arcLen }}
          animate={{ strokeDashoffset: arcLen * (1 - clamped / 100) }}
          transition={{ duration: 1.05, ease: EXPO }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-5">
        <span className="text-[36px] font-semibold leading-none tracking-[-0.03em]">
          <Count value={clamped} format={(n) => `${Math.round(n)}`} />
        </span>
        <span className="mt-1 text-[11px] font-medium opacity-75">sur 100</span>
      </div>
    </div>
  );
}

/* ── Revenue Bar Chart with Gliding Lens & Avg Line ─────────────────────── */
export interface RevenueBarDatum {
  label: string;
  agreed: number;
  collected: number;
  count: number;
}

export function RevenueChart({ data }: { data: RevenueBarDatum[] }) {
  const [activeIdx, setActiveIdx] = useState<number>(() => {
    const lastWithValue = [...data].reverse().findIndex((d) => d.agreed > 0 || d.collected > 0);
    return lastWithValue >= 0 ? data.length - 1 - lastWithValue : data.length - 1;
  });

  const maxVal = useMemo(() => {
    const raw = Math.max(10000, ...data.map((d) => Math.max(d.agreed, d.collected)));
    return Math.ceil(raw / 5000) * 5000;
  }, [data]);

  const avg = useMemo(() => {
    const sum = data.reduce((s, d) => s + d.agreed, 0);
    return sum / Math.max(1, data.length);
  }, [data]);

  const active = data[activeIdx] ?? data[0];
  const avgPct = Math.min(96, (avg / maxVal) * 100);

  return (
    <div className="flex flex-col gap-4">
      <div className="relative h-[220px] pt-6">
        {/* Horizontal reference lines */}
        {[0, 0.5, 1].map((t) => (
          <div
            key={t}
            className="pointer-events-none absolute inset-x-0 border-t border-dashed border-[var(--cb-line)]"
            style={{ bottom: `${t * 172 + 28}px` }}
          >
            <span className="absolute -top-4 left-0 text-[10px] font-medium cb-faint">
              {formatFcfaCompact(maxVal * t)}
            </span>
          </div>
        ))}

        {/* Average line */}
        {avg > 0 && (
          <div
            className="pointer-events-none absolute inset-x-8 border-t border-dotted border-[var(--cb-primary)]/60 z-[1]"
            style={{ bottom: `${(avgPct / 100) * 172 + 28}px` }}
          >
            <span className="absolute -top-3.5 right-0 rounded-full bg-[var(--cb-primary-soft)] px-1.5 py-0.5 text-[9.5px] font-bold text-[var(--cb-primary-ink)]">
              moy. {formatFcfaCompact(avg)}
            </span>
          </div>
        )}

        {/* Bars */}
        <div
          className="relative z-[2] grid h-full gap-2 pl-9 items-end pb-7"
          style={{ gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))` }}
        >
          {data.map((d, idx) => {
            const isSel = idx === activeIdx;
            const hPct = d.agreed > 0 ? Math.max(8, (d.agreed / maxVal) * 100) : 4;
            const cPct = d.collected > 0 ? Math.max(6, (d.collected / maxVal) * 100) : 0;
            return (
              <button
                key={d.label}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                aria-label={`${d.label}: ${formatFcfa(d.agreed)} convenu, ${formatFcfa(d.collected)} encaissé`}
                className="group relative flex h-[172px] flex-col items-center justify-end focus:outline-none"
              >
                <div className="relative flex w-full max-w-[34px] h-full items-end justify-center">
                  {/* Agreed hatched bar */}
                  <motion.span
                    className={`relative block w-full rounded-t-[10px] rounded-b-[4px] transition-colors ${
                      isSel ? 'cb-lens' : 'cb-hatch border border-[var(--cb-line)]'
                    }`}
                    initial={{ height: '6%' }}
                    animate={{ height: `${hPct}%` }}
                    transition={{ duration: 0.65, ease: EXPO, delay: idx * 0.03 }}
                  />
                  {/* Collected overlay indicator */}
                  {cPct > 0 && !isSel && (
                    <motion.span
                      className="pointer-events-none absolute bottom-0 inset-x-0 rounded-t-[8px] rounded-b-[4px] bg-[var(--cb-primary)]/28"
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.min(hPct, cPct)}%` }}
                      transition={{ duration: 0.7, ease: EXPO }}
                    />
                  )}
                </div>
                <span
                  className={`absolute -bottom-6 text-[11px] font-semibold transition-colors ${
                    isSel ? 'text-[var(--cb-text)]' : 'cb-faint'
                  }`}
                >
                  {d.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected month summary pill */}
      {active && (
        <div className="cb-tip flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-xs">
          <span className="font-semibold">
            {active.label} · {active.count} demande{active.count > 1 ? 's' : ''}
          </span>
          <div className="flex flex-wrap items-center gap-4 tabular-nums">
            <span>
              Convenu : <b>{formatFcfa(active.agreed)}</b>
            </span>
            <span>
              Encaissé : <b>{formatFcfa(active.collected)}</b>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Heatmap ────────────────────────────────────────────────────────────── */
const HEAT_DAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const HEAT_SLOTS = ['Matin', 'Midi', 'Après-midi', 'Soir'];

export function Heatmap({ matrix }: { matrix: number[][] }) {
  const max = Math.max(1, ...matrix.flat());
  const level = (v: number) => {
    if (v <= 0) return 0;
    const r = v / max;
    if (r < 0.28) return 1;
    if (r < 0.55) return 2;
    if (r < 0.8) return 3;
    return 4;
  };

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-[64px_repeat(7,minmax(0,1fr))] gap-1.5 text-[10.5px] font-semibold cb-faint">
        <span />
        {HEAT_DAYS.map((d) => (
          <span key={d} className="text-center">
            {d}
          </span>
        ))}
      </div>
      {HEAT_SLOTS.map((slot, r) => (
        <div key={slot} className="grid grid-cols-[64px_repeat(7,minmax(0,1fr))] gap-1.5 items-center">
          <span className="text-[11px] font-medium cb-muted truncate">{slot}</span>
          {HEAT_DAYS.map((day, c) => {
            const v = matrix[r]?.[c] ?? 0;
            const lvl = level(v);
            return (
              <span
                key={`${slot}-${day}`}
                title={`${day} · ${slot} : ${v} activité${v > 1 ? 's' : ''}`}
                className="block h-7 rounded-[7px] transition-transform hover:scale-105"
                style={{ background: `var(--cb-heat-${lvl})` } as CSSProperties}
              />
            );
          })}
        </div>
      ))}
      <div className="flex items-center justify-end gap-1.5 pt-1 text-[10.5px] cb-faint">
        <span>Calme</span>
        {[0, 1, 2, 3, 4].map((lv) => (
          <span
            key={lv}
            className="h-2.5 w-2.5 rounded-[3px]"
            style={{ background: `var(--cb-heat-${lv})` }}
          />
        ))}
        <span>Intense</span>
      </div>
    </div>
  );
}

/* ── Donut Chart ────────────────────────────────────────────────────────── */
export interface DonutPart {
  label: string;
  value: number;
  color: string;
}

export function Donut({
  parts,
  totalLabel,
  totalValue,
}: {
  parts: DonutPart[];
  totalLabel: string;
  totalValue: number;
}) {
  const sum = Math.max(1, parts.reduce((s, p) => s + p.value, 0));
  const r = 42;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-5">
      <div className="relative h-[116px] w-[116px] shrink-0">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r={r} fill="none" stroke="var(--cb-well)" strokeWidth="11" />
          {parts.map((p) => {
            const len = (p.value / sum) * circ;
            const dashOffset = -offset;
            offset += len;
            return (
              <motion.circle
                key={p.label}
                cx="50"
                cy="50"
                r={r}
                fill="none"
                stroke={p.color}
                strokeWidth="11"
                strokeDasharray={`${Math.max(0, len - 2)} ${circ}`}
                strokeDashoffset={dashOffset}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, ease: EXPO }}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold leading-none tabular-nums">{totalValue}</span>
          <span className="mt-1 text-[10px] cb-faint">{totalLabel}</span>
        </div>
      </div>

      <ul className="w-full space-y-2 text-[12.5px]">
        {parts.map((p) => {
          const share = Math.round((p.value / sum) * 100);
          return (
            <li key={p.label} className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 min-w-0">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: p.color }}
                  aria-hidden="true"
                />
                <span className="truncate cb-muted">{p.label}</span>
              </span>
              <span className="shrink-0 font-semibold tabular-nums">
                {p.value} <span className="cb-faint font-normal">({share}%)</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
