import React from 'react';

interface BrandMarkProps {
  size?: number;
  className?: string;
}

/**
 * Sun World Tea bespoke crest: radiant Sri Lankan sun rising over twin Ceylon tea leaves.
 */
export const BrandEmblem: React.FC<BrandMarkProps> = ({ size = 38, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="24" cy="24" r="22.5" stroke="#C8A45D" strokeOpacity="0.55" strokeWidth="1" />
    <circle cx="24" cy="18.5" r="5.2" stroke="#C8A45D" strokeWidth="1.4" />
    <path
      d="M24 8.5V10.8M24 26.2V27.6M14 18.5H16.3M31.7 18.5H34M16.9 11.4L18.6 13.1M29.4 23.9L31.1 25.6M31.1 11.4L29.4 13.1M18.6 23.9L16.9 25.6"
      stroke="#C8A45D"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
    <path
      d="M11.5 34.2C14.8 29.2 20.1 27.6 24 29.4C27.9 27.6 33.2 29.2 36.5 34.2C31.9 36.8 27.5 36.4 24 33.6C20.5 36.4 16.1 36.8 11.5 34.2Z"
      fill="#C8A45D"
      fillOpacity="0.92"
    />
    <path
      d="M24 33.6V37.6"
      stroke="#C8A45D"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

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
