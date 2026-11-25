import { DEFAULT_SIZE, SIZE_FACTORS } from '../config/constants.js';

// "Versace Eros Flame", o solo el nombre si no hay marca.
export function fullName(product) {
  return product.brand ? `${product.brand} ${product.name}` : product.name;
}

// Precio en pesos colombianos, sin decimales: "$ 320.000".
const COP = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
export function formatPrice(value) {
  return COP.format(value);
}

// Lo que se cobra hoy: el precio de oferta si lo hay.
export function currentPrice(product) {
  return product.offerPrice ?? product.price;
}

// Descuento de la oferta en porcentaje entero (20 para un 20 %), o 0 si no hay oferta.
export function discountPercent(product) {
  if (!product.offerPrice || !product.price) return 0;
  return Math.round((1 - product.offerPrice / product.price) * 100);
}

// Precio de un tamaño (5, 10 o 100 ml): { now, before }. `now` es lo que se cobra hoy;
// `before`, el precio sin oferta (igual a `now` si no hay oferta). null si el perfume no tiene precio.
export function sizePrice(product, ml = DEFAULT_SIZE) {
  const base = currentPrice(product);
  if (!base) return null;
  const fixed = product.sizePrices?.[ml];
  if (fixed) return { now: fixed, before: fixed };
  const scale = (value) => (ml === 100 ? value : Math.round((value * (SIZE_FACTORS[ml] ?? 1)) / 1000) * 1000);
  return { now: scale(base), before: scale(product.price ?? base) };
}
