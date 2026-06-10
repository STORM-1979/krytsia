import { Star } from './Icons';

export default function Stars({ value, size = 15 }: { value: number; size?: number }) {
  return (
    <span style={{ display: 'inline-flex', gap: 1, position: 'relative' }} aria-label={`${value} з 5`}>
      <span style={{ display: 'inline-flex', gap: 1, color: '#d7d8da' }}>
        {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={size} />)}
      </span>
      <span style={{ position: 'absolute', inset: 0, overflow: 'hidden', width: `${(value / 5) * 100}%`, display: 'inline-flex', gap: 1, color: '#ffb100' }}>
        {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={size} />)}
      </span>
    </span>
  );
}
