import type { Collection } from '@/lib/types';

/** Signature collections featured on the home and range showcases. */
export const collections: Collection[] = [
  {
    id: 'royal-selection',
    title: 'The Royal Selection',
    description:
      'Our most coveted nuts and dry fruits, assembled into a signature presentation box for moments that deserve the very best.',
    image: '/images/collections/royal-selection.jpg',
    categoryId: 'gift-packs',
  },
  {
    id: 'festive-hampers',
    title: 'Festive Hampers',
    description:
      'Seasonal hampers that celebrate tradition — richly composed, beautifully wrapped and ready to gift across every festival.',
    image: '/images/collections/festive-hampers.jpg',
    categoryId: 'gift-packs',
  },
  {
    id: 'daily-wellness',
    title: 'Daily Wellness Edit',
    description:
      'A curated trio of seeds, walnuts and golden raisins for an everyday ritual of nourishment and natural energy.',
    image: '/images/collections/daily-wellness.jpg',
    categoryId: 'healthy-snack-mixes',
  },
];
