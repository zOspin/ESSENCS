import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Badge from '../common/Badge.jsx';
import HoverVideo from './HoverVideo.jsx';
import Button from '../common/Button.jsx';
import ProductImage from './ProductImage.jsx';
import Price from '../common/Price.jsx';
import { triggerAura } from '../../utils/auraEffect.js';
import { discountPercent, formatPrice, sizePrice } from '../../utils/formatters.js';
import { useI18n } from '../../i18n/I18n.jsx';

// Tarjeta en hornacina: el marco es un render de Blender (/assets/nicho/nicho.webp: arco de mármol
// negro con línea de luz, pared estriada en bronce y piso pulido) y el perfume (/assets/vitrina: la
// foto sin fondo, con su luz, su sombra y su reflejo) se para sobre el piso. Debajo, centrados,
// el nombre en dorado, el precio, la descripción y los botones. Al pasar el mouse (o en el centro de
// la pantalla en el celular) el video del perfume aparece dentro del arco.
export default function ProductCard({ product, onExplore, onAddToCart }) {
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
  const decant = sizePrice(product, 5);

  return (
    <article
      ref={centered.ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-reveal
      className="group flex flex-col items-center text-center"
    >
      <button
        type="button"
        onClick={handleExplore}
        aria-label={t('card.detailsOf', product.name)}
        className="niche relative block w-full cursor-pointer"
      >
        {/* El hueco del arco: la luz, el polvo dorado y el video quedan recortados a su forma. */}
        <span aria-hidden="true" className="niche-opening">
          <span className="niche-beam" />
          {MOTES.map((m, i) => (
            <span key={i} className="niche-mote" style={m} />
          ))}
          {product.hoverVideo && (
            <HoverVideo
              src={product.hoverVideo}
              poster={`/assets/videos/posters/${product.hoverVideo.split('/').pop().replace('.mp4', '.jpg')}`}
              active={hovered || centered.active}
            />
          )}
          <span className="niche-dark" />
        </span>
        <NicheImage product={product} />
        {discount > 0 ? (
          <Badge className="absolute start-1/2 top-[19%] -translate-x-1/2 rtl:translate-x-1/2">{t('card.offer', discount)}</Badge>
        ) : (
          product.featured && (
            <Badge className="absolute start-1/2 top-[19%] -translate-x-1/2 rtl:translate-x-1/2">{t('card.featured')}</Badge>
          )
        )}
      </button>

      <div className="flex w-full flex-1 flex-col items-center px-1 pt-6">
        <p className="text-[11px] uppercase tracking-[0.28em] text-muted">{product.brand}</p>
        <h3 className="mt-2 font-display text-[1.35rem] font-medium leading-snug tracking-[0.01em] text-gold-soft">
          <button
            type="button"
            onClick={handleExplore}
            className="cursor-pointer transition-colors duration-300 hover:text-gold-light"
          >
            {product.name}
          </button>
        </h3>
        {/* El precio, un paso más pequeño que el nombre. */}
        <Price product={product} className="mt-1 text-lg" />
        {/* El decant: la forma más barata de probarlo. */}
        {decant && (
          <p className="mt-0.5 text-[13px] text-muted tabular-nums sm:text-[15px]">
            {t('reel.from')} <bdi className="font-medium text-gold-soft">{formatPrice(decant.now)}</bdi> · <bdi>5 ml</bdi>
          </p>
        )}
        {/* En el celular la descripción se lee en la ficha: aquí manda el botón. */}
        {description && (
          <div className="hidden sm:block">
            <ExpandableText text={description} />
          </div>
        )}
        <div className="mt-4 flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:mt-5 sm:gap-y-3 [&>button:first-child]:whitespace-nowrap">
          <Button className="max-sm:min-h-12 max-sm:w-full max-sm:px-2 max-sm:text-sm" onClick={() => onAddToCart(product)}>
            {t('card.add')}
          </Button>
          <button
            type="button"
            onClick={handleExplore}
            className="link-underline cursor-pointer text-[15px] text-gold-soft max-sm:min-h-11"
          >
            {t('card.details')}
          </button>
        </div>
      </div>
    </article>
  );
}

// El perfume parado en la repisa: la foto sin fondo (frasco con su caja). Si el recorte no
// existe, usa la foto original sobre su papel.
export function NicheImage({ product }) {
  const [cutFailed, setCutFailed] = useState(false);
  const alt = product.brand ? `${product.brand} ${product.name}` : product.name;
  if (!product.image) return null;
  if (cutFailed) {
    return (
      <span className="niche-item absolute inset-x-[20%] bottom-[18%] top-[26%] overflow-hidden rounded-lg">
        <ProductImage product={product} className="h-full" imgClassName="p-3" />
      </span>
    );
  }
  return (
    <img
      src={`/assets/vitrina/${product.id}.webp`}
      alt={alt}
      loading="lazy"
      onError={() => setCutFailed(true)}
      width="760"
      height="900"
      className="niche-item absolute bottom-[13.5%] left-1/2 h-auto w-[75.5%] max-w-none -translate-x-1/2"
    />
  );
}

// En pantallas táctiles no hay mouse encima: el video se activa cuando la tarjeta pasa por la
// franja central de la pantalla al hacer scroll.
const isTouch = () => window.matchMedia('(hover: none)').matches;

// Motas de polvo dorado que flotan en el haz de luz: posición, tamaño, duración y retraso propios
// para que no se muevan al compás.
const MOTES = [
  { '--x': '34%', '--s': '3px', '--t': '7s', '--d': '-1s' },
  { '--x': '52%', '--s': '2px', '--t': '9s', '--d': '-4s' },
  { '--x': '63%', '--s': '2.5px', '--t': '8s', '--d': '-6s' },
  { '--x': '44%', '--s': '1.5px', '--t': '10s', '--d': '-2.5s' },
  { '--x': '70%', '--s': '2px', '--t': '11s', '--d': '-8s' },
];

function useCenteredOnTouch(enabled) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!isTouch() || !enabled || !ref.current) return;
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
