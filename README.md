# Sun World Tea — Fine Ceylon Tea Boutique Website

A luxury, fully responsive 4-page marketing showcase built with **React, TypeScript, and Vite** for **Sun World Tea** in Sri Lanka.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Easy Customization (`src/config/siteConfig.ts`)

All boutique details and photo placeholders are centralized in **`src/config/siteConfig.ts`**:

1. **WhatsApp Number:** Update `WHATSAPP_NUMBER` (currently `"94771841984"`) and `phoneDisplay`.
2. **Owner Photography Slots:** Place your owner photos inside `public/images/` and replace `null` in `SITE_CONFIG.ownerPhotos` for:
   - `founderPortrait` (`Owner Photo 1` — featured on Home & About Us)
   - `inspectingLeaves` (`Owner Photo 2` — featured on About Us)
   - `welcomingGuests` (`Owner Photo 3` — featured on About Us)
3. **Address, Opening Hours & Social Links:** Update `addressLine1/2/3`, `openingHours`, `email`, and `social` URLs in `SITE_CONFIG`.
4. **Google Reviews:** Update featured quotes in `src/data/reviews.ts`.
5. **Tea Varieties & Grade Guide:** Edit or add varieties in `src/data/teas.ts`.
