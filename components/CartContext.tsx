'use client';

import { createContext, useContext, useEffect, useReducer, useState, type ReactNode } from 'react';

export type CartItem = {
  slug: string;
  name: string;
  code: string;
  price: number;
  image: string;
  color?: string;
  qty: number;
};

type State = { items: CartItem[] };
type Action =
  | { type: 'add'; item: Omit<CartItem, 'qty'>; qty?: number }
  | { type: 'remove'; slug: string; color?: string }
  | { type: 'qty'; slug: string; color?: string; qty: number }
  | { type: 'clear' }
  | { type: 'hydrate'; items: CartItem[] };

const key = (slug: string, color?: string) => `${slug}::${color ?? ''}`;

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'hydrate':
      return { items: action.items };
    case 'add': {
      const k = key(action.item.slug, action.item.color);
      const existing = state.items.find((i) => key(i.slug, i.color) === k);
      if (existing) {
        return {
          items: state.items.map((i) =>
            key(i.slug, i.color) === k ? { ...i, qty: i.qty + (action.qty ?? 1) } : i
          ),
        };
      }
      return { items: [...state.items, { ...action.item, qty: action.qty ?? 1 }] };
    }
    case 'remove':
      return { items: state.items.filter((i) => key(i.slug, i.color) !== key(action.slug, action.color)) };
    case 'qty':
      return {
        items: state.items
          .map((i) => (key(i.slug, i.color) === key(action.slug, action.color) ? { ...i, qty: Math.max(1, action.qty) } : i))
          .filter((i) => i.qty > 0),
      };
    case 'clear':
      return { items: [] };
    default:
      return state;
  }
}

type Ctx = {
  items: CartItem[];
  count: number;
  total: number;
  add: (item: Omit<CartItem, 'qty'>, qty?: number) => void;
  remove: (slug: string, color?: string) => void;
  setQty: (slug: string, color: string | undefined, qty: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
};

const CartCtx = createContext<Ctx | null>(null);
const LS = 'krytsia-cart';

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS);
      if (raw) dispatch({ type: 'hydrate', items: JSON.parse(raw) });
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(LS, JSON.stringify(state.items));
  }, [state.items, ready]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const count = state.items.reduce((s, i) => s + i.qty, 0);
  const total = state.items.reduce((s, i) => s + i.qty * i.price, 0);

  const value: Ctx = {
    items: state.items,
    count,
    total,
    add: (item, qty) => { dispatch({ type: 'add', item, qty }); setOpen(true); },
    remove: (slug, color) => dispatch({ type: 'remove', slug, color }),
    setQty: (slug, color, qty) => dispatch({ type: 'qty', slug, color, qty }),
    clear: () => dispatch({ type: 'clear' }),
    open,
    setOpen,
  };

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
