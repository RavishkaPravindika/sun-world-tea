import React from 'react';
import { Camera } from 'lucide-react';
import { BrandEmblem } from './BrandMark';
import './OwnerPhotoSlot.css';

interface OwnerPhotoSlotProps {
  src: string | null;
  alt: string;
  slotLabel: string;
  caption: string;
  recommendedRatio: string;
  variant?: 'portrait' | 'editorial';
}

/**
 * Styled luxury editorial frame for Founder / Owner photography.
 * Automatically renders the full-bleed photo once `src` is provided in `src/config/siteConfig.ts`.
 */
export const OwnerPhotoSlot: React.FC<OwnerPhotoSlotProps> = ({
  src,
  alt,
  slotLabel,
  caption,
  recommendedRatio,
  variant = 'portrait',
}) => {
  return (
    <figure
      className={`owner-slot owner-slot--${variant}`}
      data-photo-slot={slotLabel}
      style={{ margin: 0 }}
    >
      {src ? (
        <>
          <img src={src} alt={alt} className="owner-slot__img" loading="lazy" />
          <figcaption className="owner-slot__img-caption">{caption}</figcaption>
        </>
      ) : (
        <div className="owner-slot__placeholder" role="img" aria-label={alt}>
          <div className="owner-slot__top">
            <span className="owner-slot__tag">
              <Camera size={12} />
              <span>{slotLabel}</span>
            </span>
            <BrandEmblem size={28} />
          </div>

          <div className="owner-slot__center">
            <div className="owner-slot__icon-ring">
              <Camera size={26} strokeWidth={1.5} />
            </div>
            <p className="owner-slot__heading">Photography Space</p>
            <p className="owner-slot__caption">{caption}</p>
          </div>

          <div className="owner-slot__footer">
            <span>Swap in siteConfig.ts</span>
            <span>{recommendedRatio}</span>
          </div>
        </div>
      )}
    </figure>
  );
};
