export const BRAND = {
  name: 'ESSENCS',
  tagline: 'Perfumería',
  email: 'hola@essencs.com',
  // Número con indicativo de país, solo dígitos. Ej. Colombia: '573001234567'.
  whatsapp: '573043373668',
  logo: '/assets/brand/essencs-logo.png',
  // Mismo logo sin el fondo negro, para mostrarlo grande sobre cualquier fondo.
  logoTransparent: '/assets/brand/essencs-logo-3d.webp',
  // El mismo, con el oro más profundo y una sombra suave: para el tema claro.
  logoLight: '/assets/brand/essencs-logo-3d-claro.webp',
  isotipo: '/assets/brand/essencs-isotipo.png',
  // El isotipo sin el fondo negro: se ve bien en el tema oscuro y en el claro.
  isotipoTransparent: '/assets/brand/essencs-isotipo-3d.webp',
};

// Catálogo servido desde public/; el panel de administración lo reescribe en desarrollo.
export const CATALOG_URL = '/catalog.json';

export const FAMILIES = ['Ámbar', 'Amaderada', 'Aromática', 'Cítrica', 'Floral', 'Frutal', 'Gourmand'];

export const GENDERS = ['Hombre', 'Mujer', 'Unisex'];

// El catálogo guarda Hombre/Mujer/Unisex; cómo se nombran en la tienda (Dama, Caballero, Women,
// Men...) está en i18n/messages.js.
// Filtros de la colección (después de "Todos"). Los unisex salen en los dos.
export const GENDER_FILTERS = ['Mujer', 'Hombre'];

// En "Ordenar por", las notas se eligen con este prefijo: "nota:Vainilla".
export const NOTE_PREFIX = 'nota:';

// Tamaños que se pueden pedir, en ml. El precio del catálogo (`price`) es el del frasco de 100 ml.
export const SIZES = [5, 10, 100];
export const DEFAULT_SIZE = 100;

// PROVISIONAL, mientras se definen los precios reales: 5 y 10 ml cuestan esta fracción del precio
// de 100 ml, redondeado a mil. Un perfume puede fijar los suyos en el catálogo con
// "sizePrices": { "5": 25000, "10": 45000 }, y esos mandan sobre esta regla.
export const SIZE_FACTORS = { 5: 0.12, 10: 0.2, 100: 1 };

// Los mensajes de WhatsApp (saludo y pedido) están en i18n/messages.js, en los dos idiomas.
