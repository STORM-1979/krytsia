'use client';

import { useState } from 'react';
import s from './Footer.module.css';

export default function SubscribeForm() {
  const [done, setDone] = useState(false);
  return (
    <form className={s.subForm} onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <input type="email" placeholder="Ваш e-mail" aria-label="E-mail" required />
      <button className="btn btn--lg" type="submit">{done ? 'Готово ✓' : 'Підписатися'}</button>
    </form>
  );
}
