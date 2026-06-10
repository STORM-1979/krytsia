import { Montserrat, Cuprum } from 'next/font/google';

// Primary UI typeface — matches the source's Montserrat usage across the site.
export const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

// Accent / display typeface for headings and price figures.
export const cuprum = Cuprum({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});
