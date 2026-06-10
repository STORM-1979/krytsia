import s from './home.module.css';
import Reveal from '../Reveal';
import * as I from '../Icons';
import { BENEFITS } from '@/lib/data';

const ICO: Record<string, React.ReactNode> = {
  shield: <I.Shield size={26} />, truck: <I.Truck size={26} />, star: <I.Star size={24} />, box: <I.Box size={26} />,
};

export default function Benefits() {
  return (
    <section className={`${s.benefits}`}>
      <div className="container" style={{ paddingBlock: 18 }}>
        <div className={s.benefitsGrid}>
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={(i + 1) as 1 | 2 | 3 | 4} className={s.benefit}>
              <span className={s.benefitIco} style={{ color: '#fff' }}>{ICO[b.icon]}</span>
              <span>
                <span className={s.benefitTitle} style={{ display: 'block' }}>{b.title}</span>
                <span className={s.benefitText} style={{ display: 'block' }}>{b.text}</span>
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
