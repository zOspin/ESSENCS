import { DEFAULT_SIZE, SIZES } from '../config/constants.js';

const KEY = 'essencs-cart';

// Solo se guardan id, tamaño y cantidad; el producto completo se recupera del catálogo al cargar,
// así un cambio de precio en el catálogo no deja precios viejos en la bolsa.
// Las bolsas guardadas antes de existir los tamaños no traen `ml`: se toman como frascos de 100 ml.
// localStorage puede fallar (modo privado, almacenamiento bloqueado): en ese caso la bolsa
// simplemente no se recuerda.
export function loadCart(products) {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return saved
      .map(({ id, ml = DEFAULT_SIZE, qty }) => ({ product: products.find((p) => p.id === id), ml, qty }))
      .filter((item) => item.product && SIZES.includes(item.ml) && Number.isInteger(item.qty) && item.qty > 0);
  } catch {
    return [];
  }
}

export function saveCart(items) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items.map((i) => ({ id: i.product.id, ml: i.ml, qty: i.qty }))));
  } catch {
    // Sin almacenamiento disponible: la bolsa vive solo en esta visita.
  }
}

// Cada línea de la bolsa es un perfume en un tamaño: Eros 5 ml y Eros 100 ml van por separado.
export function cartKey(item) {
  return `${item.product.id}:${item.ml}`;
}
