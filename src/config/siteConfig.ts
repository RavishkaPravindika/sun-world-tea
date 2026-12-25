/**
 * ============================================================================
 * Sun World Tea — Central Boutique Configuration
 * ============================================================================
 * Update your WhatsApp number, shop address, opening hours, social handles,
 * and owner photographs in this single file — changes reflect across every page.
 */

// Replace with your active Sri Lankan WhatsApp number (country code + number, no '+' or spaces)
export const WHATSAPP_NUMBER = '94771841984';

export const SITE_CONFIG = {
  brandName: 'Sun World Tea',
  tagline: 'Fine Ceylon Tea Boutique',
  country: 'Sri Lanka',

  // Contact & Location Details (update placeholders below with your final shop details)
  whatsappNumber: WHATSAPP_NUMBER,
  phoneDisplay: '+94 77 184 1984', // Replace with formatted shop phone / WhatsApp number
  email: 'hello@sunworldtea.lk', // Replace with your official shop email

  // Shop Address Placeholder — update with exact street address & town
  addressLine1: 'Sun World Tea Boutique',
  addressLine2: 'Galle Road, Aluthgama / Bentota Area', // <!-- Replace with exact street address -->
  addressLine3: 'Sri Lanka',

  // Opening Hours Placeholder — update with your actual boutique hours
  openingHours: [
    { days: 'Monday – Saturday', hours: '9:00 AM – 7:00 PM' },
    { days: 'Sunday', hours: '10:00 AM – 6:00 PM' },
  ],
  hoursNote: 'Walk-in tastings welcome daily. Hours may vary on Poya & public holidays.',

  // Official Google Maps Links & Embed
  googleMapsUrl: 'https://maps.app.goo.gl/NoizbGsHfjVtZqE47',
  googleMapsEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d991.1512833746538!2d79.98983585692211!3d6.444717910492687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae22f0020b890a9%3A0xa7ee7844b737a13!2sSun%20World%20Tea!5e0!3m2!1sen!2slk!4v1788069754725!5m2!1sen!2slk',

  // Social Media Links (update with your live profiles)
  social: {
    instagram: 'https://instagram.com/sunworldtea', // <!-- Replace with official Instagram URL -->
    facebook: 'https://facebook.com/sunworldtea', // <!-- Replace with official Facebook URL -->
  },

  /**
   * Owner & Founder Photography Slots
   * --------------------------------------------------------------------------
   * Set `src` to a real photo path (e.g. '/images/owner-portrait.jpg') once your
   * photos are placed in `public/images/`. While `src` is `null`, the site displays
   * an editorial luxury placeholder frame labeled for easy handover.
   */
  ownerPhotos: {
    // <!-- Replace with Owner Photo 1 -->
    founderPortrait: {
      src: null as string | null,
      alt: 'Founder of Sun World Tea welcoming guests at the boutique',
      slotLabel: 'Owner Photo 1',
      caption: 'Founder Portrait — Warm welcome inside Sun World Tea',
      recommendedRatio: '4:5 Portrait (e.g. 1200 × 1500 px)',
    },
    // <!-- Replace with Owner Photo 2 -->
    inspectingLeaves: {
      src: null as string | null,
      alt: 'Founder inspecting freshly sourced whole-leaf Ceylon tea',
      slotLabel: 'Owner Photo 2',
      caption: 'Candid — Inspecting fresh Ceylon OP1 & tippy tea lots',
      recommendedRatio: '4:3 Editorial (e.g. 1400 × 1050 px)',
    },
    // <!-- Replace with Owner Photo 3 -->
    welcomingGuests: {
      src: null as string | null,
      alt: 'Welcoming guests to a personal Ceylon tea tasting at Sun World Tea',
      slotLabel: 'Owner Photo 3',
      caption: 'In-Store Hospitality — Sharing a freshly brewed tasting',
      recommendedRatio: '4:3 Editorial (e.g. 1400 × 1050 px)',
    },
  },
} as const;

/**
 * Helper to build a properly URL-encoded WhatsApp click-to-chat URL.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}
