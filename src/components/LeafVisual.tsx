import React from 'react';
import type { TeaGradeInfo } from '../data/teas';

interface LeafVisualProps {
  type: TeaGradeInfo['leafVisual'];
}

/**
 * Custom botanical SVG silhouettes showing authentic Ceylon tea leaf morphology by grade.
 */
export const LeafVisual: React.FC<LeafVisualProps> = ({ type }) => {
  switch (type) {
    case 'op1':
      // Long, slender, wiry whole leaves
      return (
        <svg viewBox="0 0 88 52" width="88" height="52" fill="none" aria-hidden="true">
          <path
            d="M8 38C22 28 46 18 78 12"
            stroke="#C8A45D"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M14 43C32 34 52 25 82 21"
            stroke="#0E2920"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M10 26C28 20 50 13 70 8"
            stroke="#0E2920"
            strokeOpacity="0.65"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M24 46C42 40 60 34 80 31"
            stroke="#C8A45D"
            strokeOpacity="0.7"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'fbop':
      // Medium semi-broken leaves with bright golden tips
      return (
        <svg viewBox="0 0 88 52" width="88" height="52" fill="none" aria-hidden="true">
          <path d="M12 32C22 25 32 21 42 20" stroke="#0E2920" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M44 19L53 16" stroke="#C8A45D" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M22 41C34 36 44 33 56 32" stroke="#0E2920" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M58 31L68 28" stroke="#C8A45D" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M18 19C26 15 34 13 42 13" stroke="#0E2920" strokeOpacity="0.72" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M54 41C63 39 71 36 77 33" stroke="#C8A45D" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="64" cy="17" r="2.2" fill="#C8A45D" />
          <circle cx="35" cy="29" r="2" fill="#C8A45D" />
        </svg>
      );

    case 'bop':
      // Cleanly cut smaller broken leaf fragments
      return (
        <svg viewBox="0 0 88 52" width="88" height="52" fill="none" aria-hidden="true">
          <path d="M14 22L26 17" stroke="#0E2920" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M34 15L46 19" stroke="#0E2920" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M56 17L69 13" stroke="#C8A45D" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M20 35L33 30" stroke="#0E2920" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M42 33L55 29" stroke="#0E2920" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M62 32L74 28" stroke="#0E2920" strokeOpacity="0.75" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M30 43L44 41" stroke="#C8A45D" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M54 42L66 39" stroke="#0E2920" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'bopf':
      // Fine, uniform fannings particles
      return (
        <svg viewBox="0 0 88 52" width="88" height="52" fill="none" aria-hidden="true">
          {[
            [18, 20, '#0E2920'],
            [29, 16, '#0E2920'],
            [40, 21, '#C8A45D'],
            [52, 16, '#0E2920'],
            [64, 20, '#0E2920'],
            [73, 25, '#C8A45D'],
            [15, 31, '#0E2920'],
            [25, 29, '#C8A45D'],
            [35, 32, '#0E2920'],
            [46, 29, '#0E2920'],
            [58, 31, '#C8A45D'],
            [68, 34, '#0E2920'],
            [23, 39, '#0E2920'],
            [34, 41, '#0E2920'],
            [45, 39, '#C8A45D'],
            [56, 41, '#0E2920'],
            [66, 40, '#0E2920'],
          ].map(([cx, cy, fill], idx) => (
            <circle key={idx} cx={cx as number} cy={cy as number} r="2.7" fill={fill as string} />
          ))}
        </svg>
      );

    case 'pekoe':
      // Tightly rolled, curly shotty whole leaves
      return (
        <svg viewBox="0 0 88 52" width="88" height="52" fill="none" aria-hidden="true">
          <path
            d="M22 24C22 18 30 18 30 24C30 29 22 30 19 25C16 19 24 13 32 16"
            stroke="#0E2920"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M46 28C46 22 54 22 54 28C54 33 46 34 43 29C40 23 48 17 56 20"
            stroke="#C8A45D"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M66 22C66 17 73 17 73 22C73 27 66 27 64 23"
            stroke="#0E2920"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M31 39C31 34 38 34 38 39C38 44 31 44 29 40"
            stroke="#0E2920"
            strokeOpacity="0.72"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M60 39C60 35 67 35 67 39C67 43 60 43 58 40"
            stroke="#C8A45D"
            strokeOpacity="0.85"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'silver-tips':
      // Delicate unopened downy silver-white buds
      return (
        <svg viewBox="0 0 88 52" width="88" height="52" fill="none" aria-hidden="true">
          <path
            d="M14 35C22 25 32 18 42 15C38 25 30 33 14 35Z"
            fill="#E7DFCE"
            stroke="#C8A45D"
            strokeWidth="1.5"
          />
          <path
            d="M36 40C45 29 56 21 68 17C63 28 53 37 36 40Z"
            fill="#F4EFE4"
            stroke="#C8A45D"
            strokeWidth="1.5"
          />
          <path
            d="M58 38C64 31 71 26 78 24C75 31 69 36 58 38Z"
            fill="#E7DFCE"
            stroke="#0E2920"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
        </svg>
      );
  }
};

interface StrengthMeterProps {
  level: 1 | 2 | 3 | 4 | 5;
  label?: string;
  tone?: 'light' | 'dark';
}

export const StrengthMeter: React.FC<StrengthMeterProps> = ({
  level,
  label,
  tone = 'light',
}) => {
  const emptyBg = tone === 'dark' ? 'rgba(250, 247, 242, 0.16)' : 'rgba(14, 41, 32, 0.12)';
  return (
    <div
      style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}
      aria-label={`Tea strength ${level} out of 5${label ? `: ${label}` : ''}`}
    >
      <div style={{ display: 'inline-flex', gap: '4px', alignItems: 'center' }}>
        {[1, 2, 3, 4, 5].map((step) => (
          <span
            key={step}
            style={{
              display: 'inline-block',
              width: '18px',
              height: '5px',
              borderRadius: '999px',
              backgroundColor: step <= level ? 'var(--color-gold)' : emptyBg,
              transition: 'background-color 220ms ease',
            }}
          />
        ))}
      </div>
      {label && (
        <span
          style={{
            fontSize: '0.75rem',
            fontWeight: 500,
            color: tone === 'dark' ? 'var(--color-ivory-muted)' : 'var(--color-stone)',
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};
