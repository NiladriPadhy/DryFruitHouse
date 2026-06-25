import type { ProductCategory } from '@/lib/types';

/**
 * Product categories — a non-purchasable showcase (Constitution Principle I).
 * No price/stock fields exist by design; every category routes to an inquiry CTA.
 */
export const categories: ProductCategory[] = [
  {
    id: 'almonds',
    name: 'Almonds',
    slug: 'almonds',
    shortDescription:
      'Plump California and prized Mamra almonds — crisp, buttery and graded by hand.',
    longDescription:
      'Our almonds are selected for size, sheen and snap. From everyday California kernels to the rare, oil-rich Mamra variety, each lot is cleaned, sorted and sealed for freshness so every bite delivers that signature buttery crunch.',
    image: '/images/categories/almonds.jpg',
    highlights: ['California & Mamra', 'Rich in vitamin E', 'Hand-graded'],
    featured: true,
  },
  {
    id: 'cashews',
    name: 'Cashews',
    slug: 'cashews',
    shortDescription:
      'Creamy, ivory-white W-320 cashews with a delicate sweetness and satisfying bite.',
    longDescription:
      'Sourced from coastal estates and gently roasted to order, our whole cashews are prized for their unbroken form and melt-in-the-mouth texture — perfect for gifting, cooking or savouring on their own.',
    image: '/images/categories/cashews.jpg',
    highlights: ['Whole W-320 grade', 'Naturally creamy', 'Lightly roasted'],
    featured: true,
  },
  {
    id: 'pistachios',
    name: 'Pistachios',
    slug: 'pistachios',
    shortDescription:
      'Vibrant green pistachios, roasted and lightly salted for an irresistible snack.',
    longDescription:
      'Our pistachios are chosen for their jewel-green kernels and naturally split shells. Slow-roasted and seasoned with a whisper of sea salt, they balance richness and crunch in every handful.',
    image: '/images/categories/pistachios.jpg',
    highlights: ['Roasted & salted', 'Jewel-green kernels', 'Protein-rich'],
    featured: true,
  },
  {
    id: 'walnuts',
    name: 'Walnuts',
    slug: 'walnuts',
    shortDescription:
      'Light, meaty Kashmiri walnut kernels with a clean, sweet finish.',
    longDescription:
      'Harvested from high-altitude orchards, our walnut kernels are light in colour and full in flavour. Rich in omega-3s, they are an everyday indulgence with a wholesome heart.',
    image: '/images/categories/walnuts.jpg',
    highlights: ['Kashmiri kernels', 'Omega-3 rich', 'Freshly shelled'],
  },
  {
    id: 'raisins',
    name: 'Raisins',
    slug: 'raisins',
    shortDescription:
      'Golden and black raisins, sun-sweetened and plump with natural sugars.',
    longDescription:
      'From delicate golden raisins to deep, jammy black varieties, our selection is dried with care to preserve a soft, juicy texture and a clean, honeyed sweetness.',
    image: '/images/categories/raisins.jpg',
    highlights: ['Golden & black', 'No added sugar', 'Naturally sun-dried'],
  },
  {
    id: 'dates',
    name: 'Dates',
    slug: 'dates',
    shortDescription:
      'Luxuriously soft Medjool and revered Ajwa dates — caramel-rich and wholesome.',
    longDescription:
      'Our dates range from the large, caramel-like Medjool to the soft, fine-textured Ajwa. Naturally sweet and nourishing, they make an elegant gift and a guilt-free treat.',
    image: '/images/categories/dates.jpg',
    highlights: ['Medjool & Ajwa', 'Naturally sweet', 'Fibre-rich'],
    featured: true,
  },
  {
    id: 'seeds',
    name: 'Seeds',
    slug: 'seeds',
    shortDescription:
      'Pumpkin, sunflower, chia and more — everyday seeds for mindful nutrition.',
    longDescription:
      'A curated pantry of wholesome seeds, cleaned and packed to lock in crunch and nutrition. Sprinkle them over bowls, bakes and salads for an effortless wellness boost.',
    image: '/images/categories/seeds.jpg',
    highlights: ['Pumpkin · Chia · Sunflower', 'Nutrient-dense', 'Daily wellness'],
  },
  {
    id: 'gift-packs',
    name: 'Gift Packs',
    slug: 'gift-packs',
    shortDescription:
      'Beautifully presented hampers for festivals, corporate gifting and celebrations.',
    longDescription:
      'Thoughtfully composed and elegantly boxed, our gift packs pair our finest dry fruits with refined presentation — ready to delight family, clients and loved ones for every occasion.',
    image: '/images/categories/gift-packs.jpg',
    highlights: ['Festive hampers', 'Custom assortments', 'Premium packaging'],
    featured: true,
  },
  {
    id: 'healthy-snack-mixes',
    name: 'Healthy Snack Mixes',
    slug: 'healthy-snack-mixes',
    shortDescription:
      'Thoughtfully balanced trail and wellness mixes for nourishing, on-the-go energy.',
    longDescription:
      'Our snack mixes blend roasted nuts, seeds and dried fruit in just-right proportions — a wholesome, flavour-forward companion for work, travel and everything between.',
    image: '/images/categories/healthy-snack-mixes.jpg',
    highlights: ['Trail & wellness blends', 'No fried ingredients', 'Energy on the go'],
  },
];

export const featuredCategories = categories.filter((c) => c.featured);
export const getCategoryById = (id: string) => categories.find((c) => c.id === id);
