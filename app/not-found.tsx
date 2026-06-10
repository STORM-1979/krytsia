import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: 'center', minHeight: '52vh', display: 'grid', placeContent: 'center' }}>
      <div className="container">
        <div style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: 'clamp(80px,16vw,180px)', fontWeight: 700, color: 'var(--red)', lineHeight: 1 }}>404</div>
        <h1 style={{ fontSize: 'clamp(22px,3vw,32px)', marginTop: 8 }}>Сторінку не знайдено</h1>
        <p style={{ color: 'var(--text-2)', marginTop: 12, maxWidth: 460, marginInline: 'auto' }}>
          Можливо, її переміщено або вона ще в дорозі. Повертайтеся до каталогу — там точно є щось цікаве.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 26, flexWrap: 'wrap' }}>
          <Link href="/" className="btn">На головну</Link>
          <Link href="/catalog" className="btn btn--light">До каталогу</Link>
        </div>
      </div>
    </section>
  );
}
