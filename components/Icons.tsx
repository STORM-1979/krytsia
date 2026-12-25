/* Inline SVG icon set — replaces the source's icon font with clean originals. */
type P = { size?: number; className?: string; strokeWidth?: number };

const base = (size = 22) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
});
const stroke = (w = 1.8) => ({
  stroke: 'currentColor', strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
});

export const Search = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><circle cx="11" cy="11" r="7" {...stroke(strokeWidth)} /><path d="m20 20-3.2-3.2" {...stroke(strokeWidth)} /></svg>
);
export const User = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="8" r="3.6" {...stroke(strokeWidth)} /><path d="M5 20c.7-3.6 3.5-5.5 7-5.5s6.3 1.9 7 5.5" {...stroke(strokeWidth)} /></svg>
);
export const Compare = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="M4 8h12m0 0-3-3m3 3-3 3M20 16H8m0 0 3-3m-3 3 3 3" {...stroke(strokeWidth)} /></svg>
);
export const Heart = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="M12 20S4 15 4 9.4A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.4C20 15 12 20 12 20Z" {...stroke(strokeWidth)} /></svg>
);
export const Cart = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="M3 4h2.2l1.8 11.2a1.5 1.5 0 0 0 1.5 1.3h8.4a1.5 1.5 0 0 0 1.5-1.2L20.5 7H6.3" {...stroke(strokeWidth)} /><circle cx="9.5" cy="20" r="1.4" fill="currentColor" /><circle cx="17.5" cy="20" r="1.4" fill="currentColor" /></svg>
);
export const Mic = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><rect x="9" y="3" width="6" height="11" rx="3" {...stroke(strokeWidth)} /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" {...stroke(strokeWidth)} /></svg>
);
export const ChevronDown = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="m6 9 6 6 6-6" {...stroke(strokeWidth)} /></svg>
);
export const ChevronRight = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="m9 6 6 6-6 6" {...stroke(strokeWidth)} /></svg>
);
export const ArrowRight = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="M4 12h15m0 0-6-6m6 6-6 6" {...stroke(strokeWidth)} /></svg>
);
export const ArrowUpRight = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="M7 17 17 7m0 0H8m9 0v9" {...stroke(strokeWidth)} /></svg>
);
export const Phone = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="M6.5 4h3l1.4 4-2 1.4a11 11 0 0 0 5.2 5.2l1.4-2 4 1.4v3a2 2 0 0 1-2.1 2A16 16 0 0 1 4.5 6.1 2 2 0 0 1 6.5 4Z" {...stroke(strokeWidth)} /></svg>
);
export const Close = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="M6 6l12 12M18 6 6 18" {...stroke(strokeWidth)} /></svg>
);
export const Plus = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="M12 5v14M5 12h14" {...stroke(strokeWidth)} /></svg>
);
export const Minus = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="M5 12h14" {...stroke(strokeWidth)} /></svg>
);
export const Menu = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="M4 7h16M4 12h16M4 17h16" {...stroke(strokeWidth)} /></svg>
);
export const Grid = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="M4 5h6v6H4zM14 5h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" {...stroke(strokeWidth)} /></svg>
);
export const Filter = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="M4 6h16M7 12h10M10 18h4" {...stroke(strokeWidth)} /></svg>
);
export const Star = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className} style={{ flex: 'none' }}><path d="M12 3.5l2.5 5.1 5.6.8-4 3.9 1 5.6L12 16.9 6.9 19l1-5.6-4-3.9 5.6-.8z" fill="currentColor" /></svg>
);
export const Shield = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="M12 3l7 2.5v5.5c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V5.5z" {...stroke(strokeWidth)} /><path d="m9 12 2 2 4-4" {...stroke(strokeWidth)} /></svg>
);
export const Truck = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" {...stroke(strokeWidth)} /><circle cx="7" cy="18" r="1.6" {...stroke(strokeWidth)} /><circle cx="17.5" cy="18" r="1.6" {...stroke(strokeWidth)} /></svg>
);
export const Box = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="M12 3 4 7v10l8 4 8-4V7zM4 7l8 4 8-4M12 11v10" {...stroke(strokeWidth)} /></svg>
);
export const Check = ({ size, className, strokeWidth }: P) => (
  <svg {...base(size)} className={className}><path d="m5 12 4.5 4.5L19 7" {...stroke(strokeWidth)} /></svg>
);

export const ICONS = { Search, User, Compare, Heart, Cart, Mic, ChevronDown, ChevronRight, ArrowRight, ArrowUpRight, Phone, Close, Plus, Minus, Menu, Grid, Filter, Star, Shield, Truck, Box, Check };
