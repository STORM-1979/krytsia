/** Ukrainian plural form: 1 товар, 2–4 товари, 5+ and 11–14 товарів. */
export function plural(n: number, one: string, few: string, many: string) {
  const tens = Math.abs(n) % 100;
  const last = tens % 10;
  if (tens > 10 && tens < 15) return many;
  if (last === 1) return one;
  if (last > 1 && last < 5) return few;
  return many;
}

export const productsWord = (n: number) => plural(n, 'товар', 'товари', 'товарів');
export const reviewsWord = (n: number) => plural(n, 'відгук', 'відгуки', 'відгуків');
