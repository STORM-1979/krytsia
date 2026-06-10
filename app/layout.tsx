import type { Metadata } from 'next';
import './globals.css';
import { montserrat, cuprum } from '@/lib/fonts';
import { CartProvider } from '@/components/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';

const SITE = 'https://krytsia-drab.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'Krytsia — ножі, мультитули та спорядження | Офіційна гарантія',
    template: '%s | Krytsia',
  },
  description:
    'Krytsia — магазин ножів, мультитулів, точил і спорядження. Оригінальна продукція, офіційна гарантія до 25 років, швидка доставка по Україні.',
  keywords: ['ножі', 'мультитули', 'точила', 'спорядження', 'EDC', 'складаний ніж', 'Krytsia'],
  applicationName: 'Krytsia',
  authors: [{ name: 'Paliy' }],
  openGraph: {
    type: 'website',
    locale: 'uk_UA',
    siteName: 'Krytsia',
    title: 'Krytsia — ножі, мультитули та спорядження',
    description:
      'Оригінальні ножі, мультитули й точила з офіційною гарантією. Швидка доставка по всій Україні.',
    url: SITE,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Krytsia — ножі, мультитули та спорядження',
    description: 'Оригінальні ножі, мультитули й точила з офіційною гарантією.',
  },
  icons: { icon: '/icon.svg', apple: '/icon.svg' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${montserrat.variable} ${cuprum.variable}`} suppressHydrationWarning>
      <head>
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
