import { DEFAULT_SIZE } from '../../config/constants.js';
import { formatPrice, sizePrice } from '../../utils/formatters.js';
import { useI18n } from '../../i18n/I18n.jsx';

// Precio del perfume en un tamaño (`ml`, por defecto el frasco de 100 ml). Con oferta: el precio
// rebajado y, al lado, el anterior tachado y más tenue. `qty` multiplica (líneas de la bolsa).
// El tamaño de letra lo decide quien lo usa (`className`); el precio anterior va un paso más pequeño.
export default function Price({ product, ml = DEFAULT_SIZE, qty = 1, className = '' }) {
  const { t } = useI18n();
  const price = sizePrice(product, ml);
  // Sin precio en el catálogo todavía: se pide por WhatsApp y ahí se cotiza.
  if (!price) return <p className={`text-[0.8em] text-muted ${className}`}>{t('price.ask')}</p>;
  const onOffer = price.now < price.before;

  return (
    <p className={`flex flex-wrap items-baseline gap-x-3 tabular-nums text-soft ${className}`}>
      <span>
        {onOffer && <span className="sr-only">{t('price.offer')}</span>}
        {/* bdi: en árabe el precio conserva su orden ($ 320.000). */}
        <bdi>{formatPrice(price.now * qty)}</bdi>
      </span>
      {onOffer && (
        <span className="text-[0.8em] text-muted line-through decoration-muted/70">
          <span className="sr-only">{t('price.before')}</span>
          <bdi>{formatPrice(price.before * qty)}</bdi>
        </span>
      )}
    </p>
  );
}
