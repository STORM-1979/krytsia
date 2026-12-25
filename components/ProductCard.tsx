'use client';

import Link from 'next/link';
import s from './ProductCard.module.css';
import * as I from './Icons';
import Stars from './Stars';
import { useCart } from './CartContext';
import { formatPrice, type Product } from '@/lib/data';
import { reviewsWord } from '@/lib/plural';

const TAG_LABEL: Record<string, { label: string; cls: string }> = {
  new: { label: 'Новинка', cls: s.tagNew },
  hit: { label: 'Хіт', cls: s.tagHit },
  sale: { label: 'Акція', cls: s.tagSale },
  top: { label: 'Топ', cls: s.tagTop },
};

export default function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  const href = `/product/${p.slug}`;

  return (
    <article className={s.card}>
      <Link href={href} className={s.media}>
        <div className={s.badges}>
          {p.tags.slice(0, 2).map((t) => (
            <span key={t} className={`badge ${TAG_LABEL[t].cls}`}>{TAG_LABEL[t].label}</span>
          ))}
          {p.oldPrice && (
            <span className={`badge ${s.tagSale}`}>−{Math.round((1 - p.price / p.oldPrice) * 100)}%</span>
          )}
        </div>
        <div className={s.quick}>
          <button aria-label="До обраного" onClick={(e) => e.preventDefault()}><I.Heart size={18} /></button>
          <button aria-label="Порівняти" onClick={(e) => e.preventDefault()}><I.Compare size={18} /></button>
        </div>
        <img src={p.image} alt={p.name} loading="lazy" />
      </Link>

      <div className={s.body}>
        <div className={s.rating}>
          <Stars value={p.rating} size={14} />
          <span>{p.reviews} {reviewsWord(p.reviews)}</span>
        </div>
        <Link href={href} className={s.name}>{p.name}</Link>

        <div className={s.priceRow}>
          <span className={s.price}>{formatPrice(p.price)}</span>
          {p.oldPrice && <span className={s.old}>{formatPrice(p.oldPrice)}</span>}
        </div>

        <div className={s.foot}>
          <span className={s.stock}><i /> В наявності</span>
          <button
            className={s.add}
            onClick={() => add({ slug: p.slug, name: p.name, code: p.code, price: p.price, image: p.image, color: p.colors?.[0]?.name })}
          >
            <I.Cart size={18} /> <span className={s.addLabel}>В кошик</span>
          </button>
        </div>
      </div>
    </article>
  );
}
