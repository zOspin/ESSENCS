import { useEffect, useState } from 'react';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import { useI18n } from '../../i18n/I18n.jsx';

const SHOW_MS = 2600;

// Barra fija abajo mientras haya algo en la bolsa: a la izquierda, lo que lleva (abre la bolsa); a la
// derecha, el paso siguiente: hablar con un asesor por WhatsApp con la selección ya escrita. Al
// añadir un perfume, la izquierda confirma cuál entró durante un momento. En el celular ocupa todo
// el ancho, al alcance del pulgar; en computador es una cápsula centrada.
export default function BagBar({ count, added, onAddedGone, advisorUrl, onOpenCart }) {
  const { t } = useI18n();
  const [shown, setShown] = useState(added);

  useEffect(() => {
    setShown(added);
    if (!added) return;
    const timer = setTimeout(onAddedGone, SHOW_MS);
    return () => clearTimeout(timer);
  }, [added, onAddedGone]);

  return (
    <div className="bag-bar pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center sm:bottom-5 sm:px-6">
      <div className="pointer-events-auto flex w-full items-center gap-2 border-t border-gold-line bg-surface px-3 py-3 sm:gap-3 shadow-[0_-12px_32px_-12px_rgba(0,0,0,0.35)] sm:w-auto sm:min-w-[30rem] sm:rounded-full sm:border sm:py-2.5 sm:pe-2.5 sm:ps-6">
        <button type="button" onClick={onOpenCart} className="min-h-11 min-w-0 flex-1 cursor-pointer text-start">
          <span key={shown?.id ?? 'count'} role="status" className="price-swap block">
            <span className="block truncate font-display text-lg leading-tight text-gold-soft">
              {shown ? shown.product.name : t('bar.count', count)}
            </span>
            <span className="block truncate text-[13px] text-muted">
              {shown ? t('added.title') : t('added.view')}
            </span>
          </span>
        </button>
        <a
          href={advisorUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-gold-soft px-4 sm:px-5 text-[15px] font-medium text-ink transition-[filter,scale] duration-300 hover:brightness-110 active:scale-[0.97] active:duration-100"
        >
          <WhatsAppIcon className="h-5 w-5" />
          {t('bar.advisor')}
        </a>
      </div>
    </div>
  );
}
