import { useEffect, useRef } from 'react';
import ProductCard from './ProductCard.jsx';
import SoonCard from './SoonCard.jsx';
import Button from '../common/Button.jsx';
import { useI18n } from '../../i18n/I18n.jsx';

// Retraso de cada tarjeta dentro de una misma tanda (las que entran juntas en pantalla):
// huecos que se acortan, para que la fila llegue como una ola y no como una fila de espera.
const WAVE_MS = [0, 90, 160, 210, 250, 280];

export default function ProductGrid({ products, onExplore, onAddToCart, onResetFilters }) {
  const gridRef = useRef(null);
  const { t } = useI18n();

  // Cada tarjeta aparece la primera vez que entra en pantalla, y nunca más.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const io = new IntersectionObserver(
      (entries) => {
        const batch = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target)
          .sort((a, b) => a.offsetTop - b.offsetTop || a.offsetLeft - b.offsetLeft);
        batch.forEach((el, i) => {
          el.style.setProperty('--d', `${WAVE_MS[Math.min(i, WAVE_MS.length - 1)]}ms`);
          el.setAttribute('data-in', '');
          io.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    grid.querySelectorAll('[data-reveal]:not([data-in])').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [products]);

  if (products.length === 0) {
    return (
      <div className="fade-up flex flex-col items-center gap-5 rounded-2xl bg-ink-2 px-6 py-24 text-center">
        <p className="font-display text-3xl text-soft">{t('grid.emptyTitle')}</p>
        <p className="text-base text-muted">{t('grid.emptyText')}</p>
        <Button variant="outline" onClick={onResetFilters}>
          {t('grid.reset')}
        </Button>
      </div>
    );
  }

  return (
    // Una pared de hornacinas iguales, cuatro por fila en computador.
    // items-start: al desplegar "Ver más" solo crece esa tarjeta, no toda la fila.
    <div ref={gridRef} className="grid grid-cols-2 items-start gap-x-3 gap-y-12 sm:gap-x-6 sm:gap-y-16 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-20">
      {products.map((product) =>
        product.soon ? (
          <SoonCard key={product.id} product={product} />
        ) : (
          <ProductCard key={product.id} product={product} onExplore={onExplore} onAddToCart={onAddToCart} />
        ),
      )}
    </div>
  );
}
