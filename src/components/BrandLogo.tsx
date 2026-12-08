import { SITE_CONFIG } from '../config/siteConfig';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  withGlow?: boolean;
}

/**
 * Single replaceable BrandLogo component:
 * Five-petal cherry blossom SVG monogram crowned with champagne-gold filigree,
 * paired with Cormorant Garamond wordmark and wide-spaced tagline.
 */
export function BrandLogo({ variant = 'light', compact = false, withGlow = false }: BrandLogoProps) {
  const titleColor = variant === 'dark' ? 'text-[#FFF9F5]' : 'text-[#2C3B33]';
  const taglineColor = variant === 'dark' ? 'text-[#F3B6C8]' : 'text-[#C2456E]';
  const petalFill = variant === 'dark' ? 'rgba(251, 228, 234, 0.16)' : 'rgba(243, 182, 200, 0.35)';
  const petalStroke = variant === 'dark' ? '#F3B6C8' : '#C2456E';

  return (
    <div className="inline-flex items-center gap-3 shrink-0 select-none relative">
      {withGlow && (
        <span
          aria-hidden="true"
          className="absolute -inset-3 rounded-full bg-[#F3B6C8]/25 blur-xl pointer-events-none"
        />
      )}
      <svg
        width={compact ? 34 : 44}
        height={compact ? 34 : 44}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 relative"
        aria-hidden="true"
      >
        {/* Fine gold crown arc */}
        <path
          d="M16 15C21 9.5 27 7 32 7C37 7 43 9.5 48 15"
          stroke="#C9A24B"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="7" r="1.6" fill="#C9A24B" />
        <circle cx="22.5" cy="10" r="1.1" fill="#C9A24B" />
        <circle cx="41.5" cy="10" r="1.1" fill="#C9A24B" />

        {/* Five sakura petals rotated cleanly around center (32, 35) */}
        {[0, 72, 144, 216, 288].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 32 35)`}>
            <path
              d="M32 35C27 29 25 21 28.5 16.5C30 14.7 31.3 15.8 32 18C32.7 15.8 34 14.7 35.5 16.5C39 21 37 29 32 35Z"
              fill={petalFill}
              stroke={petalStroke}
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
          </g>
        ))}

        {/* Champagne gold delicate stamen center */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <line
            key={angle}
            x1="32"
            y1="35"
            x2={32 + Math.cos((angle * Math.PI) / 180) * 6.5}
            y2={35 + Math.sin((angle * Math.PI) / 180) * 6.5}
            stroke="#C9A24B"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        ))}
        <circle cx="32" cy="35" r="2.3" fill="#C9A24B" />
      </svg>

      <div className="flex flex-col leading-none relative">
        <span
          className={`font-serif-display font-medium tracking-tight whitespace-nowrap ${titleColor} ${
            compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-[1.75rem]'
          }`}
        >
          Pink Blossom
        </span>
        <span
          className={`text-[9px] sm:text-[10px] tracking-[0.28em] uppercase font-medium whitespace-nowrap mt-0.5 ${taglineColor}`}
        >
          {SITE_CONFIG.tagline}
        </span>
      </div>
    </div>
  );
}
