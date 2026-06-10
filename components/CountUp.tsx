'use client';

import { useEffect, useRef, useState } from 'react';

/** Count-up that fires when scrolled into view. Tick-counted interval
 *  (not rAF — throttled in the preview renderer) for steady progress. */
export default function CountUp({ to, suffix = '', prefix = '', duration = 1400 }: {
  to: number; suffix?: string; prefix?: string; duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const inView = () => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.92 && r.bottom > 0;
    };
    const run = () => {
      if (done.current) return;
      done.current = true;
      const steps = 40;
      const stepMs = duration / steps;
      let i = 0;
      const id = window.setInterval(() => {
        i++;
        const p = i / steps;
        const eased = 1 - Math.pow(1 - p, 3);
        setVal(Math.round(to * eased));
        if (i >= steps) { setVal(to); window.clearInterval(id); }
      }, stepMs);
    };
    if (inView()) run();
    const poll = window.setInterval(() => { if (inView()) { run(); window.clearInterval(poll); } }, 200);
    return () => window.clearInterval(poll);
  }, [to, duration]);

  return <span ref={ref}>{prefix}{val.toLocaleString('uk-UA')}{suffix}</span>;
}
