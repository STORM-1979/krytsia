import Link from 'next/link';
import s from './home.module.css';
import Reveal from '../Reveal';
import { ArrowUpRight } from '../Icons';
import { CATEGORIES, productsByCategory } from '@/lib/data';

const SHOW = ['knives', 'multitools', 'gear'];

export default function CategoryShowcase() {
  const cats = SHOW.map((slug) => CATEGORIES.find((c) => c.slug === slug)!).filter(Boolean);
  return (
    <section className="section">
      <div className="container">
        <div className="sec-head">
          <div>
            <span className="eyebrow">Категорії</span>
            <h2 className="sec-title" style={{ marginTop: 10 }}>Оберіть своє <span className="accent">спорядження</span></h2>
          </div>
          <Link href="/catalog" className="btn btn--light">Усі категорії <ArrowUpRight size={18} /></Link>
        </div>

        <div className={s.catGrid}>
          {cats.map((c, i) => (
            <Reveal key={c.slug} delay={(i + 1) as 1 | 2 | 3}>
              <Link href={`/catalog?cat=${c.slug}`} className={s.catCard} style={{ height: '100%' }}>
                <img src={c.image} alt={c.title} />
                <span className={s.catArrow}><ArrowUpRight size={24} /></span>
                <span className={s.catCount}>{productsByCategory(c.slug).length}+ моделей</span>
                <h3 className={s.catCardTitle}>{c.title}</h3>
                <p className={s.catCardText}>{c.blurb}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
