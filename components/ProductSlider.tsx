'use client';

import { useRef, useState, useMemo } from 'react';
import s from './ProductSlider.module.css';
import ProductCard from './ProductCard';
import * as I from './Icons';
import type { Product } from '@/lib/data';

type Tab = { key: string; label: string; tag: Product['tags'][number] };

export default function ProductSlider({ products, tabs }: { products: Product[]; tabs?: Tab[] }) {
  const [active, setActive] = useState(tabs ? tabs[0].key : '');
  const trackRef = useRef<HTMLDivElement>(null);

  const list = useMemo(() => {
    if (!tabs) return products;
    const t = tabs.find((x) => x.key === active) ?? tabs[0];
    return products.filter((p) => p.tags.includes(t.tag));
  }, [active, products, tabs]);

  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    tabs?.forEach((t) => { m[t.key] = products.filter((p) => p.tags.includes(t.tag)).length; });
    return m;
  }, [products, tabs]);

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 22 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step * 2, behavior: 'smooth' });
  };

  return (
    <div className={s.wrap}>
      {tabs && (
        <div className={s.tabs}>
          {tabs.map((t) => (
            <button
              key={t.key}
              className={`${s.tab} ${active === t.key ? s.tabActive : ''}`}
              onClick={() => setActive(t.key)}
            >
              {t.label}
              <span className={s.tabCount}>{counts[t.key]}</span>
            </button>
          ))}
          <div style={{ marginLeft: 'auto' }} className={s.arrows}>
            <button className={s.arrow} onClick={() => scroll(-1)} aria-label="Назад"><span style={{ display: 'flex', transform: 'rotate(180deg)' }}><I.ChevronRight size={22} /></span></button>
            <button className={s.arrow} onClick={() => scroll(1)} aria-label="Вперед"><I.ChevronRight size={22} /></button>
          </div>
        </div>
      )}

      <div className={s.track} ref={trackRef}>
        {list.map((p) => <ProductCard key={p.slug} p={p} />)}
      </div>

      {!tabs && (
        <div className={s.arrows} style={{ justifyContent: 'center', marginTop: 26 }}>
          <button className={s.arrow} onClick={() => scroll(-1)} aria-label="Назад"><span style={{ display: 'flex', transform: 'rotate(180deg)' }}><I.ChevronRight size={22} /></span></button>
          <button className={s.arrow} onClick={() => scroll(1)} aria-label="Вперед"><I.ChevronRight size={22} /></button>
        </div>
      )}
    </div>
  );
}
