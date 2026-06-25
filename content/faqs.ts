import type { FaqItem } from '@/lib/types';

/** Frequently asked questions, ordered for display. */
export const faqs: FaqItem[] = [
  {
    id: 'buy-online',
    question: 'Can I buy products online?',
    answer:
      'Our website is a showcase of our premium range rather than an online store. To place an order, simply send us an enquiry through the contact form or visit your nearest branch, and our team will assist you personally.',
    order: 1,
  },
  {
    id: 'freshness',
    question: 'How do you ensure freshness and quality?',
    answer:
      'We source from trusted growers, inspect every lot on arrival, and handle, grade and pack under strict hygiene standards. Small-batch handling and quick turnover keep flavour and nutrition at their peak.',
    order: 2,
  },
  {
    id: 'gifting',
    question: 'Do you offer gift packs and custom hampers?',
    answer:
      'Yes. We create bespoke gift hampers for festivals, celebrations and corporate gifting, with options for custom packaging and personalised notes. Reach out via our Corporate Gifting page to discuss your requirements.',
    order: 3,
  },
  {
    id: 'bulk-orders',
    question: 'Can I place bulk or corporate orders?',
    answer:
      'Absolutely. We support bulk and wholesale orders with flexible quantities, consistent quality and reliable timelines. Use the contact form and select “Corporate / Bulk” as the subject, and our team will get back to you with a tailored quote.',
    order: 4,
  },
  {
    id: 'branches',
    question: 'Where are your branches located?',
    answer:
      'We have boutiques across Pune, Mumbai and Bengaluru. Visit our Branches page for addresses, phone numbers, opening hours and directions to the store nearest you.',
    order: 5,
  },
  {
    id: 'storage',
    question: 'How should I store dry fruits and nuts?',
    answer:
      'Store them in an airtight container in a cool, dry place away from direct sunlight. For longer freshness, refrigeration is ideal — especially for nuts rich in natural oils.',
    order: 6,
  },
];
