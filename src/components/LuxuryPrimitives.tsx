import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Flower2 } from 'lucide-react';

/**
 * Resilient luxury image wrapper:
 * - Lazy loading with blur-up transition
 * - referrerPolicy="no-referrer"
 * - Styled CSS/SVG floral fallback container if any asset fails
 */
interface BlossomImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  cursorLabel?: string;
}

export function BlossomImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  cursorLabel,
}: BlossomImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#FBE4EA]/45 ${className}`}
      data-cursor={cursorLabel}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-[filter,transform,opacity] duration-700 ease-out ${
            loaded ? 'blur-0 scale-100 opacity-100' : 'blur-md scale-105 opacity-75'
          } ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FFF9F5] via-[#FBE4EA] to-[#F3B6C8]/40">
          <Flower2 className="w-7 h-7 text-[#C2456E]/70 mb-2" strokeWidth={1.3} />
          <p className="font-serif-display italic text-base text-[#2C3B33]/80 max-w-xs">{alt}</p>
        </div>
      )}
    </div>
  );
}

/**
 * Custom soft circular cursor for desktop non-touch viewports:
 * - Expands into a "View" label over [data-cursor="view"] media
 * - Subtly scales when hovering interactive buttons/links
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorState, setCursorState] = useState<'default' | 'view' | 'button'>('default');
  const [visible, setVisible] = useState(false);
  const posRef = useRef({ x: -100, y: -100, targetX: -100, targetY: -100 });
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    if (isTouch) return;
    setEnabled(true);

    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      setVisible(true);
      posRef.current.targetX = e.clientX;
      posRef.current.targetY = e.clientY;

      const target = e.target as HTMLElement | null;
      if (!target) return;
      const viewTarget = target.closest('[data-cursor="view"]');
      if (viewTarget) {
        setCursorState('view');
        return;
      }
      const btnTarget = target.closest('a, button, [role="button"]');
      if (btnTarget) {
        setCursorState('button');
        return;
      }
      setCursorState('default');
    };

    const handleLeave = () => setVisible(false);

    const loop = () => {
      const p = posRef.current;
      p.x += (p.targetX - p.x) * 0.2;
      p.y += (p.targetY - p.y) * 0.2;
      if (elRef.current) {
        elRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  if (!enabled || !visible) return null;

  return (
    <div
      ref={elRef}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[90] transition-[width,height,background-color,border-color] duration-200 ease-out flex items-center justify-center rounded-full"
      style={{
        width: cursorState === 'view' ? 68 : cursorState === 'button' ? 40 : 20,
        height: cursorState === 'view' ? 68 : cursorState === 'button' ? 40 : 20,
        backgroundColor:
          cursorState === 'view'
            ? 'rgba(194, 69, 110, 0.92)'
            : cursorState === 'button'
              ? 'rgba(243, 182, 200, 0.28)'
              : 'rgba(194, 69, 110, 0.14)',
        border:
          cursorState === 'view'
            ? '1px solid rgba(255, 249, 245, 0.45)'
            : '1px solid rgba(194, 69, 110, 0.45)',
      }}
    >
      {cursorState === 'view' && (
        <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#FFF9F5]">
          View
        </span>
      )}
    </div>
  );
}

/**
 * Magnetic interactive button / anchor with blush-to-rose fill wipe hover
 */
interface MagneticCtaProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  variant?: 'primary' | 'secondary' | 'outlineLight' | 'gold';
  className?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  target,
  rel,
  type = 'button',
  ariaLabel,
}: MagneticCtaProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * 0.14, y: dy * 0.18 });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2456E]';

  const variantStyles = {
    primary: 'bg-[#C2456E] text-[#FFF9F5] border border-[#C2456E] hover:text-[#FFF9F5]',
    secondary:
      'bg-[#FBE4EA] text-[#2C3B33] border border-[#F3B6C8] hover:text-[#FFF9F5] hover:border-[#C2456E]',
    outlineLight:
      'bg-[#FFF9F5]/12 text-[#FFF9F5] border border-[#FFF9F5]/55 backdrop-blur-sm hover:border-[#C2456E]',
    gold: 'bg-transparent text-[#2C3B33] border border-[#C9A24B] hover:text-[#FFF9F5] hover:border-[#C2456E]',
  }[variant];

  const wipeBg =
    variant === 'primary' ? 'bg-[#A6355A]' : 'bg-[#C2456E]';

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-full ${wipeBg}`}
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {href ? (
        <a
          href={href}
          onClick={onClick}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {innerContent}
        </button>
      )}
    </div>
  );
}

/**
 * Subtle 3D perspective card tilt for desktop
 */
export function TiltCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent) => {
    if (prefersReduced || !cardRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.5 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      className={className}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {children}
    </div>
  );
}

/**
 * Ambient drifting sakura petals & warm bokeh sparkles in Hero
 */
const PETAL_CONFIG = [
  { left: '8%', delay: 0, duration: 13, size: 13, drift: 48 },
  { left: '21%', delay: 2.5, duration: 15, size: 10, drift: -36 },
  { left: '37%', delay: 1.1, duration: 14, size: 15, drift: 62 },
  { left: '54%', delay: 4.2, duration: 16, size: 11, drift: -44 },
  { left: '68%', delay: 0.7, duration: 13.5, size: 14, drift: 38 },
  { left: '83%', delay: 3.1, duration: 15.5, size: 12, drift: -52 },
  { left: '92%', delay: 5.0, duration: 14.5, size: 10, drift: -28 },
];

const BOKEH_CONFIG = [
  { left: '15%', top: '24%', size: 6, delay: 0 },
  { left: '28%', top: '62%', size: 4, delay: 1.4 },
  { left: '46%', top: '18%', size: 5, delay: 0.8 },
  { left: '62%', top: '70%', size: 7, delay: 2.1 },
  { left: '78%', top: '30%', size: 5, delay: 1.1 },
  { left: '88%', top: '56%', size: 4, delay: 2.6 },
];

export function DriftingPetals() {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10" aria-hidden="true">
      {PETAL_CONFIG.map((petal, idx) => (
        <motion.div
          key={idx}
          initial={{ y: -40, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ['0vh', '105vh'],
            x: [0, petal.drift, petal.drift * 0.4],
            opacity: [0, 0.78, 0.72, 0],
            rotate: [0, 140, 310],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ left: petal.left }}
          className="absolute top-0"
        >
          <svg
            width={petal.size}
            height={petal.size * 1.25}
            viewBox="0 0 20 26"
            fill="none"
          >
            <path
              d="M10 1C15 6 19 13 15 20C12.5 24 11 23 10 21C9 23 7.5 24 5 20C1 13 5 6 10 1Z"
              fill="#FBE4EA"
              fillOpacity="0.82"
            />
          </svg>
        </motion.div>
      ))}

      {BOKEH_CONFIG.map((dot, idx) => (
        <motion.span
          key={`bokeh-${idx}`}
          style={{ left: dot.left, top: dot.top, width: dot.size, height: dot.size }}
          className="absolute rounded-full bg-[#FFE8B3]/70 blur-[1px]"
          animate={{ opacity: [0.15, 0.75, 0.15], scale: [0.9, 1.35, 0.9] }}
          transition={{
            duration: 4.5,
            delay: dot.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/**
 * Scroll-driven self-drawing cherry blossom branch SVG line-art
 */
export function BotanicalBranchLine({
  className = '',
  strokeColor = '#C9A24B',
}: {
  className?: string;
  strokeColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className={`pointer-events-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 320 96" fill="none" className="w-full h-auto">
        <motion.path
          d="M6 76C64 68 118 32 184 44C236 53 276 28 312 18"
          stroke={strokeColor}
          strokeWidth="1.1"
          strokeLinecap="round"
          style={prefersReduced ? undefined : { pathLength }}
        />
        <motion.path
          d="M112 49C132 34 150 22 174 17"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeLinecap="round"
          style={prefersReduced ? undefined : { pathLength }}
        />
        <motion.path
          d="M208 44C228 56 244 66 268 70"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeLinecap="round"
          style={prefersReduced ? undefined : { pathLength }}
        />
        {/* Delicate blossom accents */}
        <circle cx="176" cy="17" r="3.5" fill="#F3B6C8" fillOpacity="0.8" />
        <circle cx="269" cy="70" r="3" fill="#FBE4EA" fillOpacity="0.9" stroke={strokeColor} strokeWidth="0.7" />
        <circle cx="312" cy="18" r="4" fill="#F3B6C8" fillOpacity="0.85" />
      </svg>
    </div>
  );
}
