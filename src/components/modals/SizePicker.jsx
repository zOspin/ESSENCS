import { useState } from 'react';
import Overlay from '../common/Overlay.jsx';
import Button from '../common/Button.jsx';
import CloseButton from '../common/CloseButton.jsx';
import SizeOptions from '../common/SizeOptions.jsx';
import ProductImage from '../catalog/ProductImage.jsx';
import { DEFAULT_SIZE } from '../../config/constants.js';
import { formatPrice, sizePrice } from '../../utils/formatters.js';
import { useI18n } from '../../i18n/I18n.jsx';

// Ventanita que sale al tocar "Añadir a la bolsa" en una tarjeta: el cliente elige 5, 10 o 100 ml
// y lo agrega. Empieza marcado el frasco completo; el botón muestra el precio del tamaño elegido.
export default function SizePicker({ product, onClose, closing, onAdd }) {
  const [ml, setMl] = useState(DEFAULT_SIZE);
  const { t } = useI18n();
  const price = sizePrice(product, ml);

  return (
    <Overlay onClose={onClose} closing={closing} label={t('size.dialog', product.name)}>
      <div className="rise-in w-full max-w-md rounded-3xl bg-surface p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
        <div className="mb-6 flex items-start gap-4">
          <ProductImage product={product} className="h-20 w-16 shrink-0 overflow-hidden rounded-xl" imgClassName="p-1" />
          <div className="min-w-0 flex-1 self-center">
            {product.brand && <p className="text-[15px] text-muted">{product.brand}</p>}
            <h2 className="font-display text-2xl font-medium leading-tight text-gold-soft">{product.name}</h2>
          </div>
          <CloseButton onClick={onClose} />
        </div>

        <SizeOptions product={product} value={ml} onChange={setMl} name={`size-${product.id}`} />

        <Button
          className="mt-6 w-full"
          onClick={() => {
            onAdd(product, ml);
            onClose();
          }}
        >
          {t('card.add')}
          {price && (
            <span key={ml} className="price-swap tabular-nums opacity-80">
              · <bdi>{formatPrice(price.now)}</bdi>
            </span>
          )}
        </Button>
      </div>
    </Overlay>
  );
}
