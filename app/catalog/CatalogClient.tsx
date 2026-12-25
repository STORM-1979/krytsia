'use client';

import { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import s from './catalog.module.css';
import ProductCard from '@/components/ProductCard';
import * as I from '@/components/Icons';
import { PRODUCTS, CATEGORIES } from '@/lib/data';
import { productsWord } from '@/lib/plural';

const SORTS = [
  { key: 'pop', label: 'Популярні' },
  { key: 'new', label: 'Новинки' },
  { key: 'cheap', label: 'Спочатку дешевші' },
  { key: 'exp', label: 'Спочатку дорожчі' },
  { key: 'rating', label: 'За рейтингом' },
];
const TAGS = [
  { key: 'new', label: 'Новинки' },
  { key: 'hit', label: 'Хіти' },
  { key: 'sale', label: 'Акції' },
  { key: 'top', label: 'Топ' },
];
const PRICE_MAX = 2200;

export default function CatalogClient() {
  const sp = useSearchParams();
  const initialCat = sp.get('cat') ?? '';
  const initialTag = sp.get('tag') ?? '';
  const q = (sp.get('q') ?? '').toLowerCase();

  const [cats, setCats] = useState<string[]>(initialCat ? [initialCat] : []);
  const [tags, setTags] = useState<string[]>(initialTag ? [initialTag] : []);
  const [inStock, setInStock] = useState(false);
  const [max, setMax] = useState(PRICE_MAX);
  const [sort, setSort] = useState('pop');
  const [drawer, setDrawer] = useState(false);

  // keep in sync if the user navigates via header links
  useEffect(() => { setCats(initialCat ? [initialCat] : []); setTags(initialTag ? [initialTag] : []); }, [initialCat, initialTag]);

  const toggle = (arr: string[], v: string, set: (x: string[]) => void) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const list = useMemo(() => {
    let out = PRODUCTS.filter((p) => {
      if (cats.length && !cats.includes(p.category)) return false;
      if (tags.length && !tags.some((t) => p.tags.includes(t as never))) return false;
      if (inStock && !p.inStock) return false;
      if (p.price > max) return false;
      if (q && !(`${p.name} ${p.code} ${p.short}`.toLowerCase().includes(q))) return false;
      return true;
    });
    out = [...out];
    if (sort === 'cheap') out.sort((a, b) => a.price - b.price);
    else if (sort === 'exp') out.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') out.sort((a, b) => b.rating - a.rating);
    else if (sort === 'new') out.sort((a, b) => Number(b.tags.includes('new')) - Number(a.tags.includes('new')));
    else out.sort((a, b) => b.reviews - a.reviews);
    return out;
  }, [cats, tags, inStock, max, sort, q]);

  const activeCat = CATEGORIES.find((c) => c.slug === cats[0]);
  const title = q ? `Пошук: «${q}»` : activeCat ? activeCat.title : 'Усі товари';
  const reset = () => { setCats([]); setTags([]); setInStock(false); setMax(PRICE_MAX); };

  const aside = (
    <aside className={`${s.aside} ${drawer ? s.asideOpen : ''}`}>
      <div className={s.fblock}>
        <div className={s.ftitle}>Ціна, грн</div>
        <div className={s.priceInputs}>
          <input type="number" value={0} readOnly aria-label="Від" />
          <span>—</span>
          <input type="number" value={max} onChange={(e) => setMax(Number(e.target.value) || PRICE_MAX)} aria-label="До" />
        </div>
        <input className={s.range} type="range" min={200} max={PRICE_MAX} step={10} value={max} onChange={(e) => setMax(Number(e.target.value))} />
      </div>

      <div className={s.fblock}>
        <div className={s.ftitle}>Категорія</div>
        {CATEGORIES.map((c) => {
          const n = PRODUCTS.filter((p) => p.category === c.slug).length;
          if (!n) return null;
          return (
            <label key={c.slug} className={s.opt}>
              <input type="checkbox" checked={cats.includes(c.slug)} onChange={() => toggle(cats, c.slug, setCats)} />
              {c.title} <span className={s.optCount}>{n}</span>
            </label>
          );
        })}
      </div>

      <div className={s.fblock}>
        <div className={s.ftitle}>Мітки</div>
        <div className={s.chipRow}>
          {TAGS.map((t) => (
            <button key={t.key} className={`${s.chip} ${tags.includes(t.key) ? s.chipActive : ''}`} onClick={() => toggle(tags, t.key, setTags)}>{t.label}</button>
          ))}
        </div>
      </div>

      <div className={s.fblock}>
        <div className={s.ftitle}>Наявність</div>
        <label className={s.opt}>
          <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
          Тільки в наявності
        </label>
      </div>

      <button className={s.reset} onClick={reset}>Скинути фільтри</button>
    </aside>
  );

  return (
    <>
      <div className={s.top}>
        <div className="container">
          <nav className={s.crumb}>
            <Link href="/">Головна</Link> <I.ChevronRight size={13} /> <span>Каталог</span>
            {activeCat && <><I.ChevronRight size={13} /> <span>{activeCat.title}</span></>}
          </nav>
          <h1 className={s.h1}>{title.includes('«') ? title : <>{title} <b>Krytsia</b></>}</h1>
          <p className={s.count}>{list.length} {productsWord(list.length)}</p>
        </div>
      </div>

      <div className="container">
        <div className={s.layout}>
          <div className={`${s.scrim} ${drawer ? s.scrimOpen : ''}`} onClick={() => setDrawer(false)} />
          {aside}

          <div>
            <div className={s.bar}>
              <button className={`${s.sortTab} ${s.mobileFilterBtn}`} onClick={() => setDrawer(true)}>
                <I.Filter size={18} /> Фільтри
              </button>
              <div className={s.sortTabs}>
                {SORTS.map((so) => (
                  <button key={so.key} className={`${s.sortTab} ${sort === so.key ? s.sortActive : ''}`} onClick={() => setSort(so.key)}>{so.label}</button>
                ))}
              </div>
              <span className={s.shown}>Показано {list.length}</span>
            </div>

            {list.length ? (
              <div className={s.grid}>
                {list.map((p) => <ProductCard key={p.slug} p={p} />)}
              </div>
            ) : (
              <div className={s.empty}>
                <p style={{ fontWeight: 700, fontSize: 18, color: 'var(--text)' }}>Нічого не знайдено</p>
                <p style={{ marginTop: 8 }}>Спробуйте змінити фільтри або скинути їх.</p>
                <button className="btn" style={{ marginTop: 18 }} onClick={reset}>Скинути фільтри</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
