import { NicheImage } from './ProductCard.jsx';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import { BRAND } from '../../config/constants.js';
import { fullName } from '../../utils/formatters.js';
import { getWhatsAppUrl } from '../../services/whatsappService.js';
import { useI18n } from '../../i18n/I18n.jsx';

// Perfume que está por llegar ("soon": true en el catálogo): la misma hornacina, la marca y el
// nombre, y en lugar de precio, descripción y botones, el sello "Próximamente" y "Avísame", que
// abre WhatsApp con el perfume ya escrito. No abre ficha.
export default function SoonCard({ product }) {
  const { t } = useI18n();
  return (
    <article data-reveal data-soon className="group flex flex-col items-center text-center">
      <div className="niche relative block w-full">
        <span aria-hidden="true" className="niche-opening">
          <span className="niche-beam" />
        </span>
        <NicheImage product={product} />
      </div>
      <div className="flex w-full flex-col items-center px-1 pt-6">
        <p className="text-[11px] uppercase tracking-[0.28em] text-muted">{product.brand}</p>
        <h3 className="mt-2 font-display text-[1.35rem] font-medium leading-snug tracking-[0.01em] text-gold-soft">
          {product.name}
        </h3>
        <p className="soon-mark mt-2">
          <span className="soon-mark-word font-script">{t('card.soon')}</span>
          <span aria-hidden="true" className="soon-mark-rule" />
        </p>
        <a
          href={getWhatsAppUrl(t('wa.notify', BRAND.name, fullName(product)))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t('card.notify')}: ${product.name}`}
          className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-surface-2 px-6 text-sm font-medium text-soft transition-[background-color,color,scale] duration-300 hover:bg-gold-soft hover:text-ink active:scale-[0.97] active:duration-100 max-sm:w-full max-sm:px-2 sm:min-h-11 sm:text-[15px]"
        >
          <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
          {t('card.notify')}
        </a>
      </div>
    </article>
  );
}
