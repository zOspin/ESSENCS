import { useCallback, useEffect, useRef, useState } from 'react';
import { useI18n } from '../../i18n/I18n.jsx';
import { formatPrice, sizePrice } from '../../utils/formatters.js';

// Carrusel de destacados: un perfume por diapositiva, con su video de fondo, el nombre grande a la
// izquierda, el precio desde el decant de 5 ml y dos botones (añadir y ver la ficha).
// Pasa solo cada pocos segundos; se detiene con el mouse encima, con el foco dentro, fuera de
// pantalla o si el sistema pide menos movimiento. Solo se reproduce el video de la diapositiva activa.
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const STEP_MS = 7000;

export default function FeaturedReel({ products, onExplore, onAddToCart }) {
  const i18n = useI18n();
  const { t } = i18n;
  const slides = products.filter((p) => p.video && p.price);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(REDUCED);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef(null);
  const videos = useRef([]);
  const count = slides.length;

  const go = useCallback((i) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Solo el video activo corre, y solo si el carrusel está a la vista.
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === index && visible && !REDUCED) v.play().catch(() => {});
      else v.pause();
    });
  }, [index, visible]);

  const running = !paused && visible && count > 1;
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => go(index + 1), STEP_MS);
    return () => clearTimeout(id);
  }, [running, index, go]);

  if (count === 0) return null;
  const current = slides[index];

  return (
    <section
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label={t('reel.label')}
      className="on-dark mx-auto max-w-[96rem] px-4 pb-20 sm:px-8 lg:pb-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(REDUCED)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(REDUCED);
      }}
    >
      <div className="relative isolate h-[min(82svh,46rem)] min-h-[34rem] overflow-hidden rounded-3xl border border-gold-line bg-ink-2">
        {slides.map((p, i) => (
          <video
            key={p.id}
            ref={(el) => (videos.current[i] = el)}
            src={p.video}
            poster={`/assets/videos/posters/${p.id}.jpg`}
            muted
            loop
            playsInline
            preload={i === index || i === (index + 1) % count ? 'auto' : 'none'}
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover object-[65%_50%] transition-opacity duration-[900ms] ease-out ${
              i === index ? 'reel-zoom opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        {/* Velo oscuro: a la izquierda en computador, abajo en celular, para leer el texto sobre el video. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,12,0.96)_0%,rgba(10,10,12,0.75)_38%,rgba(10,10,12,0.1)_70%)] md:bg-[linear-gradient(to_right,rgba(10,10,12,0.94)_0%,rgba(10,10,12,0.72)_34%,rgba(10,10,12,0.08)_64%)] rtl:md:bg-[linear-gradient(to_left,rgba(10,10,12,0.94)_0%,rgba(10,10,12,0.72)_34%,rgba(10,10,12,0.08)_64%)]"
        />

        {/* El texto cambia con la diapositiva: la clave lo vuelve a montar y entra de nuevo. */}
        <div key={current.id} aria-live={paused ? 'polite' : 'off'} className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-6 pb-24 sm:p-10 sm:pb-28 md:inset-y-0 md:w-[min(46rem,62%)] md:justify-center md:p-14 lg:p-20">
          <p className="reel-in text-xs uppercase tracking-[0.3em] text-gold-soft" style={{ '--d': '0ms' }}>
            {current.brand}
          </p>
          <h2 className="reel-curtain mt-3 font-serif text-[clamp(3.1rem,7.4vw,7rem)] font-medium leading-[0.9] tracking-[-0.01em] text-soft" style={{ '--d': '70ms' }}>
            {current.name}
          </h2>
          <p className="reel-in mt-5 text-lg font-medium text-soft/80" style={{ '--d': '130ms' }}>
            {[current.family && i18n.family(current.family), current.subtitle && i18n.subtitle(current.subtitle)].filter(Boolean).join(' · ')}
          </p>
          <p className="reel-in mt-6 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-soft" style={{ '--d': '180ms' }}>
            <span>
              <span className="text-sm text-muted">{t('reel.from')} </span>
              <span className="text-2xl font-medium text-gold-soft">{formatPrice(sizePrice(current, 5).now)}</span>
              <span className="text-sm text-muted"> · 5 ml</span>
            </span>
            <span className="text-sm text-muted">
              {formatPrice(sizePrice(current, 100).now)} · 100 ml
            </span>
          </p>
          <div className="reel-in mt-8 flex flex-wrap gap-3" style={{ '--d': '230ms' }}>
            <button
              type="button"
              onClick={() => onAddToCart(current)}
              className="cursor-pointer rounded-full bg-gold-soft px-6 py-3 text-[15px] font-medium text-ink transition-[filter,scale] duration-300 hover:brightness-110 active:scale-[0.97] active:duration-100"
            >
              {t('card.add')}
            </button>
            <button
              type="button"
              onClick={() => onExplore(current)}
              className="cursor-pointer rounded-full border border-soft/40 px-6 py-3 text-[15px] text-soft transition-colors duration-300 hover:border-gold-soft hover:text-gold-soft"
            >
              {t('hero.see')}
            </button>
          </div>
        </div>

        {/* Abajo: una barra por perfume (la activa se llena con el tiempo) y las flechas. */}
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-4 p-6 sm:px-10 md:px-14 lg:px-20">
          <div className="flex flex-1 gap-1.5">
            {slides.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => go(i)}
                aria-label={t('reel.goTo', `${p.brand} ${p.name}`)}
                aria-current={i === index ? 'true' : undefined}
                className="group relative h-6 flex-1 cursor-pointer"
              >
                <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-soft/20 transition-colors group-hover:bg-soft/40">
                  <span
                    key={i === index ? `${p.id}-${index}` : p.id}
                    className={`absolute inset-y-0 start-0 bg-gold-soft ${
                      i < index ? 'w-full' : i === index ? (running ? 'reel-progress' : 'w-full') : 'w-0'
                    }`}
                    style={{ '--step': `${STEP_MS}ms` }}
                  />
                </span>
              </button>
            ))}
          </div>
          <span className="hidden text-sm tabular-nums tracking-[0.08em] text-soft/80 sm:inline">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <div className="flex gap-2">
            {[
              { dir: -1, label: t('reel.prev'), d: 'M10 3 5 8l5 5' },
              { dir: 1, label: t('reel.next'), d: 'M6 3l5 5-5 5' },
            ].map(({ dir, label, d }) => (
              <button
                key={dir}
                type="button"
                onClick={() => go(index + dir)}
                aria-label={label}
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-soft/30 text-soft backdrop-blur-sm transition-colors duration-300 hover:border-gold-soft hover:text-gold-soft active:scale-[0.95]"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 rtl:-scale-x-100">
                  <path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
