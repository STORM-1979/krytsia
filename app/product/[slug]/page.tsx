import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import s from './product.module.css';
import ProductView from './ProductView';
import ProductSlider from '@/components/ProductSlider';
import * as I from '@/components/Icons';
import { PRODUCTS, getProduct, CATEGORIES, productsByCategory } from '@/lib/data';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: 'Товар не знайдено' };
  return {
    title: p.name,
    description: p.short,
    openGraph: { title: `${p.name} — Krytsia`, description: p.short, images: [p.image] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const cat = CATEGORIES.find((c) => c.slug === p.category);
  const related = productsByCategory(p.category).filter((x) => x.slug !== p.slug).slice(0, 8);
  const fallback = related.length ? related : PRODUCTS.filter((x) => x.slug !== p.slug).slice(0, 8);

  return (
    <div className={`container ${s.wrap}`}>
      <nav className={s.crumb}>
        <Link href="/">Головна</Link> <I.ChevronRight size={13} />
        <Link href="/catalog">Каталог</Link> <I.ChevronRight size={13} />
        {cat && <><Link href={`/catalog?cat=${cat.slug}`}>{cat.title}</Link> <I.ChevronRight size={13} /></>}
        <span style={{ color: 'var(--text-3)' }}>{p.name}</span>
      </nav>

      <ProductView p={p} />

      <div className={s.detail}>
        <div className={s.desc}>
          <h2 className={s.blockTitle}>Опис</h2>
          <p>{p.short}</p>
          <p>
            {p.name} — це поєднання продуманої ергономіки та матеріалів, що витримують
            щоденні навантаження. Виріб готовий до роботи одразу з коробки й не вимагає
            складного догляду.
          </p>
          <p>
            Уся продукція Krytsia — оригінальна, з офіційною гарантією. За потреби ми
            допоможемо з вибором, підкажемо аналоги та супутні аксесуари.
          </p>
        </div>
        <div>
          <h2 className={s.blockTitle}>Характеристики</h2>
          <div className={s.specs}>
            {p.specs.map((sp) => (
              <div className={s.specRow} key={sp.k}>
                <span className="k">{sp.k}</span>
                <span className="v">{sp.v}</span>
              </div>
            ))}
            <div className={s.specRow}><span className="k">Гарантія</span><span className="v">Офіційна</span></div>
          </div>
        </div>
      </div>

      <div className={s.related}>
        <div className="sec-head">
          <h2 className="sec-title">Схожі <span className="accent">товари</span></h2>
          <Link href={`/catalog?cat=${p.category}`} className="btn btn--light">Усі в категорії <I.ArrowRight size={18} /></Link>
        </div>
        <ProductSlider products={fallback} />
      </div>
    </div>
  );
}
