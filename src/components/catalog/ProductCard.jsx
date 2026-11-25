import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Badge from '../common/Badge.jsx';
import HoverVideo from './HoverVideo.jsx';
import Button from '../common/Button.jsx';
import ProductImage from './ProductImage.jsx';
import Price from '../common/Price.jsx';
import { triggerAura } from '../../utils/auraEffect.js';
import { discountPercent } from '../../utils/formatters.js';
import { useI18n } from '../../i18n/I18n.jsx';

// Tarjeta sin marco: la foto sobre su papel claro y, debajo, el nombre en dorado, el precio y la
// descripción, sobre el fondo de la página. `feature` la convierte en una pieza ancha (foto grande a un
// lado, texto completo al otro) que corta la cuadrícula; `flip` pone la foto a la derecha.
export default function ProductCard({ product, onExplore, onAddToCart, feature = false, flip = false }) {
  const [hovered, setHovered] = useState(false);
  const centered = useCenteredOnTouch(product.hoverVideo);
  const i18n = useI18n();
  const { t } = i18n;
  const description = i18n.description(product);

  function handleExplore(event) {
    triggerAura(event);
    onExplore(product);
  }

  const discount = discountPercent(product);

  return (
    <article
      ref={centered.ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-reveal
      className={`group flex flex-col ${
        feature ? 'sm:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-10' : ''
      }`}
    >
      <button
        type="button"
        onClick={handleExplore}
        aria-label={t('card.detailsOf', product.name)}
        className={`relative cursor-pointer overflow-hidden rounded-2xl ${feature ? `lg:col-span-7 ${flip ? 'lg:order-2' : ''}` : ''}`}
      >
        <ProductImage
          product={product}
          className={feature ? 'h-80 sm:h-[26rem] lg:h-[34rem]' : 'h-80'}
          imgClassName="p-6 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
        />
        {product.hoverVideo && (
          <HoverVideo
            src={product.hoverVideo}
            poster={`/assets/videos/posters/${product.hoverVideo.split('/').pop().replace('.mp4', '.jpg')}`}
            active={hovered || centered.active}
          />
        )}
        {discount > 0 ? (
          <Badge className="absolute start-3 top-3">{t('card.offer', discount)}</Badge>
        ) : (
          product.featured && <Badge className="absolute start-3 top-3">{t('card.featured')}</Badge>
        )}
      </button>

      <div className={`flex flex-1 flex-col pt-5 ${feature ? 'lg:col-span-5 lg:pt-0' : ''}`}>
        <h3
          className={`font-display font-medium tracking-[0.01em] text-gold-soft ${
            feature ? 'text-[1.4rem] leading-snug sm:text-4xl sm:leading-tight' : 'text-[1.4rem] leading-snug'
          }`}
        >
          <button
            type="button"
            onClick={handleExplore}
            className="cursor-pointer text-left transition-colors duration-300 hover:text-gold-light"
          >
            {product.name}
          </button>
        </h3>
        {/* El precio, un paso más pequeño que el nombre. */}
        <Price product={product} className={`mt-1 ${feature ? 'text-lg sm:text-2xl' : 'text-lg'}`} />
        {description &&
          (feature ? (
            // En celular la pieza ancha se ve como una tarjeta más: descripción corta con "Ver más".
            // Desde tablet se abre en grande, con la descripción completa. Las notas, en la ficha.
            <>
              <p className="mt-5 hidden max-w-prose text-lg leading-relaxed text-soft sm:block">{description}</p>
              <div className="sm:hidden">
                <ExpandableText text={description} />
              </div>
            </>
          ) : (
            <ExpandableText text={description} />
          ))}
        {/* En tarjetas angostas "Ver detalles" baja a su propia línea en vez de partir el botón. */}
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 [&>button:first-child]:whitespace-nowrap">
          <Button variant={feature ? 'gold' : 'solid'} onClick={() => onAddToCart(product)}>
            {t('card.add')}
          </Button>
          <button
            type="button"
            onClick={handleExplore}
            className="link-underline cursor-pointer text-[15px] text-gold-soft"
          >
            {t('card.details')}
          </button>
        </div>
      </div>
    </article>
  );
}

// En pantallas táctiles no hay mouse encima: el video se activa cuando la tarjeta pasa por la
// franja central de la pantalla al hacer scroll.
const TOUCH = window.matchMedia('(hover: none)').matches;

function useCenteredOnTouch(enabled) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!TOUCH || !enabled || !ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      rootMargin: '-45% 0px -45% 0px',
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [enabled]);

  return { ref, active };
}

// Descripción recortada a dos líneas; "Ver más" la despliega completa en la misma tarjeta.
// Al abrir o cerrar, el párrafo pasa de una altura a la otra en vez de saltar.
const REDUCED_TEXT = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function ExpandableText({ text }) {
  const [open, setOpen] = useState(false);
  const { t } = useI18n();
  const pRef = useRef(null);
  const fromHeight = useRef(null);

  useLayoutEffect(() => {
    const el = pRef.current;
    const from = fromHeight.current;
    fromHeight.current = null;
    if (!el || from === null || REDUCED_TEXT) return;
    el.animate([{ height: `${from}px` }, { height: `${el.offsetHeight}px` }], {
      duration: 320,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
    });
  }, [open]);

  return (
    <div className="mt-3">
      <p ref={pRef} className={`overflow-hidden text-base leading-relaxed text-soft/85 ${open ? '' : 'line-clamp-2'}`}>
        {text}
      </p>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => {
          fromHeight.current = pRef.current?.offsetHeight ?? null;
          setOpen((v) => !v);
        }}
        className="mt-1.5 cursor-pointer text-[15px] text-muted transition-colors duration-300 hover:text-gold-soft"
      >
        {open ? t('card.less') : t('card.more')}
      </button>
    </div>
  );
}
