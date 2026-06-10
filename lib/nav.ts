/* Navigation model. Only built pages route; the rest are visual placeholders. */

export type MegaGroup = { title: string; links: string[] };
export type MegaCategory = {
  slug: string;
  title: string;
  icon: string;
  groups: MegaGroup[];
  featured?: { label: string; href: string };
};

export const MEGA: MegaCategory[] = [
  {
    slug: 'knives', title: 'Ножі', icon: '/icons/cat-knives.svg',
    groups: [
      { title: 'За призначенням', links: ['Кишенькові', 'Туристичні', 'Тактичні', 'Мисливські', 'Кухонні'] },
      { title: 'За типом замка', links: ['Axis Lock', 'Liner Lock', 'Back Lock', 'Frame Lock', 'Button Lock'] },
      { title: 'За матеріалом клинка', links: ['Сталь 440C', 'Сталь 8Cr14MoV', 'Сталь 420', 'Дамаск'] },
      { title: 'Серії', links: ['Серія K6', 'Серія K7', 'Серія K8', 'Firebird FH', 'Авторські'] },
    ],
    featured: { label: 'Усі ножі', href: '/catalog?cat=knives' },
  },
  {
    slug: 'multitools', title: 'Мультитули', icon: '/icons/cat-multitools.svg',
    groups: [
      { title: 'За розміром', links: ['Повнорозмірні', 'Компактні', 'Брелоки'] },
      { title: 'За призначенням', links: ['Для майстерні', 'Туристичні', 'EDC', 'Велосипедні'] },
      { title: 'Комплектація', links: ['З чохлом', 'З бітами', 'Подарункові набори'] },
    ],
    featured: { label: 'Усі мультитули', href: '/catalog?cat=multitools' },
  },
  {
    slug: 'sharpeners', title: 'Точила', icon: '/icons/cat-sharpeners.svg',
    groups: [
      { title: 'Системи', links: ['Кутові системи', 'Напрямні', 'Набори для старту'] },
      { title: 'Камені', links: ['Алмазні', 'Водні', 'Керамічні', 'Натуральні'] },
      { title: 'Аксесуари', links: ['Магніти неодимові', 'Мастило', 'Підставки'] },
    ],
    featured: { label: 'Усі точила', href: '/catalog?cat=sharpeners' },
  },
  {
    slug: 'gear', title: 'Спорядження', icon: '/icons/cat-gear.svg',
    groups: [
      { title: 'Інструмент', links: ['Сокири', 'Мачете', 'Тактичні лопати', 'Пилки'] },
      { title: 'Табір', links: ['Системи приготування', 'Газові балони', 'Туристичні набори'] },
      { title: 'Виживання', links: ['Кресала', 'Аптечки', 'Сигнальні засоби'] },
    ],
    featured: { label: 'Усе спорядження', href: '/catalog?cat=gear' },
  },
  {
    slug: 'accessories', title: 'Аксесуари', icon: '/icons/cat-accessories.svg',
    groups: [
      { title: 'Носіння', links: ['Чохли', 'Підсумки MOLLE', 'Кліпси'] },
      { title: 'Дрібниці', links: ['Темляки', 'Намистини', 'Карабіни'] },
      { title: 'Догляд', links: ['Мастила', 'Серветки', 'Набори для чистки'] },
    ],
    featured: { label: 'Усі аксесуари', href: '/catalog?cat=accessories' },
  },
];

// quick-strip under the header
export const QUICK_LINKS = [
  { label: 'Знижки', href: '/catalog?tag=sale', icon: '/icons/za-kolorom.svg', accent: true },
  { label: 'Новинки', href: '/catalog?tag=new', icon: '/icons/badge-new.webp' },
  { label: 'Ножі', href: '/catalog?cat=knives', icon: '/icons/cat-knives.svg' },
  { label: 'Точила', href: '/catalog?cat=sharpeners', icon: '/icons/cat-sharpeners.svg' },
  { label: 'Мультитули', href: '/catalog?cat=multitools', icon: '/icons/cat-multitools.svg' },
  { label: 'Спорядження', href: '/catalog?cat=gear', icon: '/icons/cat-gear.svg' },
];

// top info bar — dropdown labels are visual only (pages not built)
export const TOP_NAV = [
  { label: 'Про бренд', dropdown: ['Історія', 'Виробництво', 'Гарантія та ремонт'] },
  { label: 'Співпраця', dropdown: ['Стати дилером', 'Дропшипінг', 'Гуртовим клієнтам'] },
  { label: 'Огляди', dropdown: ['Статті', 'Відеоогляди', 'Як обрати ніж'] },
  { label: 'Допомога', dropdown: ['Доставка', 'Оплата', 'Повернення', 'Питання та відповіді'] },
  { label: 'Відгуки' },
  { label: 'Контакти' },
];
