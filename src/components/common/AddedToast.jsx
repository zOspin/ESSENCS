import { useEffect, useState } from 'react';
import ProductImage from '../catalog/ProductImage.jsx';
import { useI18n } from '../../i18n/I18n.jsx';

const SHOW_MS = 2600;
const EXIT_MS = 220;

// Aviso que baja justo debajo del carrito cuando se añade un perfume: confirma qué entró (nombre y
// tamaño) sin abrir la bolsa. Se va solo; tocarlo abre la bolsa. `added.id` cambia en cada añadido,
// así dos añadidos seguidos reinician el tiempo.
export default function AddedToast({ added, onOpenCart, onGone }) {
  const { t } = useI18n();
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    setLeaving(false);
    const hide = setTimeout(() => setLeaving(true), SHOW_MS);
    const gone = setTimeout(onGone, SHOW_MS + EXIT_MS);
    return () => {
      clearTimeout(hide);
      clearTimeout(gone);
    };
  }, [added.id, onGone]);

  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 top-[7.75rem] z-50 flex justify-end sm:inset-x-8 lg:top-[5.25rem]">
      <button
        type="button"
        onClick={onOpenCart}
        className={`added-toast pointer-events-auto flex w-full max-w-xs cursor-pointer items-center gap-3 rounded-2xl border border-gold-line bg-surface p-2.5 pe-4 text-start shadow-[0_18px_40px_rgba(0,0,0,0.35)] ${leaving ? 'is-leaving' : ''}`}
      >
        <ProductImage product={added.product} className="h-14 w-11 shrink-0 overflow-hidden rounded-xl" imgClassName="p-1" />
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] text-muted">{t('added.title')}</span>
          <span className="block truncate font-display text-lg leading-tight text-gold-soft">
            {added.product.name} <span className="font-ui text-[13px] text-soft tabular-nums">· {added.ml} ml</span>
          </span>
        </span>
        <span className="shrink-0 text-[13px] text-gold-soft underline decoration-gold-line underline-offset-4">
          {t('added.view')}
        </span>
      </button>
    </div>
  );
}
