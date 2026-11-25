import { BRAND } from '../config/constants.js';
import { formatPrice, fullName, sizePrice } from '../utils/formatters.js';
import { getCartTotal } from './productService.js';

// El pedido llega por WhatsApp con el tamaño y el precio de cada perfume y el total; ahí se confirman la
// disponibilidad y el envío. `i18n` (de useI18n) arma el mensaje en el idioma elegido; sin él, en español.
export function buildOrderMessage(items, i18n) {
  const t = i18n?.t ?? ((key, ...a) => FALLBACK[key]?.(...a) ?? FALLBACK[key]);
  const subtitle = i18n?.subtitle ?? ((s) => s);
  const lines = items.map(({ product, ml, qty }) => {
    const detail = product.subtitle ? ` (${subtitle(product.subtitle)})` : '';
    const unit = sizePrice(product, ml)?.now;
    const price = unit ? ` - ${formatPrice(unit * qty)}` : '';
    return `• ${fullName(product)}${detail} · ${ml} ml x${qty}${price}`;
  });
  const total = getCartTotal(items);

  return [
    t('wa.order', BRAND.name),
    '',
    ...lines,
    ...(total > 0 ? ['', `${t('wa.total')}: ${formatPrice(total)}`] : []),
    '',
    t('wa.confirm'),
  ].join('\n');
}

const FALLBACK = {
  'wa.order': (brand) => `Hola ${brand}, quiero hacer este pedido:`,
  'wa.total': 'Total',
  'wa.confirm': '¿Me confirmas disponibilidad y forma de envío?',
};

// wa.me exige el número solo con dígitos y con indicativo de país (ej. 573001234567).
export function getWhatsAppUrl(message, phone = BRAND.whatsapp) {
  const digits = String(phone ?? '').replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
