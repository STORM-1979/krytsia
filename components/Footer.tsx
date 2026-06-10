import Link from 'next/link';
import s from './Footer.module.css';
import Logo from './Logo';
import * as I from './Icons';
import SubscribeForm from './SubscribeForm';
import { CATEGORIES } from '@/lib/data';

const SOCIAL = [
  { src: '/social/facebook.svg', href: '#', label: 'Facebook' },
  { src: '/social/instagram.svg', href: '#', label: 'Instagram' },
  { src: '/social/telegram.svg', href: '#', label: 'Telegram' },
  { src: '/social/viber.svg', href: '#', label: 'Viber' },
  { src: '/social/youtube.svg', href: '#', label: 'YouTube' },
];
const PAY = ['/pay/visa.svg', '/pay/mastercard.svg', '/pay/gpay.svg', '/pay/apay.svg'];
const INFO = ['Про бренд', 'Доставка', 'Оплата', 'Гарантія та ремонт', 'Повернення', 'Контакти'];
const HELP = ['Як обрати ніж', 'Догляд за клинком', 'Питання та відповіді', 'Стати дилером', 'Гуртовим клієнтам', 'Відгуки'];

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className="container">
        <div className={s.inner}>
          {/* subscribe / contact */}
          <div className={s.cta}>
            <div>
              <h3 className={s.ctaTitle}>Будьте в курсі новинок і знижок</h3>
              <p className={s.ctaText}>Підпишіться — і першими дізнавайтеся про надходження, акції та корисні поради щодо догляду за інструментом.</p>
            </div>
            <SubscribeForm />
          </div>

          {/* columns */}
          <div className={s.cols}>
            <div className={s.brandCol}>
              <Link href="/" className={s.logo}><Logo height={36} /></Link>
              <p className={s.brandText}>
                Магазин ножів, мультитулів та спорядження. Тільки оригінальна продукція з офіційною гарантією й чесним сервісом.
              </p>
              <div className={s.contacts}>
                <a href="tel:+380800000000" className={s.contact}>
                  <span className={s.ico}><I.Phone size={20} /></span>
                  <span style={{ display: 'block' }}>0 800 00 00 00<span>Безкоштовно по Україні</span></span>
                </a>
                <a href="mailto:info@krytsia.ua" className={s.contact}>
                  <span className={s.ico}><I.User size={20} /></span>
                  <span style={{ display: 'block' }}>info@krytsia.ua<span>Пишіть будь-коли</span></span>
                </a>
              </div>
              <div className={s.social}>
                {SOCIAL.map((sx) => (
                  <a key={sx.label} href={sx.href} aria-label={sx.label}><img src={sx.src} alt="" /></a>
                ))}
              </div>
            </div>

            <div className={s.col}>
              <div className={s.colTitle}>Каталог</div>
              {CATEGORIES.map((c) => <Link key={c.slug} href={`/catalog?cat=${c.slug}`}>{c.title}</Link>)}
            </div>
            <div className={s.col}>
              <div className={s.colTitle}>Інформація</div>
              {INFO.map((x) => <a key={x}>{x}</a>)}
            </div>
            <div className={s.col}>
              <div className={s.colTitle}>Сервіс</div>
              {HELP.map((x) => <a key={x}>{x}</a>)}
            </div>
          </div>
        </div>
      </div>

      <div className={s.wordmark} aria-hidden>KRYTSIA</div>

      <div className="container">
        <div className={s.bottom}>
          <span>© {new Date().getFullYear()} Krytsia. Усі права захищено.</span>
          <div className={s.pay}>
            {PAY.map((p) => <img key={p} src={p} alt="Спосіб оплати" />)}
          </div>
          <span className={s.credit}>Розробка — <a href="#">Paliy</a></span>
        </div>
      </div>
    </footer>
  );
}
