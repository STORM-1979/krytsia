import Link from 'next/link';
import s from './home.module.css';
import Reveal from '../Reveal';
import { ArrowRight } from '../Icons';

const CARDS = [
  { title: 'Гостро як із заводу', text: 'Системи й камені, що повертають лезу ідеальну кромку.', img: '/cat/clean/sharpeners.webp', href: '/catalog?cat=sharpeners' },
  { title: 'Один інструмент — десятки задач', text: 'Мультитули, що замінюють цілу майстерню у кишені.', img: '/cat/clean/multitools.webp', href: '/catalog?cat=multitools' },
  { title: 'Готові до виправ', text: 'Спорядження, перевірене полем і часом.', img: '/tex/clean/about-photo.webp', href: '/catalog?cat=gear' },
];

export default function FeatureCards() {
  return (
    <section className="section">
      <div className="container">
        <div className={s.features}>
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={(i + 1) as 1 | 2 | 3}>
              <Link href={c.href} className={s.feature} style={{ display: 'block', height: '100%' }}>
                <img src={c.img} alt={c.title} />
                <div className={s.featureBody}>
                  <h3 className={s.featureTitle}>{c.title}</h3>
                  <p className={s.featureText}>{c.text}</p>
                  <span className={s.hcardLink} style={{ marginTop: 14 }}>Перейти <ArrowRight size={18} /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
