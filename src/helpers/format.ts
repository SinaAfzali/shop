const persianNumberFormat = new Intl.NumberFormat("fa-IR");

export function formatPrice(price: number) {
  return `${persianNumberFormat.format(price)} تومان`;
}

export function formatNumber(value: number) {
  return persianNumberFormat.format(value);
}
