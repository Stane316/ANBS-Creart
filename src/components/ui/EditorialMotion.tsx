import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Lightweight IntersectionObserver reveal wrapper using compositor-only transform/opacity.
 * Automatically stays immediately visible if prefers-reduced-motion is active.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delayMs = 0,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
};

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-50 pointer-events-none"
    >
      <motion.div
        className="h-full bg-gradient-to-r from-plum via-lavender to-plum origin-left will-change-transform"
        style={{ scaleX }}
      />
    </div>
  );
};

interface AtelierMarqueeProps {
  items: string[];
}

export const AtelierMarquee: React.FC<AtelierMarqueeProps> = ({ items }) => {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div
      aria-hidden="true"
      className="marquee-wrap overflow-hidden border-y border-plum/15 bg-plum-deep text-parchment/90 py-3.5 select-none"
    >
      <div className="animate-marquee flex items-center gap-10 pr-10">
        {repeated.map((text, idx) => (
          <span key={idx} className="inline-flex items-center gap-10 whitespace-nowrap shrink-0">
            <span className="font-display italic text-lg sm:text-xl tracking-wide text-parchment">
              {text}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-lavender-light/70 inline-block" />
          </span>
        ))}
      </div>
    </div>
  );
};
