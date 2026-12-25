'use client';

import { useState } from 'react';
import s from './product.module.css';
import * as I from '@/components/Icons';
import Stars from '@/components/Stars';
import { useCart } from '@/components/CartContext';
import { formatPrice, type Product } from '@/lib/data';
import { reviewsWord } from '@/lib/plural';

const TAG_LABEL: Record<string, string> = { new: 'Новинка', hit: 'Хіт', sale: 'Акція', top: 'Топ' };

export default function ProductView({ p }: { p: Product }) {
  const gallery = p.gallery?.length ? p.gallery : [p.image];
  const [active, setActive] = useState(0);
  const [color, setColor] = useState(p.colors?.[0]?.name);
  const [qty, setQty] = useState(1);
  const { add } = useCart();

  const save = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

  return (
    <div className={s.top}>
      {/* gallery */}
      <div className={s.gallery}>
        <div className={s.thumbs}>
          {gallery.map((g, i) => (
            <button key={i} className={`${s.thumb} ${active === i ? s.thumbActive : ''}`} onClick={() => setActive(i)} aria-label={`Фото ${i + 1}`}>
              <img src={g} alt="" />
            </button>
          ))}
        </div>
        <div className={s.stage}>
          <div className={s.stageBadges}>
            {p.tags.slice(0, 2).map((t) => <span key={t} className="badge">{TAG_LABEL[t]}</span>)}
          </div>
          <img key={active} src={gallery[active]} alt={p.name} />
        </div>
      </div>

      {/* info */}
      <div>
        <h1 className={s.title}>{p.name}</h1>
        <div className={s.meta}>
          <span className={s.rate}><Stars value={p.rating} size={16} /> {p.rating.toFixed(1)}</span>
          <span>· {p.reviews} {reviewsWord(p.reviews)}</span>
          <span className={s.code}>· Артикул: {p.code}</span>
        </div>
        <p className={s.short}>{p.short}</p>

        <div className={s.priceBox}>
          <span className={s.price}>{formatPrice(p.price)}</span>
          {p.oldPrice && <span className={s.old}>{formatPrice(p.oldPrice)}</span>}
          {save > 0 && <span className={s.save}>−{save}%</span>}
        </div>

        <div className={s.stock}><i /> В наявності · готове до відправки сьогодні</div>

        {p.colors && p.colors.length > 0 && (
          <>
            <div className={s.optTitle}>Колір: <b style={{ color: 'var(--text)' }}>{color}</b></div>
            <div className={s.swatches}>
              {p.colors.map((c) => (
                <button key={c.name} className={`${s.swatch} ${color === c.name ? s.swatchActive : ''}`} onClick={() => setColor(c.name)}>
                  <i style={{ background: c.hex }} /> {c.name}
                </button>
              ))}
            </div>
          </>
        )}

        <div className={s.buyRow}>
          <div className={s.qty}>
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Менше"><I.Minus size={18} /></button>
            <span>{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} aria-label="Більше"><I.Plus size={18} /></button>
          </div>
          <button
            className="btn btn--lg"
            style={{ flex: 1, minWidth: 200 }}
            onClick={() => add({ slug: p.slug, name: p.name, code: p.code, price: p.price, image: p.image, color }, qty)}
          >
            <I.Cart size={20} /> Додати в кошик
          </button>
        </div>

        <div className={s.actions}>
          <button className={s.actBtn}><I.Heart size={18} /> В обране</button>
          <button className={s.actBtn}><I.Compare size={18} /> Порівняти</button>
        </div>

        <div className={s.assure}>
          <div className={s.assureItem}><span className="ic"><I.Truck size={22} /></span><span><b>Доставка</b><span>Нова Пошта, 1–2 дні</span></span></div>
          <div className={s.assureItem}><span className="ic"><I.Shield size={22} /></span><span><b>Гарантія</b><span>Офіційна, до 25 років</span></span></div>
          <div className={s.assureItem}><span className="ic"><I.Box size={22} /></span><span><b>Оплата</b><span>Карткою або при отриманні</span></span></div>
        </div>
      </div>
    </div>
  );
}
