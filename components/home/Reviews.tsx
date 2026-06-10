import s from './home.module.css';
import Reveal from '../Reveal';
import Stars from '../Stars';
import { ArrowRight } from '../Icons';
import { REVIEWS } from '@/lib/data';

export default function Reviews() {
  return (
    <section className={`section ${s.reviews}`}>
      <div className="container">
        <div className={s.reviewsInner}>
          <div className="sec-head">
            <div>
              <span className="eyebrow">Відгуки</span>
              <h2 className="sec-title" style={{ marginTop: 10, color: '#fff' }}>Що кажуть наші клієнти</h2>
            </div>
            <a className="btn btn--ghost">Усі відгуки <ArrowRight size={18} /></a>
          </div>

          <div className={s.reviewGrid}>
            {REVIEWS.slice(0, 4).map((r, i) => (
              <Reveal key={r.name + i} delay={((i % 2) + 1) as 1 | 2} className={s.review}>
                <div className={s.reviewHead}>
                  <div className={s.reviewer}>
                    <span className={s.reviewerAv}>{r.name.charAt(0)}</span>
                    <span>
                      <span className={s.reviewerName} style={{ display: 'block' }}>{r.name}</span>
                      <span className={s.reviewProduct}>{r.product}</span>
                    </span>
                  </div>
                  <span className={s.reviewDate}>{r.date}</span>
                </div>
                <div style={{ marginBottom: 12 }}><Stars value={r.rating} size={16} /></div>
                <p className={s.reviewText}>{r.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
