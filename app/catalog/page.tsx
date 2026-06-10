import { Suspense } from 'react';
import type { Metadata } from 'next';
import CatalogClient from './CatalogClient';

export const metadata: Metadata = {
  title: 'Каталог — ножі, мультитули, точила та спорядження',
  description: 'Обирайте серед ножів, мультитулів, точил і спорядження Krytsia. Зручні фільтри, чесні ціни та офіційна гарантія.',
};

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: '80px 0', textAlign: 'center', color: 'var(--text-3)' }}>Завантаження каталогу…</div>}>
      <CatalogClient />
    </Suspense>
  );
}
