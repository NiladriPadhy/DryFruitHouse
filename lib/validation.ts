import { z } from 'zod';

/**
 * Contact inquiry validation schema (contracts/contact-form.md).
 * Used by react-hook-form for inline client-side validation before a
 * static-friendly submission. No data is persisted by the site.
 */
export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Please enter your name.')
    .max(80, 'Name must be 80 characters or fewer.'),
  phone: z
    .string()
    .trim()
    .regex(
      /^[0-9+\-\s()]{7,20}$/,
      'Please enter a valid phone number (7–20 digits).',
    ),
  email: z.email('Please enter a valid email address.'),
  subject: z.enum(
    ['General Inquiry', 'Gifting', 'Corporate / Bulk', 'Branch Question', 'Other'],
    { message: 'Please choose a subject.' },
  ),
  preferredBranch: z.string().optional(),
  message: z
    .string()
    .trim()
    .min(1, 'Please enter a message.')
    .max(1000, 'Message must be 1000 characters or fewer.'),
  // Honeypot: must stay empty. Bots that fill it are rejected.
  _honeypot: z.string().max(0).optional(),
});

export type InquiryFormValues = z.infer<typeof inquirySchema>;

export const subjectOptions = [
  'General Inquiry',
  'Gifting',
  'Corporate / Bulk',
  'Branch Question',
  'Other',
] as const;
