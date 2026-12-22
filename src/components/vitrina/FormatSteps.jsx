import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../../i18n/I18n.jsx';
import { formatPrice, sizePrice } from '../../utils/formatters.js';

// Los tres formatos (decant de 5 ml, decant de 10 ml y frasco de 100 ml) contados con el scroll,
// como las secciones fijas de LAUDESING y el círculo del segundo reel: la sección se queda quieta
// en pantalla y, a medida que se baja, un círculo grande se abre desde el centro y descubre cada
// pieza (renders de Blender en /assets/formatos) encima de la anterior. El anillo dorado avanza
// con el scroll y, al lado, cambian el número, el nombre y el precio.
// El precio "desde" es el más bajo de la tienda para ese tamaño.
const FORMATS = [
  { ml: 5, img: 'vial5', name: 'fmt.d5', text: 'fmt.d5Text' },
  { ml: 10, img: 'vial10', name: 'fmt.d10', text: 'fmt.d10Text' },
  { ml: 100, img: 'frasco', name: 'fmt.bottle', text: 'fmt.bottleText' },
];

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
// Cada pieza se abre en un tramo del recorrido; entre tramos queda quieta para mirarla.
const OPEN = [
  [0, 0.16],
  [0.33, 0.52],
  [0.66, 0.85],
];
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

export default function FormatSteps({ products }) {
  const { t } = useI18n();
  const ref = useRef(null);
  const [active, setActive] = useState(0);

  // El scroll mueve variables CSS (--p y --s0..--s2); React solo se entera del paso activo.
  useEffect(() => {
    const el = ref.current;
    if (!el || REDUCED) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = clamp01(-r.top / (total || 1));
      el.style.setProperty('--p', p.toFixed(4));
      OPEN.forEach(([a, b], i) => el.style.setProperty(`--s${i}`, easeOut(clamp01((p - a) / (b - a))).toFixed(4)));
      setActive(p < 0.3 ? 0 : p < 0.63 ? 1 : 2);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const lowest = (ml) => {
    const prices = products.map((p) => sizePrice(p, ml)?.now).filter(Boolean);
    return prices.length ? Math.min(...prices) : null;
  };

  return (
    <section ref={ref} aria-labelledby="formatos-titulo" className={`fmt relative ${REDUCED ? 'fmt-static' : 'h-[220svh] md:h-[320svh]'}`}>
      <div className="fmt-stage sticky top-0 flex min-h-svh items-center overflow-hidden">
        {/* Número enorme de fondo, contorneado en dorado. */}
        <span key={active} aria-hidden="true" className="fmt-ghost pointer-events-none absolute select-none font-serif italic">
          {String(active + 1).padStart(2, '0')}
        </span>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-4 pt-20 sm:px-8 md:grid-cols-[1fr_1.05fr] md:gap-16 md:pt-16">
          <div className="order-2 md:order-1">
            <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">{t('fmt.eyebrow')}</p>
            <h2 id="formatos-titulo" className="mt-3 font-serif text-[clamp(2.4rem,5.4vw,5rem)] font-medium leading-[0.95] text-soft">
              {t('fmt.title1')} <em className="font-script text-gold-soft">{t('fmt.title2')}</em>
            </h2>

            {/* Los tres pasos: el activo se descubre línea por línea; la barra dorada marca el avance. */}
            <ol className="relative mt-8 md:mt-12">
              <span aria-hidden="true" className="fmt-track" />
              {FORMATS.map((f, i) => {
                const from = lowest(f.ml);
                const state = i === active ? 'is-active' : i < active ? 'is-past' : '';
                return (
                  <li key={f.ml} className={`fmt-item ${state}`} aria-current={i === active ? 'step' : undefined}>
                    <p className="fmt-num font-serif text-lg italic text-gold-soft">{String(i + 1).padStart(2, '0')}</p>
                    <h3 className="fmt-name font-serif font-medium leading-tight text-soft">
                      <span className="fmt-line-in">{t(f.name)}</span>
                    </h3>
                    <div className="fmt-detail">
                      <p className="max-w-sm text-[15px] leading-relaxed text-muted">{t(f.text)}</p>
                      {from && (
                        <p className="mt-2 text-soft">
                          <span className="text-sm text-muted">{t('reel.from')} </span>
                          <span className="text-lg font-medium text-gold-soft">{formatPrice(from)}</span>
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* La vitrina redonda: cada pieza se abre encima de la anterior y el aro de mármol, que va
              encima, tapa el borde. Sobre el aro corre la luz del avance, de medallón en medallón. */}
          <div className="order-1 flex justify-center md:order-2">
            <div className="fmt-orb relative">
              <div className="fmt-circle absolute inset-[10.2%] overflow-hidden rounded-full">
                {FORMATS.map((f, i) => (
                  <div key={f.ml} className="fmt-layer absolute inset-0" style={{ '--s': `var(--s${i})` }}>
                    <img
                      src={`/assets/formatos/${f.img}.webp`}
                      alt={i === active ? t(f.name) : ''}
                      width="796"
                      height="796"
                      loading="lazy"
                      className="fmt-img size-full object-cover"
                    />
                  </div>
                ))}
                <span aria-hidden="true" className="fmt-glint absolute inset-0" />
              </div>
              <img
                src="/assets/formatos/aro.webp"
                alt=""
                width="1000"
                height="1000"
                loading="lazy"
                className="pointer-events-none absolute inset-0 size-full"
              />
              <svg aria-hidden="true" viewBox="0 0 100 100" className="fmt-ring pointer-events-none absolute inset-0 size-full">
                <circle className="fmt-ring-halo" cx="50" cy="50" r="43.4" pathLength="1" />
                <circle className="fmt-ring-fill" cx="50" cy="50" r="43.4" pathLength="1" />
              </svg>
              {/* Medallones con la medida de cada paso, como las horas de un reloj. */}
              {FORMATS.map((f, i) => (
                <span key={f.ml} aria-hidden="true" className={`fmt-tick fmt-tick-${i} ${i <= active ? 'is-on' : ''}`}>
                  {f.ml}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
