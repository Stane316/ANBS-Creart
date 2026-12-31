import React, { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

interface SplitHeadingProps {
  text: string;
  emphasis?: string;
  className?: string;
  emphasisClassName?: string;
  as?: 'h1' | 'h2' | 'p';
  delayBase?: number;
}

/**
 * Masked word-by-word headline entrance inspired by React Bits SplitText,
 * implemented natively with Motion for React and respects prefers-reduced-motion.
 */
export const SplitHeading: React.FC<SplitHeadingProps> = ({
  text,
  emphasis,
  className = '',
  emphasisClassName = 'italic text-plum font-medium',
  as = 'h1',
  delayBase = 0,
}) => {
  const prefersReduced = useReducedMotion();
  const words = text.trim().split(/\s+/);
  const emphasisWords = emphasis ? emphasis.trim().split(/\s+/) : [];
  const Tag = as;

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {text}
        {emphasis ? (
          <>
            {' '}
            <em className={emphasisClassName}>{emphasis}</em>
          </>
        ) : null}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <span
          key={`w-${idx}`}
          className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.06em] pr-[0.06em] mr-[0.2em]"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '108%', opacity: 0.01 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.72,
              delay: delayBase + idx * 0.055,
              ease: EDITORIAL_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
      {emphasisWords.length > 0 && (
        <span className="inline-block sm:inline">
          {emphasisWords.map((word, idx) => (
            <span
              key={`e-${idx}`}
              className="inline-block overflow-hidden align-bottom pb-[0.2em] -mb-[0.1em] pr-[0.12em] mr-[0.18em]"
            >
              <motion.em
                className={`inline-block will-change-transform ${emphasisClassName}`}
                initial={{ y: '108%', opacity: 0.01 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.76,
                  delay: delayBase + (words.length + idx) * 0.06,
                  ease: EDITORIAL_EASE,
                }}
              >
                {word}
              </motion.em>
            </span>
          ))}
        </span>
      )}
    </Tag>
  );
};

interface ScrubWordProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  highlight?: boolean;
}

const ScrubWord: React.FC<ScrubWordProps> = ({ word, index, total, progress, highlight }) => {
  const start = index / total;
  const end = Math.min(1, start + 1.4 / total);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  const y = useTransform(progress, [start, end], [6, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className={`inline-block mr-[0.27em] will-change-[opacity,transform] ${
        highlight ? 'italic text-plum font-medium' : ''
      }`}
    >
      {word}
    </motion.span>
  );
};

interface ScrollScrubTextProps {
  words: { text: string; highlight?: boolean }[];
  className?: string;
}

/**
 * Scroll-linked editorial manifesto inspired by React Bits ScrollReveal scrub mode.
 * Each word illuminates progressively as the user scrolls through the section.
 */
export const ScrollScrubText: React.FC<ScrollScrubTextProps> = ({ words, className = '' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 45%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) {
    return (
      <div className={className}>
        {words.map((w, idx) => (
          <span
            key={idx}
            className={`inline-block mr-[0.27em] ${w.highlight ? 'italic text-plum font-medium' : ''}`}
          >
            {w.text}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={className}>
      {words.map((w, idx) => (
        <ScrubWord
          key={`${w.text}-${idx}`}
          word={w.text}
          index={idx}
          total={words.length}
          progress={smoothProgress}
          highlight={w.highlight}
        />
      ))}
    </div>
  );
};

interface ParallaxFrameProps {
  children: React.ReactNode;
  offsetPx?: number;
  className?: string;
}

/**
 * Subtle multi-layer scroll parallax container using GPU transform only.
 * Clips inside its own frame so grid borders stay aligned while photography drifts.
 */
export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({
  children,
  offsetPx = 24,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offsetPx, offsetPx]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y, scale: 1.08 }} className="w-full h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};

interface ParallaxBackdropProps {
  children: React.ReactNode;
  offsetPx?: number;
  className?: string;
}

/**
 * Inner-image parallax layer placed inside an overflow-hidden button/card.
 * Keeps card borders, scrims, and captions pinned while drifting the image inside.
 */
export const ParallaxBackdrop: React.FC<ParallaxBackdropProps> = ({
  children,
  offsetPx = 18,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offsetPx, offsetPx]);

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div
        style={prefersReduced ? undefined : { y, scale: 1.12 }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

interface SpotlightSurfaceProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

/**
 * Subtle pointer-tracking radial light sheen inspired by React Bits SpotlightCard.
 */
export const SpotlightSurface: React.FC<SpotlightSurfaceProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(184, 164, 205, 0.16)',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos(null)}
      className={`relative overflow-hidden ${className}`}
    >
      {pos && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 68%)`,
          }}
        />
      )}
      {children}
    </div>
  );
};

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  type?: 'button' | 'submit';
}

/**
 * Subtle tactile magnetic CTA button for primary desktop interactions.
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  onClick,
  className = '',
  ariaLabel,
  type = 'button',
}) => {
  const ref = useRef<HTMLButtonElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const relY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setOffset({ x: relX * 5, y: relY * 4 });
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={prefersReduced ? undefined : { x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 22, mass: 0.4 }}
      className={className}
    >
      {children}
    </motion.button>
  );
};
