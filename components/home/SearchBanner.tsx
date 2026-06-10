'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import s from './home.module.css';
import { Search } from '../Icons';

const CHIPS = ['Складані ножі', 'Мультитули', 'Точила', 'Спорядження', 'Аксесуари'];

export default function SearchBanner() {
  const [q, setQ] = useState('');
  const router = useRouter();
  return (
    <section className="container">
      <div className={s.searchBanner}>
        <div className={s.sbInner}>
          <h2 className={s.sbTitle}>Не знаєте, що обрати? Скористайтеся пошуком</h2>
          <p className={s.sbText}>Введіть назву, артикул або характеристику — і ми підкажемо найкращий варіант.</p>
          <form
            className={s.sbForm}
            onSubmit={(e) => { e.preventDefault(); router.push(q.trim() ? `/catalog?q=${encodeURIComponent(q.trim())}` : '/catalog'); }}
          >
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Наприклад: складаний ніж K704" aria-label="Пошук" />
            <button className="btn btn--lg" type="submit"><Search size={20} /> Знайти</button>
          </form>
          <div className={s.sbChips}>
            {CHIPS.map((c) => <Link key={c} href={`/catalog?q=${encodeURIComponent(c)}`} className={s.sbChip}>{c}</Link>)}
          </div>
          <p className={s.sbPhone}>Або зателефонуйте: <b>0 800 00 00 00</b></p>
        </div>
      </div>
    </section>
  );
}
