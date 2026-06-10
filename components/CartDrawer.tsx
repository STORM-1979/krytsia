'use client';

import s from './CartDrawer.module.css';
import * as I from './Icons';
import { useCart } from './CartContext';
import { formatPrice } from '@/lib/data';

export default function CartDrawer() {
  const { items, total, open, setOpen, setQty, remove, count } = useCart();
  const FREE = 1500;
  const left = Math.max(0, FREE - total);

  return (
    <>
      <div className={`${s.scrim} ${open ? s.scrimOpen : ''}`} onClick={() => setOpen(false)} />
      <aside className={`${s.panel} ${open ? s.panelOpen : ''}`} aria-hidden={!open} aria-label="Кошик">
        <div className={s.head}>
          <div className={s.title}><I.Cart size={22} /> Кошик <span>· {count}</span></div>
          <button className={s.close} onClick={() => setOpen(false)} aria-label="Закрити"><I.Close size={22} /></button>
        </div>

        {items.length === 0 ? (
          <div className={s.empty}>
            <span className={s.ic}><I.Cart size={34} /></span>
            <div>
              <p style={{ fontWeight: 700, color: 'var(--text)', fontSize: 17 }}>Кошик порожній</p>
              <p style={{ marginTop: 6 }}>Додайте товари з каталогу — вони з’являться тут.</p>
            </div>
            <button className="btn" onClick={() => setOpen(false)}>До каталогу</button>
          </div>
        ) : (
          <>
            <div className={s.items}>
              {items.map((it) => (
                <div className={s.item} key={`${it.slug}-${it.color}`}>
                  <div className={s.thumb}><img src={it.image} alt={it.name} /></div>
                  <div>
                    <div className={s.iname}>{it.name}</div>
                    <div className={s.imeta}>{it.code}{it.color ? ` · ${it.color}` : ''}</div>
                    <div className={s.iprice}>{formatPrice(it.price)}</div>
                  </div>
                  <div className={s.right}>
                    <button className={s.remove} onClick={() => remove(it.slug, it.color)}>Прибрати</button>
                    <div className={s.qty}>
                      <button onClick={() => setQty(it.slug, it.color, it.qty - 1)} aria-label="Менше"><I.Minus size={15} /></button>
                      <span>{it.qty}</span>
                      <button onClick={() => setQty(it.slug, it.color, it.qty + 1)} aria-label="Більше"><I.Plus size={15} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className={s.foot}>
              <div className={s.totalRow}>
                <span style={{ fontWeight: 600, color: 'var(--text-2)' }}>Разом</span>
                <b>{formatPrice(total)}</b>
              </div>
              <button className="btn btn--lg btn--block">Оформити замовлення <I.ArrowRight size={18} /></button>
              <p className={s.note}>
                {left > 0
                  ? `Додайте ще на ${formatPrice(left)} для безкоштовної доставки`
                  : 'Вітаємо — доставка безкоштовна! 🎉'}
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
