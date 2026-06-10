import Link from 'next/link';
import g from './page.module.css';
import Hero from '@/components/home/Hero';
import SearchBanner from '@/components/home/SearchBanner';
import CategoryShowcase from '@/components/home/CategoryShowcase';
import BrandStory from '@/components/home/BrandStory';
import Benefits from '@/components/home/Benefits';
import FeatureCards from '@/components/home/FeatureCards';
import Reviews from '@/components/home/Reviews';
import ProductSlider from '@/components/ProductSlider';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import { ArrowRight, ArrowUpRight } from '@/components/Icons';
import { PRODUCTS, productsByCategory } from '@/lib/data';

const OFFER_TABS = [
  { key: 'new', label: 'Новинки', tag: 'new' as const },
  { key: 'hit', label: 'Хіти продажів', tag: 'hit' as const },
  { key: 'sale', label: 'Акції', tag: 'sale' as const },
  { key: 'top', label: 'Топ-вибір', tag: 'top' as const },
];

export default function HomePage() {
  const popular = PRODUCTS.filter((p) => p.tags.includes('hit') || p.tags.includes('top')).slice(0, 8);
  const multitools = productsByCategory('multitools');

  return (
    <>
      <Hero />
      <SearchBanner />

      {/* Ми пропонуємо */}
      <section className="section">
        <div className="container">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Дібрано для вас</span>
              <h2 className="sec-title" style={{ marginTop: 10 }}>Ми пропонуємо</h2>
            </div>
            <Link href="/catalog" className="btn btn--light">Усі категорії <ArrowUpRight size={18} /></Link>
          </div>
          <ProductSlider products={PRODUCTS} tabs={OFFER_TABS} />
        </div>
      </section>

      <CategoryShowcase />
      <BrandStory />
      <Benefits />

      {/* Популярні товари — grid */}
      <section className={`section ${g.softBg}`}>
        <div className="container">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Хіти продажів</span>
              <h2 className="sec-title" style={{ marginTop: 10 }}>Популярні <span className="accent">товари</span></h2>
            </div>
            <Link href="/catalog" className="btn btn--light">Дивитися всі <ArrowRight size={18} /></Link>
          </div>
          <div className={g.grid}>
            {popular.map((p, i) => (
              <Reveal key={p.slug} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <ProductCard p={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FeatureCards />

      {/* Мультитули slider */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Компактно й багатофункціонально</span>
              <h2 className="sec-title" style={{ marginTop: 10 }}>Мультитули <span className="accent">Krytsia</span></h2>
            </div>
            <Link href="/catalog?cat=multitools" className="btn btn--light">Дивитися всі <ArrowRight size={18} /></Link>
          </div>
          <ProductSlider products={multitools} />
        </div>
      </section>

      <Reviews />
    </>
  );
}
