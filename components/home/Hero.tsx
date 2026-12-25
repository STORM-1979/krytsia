import Link from 'next/link';
import s from './home.module.css';
import { ArrowRight } from '../Icons';
import Reveal from '../Reveal';

export default function Hero() {
  return (
    <section className={`${s.hero}`}>
      <div className="container">
        <Reveal className={s.heroGrid} style={{ opacity: undefined }}>
          {/* card 1 — new pouches */}
          <Link href="/catalog?cat=accessories" className={s.hcard}>
            <img className="bg" src="/cat/clean/accessories.webp" alt="" />
            <span className={`badge ${s.cardBadge}`}>Новинка</span>
            <h3 className={s.hcardTitle}>Чохли з MOLLE-кріпленням</h3>
            <p className={s.hcardText}>Надійне носіння ножа чи мультитула — завжди під рукою.</p>
            <span className={s.hcardLink}>Детальніше <ArrowRight size={18} /></span>
          </Link>

          {/* card 2 — brand */}
          <Link href="/catalog" className={`${s.hcard} ${s.hbrand}`}>
            <img className="bg" src="/cat/knives.webp" alt="" />
            <span className={s.hbrandMark}>KRYTSIA</span>
            <p className={s.hcardText}>Сталь, що не підведе. Клинки для щодення й виправ.</p>
            <span className={s.hcardLink}>До каталогу <ArrowRight size={18} /></span>
          </Link>

          {/* card 3 — engraving */}
          <Link href="/catalog?cat=engraving" className={s.hcard}>
            <img className="bg" src="/cat/engraving.webp" alt="" />
            <h3 className={s.hcardTitle}>Додайте <span className="accent">персоналізацію</span></h3>
            <p className={s.hcardText}>Логотип, ініціали чи напис — зробіть річ по-справжньому своєю.</p>
            <span className={s.hcardLink}>Замовити гравіювання <ArrowRight size={18} /></span>
          </Link>

          {/* card 4 — dark style */}
          <Link href="/catalog?cat=gear" className={s.hcard}>
            <img className="bg" src="/cat/clean/gear.webp" alt="" />
            <h3 className={s.hcardTitle}>Темний стиль у дії</h3>
            <p className={s.hcardText}>Тактичні клинки з чорним покриттям і характером.</p>
            <span className={s.hcardLink}>Дивитися <ArrowRight size={18} /></span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
