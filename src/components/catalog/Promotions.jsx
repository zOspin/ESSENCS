import ProductCard from './ProductCard.jsx';
import { useReveal } from '../../utils/useReveal.js';
import { useI18n } from '../../i18n/I18n.jsx';
import RevealTitle from '../common/RevealTitle.jsx';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import { BRAND } from '../../config/constants.js';
import { getWhatsAppUrl } from '../../services/whatsappService.js';

const WAVE_MS = [0, 90, 160, 210];

// Sin ofertas activas: una vitrina dorada que anuncia "Promociones muy pronto" e invita a pedir
// aviso por WhatsApp. El "muy pronto" lleva un destello que lo recorre cada pocos segundos.
function ComingSoon() {
  const { t } = useI18n();
  return (
    <div className="fade-up relative mt-14 overflow-hidden rounded-3xl border border-gold-line bg-ink-2 px-6 py-20 text-center sm:py-28" style={{ '--d': '200ms' }}>
      {/* Resplandor dorado que respira detrás del texto. */}
      <div
        aria-hidden="true"
        className="soon-glow pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_50%_45%,rgba(212,175,55,0.16),transparent_70%)]"
      />
      <img
        src="/assets/brand/grabados/naranja.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -start-10 w-48 -rotate-12 opacity-[0.1] sm:w-64"
      />
      <img
        src="/assets/brand/grabados/vainilla.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -end-10 -top-10 w-44 rotate-12 opacity-[0.1] sm:w-60"
      />

      <div className="relative">
        <div aria-hidden="true" className="flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold sm:w-20" />
          <span className="h-2 w-2 rotate-45 bg-gold" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold sm:w-20" />
        </div>
        <h2 className="mt-8">
          <span className="block text-base font-normal uppercase tracking-[0.36em] text-soft sm:text-lg">{t('promos.title')}</span>
          <span className="soon-shine mt-1 block px-[0.12em] pb-[0.14em] font-script text-[clamp(3.4rem,10vw,8.5rem)] font-medium italic leading-[1.15]">
            {t('promos.soon')}
          </span>
        </h2>
        <p className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-soft/85">{t('promos.soonText')}</p>
        <a
          href={getWhatsAppUrl(t('promos.waNotify', BRAND.name))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-gold-soft px-7 py-3.5 text-[15px] font-medium text-ink transition-[filter,scale] duration-300 hover:brightness-110 active:scale-[0.97] active:duration-100"
        >
          <WhatsAppIcon className="h-5 w-5" />
          {t('promos.notify')}
        </a>
      </div>
    </div>
  );
}

// Página de Promociones (#promociones, desde el botón del encabezado): los perfumes con precio de
// oferta. App la monta cuando el catálogo ya cargó, para que las tarjetas entren al aparecer.
export default function Promotions({ products, onExplore, onAddToCart }) {
  const ref = useReveal();
  const { t } = useI18n();

  return (
    <section ref={ref} id="promociones" aria-labelledby="promociones-titulo" className="mx-auto max-w-7xl px-4 pb-32 pt-12 sm:px-8 lg:pt-16">
      <RevealTitle
        id="promociones-titulo"
        lines={[t('promos.title')]}
        className="font-serif text-[clamp(3.2rem,6.4vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.005em] text-soft"
      />
      <div aria-hidden="true" className="title-rule rule-grow mt-5 h-[2px] w-44 origin-left sm:w-64" />
      {products.length > 0 && (
        <p className="fade-up mt-7 max-w-md text-lg leading-relaxed text-soft" style={{ '--d': '250ms' }}>
          {t('promos.lead')}
        </p>
      )}

      {products.length === 0 ? (
        <ComingSoon />
      ) : (
        <div className="mt-14 grid items-start gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {products.map((product, i) => (
            <div key={product.id} style={{ '--d': `${WAVE_MS[Math.min(i, WAVE_MS.length - 1)]}ms` }}>
              <ProductCard product={product} onExplore={onExplore} onAddToCart={onAddToCart} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
