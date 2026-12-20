import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../../i18n/I18n.jsx';
import RevealTitle from '../common/RevealTitle.jsx';

// Portada de la colección: el título grande a la izquierda y, a la derecha, un perfume en video,
// mucho más grande que en las tarjetas, cortado por el borde derecho de la pantalla.
// En celular y tablet el video no aparece: ocuparía casi toda la pantalla, y ese perfume ya está
// en la lista como los demás. Tampoco se descarga allí.
const HERO_ID = 'bharara-king';
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const WIDE = '(min-width: 1024px)';

function useWide() {
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches);
  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const onChange = () => setWide(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return wide;
}

// `children`: lo que va debajo del texto de la portada (la barra de filtros).
export default function CollectionHero({ products, onExplore, children }) {
  const wide = useWide();
  const hero = wide ? products.find((p) => p.id === HERO_ID && p.video) : null;
  const videoRef = useRef(null);
  const { t } = useI18n();

  // Con movimiento reducido el video queda en su primera imagen.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (REDUCED) v.pause();
    else v.play().catch(() => {});
  }, [hero]);

  return (
    // id `coleccion`: el navegador salta al elemento del hash; así la vista empieza en la portada.
    <section id="coleccion" className="relative overflow-hidden">
      {/* En el celular: solo el título. En computador: el título a la izquierda y el video a la derecha. */}
      <div className="mx-auto grid max-w-7xl content-center gap-y-10 px-4 pb-16 pt-10 sm:px-8 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12 lg:gap-x-10 lg:pb-24">
        <div className="lg:col-span-5 lg:row-start-1 lg:self-center">
          {/* Las letras suben una a una desde detrás de su línea (en árabe no hay segunda línea). */}
          <RevealTitle
            lines={[t('hero.title1'), t('hero.title2')]}
            className="font-display text-[clamp(2.5rem,4.6vw,4.5rem)] font-medium leading-[1.02] tracking-[0.01em] text-gold-soft"
          />
          {/* Filete dorado bajo el título: se abre de izquierda a derecha cuando el título ya subió. */}
          <div
            aria-hidden="true"
            className="title-rule rule-grow mt-5 h-[2px] w-44 origin-left sm:w-64 lg:w-72"
          />
          <p className="fade-up mt-7 max-w-md text-lg leading-relaxed text-soft" style={{ '--d': '250ms' }}>
            {t('hero.lead')}
          </p>
          {children && (
            <div className="fade-up mt-10" style={{ '--d': '400ms' }}>
              {children}
            </div>
          )}
        </div>

        {hero && (
          // Se sale por la derecha hasta el borde de la pantalla: el frasco manda en la portada.
          <figure className="relative -mx-4 sm:-mx-8 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:ml-0 lg:-mr-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:self-center">
            <button
              type="button"
              onClick={() => onExplore(hero)}
              aria-label={t('card.detailsOf', `${hero.brand} ${hero.name}`)}
              className="shutter group block w-full cursor-pointer overflow-hidden rounded-s-3xl"
            >
              <video
                ref={videoRef}
                src={hero.video}
                poster={`/assets/videos/posters/${hero.id}.jpg`}
                muted
                loop
                playsInline
                autoPlay={!REDUCED}
                preload="auto"
                aria-hidden="true"
                className="shutter-media aspect-[4/3] w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015] lg:aspect-[16/11]"
              />
            </button>
            <figcaption className="fade-up mt-4 flex items-baseline justify-between gap-4 px-4 text-base sm:px-8 lg:pl-0" style={{ '--d': '700ms' }}>
              <span>
                <span className="text-muted">{hero.brand} </span>
                <span className="font-display text-xl text-gold-soft">{hero.name}</span>
              </span>
              <button
                type="button"
                onClick={() => onExplore(hero)}
                className="link-underline cursor-pointer text-gold-soft"
              >
                {t('hero.see')}
              </button>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
