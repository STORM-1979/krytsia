'use client';

import { useEffect, useRef, type ReactNode, type ElementType } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
  delay?: 1 | 2 | 3 | 4 | 5;
  as?: ElementType;
  style?: React.CSSProperties;
};

/**
 * Scroll reveal. Uses IntersectionObserver where available and a
 * getBoundingClientRect + interval fallback for renderers that never
 * fire IO (the in-app preview). Either path just toggles `.is-in`.
 */
export default function Reveal({ children, className = '', delay, as: Tag = 'div', style }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => el.classList.add('is-in');

    // already in view on mount
    const inView = () => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.92 && r.bottom > 0;
    };
    if (inView()) { show(); return; }

    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => entries.forEach((e) => { if (e.isIntersecting) { show(); io?.disconnect(); } }),
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
      );
      io.observe(el);
    }
    // fallback poll (covers preview renderer + IO no-shows)
    const id = window.setInterval(() => { if (inView()) { show(); window.clearInterval(id); io?.disconnect(); } }, 250);
    return () => { io?.disconnect(); window.clearInterval(id); };
  }, []);

  const cls = ['reveal', delay ? `reveal-d${delay}` : '', className].filter(Boolean).join(' ');
  return (
    <Tag ref={ref} className={cls} style={style}>
      {children}
    </Tag>
  );
}
