import type { Branch } from '@/lib/types';

/**
 * Branch records — the source of truth for the Branches page, the home preview,
 * the contact form's preferred-branch selector, and per-branch LocalBusiness JSON-LD.
 * Replace these sample records with the business's verified branch data before launch.
 */
export const branches: Branch[] = [
  {
    id: 'downtown-flagship',
    name: 'Dry Fruit House — Downtown Flagship',
    phone: '+91 98765 43210',
    address: {
      street: '12 Heritage Market Road',
      area: 'Old Town',
      city: 'Pune',
      state: 'Maharashtra',
      postalCode: '411001',
      country: 'India',
      countryCode: 'IN',
    },
    hours: [
      {
        days: 'Mon–Sat',
        open: '10:00',
        close: '21:00',
        schemaDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      },
      { days: 'Sun', open: '11:00', close: '19:00', schemaDays: ['Sunday'] },
    ],
    geo: { lat: 18.5204, lng: 73.8567 },
    mapEmbedUrl:
      'https://www.google.com/maps?q=18.5204,73.8567&hl=en&z=15&output=embed',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=18.5204,73.8567',
    image: '/images/branches/downtown-flagship.jpg',
    featured: true,
  },
  {
    id: 'riverside-gallery',
    name: 'Dry Fruit House — Riverside Gallery',
    phone: '+91 98765 11223',
    address: {
      street: '4 Lakeview Promenade',
      area: 'Koregaon Park',
      city: 'Pune',
      state: 'Maharashtra',
      postalCode: '411036',
      country: 'India',
      countryCode: 'IN',
    },
    hours: [
      {
        days: 'Mon–Sun',
        open: '10:30',
        close: '21:30',
        schemaDays: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
      },
    ],
    geo: { lat: 18.5362, lng: 73.8939 },
    mapEmbedUrl:
      'https://www.google.com/maps?q=18.5362,73.8939&hl=en&z=15&output=embed',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=18.5362,73.8939',
    image: '/images/branches/riverside-gallery.jpg',
    featured: true,
  },
  {
    id: 'garden-city-boutique',
    name: 'Dry Fruit House — Garden City Boutique',
    phone: '+91 98765 44556',
    address: {
      street: '88 Orchard Avenue',
      area: 'Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      postalCode: '560038',
      country: 'India',
      countryCode: 'IN',
    },
    hours: [
      {
        days: 'Mon–Sat',
        open: '10:00',
        close: '20:30',
        schemaDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      },
      { days: 'Sun', open: '11:00', close: '18:00', schemaDays: ['Sunday'] },
    ],
    geo: { lat: 12.9719, lng: 77.6412 },
    mapEmbedUrl:
      'https://www.google.com/maps?q=12.9719,77.6412&hl=en&z=15&output=embed',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=12.9719,77.6412',
    image: '/images/branches/garden-city-boutique.jpg',
    featured: true,
  },
  {
    id: 'harbour-emporium',
    name: 'Dry Fruit House — Harbour Emporium',
    phone: '+91 98765 77889',
    address: {
      street: '21 Marine Crescent',
      area: 'Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      postalCode: '400050',
      country: 'India',
      countryCode: 'IN',
    },
    hours: [
      {
        days: 'Mon–Sun',
        open: '09:30',
        close: '22:00',
        schemaDays: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
      },
    ],
    geo: { lat: 19.0596, lng: 72.8295 },
    mapEmbedUrl:
      'https://www.google.com/maps?q=19.0596,72.8295&hl=en&z=15&output=embed',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=19.0596,72.8295',
    image: '/images/branches/harbour-emporium.jpg',
    featured: false,
  },
];

/** Convenience lookups. */
export const featuredBranches = branches.filter((b) => b.featured);
export const getBranchById = (id: string) => branches.find((b) => b.id === id);
