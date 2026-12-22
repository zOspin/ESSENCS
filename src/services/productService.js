import { CATALOG_URL } from '../config/constants.js';
import { sizePrice } from '../utils/formatters.js';

export async function getProducts() {
  const res = await fetch(CATALOG_URL, { cache: 'no-store' });
  if (!res.ok) throw new Error(`No se pudo cargar el catálogo (${res.status})`);
  return res.json();
}

// `gender` en null = todos. Los unisex entran tanto en Dama como en Caballero.
// `note` en null = cualquiera; si no, solo los perfumes que llevan esa nota (salida, corazón o fondo).
// `query`: texto del buscador; cada palabra debe estar en la marca o el nombre, sin importar tildes.
export function filterProducts(products, gender = null, note = null, query = '') {
  const words = plain(query).split(/\s+/).filter(Boolean);
  return products.filter((p) => {
    if (gender && p.gender !== gender && p.gender !== 'Unisex') return false;
    if (note && !getNotes(p).includes(note)) return false;
    if (words.length) {
      const text = plain(`${p.brand ?? ''} ${p.name}`);
      if (!words.every((w) => text.includes(w))) return false;
    }
    return true;
  });
}

const plain = (s) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase();

// Todas las notas de un perfume (salida, corazón y fondo), sin repetir.
export function getNotes(product) {
  const pyramid = product.olfactoryPyramid ?? {};
  return [...new Set([...(pyramid.topNotes ?? []), ...(pyramid.heartNotes ?? []), ...(pyramid.baseNotes ?? [])])];
}

// Las notas que más se repiten en el catálogo, de la más común a la menos, con cuántos perfumes la llevan.
export function getTopNotes(products, limit = 12) {
  const count = new Map();
  for (const p of products) for (const n of getNotes(p)) count.set(n, (count.get(n) ?? 0) + 1);
  return [...count.entries()]
    .filter(([, n]) => n > 1)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'es'))
    .slice(0, limit)
    .map(([name, n]) => ({ name, count: n }));
}

// Perfumes con precio de oferta, para el apartado de Promociones.
export function getOffers(products) {
  return products.filter((p) => p.offerPrice && p.price && p.offerPrice < p.price);
}

// Los que están por llegar ("soon") van siempre al final, después de los que ya se pueden comprar.
export function sortProducts(products, sortBy) {
  const list = [...products];
  return list.sort(
    (a, b) => Number(Boolean(a.soon)) - Number(Boolean(b.soon)) || Number(b.featured) - Number(a.featured),
  );
}

// Total de la bolsa con el precio de hoy (el de oferta si lo hay).
export function getCartTotal(items) {
  return items.reduce((sum, i) => sum + (sizePrice(i.product, i.ml)?.now ?? 0) * i.qty, 0);
}

export function getCartCount(items) {
  return items.reduce((sum, i) => sum + i.qty, 0);
}
