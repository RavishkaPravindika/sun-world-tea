import React, { useId } from 'react';

interface BrandMarkProps {
  size?: number;
  className?: string;
}

/**
 * Official Sun World Tea circular emblem:
 * Sunlit Sri Lankan sky, rising golden sun with fiery rays, lush green tea hills,
 * fresh tea sprout, and burnished metallic gold outer ring.
 * Uses React `useId()` to prevent SVG filter/clipPath/gradient ID collisions across instances.
 */
export const BrandEmblem: React.FC<BrandMarkProps> = ({ size = 44, className }) => {
  const uid = useId().replace(/:/g, '');
  const shadowId = `swt-shadow-${uid}`;
  const cloudId = `swt-cloud-${uid}`;
  const clipId = `swt-clip-${uid}`;
  const skyId = `swt-sky-${uid}`;
  const rayId = `swt-ray-${uid}`;
  const sunId = `swt-sun-${uid}`;
  const greenLId = `swt-greenL-${uid}`;
  const greenRId = `swt-greenR-${uid}`;
  const goldId = `swt-gold-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="194 30 212 212"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Sun World Tea Emblem"
      style={{ flexShrink: 0 }}
    >
      <defs>
        <filter id={shadowId} x="-15%" y="-15%" width="140%" height="140%">
          <feDropShadow dx="2" dy="4" stdDeviation="4" floodColor="#0B2C17" floodOpacity="0.4" />
        </filter>
        <filter id={cloudId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
        <clipPath id={clipId}>
          <circle cx="300" cy="135" r="92" />
        </clipPath>
        <linearGradient id={skyId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1976c2" />
          <stop offset="55%" stopColor="#3b9be0" />
          <stop offset="100%" stopColor="#9bd4f0" />
        </linearGradient>
        <radialGradient id={rayId} cx="50%" cy="65%" r="55%">
          <stop offset="0%" stopColor="#fff01f" />
          <stop offset="65%" stopColor="#ffd700" />
          <stop offset="100%" stopColor="#ff9900" />
        </radialGradient>
        <radialGradient id={sunId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff429" />
          <stop offset="80%" stopColor="#ffeb14" />
          <stop offset="100%" stopColor="#ffd900" />
        </radialGradient>
        <linearGradient id={greenLId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#48c04d" />
          <stop offset="100%" stopColor="#349e3c" />
        </linearGradient>
        <linearGradient id={greenRId} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#48c04d" />
          <stop offset="100%" stopColor="#349e3c" />
        </linearGradient>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b57a29" />
          <stop offset="30%" stopColor="#f5d370" />
          <stop offset="65%" stopColor="#9e651e" />
          <stop offset="100%" stopColor="#e8c15d" />
        </linearGradient>
      </defs>

      <g filter={`url(#${shadowId})`}>
        <circle cx="300" cy="135" r="93" fill="#ffffff" />
        <g clipPath={`url(#${clipId})`}>
          <rect x="205" y="40" width="190" height="190" fill={`url(#${skyId})`} />
          <g fill="#ffffff" filter={`url(#${cloudId})`} opacity="0.72">
            <ellipse cx="242" cy="78" rx="30" ry="12" />
            <ellipse cx="268" cy="62" rx="26" ry="11" />
            <ellipse cx="305" cy="56" rx="22" ry="9" />
            <ellipse cx="352" cy="94" rx="32" ry="13" />
            <ellipse cx="372" cy="118" rx="28" ry="10" />
            <ellipse cx="226" cy="118" rx="26" ry="11" />
          </g>
          <path
            d="M 256,160
               C 242,154 232,140 216,134 C 232,132 246,144 259,145
               C 246,132 242,116 228,103 C 244,108 254,124 265,131
               C 256,112 260,92 253,73 C 266,86 270,108 276,120
               C 272,98 282,78 279,57 C 290,74 287,98 291,111
               C 293,88 304,68 300,49 C 310,68 304,90 309,111
               C 314,92 325,74 326,57 C 331,77 320,98 324,119
               C 332,102 347,88 354,74 C 352,93 338,110 335,130
               C 347,118 362,112 374,103 C 365,119 351,131 342,144
               C 356,140 370,136 384,133 C 370,145 356,154 344,159
               L 344,195 L 256,195 Z"
            fill={`url(#${rayId})`}
            stroke="#e84b1a"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="300" cy="154" r="45" fill={`url(#${sunId})`} />
          <path d="M 204,139 C 246,144 282,170 298,228 L 204,228 Z" fill={`url(#${greenLId})`} />
          <path d="M 396,139 C 354,144 318,170 302,228 L 396,228 Z" fill={`url(#${greenRId})`} />
          <path d="M 294,228 C 280,204 265,186 244,173 C 268,182 287,201 300,228 Z" fill="#ffffff" />
          <path d="M 306,228 C 320,204 335,186 356,173 C 332,182 313,201 300,228 Z" fill="#ffffff" />
          <g>
            <path
              d="M 300,226 Q 300,208 299,192"
              fill="none"
              stroke="#6aa834"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path d="M 298,210 C 282,208 269,198 262,185 C 276,184 291,192 299,205 Z" fill="#1e6b34" />
            <path
              d="M 296,207 Q 280,196 266,187"
              fill="none"
              stroke="#4ea858"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
            <path d="M 301,206 C 312,201 322,193 329,183 C 317,183 306,190 300,202 Z" fill="#277f3e" />
            <path
              d="M 302,204 Q 314,194 326,185"
              fill="none"
              stroke="#58b861"
              strokeWidth="0.8"
              strokeLinecap="round"
            />
            <path d="M 299,202 C 296,190 296,180 298,171 C 302,180 302,190 300,202 Z" fill="#2e9442" />
          </g>
        </g>
        <circle cx="300" cy="135" r="93" fill="none" stroke={`url(#${goldId})`} strokeWidth="3.8" />
      </g>
    </svg>
  );
};

export const GoogleGIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.09A12 12 0 0 0 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.29 14.29A7.2 7.2 0 0 1 4.91 12c0-.79.14-1.56.38-2.29V6.62H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l4-3.09Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l4 3.09C6.23 6.88 8.88 4.77 12 4.77Z"
    />
  </svg>
);
