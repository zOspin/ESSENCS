import { useI18n } from '../../i18n/I18n.jsx';
import { BRAND } from '../../config/constants.js';

// Portada de la colección: la palabra ESSENCS de lado a lado, en dorado, y cinco frascos (sin caja
// ni fondo) que flotan delante de la parte baja de las letras. El del centro manda; los demás bajan
// de tamaño hacia los bordes y se mecen a destiempo. Cada frasco abre su ficha.
// En celular solo van los tres del centro. Las fotos recortadas viven en /assets/portada/<id>.webp.
const BOTTLES = [
  { id: 'lattafa-yara', size: 'edge', float: '-1.3s', delay: 420 },
  { id: 'carolina-herrera-good-girl', size: 'tall', float: '0s', delay: 260 },
  { id: 'lattafa-khamrah', size: 'lead', float: '-2.2s', delay: 120 },
  { id: 'versace-eros', size: 'side', float: '-4.1s', delay: 300 },
  { id: 'moschino-toy-boy', size: 'edge', float: '-3.2s', delay: 460 },
];

const HEIGHT = {
  lead: 'h-[clamp(11rem,26vw,min(26rem,40svh))]',
  tall: 'h-[clamp(10.5rem,25vw,min(25rem,38.5svh))]',
  side: 'h-[clamp(9.25rem,22vw,min(22rem,34svh))]',
  edge: 'h-[clamp(5rem,18.5vw,min(18.5rem,28.5svh))]',
};

export default function HouseHero({ products, onExplore }) {
  const { t } = useI18n();
  const bottles = BOTTLES.map((b) => ({ ...b, product: products.find((p) => p.id === b.id) })).filter((b) => b.product);

  const toCollection = (e) => {
    e.preventDefault();
    document.getElementById('perfumes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    // scroll-mt enorme: al entrar con #coleccion el navegador no baja la página, se queda arriba.
    <section id="coleccion" aria-labelledby="casa-titulo" className="house-hero relative scroll-mt-[100svh] overflow-hidden">
      {/* Halo dorado detrás de los frascos: la luz sale de donde están ellos. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[18%] h-[70%] bg-[radial-gradient(ellipse_45%_55%_at_50%_60%,rgba(212,175,55,0.16),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[96rem] px-4 pt-8 sm:px-8 lg:pt-7">
        <div className="fade-up flex items-baseline justify-between gap-6 text-[11px] uppercase tracking-[0.32em] text-muted sm:text-xs" style={{ '--d': '0ms' }}>
          <span>{t('house.eyebrow')}</span>
          <span className="hidden font-medium text-gold-soft sm:inline">{t('house.edition')}</span>
        </div>

        <h1 id="casa-titulo" className="house-word mt-4 select-none text-center font-display font-semibold leading-[0.8] sm:mt-4">
          <span className="sr-only">{`${BRAND.name} ${t('tagline')}`}</span>
          {/* La palabra es un render de Blender: letras de oro extruidas con bisel. Un destello de
              luz la cruza de vez en cuando. */}
          <span aria-hidden="true" className="house-word-img gold-shadow mx-auto block w-[min(100%,92rem)] sm:w-[min(100%,92rem,128svh)]">
            <img src="/assets/nicho/essencs-oro.webp" alt="" width="2310" height="646" className="block h-auto w-full" />
          </span>
        </h1>

        {/* Los frascos suben sobre la mitad baja de las letras. */}
        <ul className="relative z-10 -mt-9 mb-14 sm:mb-20 flex items-end justify-center gap-[clamp(0.6rem,2.6vw,2.75rem)] sm:-mt-[clamp(3rem,9.5vw,min(10rem,14svh))]">
          {bottles.map(({ id, size, float, delay, product }) => (
            <li key={id} className={`house-bottle-in ${size === 'edge' ? 'hidden sm:block' : ''}`} style={{ '--d': `${delay}ms` }}>
              <button
                type="button"
                onClick={() => onExplore(product)}
                aria-label={t('card.detailsOf', `${product.brand} ${product.name}`)}
                className="group relative block cursor-pointer"
              >
                {/* En el piso, la sombra con la silueta de este frasco (tema claro) o su reflejo (oscuro):
                    parten de su base y se aflojan cuando sube. La imagen mide el doble de ancho que el
                    frasco y su línea de piso está al 90 % del alto de este. */}
                <span
                  aria-hidden="true"
                  className="house-shadow pointer-events-none absolute left-[-50%] top-[90%] block w-[200%]"
                  style={{ '--float-delay': float }}
                >
                  <img src={`/assets/portada/sombras/${id}.webp`} alt="" className="house-cast h-auto w-full max-w-none" />
                  <img src={`/assets/portada/reflejos/${id}.webp`} alt="" className="house-mirror h-auto w-full max-w-none" />
                </span>
                <span className="house-float relative block" style={{ '--float-delay': float }}>
                  <img
                    src={`/assets/portada/${id}.webp`}
                    alt=""
                    className={`${HEIGHT[size]} w-auto object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.03]`}
                  />
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-8 pb-14 md:grid-cols-[1fr_auto] md:items-end lg:pb-20">
          <p className="fade-up max-w-xl text-lg leading-relaxed text-soft" style={{ '--d': '450ms' }}>
            {t('hero.lead')}
          </p>
          <div className="fade-up flex flex-wrap items-center gap-x-8 gap-y-4" style={{ '--d': '550ms' }}>
            <p className="text-sm text-muted">{t('house.sizes')}</p>
            <a
              href="#perfumes"
              onClick={toCollection}
              className="inline-flex items-center gap-3 rounded-full bg-gold-soft px-7 py-3.5 text-[15px] font-medium text-ink transition-[filter,scale] duration-300 hover:brightness-110 active:scale-[0.97] active:duration-100"
            >
              {t('house.cta')}
              <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 rtl:-scale-x-100">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
