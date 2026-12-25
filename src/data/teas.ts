export type TeaCategory =
  | 'Black Tea'
  | 'Green Tea'
  | 'White & Specialty'
  | 'Flavored / Spiced';

export interface TeaVariety {
  id: string;
  name: string;
  subtitle: string;
  grade: string;
  category: TeaCategory;
  elevation: string;
  image: string;
  aroma: string;
  liquorColor: string;
  liquorHex: string;
  flavorNotes: string[];
  description: string;
  bestServed: ('Plain' | 'With Milk' | 'Iced')[];
  steeping: {
    temperature: string;
    duration: string;
    measure: string;
  };
  strength: 1 | 2 | 3 | 4 | 5;
  featuredOnHome?: boolean;
}

export interface TeaGradeInfo {
  id: string;
  code: string;
  fullName: string;
  leafVisual: 'op1' | 'fbop' | 'bop' | 'bopf' | 'pekoe' | 'silver-tips';
  leafAppearance: string;
  liquorCharacter: string;
  liquorHex: string;
  strength: 1 | 2 | 3 | 4 | 5;
  strengthLabel: string;
  aromaProfile: string;
  bestEnjoyed: string;
  summary: string;
}

export const TEA_CATEGORIES: ('All' | TeaCategory)[] = [
  'All',
  'Black Tea',
  'Green Tea',
  'White & Specialty',
  'Flavored / Spiced',
];

export const TEA_VARIETIES: TeaVariety[] = [
  {
    id: 'ceylon-op1',
    name: 'Ceylon OP1 Reserve',
    subtitle: 'Long Wiry Whole Leaf',
    grade: 'OP1',
    category: 'Black Tea',
    elevation: 'Low & Mid Grown Ceylon',
    image: '/images/tea-op1-whole-leaf.jpg',
    aroma: 'Fragrant honey, warm toasted cedar & subtle wildflower',
    liquorColor: 'Luminous Golden Amber',
    liquorHex: '#D89234',
    flavorNotes: ['Delicate', 'Aromatic', 'Smooth', 'Golden'],
    description:
      'Hand-selected long, slender, tightly twisted whole leaves that unfurl gracefully in hot water to yield an effortlessly smooth, fragrant cup without harsh bitterness.',
    bestServed: ['Plain', 'Iced'],
    steeping: {
      temperature: '90–95°C',
      duration: '3–4 mins',
      measure: '1 tsp per cup',
    },
    strength: 2,
    featuredOnHome: true,
  },
  {
    id: 'ceylon-bopf',
    name: 'Highland Ceylon BOPF',
    subtitle: 'Classic Rich & Brisk Brew',
    grade: 'BOPF',
    category: 'Black Tea',
    elevation: 'High Grown Ceylon',
    image: '/images/tea-bopf-rich-amber.jpg',
    aroma: 'Rich caramelized malt, brisk highland breeze & warm spice',
    liquorColor: 'Deep Coppery Amber',
    liquorHex: '#8E3514',
    flavorNotes: ['Brisk', 'Malty', 'Full-Bodied', 'Bright'],
    description:
      'Fine, remarkably uniform leaf particles crafted for an instant, deeply satisfying infusion. Vibrant, rich, and assertive—an unmistakable classic for authentic Sri Lankan milk tea or a bold morning cup.',
    bestServed: ['With Milk', 'Plain'],
    steeping: {
      temperature: '95–100°C',
      duration: '2–3 mins',
      measure: '1 tsp per cup',
    },
    strength: 5,
    featuredOnHome: true,
  },
  {
    id: 'ceylon-silver-tips',
    name: 'Ceylon Silver Tips',
    subtitle: 'Hand-Plucked White Tea Buds',
    grade: 'Silver Tips',
    category: 'White & Specialty',
    elevation: 'Single-Estate Artisan Lot',
    image: '/images/tea-silver-tips.jpg',
    aroma: 'Sweet pine mist, white blossom & soft raw honey',
    liquorColor: 'Pale Champagne Ivory',
    liquorHex: '#E5CFA0',
    flavorNotes: ['Floral', 'Velvety', 'Honeyed', 'Ultra-Delicate'],
    description:
      'Sri Lanka’s rarest artisanal treasure: unopened downy silver buds plucked before sunrise and naturally sun-dried with minimal handling for a silken, naturally sweet infusion.',
    bestServed: ['Plain'],
    steeping: {
      temperature: '75–80°C',
      duration: '4–5 mins',
      measure: '1.5 tsp per cup',
    },
    strength: 1,
    featuredOnHome: true,
  },
  {
    id: 'spiced-ceylon',
    name: 'Spiced Ceylon Cinnamon & Cardamom',
    subtitle: 'Authentic Island Spice Infusion',
    grade: 'BOPF & Whole Spices',
    category: 'Flavored / Spiced',
    elevation: 'Ceylon Black & Southern Spices',
    image: '/images/tea-spiced-ceylon.jpg',
    aroma: 'Sweet true Ceylon cinnamon, crushed green cardamom & warm clove',
    liquorColor: 'Warm Spiced Mahogany',
    liquorHex: '#9C3F19',
    flavorNotes: ['Warming', 'Aromatic', 'Sweet Spice', 'Rich'],
    description:
      'Brisk Ceylon black tea married with genuine Sri Lankan Alba cinnamon, aromatic green cardamom, and a whisper of clove—comforting both plain and simmered gently with milk.',
    bestServed: ['With Milk', 'Plain'],
    steeping: {
      temperature: '95–100°C',
      duration: '3–4 mins',
      measure: '1 tsp per cup',
    },
    strength: 4,
    featuredOnHome: true,
  },
  {
    id: 'ceylon-fbop',
    name: 'Ceylon FBOP Golden Reserve',
    subtitle: 'Flowery Broken Leaf with Tips',
    grade: 'FBOP',
    category: 'Black Tea',
    elevation: 'Low & Mid Grown Ceylon',
    image: '/images/tea-fbop-golden.jpg',
    aroma: 'Sweet dark apricot, orchard blossom & silky cocoa',
    liquorColor: 'Bright Burnished Amber',
    liquorHex: '#B6581D',
    flavorNotes: ['Balanced', 'Sweet Tip', 'Smooth Body', 'Malty'],
    description:
      'Medium broken leaves generously flecked with prized golden tips. Offers an enchanting bridge between whole-leaf refinement and deeper amber richness, with a lingering natural sweetness.',
    bestServed: ['Plain', 'With Milk'],
    steeping: {
      temperature: '95°C',
      duration: '3–4 mins',
      measure: '1 tsp per cup',
    },
    strength: 3,
  },
  {
    id: 'ceylon-bop',
    name: 'Highland Ceylon BOP',
    subtitle: 'Brisk Broken Orange Pekoe',
    grade: 'BOP',
    category: 'Black Tea',
    elevation: 'High Grown Nuwara Eliya & Dimbula',
    image: '/images/tea-bop-highland.jpg',
    aroma: 'Crisp mountain air, bright citrus zest & toasted malt',
    liquorColor: 'Vibrant Copper Red',
    liquorHex: '#A64219',
    flavorNotes: ['Brisk', 'Crisp', 'Bright', 'Full-Bodied'],
    description:
      'Cleanly broken highland leaves that infuse swiftly to deliver crisp brightness, lively structure, and quintessential Ceylon clarity—invigorating at sunrise or mid-afternoon.',
    bestServed: ['Plain', 'With Milk', 'Iced'],
    steeping: {
      temperature: '95–100°C',
      duration: '2.5–3.5 mins',
      measure: '1 tsp per cup',
    },
    strength: 4,
  },
  {
    id: 'ceylon-pekoe',
    name: 'Ceylon Pekoe Curly Leaf',
    subtitle: 'Tightly Rolled Whole Leaf',
    grade: 'Pekoe',
    category: 'Black Tea',
    elevation: 'Mid Grown Ceylon',
    image: '/images/tea-pekoe-rolled.jpg',
    aroma: 'Warm stone fruit, soft caramel & fragrant woodland blossom',
    liquorColor: 'Glowing Warm Amber',
    liquorHex: '#C57024',
    flavorNotes: ['Mellow', 'Fragrant', 'Slightly Sweet', 'Rounded'],
    description:
      'Distinctive curled, shotty whole leaves that open slowly during steeping, releasing a rounded, wonderfully fragrant infusion with gentle sweetness and almost zero astringency.',
    bestServed: ['Plain'],
    steeping: {
      temperature: '92–95°C',
      duration: '3.5–4.5 mins',
      measure: '1 tsp per cup',
    },
    strength: 3,
  },
  {
    id: 'highland-ceylon-green',
    name: 'Highland Ceylon Green Tea',
    subtitle: 'Crisp Unoxidized Mountain Leaf',
    grade: 'Young Hyson',
    category: 'Green Tea',
    elevation: 'High Grown Ceylon',
    image: '/images/tea-green-ceylon.jpg',
    aroma: 'Fresh garden herbs, sweet meadow grass & delicate citrus leaf',
    liquorColor: 'Pale Emerald Gold',
    liquorHex: '#B8B968',
    flavorNotes: ['Crisp', 'Clean', 'Herbaceous', 'Refreshing'],
    description:
      'Carefully pan-fired and rolled Ceylon green leaves grown in cool island highlands. Offers a clean, invigorating liquor with a lightly sweet finish and gentle antioxidant clarity.',
    bestServed: ['Plain', 'Iced'],
    steeping: {
      temperature: '75–80°C',
      duration: '2–3 mins',
      measure: '1 tsp per cup',
    },
    strength: 2,
  },
  {
    id: 'ceylon-earl-grey',
    name: 'Ceylon Bergamot Earl Grey',
    subtitle: 'Whole-Leaf Citrus Elegance',
    grade: 'OP1 & Natural Bergamot',
    category: 'Flavored / Spiced',
    elevation: 'Mid Grown Ceylon',
    image: '/images/tea-earl-grey.jpg',
    aroma: 'Sun-ripened bergamot peel, fragrant blossom & refined Ceylon leaf',
    liquorColor: 'Radiant Golden Copper',
    liquorHex: '#C87B28',
    flavorNotes: ['Citrusy', 'Floral', 'Uplifting', 'Silky'],
    description:
      'Graceful Ceylon OP1 whole leaves gently scented with natural cold-pressed bergamot oil and finished with delicate cornflower petals for a fragrant afternoon ritual.',
    bestServed: ['Plain', 'Iced'],
    steeping: {
      temperature: '90–95°C',
      duration: '3–4 mins',
      measure: '1 tsp per cup',
    },
    strength: 2,
  },
];

export const CEYLON_TEA_GRADES: TeaGradeInfo[] = [
  {
    id: 'grade-op1',
    code: 'OP & OP1',
    fullName: 'Orange Pekoe & Orange Pekoe One',
    leafVisual: 'op1',
    leafAppearance: 'Long, slender, wiry whole leaves with graceful twist',
    liquorCharacter: 'Light, luminous golden-amber',
    liquorHex: '#D89234',
    strength: 2,
    strengthLabel: 'Delicate – Light',
    aromaProfile: 'Highly aromatic, floral & honeyed',
    bestEnjoyed: 'Best enjoyed plain (hot or cold-brewed iced)',
    summary:
      'Refers strictly to leaf size and wholeness—never orange flavor. OP and especially OP1 represent the longest, most delicate whole leaves, yielding an aromatic, gently refined golden cup.',
  },
  {
    id: 'grade-fbop',
    code: 'FBOP',
    fullName: 'Flowery Broken Orange Pekoe',
    leafVisual: 'fbop',
    leafAppearance: 'Medium-sized semi-broken leaves speckled with golden tips',
    liquorCharacter: 'Bright burnished amber with smooth clarity',
    liquorHex: '#B6581D',
    strength: 3,
    strengthLabel: 'Medium – Balanced',
    aromaProfile: 'Sweet floral tips, stone fruit & silky malt',
    bestEnjoyed: 'Versatile — refined plain or with a splash of milk',
    summary:
      'Combining medium broken leaves with prized tippy buds, FBOP delivers a harmonious balance of body, brightness, and natural honeyed sweetness.',
  },
  {
    id: 'grade-bop',
    code: 'BOP',
    fullName: 'Broken Orange Pekoe',
    leafVisual: 'bop',
    leafAppearance: 'Smaller, evenly cut broken leaves with crisp texture',
    liquorCharacter: 'Bright, vivid copper-red',
    liquorHex: '#A64219',
    strength: 4,
    strengthLabel: 'Brisk – Full-Bodied',
    aromaProfile: 'Crisp highland malt & bright invigorating finish',
    bestEnjoyed: 'Excellent plain for brisk mornings or with milk',
    summary:
      'Because broken leaves expose more surface area during steeping, BOP infuses rapidly into a brisk, luminous, full-bodied cup prized by everyday Ceylon tea connoisseurs.',
  },
  {
    id: 'grade-bopf',
    code: 'BOPF',
    fullName: 'Broken Orange Pekoe Fannings',
    leafVisual: 'bopf',
    leafAppearance: 'Fine, uniform leaf particles smaller than BOP',
    liquorCharacter: 'Deep, rich mahogany-amber',
    liquorHex: '#8E3514',
    strength: 5,
    strengthLabel: 'Rich – Strong',
    aromaProfile: 'Bold, malty, deeply aromatic & brisk',
    bestEnjoyed: 'Ideal for classic Sri Lankan milk tea & spiced chai',
    summary:
      'A quintessential Sri Lankan favorite. BOPF delivers immediate color, lively briskness, and concentrated richness that stands up beautifully to warm milk and island spices.',
  },
  {
    id: 'grade-pekoe',
    code: 'Pekoe',
    fullName: 'Ceylon Pekoe (Rolled Leaf)',
    leafVisual: 'pekoe',
    leafAppearance: 'Tightly rolled, curly, bead-like whole leaves',
    liquorCharacter: 'Glowing warm amber-gold',
    liquorHex: '#C57024',
    strength: 3,
    strengthLabel: 'Mellow – Medium',
    aromaProfile: 'Fragrant, gently sweet & softly rounded',
    bestEnjoyed: 'Best enjoyed plain to savor its mellow aroma',
    summary:
      'Crafted by rolling young leaves into tight curls that unfurl slowly in hot water, Pekoe yields an exceptionally mellow, fragrant, and lightly sweet infusion.',
  },
  {
    id: 'grade-silver-tips',
    code: 'Silver Tips & Green',
    fullName: 'White Tea Buds & Highland Green Tea',
    leafVisual: 'silver-tips',
    leafAppearance: 'Minimally processed downy silver buds & vibrant rolled green leaves',
    liquorCharacter: 'Pale champagne ivory to luminous emerald gold',
    liquorHex: '#D8C798',
    strength: 1,
    strengthLabel: 'Ultra-Delicate – Smooth',
    aromaProfile: 'White blossom, raw honey & fresh highland dew',
    bestEnjoyed: 'Always plain at cooler water temperatures (75–80°C)',
    summary:
      'Handled with utmost delicacy and zero heavy oxidation, Sri Lankan white and green teas preserve natural sweetness, delicate floral aromatics, and an extraordinarily clean finish.',
  },
];
