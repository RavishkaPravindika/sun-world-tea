export interface CustomerReview {
  id: string;
  author: string;
  origin: string;
  rating: number;
  dateLabel: string;
  teaMentioned: string;
  quote: string;
}

/**
 * Curated guest highlights reflecting the Sun World Tea boutique experience.
 * Keep updated with your latest favorite Google Maps reviews from:
 * https://maps.app.goo.gl/NoizbGsHfjVtZqE47
 */
export const GOOGLE_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Elena M.',
    origin: 'Visitor from Zurich',
    rating: 5,
    dateLabel: 'Google Review',
    teaMentioned: 'OP1 & Silver Tips',
    quote:
      'Such a serene, thoughtfully designed tea boutique. The owner patiently let us smell and compare OP1, FBOP, and Silver Tips side by side—no sales pressure at all, just genuine warmth and extraordinary freshness.',
  },
  {
    id: 'rev-2',
    author: 'Daniel & Sophie K.',
    origin: 'Visitors from London',
    rating: 5,
    dateLabel: 'Google Review',
    teaMentioned: 'Highland BOPF & Spiced Ceylon',
    quote:
      'Easily the highlight of our coastal trip in Sri Lanka. We finally learned the real difference between Ceylon tea grades over a freshly brewed cup, and the aroma of the spiced cinnamon blend filled our luggage all the way home.',
  },
  {
    id: 'rev-3',
    author: 'Kavinda R.',
    origin: 'Colombo, Sri Lanka',
    rating: 5,
    dateLabel: 'Google Review',
    teaMentioned: 'FBOP Golden Reserve',
    quote:
      'Refreshing to see a modern Sri Lankan tea shop focusing purely on fresh, authentic leaf quality. Every grade is clean, vibrant, and beautifully presented—my go-to place for gifts for friends abroad.',
  },
  {
    id: 'rev-4',
    author: 'Hannah L.',
    origin: 'Visitor from Melbourne',
    rating: 5,
    dateLabel: 'Google Review',
    teaMentioned: 'Ceylon Pekoe & Green Tea',
    quote:
      'Warm hospitality from the moment you step inside. The owner brewed us a delicate pot of Pekoe and Highland Green Tea with exact steeping tips so we could recreate the same cup at home.',
  },
];
