import { Playfair_Display, Inter } from 'next/font/google';

/**
 * Premium typographic pairing (Constitution Principle II):
 *  - Playfair Display: high-contrast serif for display headings.
 *  - Inter: clean, highly legible sans-serif for body copy.
 * Both are self-hosted by next/font (no third-party request, no CLS).
 * The CSS variables are consumed by the design tokens in app/globals.css.
 */
export const fontDisplay = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display-src',
  weight: ['400', '500', '600', '700'],
});

export const fontBody = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body-src',
});
