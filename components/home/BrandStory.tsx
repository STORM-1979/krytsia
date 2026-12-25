import s from './home.module.css';
import Reveal from '../Reveal';
import CountUp from '../CountUp';

export default function BrandStory() {
  return (
    <section className={`section ${s.story}`}>
      <div className="container">
        <div className={s.storyInner}>
          <Reveal>
            <span className="eyebrow">Про Krytsia</span>
            <h2 className={s.storyTitle} style={{ marginTop: 12 }}>
              Krytsia — вибір тих, хто цінує <span className="accent">якість і практичність</span>
            </h2>
            <p className={s.storyText}>
              Ми зібрали інструмент, на який можна покластися щодня: ножі, мультитули,
              точила та спорядження з перевіреної сталі. Кожна позиція проходить контроль
              якості, а офіційна гарантія підтверджує: ми відповідаємо за те, що продаємо.
            </p>
            <p className={s.storyText}>
              Від кишенькового EDC до похідного набору — підкажемо, порівняємо й допоможемо
              обрати саме те, що пасуватиме вашим завданням.
            </p>
            <div className={s.storyStats}>
              <div>
                <div className={s.statNum}><CountUp to={15} /><span className="accent">+</span></div>
                <div className={s.statLabel}>років на ринку</div>
              </div>
              <div>
                <div className={s.statNum}><CountUp to={500} /><span className="accent">+</span></div>
                <div className={s.statLabel}>моделей у наявності</div>
              </div>
              <div>
                <div className={s.statNum}><CountUp to={25} /></div>
                <div className={s.statLabel}>років гарантії</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={2}>
            <div className={s.storyImages}>
              <div><img src="/cat/knives.webp" alt="Ножі Krytsia" /></div>
              <div><img src="/cat/clean/multitools.webp" alt="Мультитули Krytsia" /></div>
              <div><img src="/tex/clean/about-photo.webp" alt="Спорядження Krytsia" /></div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
