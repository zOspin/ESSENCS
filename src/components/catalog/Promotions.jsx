import ProductCard from './ProductCard.jsx';
import { useReveal } from '../../utils/useReveal.js';
import { useI18n } from '../../i18n/I18n.jsx';
import RevealTitle from '../common/RevealTitle.jsx';

const WAVE_MS = [0, 90, 160, 210];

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
        className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.05] tracking-[0.01em] text-gold-soft"
      />
      <div aria-hidden="true" className="title-rule rule-grow mt-5 h-[2px] w-44 origin-left sm:w-64" />
      <p className="fade-up mt-7 max-w-md text-lg leading-relaxed text-soft" style={{ '--d': '250ms' }}>
        {t('promos.lead')}
      </p>

      {products.length === 0 ? (
        <p className="fade-up mt-14 rounded-2xl bg-ink-2 px-6 py-20 text-center text-lg text-soft">
          {t('promos.empty')}
        </p>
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
