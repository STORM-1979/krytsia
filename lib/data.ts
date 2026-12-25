/* ============================================================
   KRYTSIA — content model (all copy original)
   Image filenames point at /public placeholders that the
   client will later swap for their own product photography.
   ============================================================ */

export type Category = {
  slug: string;
  title: string;
  icon: string;       // line icon in /icons
  image: string;      // photo in /cat
  blurb: string;
};

export type Product = {
  slug: string;
  name: string;
  code: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  gallery?: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  tags: ('new' | 'hit' | 'sale' | 'top')[];
  colors?: { name: string; hex: string }[];
  short: string;
  specs: { k: string; v: string }[];
};

export const CATEGORIES: Category[] = [
  { slug: 'knives', title: 'Ножі', icon: '/icons/cat-knives.svg', image: '/cat/knives.webp',
    blurb: 'Складані та фіксовані клинки з якісної сталі для щодення і виправ.' },
  { slug: 'multitools', title: 'Мультитули', icon: '/icons/cat-multitools.svg', image: '/cat/clean/multitools.webp',
    blurb: 'Компактні інструменти, що замінюють цілу майстерню у кишені.' },
  { slug: 'sharpeners', title: 'Точила', icon: '/icons/cat-sharpeners.svg', image: '/cat/clean/sharpeners.webp',
    blurb: 'Системи та камені, які повертають лезу заводську гостроту.' },
  { slug: 'gear', title: 'Спорядження', icon: '/icons/cat-gear.svg', image: '/cat/clean/gear.webp',
    blurb: 'Сокири, лопати, набори та все для туризму й активного відпочинку.' },
  { slug: 'accessories', title: 'Аксесуари', icon: '/icons/cat-accessories.svg', image: '/cat/clean/accessories.webp',
    blurb: 'Чохли, темляки, кліпси та дрібниці, що доповнюють вашу збірку.' },
  { slug: 'engraving', title: 'Гравіювання', icon: '/icons/cat-sharpeners.svg', image: '/cat/engraving.webp',
    blurb: 'Персональний логотип, ініціали чи напис — зробіть річ своєю.' },
];

const COLORS = {
  black: { name: 'Чорний', hex: '#1c1d20' },
  grey: { name: 'Сірий', hex: '#7c8088' },
  green: { name: 'Олива', hex: '#5b6a3f' },
  red: { name: 'Червоний', hex: '#b22a2c' },
  orange: { name: 'Помаранчевий', hex: '#d4732a' },
  steel: { name: 'Сталь', hex: '#c4c8cc' },
  wood: { name: 'Дерево', hex: '#c99a62' },
};

const p = (n: number) => `/products/p${String(n).padStart(2, '0')}.webp`;
const clean = (n: number) => `/products/clean/p${String(n).padStart(2, '0')}.webp`;
const photo = (name: string) => `/products/${name}.webp`;

export const PRODUCTS: Product[] = [
  {
    slug: 'krytsia-k704', name: 'Складаний ніж Krytsia K704', code: 'KR-704',
    category: 'knives', price: 1070, image: clean(32), gallery: [clean(32), clean(46)],
    rating: 4.8, reviews: 63, inStock: true, tags: ['hit', 'top'],
    colors: [COLORS.black, COLORS.green, COLORS.grey],
    short: 'Надійний EDC-ніж із замком Axis і кліпсою для повсякденного носіння.',
    specs: [
      { k: 'Сталь клинка', v: '440C, твердість 58 HRC' },
      { k: 'Довжина клинка', v: '89 мм' },
      { k: 'Тип замка', v: 'Axis Lock' },
      { k: 'Матеріал руків’я', v: 'G10, антиковзне' },
      { k: 'Вага', v: '143 г' },
    ],
  },
  {
    slug: 'krytsia-k626-rd', name: 'Складаний ніж Krytsia K626 RD', code: 'KR-626-RD',
    category: 'knives', price: 1320, oldPrice: 1490, image: p(22), gallery: [p(22), clean(40)],
    rating: 4.9, reviews: 91, inStock: true, tags: ['hit', 'sale'],
    colors: [COLORS.red, COLORS.black, COLORS.grey],
    short: 'Яскравий клинок із сатинуванням і впевненим бекелоком у руці.',
    specs: [
      { k: 'Сталь клинка', v: '8Cr14MoV' },
      { k: 'Довжина клинка', v: '85 мм' },
      { k: 'Тип замка', v: 'Back Lock' },
      { k: 'Матеріал руків’я', v: 'Анодований алюміній' },
      { k: 'Вага', v: '138 г' },
    ],
  },
  {
    slug: 'krytsia-k707', name: 'Складаний ніж Krytsia K707', code: 'KR-707',
    category: 'knives', price: 1320, image: clean(9), gallery: [clean(9)],
    rating: 4.7, reviews: 47, inStock: true, tags: ['new'],
    colors: [COLORS.black, COLORS.green],
    short: 'Класична «сімка» з ергономічним руків’ям і плавним відкриванням.',
    specs: [
      { k: 'Сталь клинка', v: '440C' },
      { k: 'Довжина клинка', v: '80 мм' },
      { k: 'Тип замка', v: 'Axis Lock' },
      { k: 'Матеріал руків’я', v: 'Анодований алюміній' },
      { k: 'Вага', v: '135 г' },
    ],
  },
  {
    slug: 'krytsia-k628-gy', name: 'Складаний ніж Krytsia K628 GY', code: 'KR-628-GY',
    category: 'knives', price: 490, image: clean(25), gallery: [clean(25)],
    rating: 4.6, reviews: 28, inStock: true, tags: ['hit'],
    colors: [COLORS.grey, COLORS.black],
    short: 'Доступний кишеньковий ніж із надійним фіксатором для щодення.',
    specs: [
      { k: 'Сталь клинка', v: '420' },
      { k: 'Довжина клинка', v: '70 мм' },
      { k: 'Тип замка', v: 'Liner Lock' },
      { k: 'Матеріал руків’я', v: 'Нейлон зі скловолокном' },
      { k: 'Вага', v: '98 г' },
    ],
  },
  {
    slug: 'krytsia-g7211', name: 'Складаний ніж Krytsia K7211 BK', code: 'KR-7211-BK',
    category: 'knives', price: 1180, image: clean(14), gallery: [clean(14)],
    rating: 4.8, reviews: 54, inStock: true, tags: ['top'],
    colors: [COLORS.black],
    short: 'Тактичний чорний клинок із піскоструминним покриттям.',
    specs: [
      { k: 'Сталь клинка', v: '440C, чорне покриття' },
      { k: 'Довжина клинка', v: '90 мм' },
      { k: 'Тип замка', v: 'Axis Lock' },
      { k: 'Матеріал руків’я', v: 'G10' },
      { k: 'Вага', v: '150 г' },
    ],
  },
  {
    slug: 'krytsia-k806-bk', name: 'Ніж Krytsia K806 BK з піхвами', code: 'KR-806-BK',
    category: 'knives', price: 1650, image: clean(28), gallery: [clean(28), clean(24), clean(29)],
    rating: 4.9, reviews: 72, inStock: true, tags: ['hit', 'top'],
    colors: [COLORS.black, COLORS.green, COLORS.orange],
    short: 'Фіксований клинок із пластиковими піхвами та MOLLE-кріпленням.',
    specs: [
      { k: 'Сталь клинка', v: '7Cr17, фулл-танг' },
      { k: 'Довжина клинка', v: '112 мм' },
      { k: 'Загальна довжина', v: '240 мм' },
      { k: 'Матеріал руків’я', v: 'Гумований ABS' },
      { k: 'Комплект', v: 'Піхви + MOLLE' },
    ],
  },
  {
    slug: 'krytsia-multitool-m200', name: 'Мультитул Krytsia M200', code: 'KR-M200',
    category: 'multitools', price: 1150, image: p(6), gallery: [p(6), clean(11)],
    rating: 4.7, reviews: 39, inStock: true, tags: ['new', 'hit'],
    colors: [COLORS.steel, COLORS.black],
    short: '11 інструментів зі сталі: пасатижі, викрутки, відкривачка й ніж.',
    specs: [
      { k: 'Кількість функцій', v: '11' },
      { k: 'Матеріал', v: 'Нержавіюча сталь' },
      { k: 'Розмір складеного', v: '102 мм' },
      { k: 'Вага', v: '212 г' },
      { k: 'Чохол', v: 'У комплекті' },
    ],
  },
  {
    slug: 'krytsia-multitool-m300', name: 'Мультитул Krytsia M300', code: 'KR-M300',
    category: 'multitools', price: 1270, oldPrice: 1450, image: p(38), gallery: [p(38)],
    rating: 4.8, reviews: 44, inStock: true, tags: ['sale', 'top'],
    colors: [COLORS.steel],
    short: 'Повнорозмірний мультитул на 18 функцій для майстерні та виправ.',
    specs: [
      { k: 'Кількість функцій', v: '18' },
      { k: 'Матеріал', v: 'Нержавіюча сталь' },
      { k: 'Розмір складеного', v: '110 мм' },
      { k: 'Вага', v: '258 г' },
      { k: 'Чохол', v: 'Нейлоновий, MOLLE' },
    ],
  },
  {
    slug: 'krytsia-multitool-m120', name: 'Мультитул Krytsia M120', code: 'KR-M120',
    category: 'multitools', price: 820, image: p(20), gallery: [p(20)],
    rating: 4.5, reviews: 21, inStock: true, tags: ['new'],
    colors: [COLORS.black, COLORS.steel],
    short: 'Кишеньковий формат: завжди під рукою, коли потрібен інструмент.',
    specs: [
      { k: 'Кількість функцій', v: '9' },
      { k: 'Матеріал', v: 'Нержавіюча сталь' },
      { k: 'Розмір складеного', v: '95 мм' },
      { k: 'Вага', v: '156 г' },
      { k: 'Чохол', v: 'У комплекті' },
    ],
  },
  {
    slug: 'krytsia-multitool-plier', name: 'Мультитул Krytsia Grip', code: 'KR-GRIP',
    category: 'multitools', price: 730, image: p(39), gallery: [p(39)],
    rating: 4.4, reviews: 17, inStock: true, tags: ['hit'],
    colors: [COLORS.steel],
    short: 'Акцент на пасатижах — міцний хват і набір базових інструментів.',
    specs: [
      { k: 'Кількість функцій', v: '12' },
      { k: 'Матеріал', v: 'Нержавіюча сталь' },
      { k: 'Розмір складеного', v: '105 мм' },
      { k: 'Вага', v: '224 г' },
      { k: 'Чохол', v: 'Нейлоновий' },
    ],
  },
  {
    slug: 'krytsia-sharpener-edge', name: 'Система заточування Krytsia Edge', code: 'KR-EDGE',
    category: 'sharpeners', price: 1980, image: photo('sharpener-edge'), gallery: [photo('sharpener-edge')],
    rating: 4.9, reviews: 58, inStock: true, tags: ['top', 'hit'],
    colors: [COLORS.steel],
    short: 'Кутова система з набором каменів для бездоганної заводської гостроти.',
    specs: [
      { k: 'Зернистість', v: '120 / 320 / 600 / 1500' },
      { k: 'Кількість каменів', v: '4' },
      { k: 'Кути заточування', v: '15°–30°' },
      { k: 'Матеріал основи', v: 'Алюміній' },
      { k: 'Кейс', v: 'У комплекті' },
    ],
  },
  {
    slug: 'krytsia-stone-diamond', name: 'Алмазний камінь Krytsia D600', code: 'KR-D600',
    category: 'sharpeners', price: 540, image: photo('stone-d600'), gallery: [photo('stone-d600')],
    rating: 4.6, reviews: 24, inStock: true, tags: ['new'],
    colors: [COLORS.steel],
    short: 'Двосторонній алмазний камінь для швидкого відновлення кромки.',
    specs: [
      { k: 'Зернистість', v: '400 / 1000' },
      { k: 'Розмір', v: '150 × 50 мм' },
      { k: 'Основа', v: 'Антиковзний тримач' },
      { k: 'Вага', v: '180 г' },
    ],
  },
  {
    slug: 'krytsia-axe-trek', name: 'Сокира туристична Krytsia Trek', code: 'KR-TREK',
    category: 'gear', price: 1490, image: photo('axe-trek-v2'), gallery: [photo('axe-trek-v2')],
    rating: 4.8, reviews: 33, inStock: true, tags: ['hit'],
    colors: [COLORS.wood],
    short: 'Сокира з дерев’яним руків’ям і чохлом — для табору, дров і виправ на природу.',
    specs: [
      { k: 'Матеріал леза', v: 'Кована вуглецева сталь' },
      { k: 'Довжина', v: '700 мм' },
      { k: 'Руків’я', v: 'Дерево, чорне покриття' },
      { k: 'Чохол', v: 'Нейлоновий' },
      { k: 'Вага', v: '640 г' },
    ],
  },
  {
    slug: 'krytsia-shovel-tac', name: 'Тактична лопата Krytsia Field', code: 'KR-FIELD',
    category: 'gear', price: 1690, oldPrice: 1890, image: photo('shovel-field'), gallery: [photo('shovel-field')],
    rating: 4.7, reviews: 29, inStock: true, tags: ['sale', 'top'],
    colors: [COLORS.black],
    short: 'Багатофункціональна лопата: пилка, відкривачка, кріплення та чохол.',
    specs: [
      { k: 'Функцій', v: '8' },
      { k: 'Матеріал', v: 'Вуглецева сталь' },
      { k: 'Складена довжина', v: '210 мм' },
      { k: 'Чохол', v: 'MOLLE' },
      { k: 'Вага', v: '980 г' },
    ],
  },
  {
    slug: 'krytsia-pouch-molle', name: 'Чохол Krytsia MOLLE', code: 'KR-POUCH',
    category: 'accessories', price: 420, image: photo('pouch-molle'), gallery: [photo('pouch-molle')],
    rating: 4.6, reviews: 19, inStock: true, tags: ['new', 'hit'],
    colors: [COLORS.black, COLORS.green, COLORS.grey],
    short: 'Міцний чохол із MOLLE-кріпленням для ножа чи мультитула.',
    specs: [
      { k: 'Матеріал', v: 'Cordura 1000D' },
      { k: 'Кріплення', v: 'MOLLE / пояс' },
      { k: 'Розмір', v: '120 × 60 мм' },
      { k: 'Колір', v: 'На вибір' },
    ],
  },
  {
    slug: 'krytsia-lanyard', name: 'Темляк Krytsia Cord', code: 'KR-CORD',
    category: 'accessories', price: 120, image: photo('lanyard-cord'), gallery: [photo('lanyard-cord')],
    rating: 4.5, reviews: 12, inStock: true, tags: ['top'],
    colors: [COLORS.black, COLORS.red, COLORS.orange],
    short: 'Плетений темляк із паракорду — зручний хват і трохи стилю.',
    specs: [
      { k: 'Матеріал', v: 'Паракорд 550' },
      { k: 'Довжина', v: '110 мм' },
      { k: 'Намистина', v: 'Сталева' },
    ],
  },
  {
    slug: 'krytsia-k619', name: 'Складаний ніж Krytsia K619', code: 'KR-619',
    category: 'knives', price: 990, image: clean(44), gallery: [clean(44), clean(21)],
    rating: 4.7, reviews: 41, inStock: true, tags: ['hit'],
    colors: [COLORS.black, COLORS.steel],
    short: 'Збалансований клинок для міста й виправ із надійним замком.',
    specs: [
      { k: 'Сталь клинка', v: '440C' },
      { k: 'Довжина клинка', v: '84 мм' },
      { k: 'Тип замка', v: 'Liner Lock' },
      { k: 'Матеріал руків’я', v: 'G10' },
      { k: 'Вага', v: '128 г' },
    ],
  },
  {
    slug: 'krytsia-k620g', name: 'Складаний ніж Krytsia K620 G', code: 'KR-620-G',
    category: 'knives', price: 1003, image: clean(37), gallery: [clean(37)],
    rating: 4.8, reviews: 50, inStock: true, tags: ['top', 'new'],
    colors: [COLORS.green, COLORS.black],
    short: 'Олівковий клинок із сатинуванням — стримано й по-чоловічому.',
    specs: [
      { k: 'Сталь клинка', v: '8Cr14MoV' },
      { k: 'Довжина клинка', v: '86 мм' },
      { k: 'Тип замка', v: 'Axis Lock' },
      { k: 'Матеріал руків’я', v: 'Анодований алюміній' },
      { k: 'Вага', v: '140 г' },
    ],
  },
  {
    slug: 'krytsia-cook-set', name: 'Система приготування Krytsia Camp', code: 'KR-CAMP',
    category: 'gear', price: 1180, image: photo('cook-camp'), gallery: [photo('cook-camp')],
    rating: 4.6, reviews: 22, inStock: true, tags: ['new'],
    colors: [COLORS.steel, COLORS.black],
    short: 'Компактний набір посуду для приготування їжі на природі.',
    specs: [
      { k: 'Об’єм', v: '0.9 л' },
      { k: 'Матеріал', v: 'Анодований алюміній' },
      { k: 'У комплекті', v: 'Казанок, кришка, чохол' },
      { k: 'Вага', v: '320 г' },
    ],
  },
  {
    slug: 'krytsia-multitool-m80', name: 'Мультитул Krytsia M80', code: 'KR-M80',
    category: 'multitools', price: 540, image: clean(16), gallery: [clean(16)],
    rating: 4.4, reviews: 15, inStock: true, tags: ['hit'],
    colors: [COLORS.black, COLORS.steel],
    short: 'Мінімалістичний брелок-мультитул для ключів і поїздок.',
    specs: [
      { k: 'Кількість функцій', v: '7' },
      { k: 'Матеріал', v: 'Нержавіюча сталь' },
      { k: 'Розмір', v: '68 мм' },
      { k: 'Вага', v: '74 г' },
    ],
  },
  {
    slug: 'krytsia-magnet-set', name: 'Неодимові магніти Krytsia (набір)', code: 'KR-MAG',
    category: 'sharpeners', price: 260, image: photo('magnet-set'), gallery: [photo('magnet-set')],
    rating: 4.3, reviews: 9, inStock: true, tags: ['new'],
    colors: [COLORS.steel],
    short: 'Набір потужних магнітів для фіксації каменів і дрібного інструмента.',
    specs: [
      { k: 'Кількість', v: '6 шт' },
      { k: 'Діаметр', v: '20 мм' },
      { k: 'Сила', v: 'до 9 кг' },
    ],
  },
  {
    slug: 'krytsia-k806-or', name: 'Ніж Krytsia K806 OR з піхвами', code: 'KR-806-OR',
    category: 'knives', price: 1650, image: clean(29), gallery: [clean(29), clean(28), clean(24)],
    rating: 4.8, reviews: 35, inStock: true, tags: ['top'],
    colors: [COLORS.orange, COLORS.black, COLORS.green],
    short: 'Помітний помаранчевий варіант — легко знайти у траві чи рюкзаку.',
    specs: [
      { k: 'Сталь клинка', v: '7Cr17, фулл-танг' },
      { k: 'Довжина клинка', v: '112 мм' },
      { k: 'Загальна довжина', v: '240 мм' },
      { k: 'Матеріал руків’я', v: 'Гумований ABS' },
      { k: 'Комплект', v: 'Піхви + MOLLE' },
    ],
  },
  {
    slug: 'krytsia-sharpen-kit', name: 'Набір для заточування Krytsia Start', code: 'KR-START',
    category: 'sharpeners', price: 890, oldPrice: 990, image: photo('sharpen-start'), gallery: [photo('sharpen-start')],
    rating: 4.7, reviews: 26, inStock: true, tags: ['sale', 'hit'],
    colors: [COLORS.steel],
    short: 'Усе, щоб почати: камені, напрямна та мастило в одному кейсі.',
    specs: [
      { k: 'Зернистість', v: '240 / 600 / 1000' },
      { k: 'Камені', v: '3 шт' },
      { k: 'Напрямна', v: 'Регульована' },
      { k: 'Кейс', v: 'У комплекті' },
    ],
  },
  {
    slug: 'krytsia-machete-bush', name: 'Мачете Krytsia Bush', code: 'KR-BUSH',
    category: 'gear', price: 1290, image: photo('machete-bush'), gallery: [photo('machete-bush')],
    rating: 4.6, reviews: 18, inStock: true, tags: ['new', 'top'],
    colors: [COLORS.black],
    short: 'Довгий клинок для розчищення хащів і робіт у польових умовах.',
    specs: [
      { k: 'Сталь клинка', v: '3Cr13' },
      { k: 'Довжина клинка', v: '330 мм' },
      { k: 'Руків’я', v: 'Чорне, на заклепках' },
      { k: 'Чохол', v: 'Нейлоновий, хакі' },
      { k: 'Вага', v: '520 г' },
    ],
  },
];

export const REVIEWS = [
  { name: 'Павло С.', product: 'Складаний ніж Krytsia K704', rating: 5, date: '6 червня',
    text: 'Брав для щодення — і не пожалкував. Сталь тримає кромку, замок працює чітко, у руці лежить як влитий. За ці гроші чудовий вибір, рекомендую.' },
  { name: 'Сергій М.', product: 'Ніж Krytsia K806 з піхвами', rating: 5, date: '1 червня',
    text: 'Замовляв у подарунок братові. Прийшло швидко, упаковано надійно. Клинок гострий з коробки, піхви зручні, MOLLE тримає міцно. Усе як на фото.' },
  { name: 'Андрій К.', product: 'Мультитул Krytsia M300', rating: 5, date: '28 травня',
    text: 'Мультитул на щодня — пасатижі міцні, викрутки не люфтять. Носив у похід, виручав не раз. Чохол приємний бонус. Якістю задоволений.' },
  { name: 'Олег В.', product: 'Система заточування Krytsia Edge', rating: 5, date: '20 травня',
    text: 'Нарешті всі ножі вдома голять. Система проста, кути фіксуються, камені якісні. Інструкція зрозуміла навіть новачку. Гроші витрачені не дарма.' },
  { name: 'Ірина Л.', product: 'Чохол Krytsia MOLLE', rating: 4, date: '14 травня',
    text: 'Гарний чохол, тканина щільна, шви рівні. Ніж сидить щільно, не випадає. Зняла одну зірку лише за те, що хотілося б ще один колір у наявності.' },
  { name: 'Максим Д.', product: 'Сокира туристична Krytsia Trek', rating: 5, date: '8 травня',
    text: 'Легка, гостра, з чохлом. Брав у табір — дрова рубає без проблем, баланс хороший. Руків’я не ковзає навіть у дощ. Однозначно раджу.' },
];

export const BENEFITS = [
  { title: 'Гарантія до 25 років', text: 'Офіційна гарантія виробника на весь асортимент.', icon: 'shield' },
  { title: 'Відправка щодня', text: 'Замовлення до 16:00 вирушають того ж дня.', icon: 'truck' },
  { title: '15 років на ринку', text: 'Перевірений досвід і тисячі вдячних клієнтів.', icon: 'star' },
  { title: 'Гуртові ціни', text: 'Вигідні умови для дилерів і великих замовлень.', icon: 'box' },
];

export function productsByCategory(slug: string) {
  return PRODUCTS.filter((p) => p.category === slug);
}
export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}
export function formatPrice(n: number) {
  return n.toLocaleString('uk-UA').replace(/,/g, ' ') + ' грн';
}
