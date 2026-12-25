'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import s from './Header.module.css';
import Logo from './Logo';
import * as I from './Icons';
import { useCart } from './CartContext';
import { MEGA, QUICK_LINKS, TOP_NAV } from '@/lib/nav';

export default function Header() {
  const [promo, setPromo] = useState(true);
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeCat, setActiveCat] = useState(MEGA[0].slug);
  const [drawer, setDrawer] = useState(false);
  const [q, setQ] = useState('');
  const router = useRouter();
  const closeTimer = useRef<number | null>(null);
  const hoverOpened = useRef(false); // menu was opened by hover: the first click must not close it
  const { count, setOpen } = useCart();

  const openMega = () => { if (closeTimer.current) window.clearTimeout(closeTimer.current); setMegaOpen(true); };
  const closeMega = () => { closeTimer.current = window.setTimeout(() => setMegaOpen(false), 120); };

  const enterMega = () => { hoverOpened.current = true; openMega(); };
  const clickMega = () => {
    if (hoverOpened.current) { hoverOpened.current = false; openMega(); } else setMegaOpen((v) => !v);
  };

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(q.trim() ? `/catalog?q=${encodeURIComponent(q.trim())}` : '/catalog');
  };

  const active = MEGA.find((m) => m.slug === activeCat) ?? MEGA[0];

  return (
    <header className={s.header}>
      {/* promo */}
      {promo && (
        <div className={s.promo}>
          <div className="container">
            <div className={s.promoRow}>
              <I.Truck size={18} className={s.promoIcon} />
              <span>Безкоштовна доставка від <b>1 500 грн</b> — додайте улюблене до кошика й заощаджуйте.</span>
              <button className={s.promoClose} onClick={() => setPromo(false)} aria-label="Закрити">
                <I.Close size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* top nav */}
      <div className={s.topnav}>
        <div className="container">
          <div className={s.topRow}>
            <nav className={s.topLinks}>
              {TOP_NAV.map((t) => (
                <div key={t.label} className={s.topItem}>
                  <span className={s.topLink} role="button" tabIndex={0}>
                    {t.label}
                    {t.dropdown && <I.ChevronDown size={14} />}
                  </span>
                  {t.dropdown && (
                    <div className={s.topDrop}>
                      {t.dropdown.map((d) => <span key={d}>{/* placeholder page */}<a>{d}</a></span>)}
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <div className={s.topRight}>
              <a href="tel:+380800000000" className={s.phone}>0 800 00 00 00</a>
              <span className={s.hours}>Пн–Нд з 9 до 18</span>
              <span className={s.lang}>UA <I.ChevronDown size={13} /></span>
            </div>
          </div>
        </div>
      </div>

      {/* sticky: main bar + quick strip + mega */}
      <div className={s.stick}>
        <div className="container">
          <div className={s.mainRow}>
            <button className={s.burger} onClick={() => setDrawer(true)} aria-label="Меню"><I.Menu size={24} /></button>

            <Link href="/" className={s.logo}><Logo height={34} /></Link>

            <div className={s.megaWrap} onMouseEnter={enterMega} onMouseLeave={closeMega}>
              <button
                className={`${s.catBtn} ${megaOpen ? s.catBtnActive : ''}`}
                onClick={clickMega}
                aria-expanded={megaOpen}
              >
                <I.Grid size={20} className={s.bars} /> Каталог <I.ChevronDown size={16} />
              </button>

              <div
                className={`${s.mega} ${megaOpen ? s.megaOpen : ''}`}
                onMouseEnter={openMega}
                onMouseLeave={closeMega}
              >
                <div className={s.megaCats}>
                  {MEGA.map((m) => (
                    <button
                      key={m.slug}
                      className={`${s.megaCat} ${activeCat === m.slug ? s.megaCatActive : ''}`}
                      onMouseEnter={() => setActiveCat(m.slug)}
                      onClick={() => { router.push(`/catalog?cat=${m.slug}`); setMegaOpen(false); }}
                    >
                      <img src={m.icon} alt="" /> {m.title}
                      <I.ChevronRight size={16} />
                    </button>
                  ))}
                </div>
                <div className={s.megaPanel}>
                  <div className={s.megaGrid}>
                    {active.groups.map((g) => (
                      <div key={g.title}>
                        <div className={s.megaGroupTitle}>{g.title}</div>
                        {g.links.map((l) => (
                          <Link key={l} href={`/catalog?cat=${active.slug}`} className={s.megaLink} onClick={() => setMegaOpen(false)}>{l}</Link>
                        ))}
                      </div>
                    ))}
                    {active.featured && (
                      <div className={s.megaFoot}>
                        <Link href={active.featured.href} className="btn btn--light" onClick={() => setMegaOpen(false)}>
                          {active.featured.label} <I.ArrowRight size={18} />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <form className={s.searchWrap} onSubmit={submitSearch}>
              <div className={s.search}>
                <I.Search size={20} className={s.searchIcon} />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Знайти ніж, мультитул або точило…"
                  aria-label="Пошук товарів"
                />
                <button type="submit" className={s.searchGo} aria-label="Шукати"><I.Search size={20} /></button>
              </div>
            </form>

            <div className={s.tools}>
              <button className="iconbtn" aria-label="Профіль"><I.User size={22} /></button>
              <button className="iconbtn" aria-label="Порівняння"><I.Compare size={22} /></button>
              <button className="iconbtn" aria-label="Обране"><I.Heart size={22} /></button>
              <button className={`${s.cartBtn}`} onClick={() => setOpen(true)} aria-label="Кошик">
                <I.Cart size={22} />
                <span className={s.cartLabel}>Кошик</span>
                {count > 0 && <span className={s.cartCount}>{count}</span>}
              </button>
            </div>
          </div>
        </div>

        {/* quick strip */}
        <div className={s.quick}>
          <div className="container">
            <div className={s.quickRow}>
              {QUICK_LINKS.map((l) => (
                <Link key={l.label} href={l.href} className={`${s.quickItem} ${l.accent ? s.quickAccent : ''}`}>
                  <img src={l.icon} alt="" /> {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* mobile drawer */}
      <div className={`${s.scrim} ${drawer ? s.scrimOpen : ''}`} onClick={() => setDrawer(false)} />
      <aside className={`${s.drawer} ${drawer ? s.drawerOpen : ''}`} aria-hidden={!drawer}>
        <div className={s.drawerHead}>
          <Logo height={30} />
          <button className={s.drawerClose} onClick={() => setDrawer(false)} aria-label="Закрити"><I.Close size={22} /></button>
        </div>
        {MEGA.map((m) => (
          <Link key={m.slug} href={`/catalog?cat=${m.slug}`} className={s.drawerCat} onClick={() => setDrawer(false)}>
            <img src={m.icon} alt="" /> {m.title}
          </Link>
        ))}
        <div className={s.drawerSection}>Інформація</div>
        {TOP_NAV.map((t) => <a key={t.label} className={s.drawerLink}>{t.label}</a>)}
        <a href="tel:+380800000000" className={`${s.phone}`} style={{ padding: '14px 12px' }}>0 800 00 00 00</a>
      </aside>
    </header>
  );
}
