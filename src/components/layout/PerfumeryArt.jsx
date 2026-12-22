// Estela de perfume en el fondo de la intro y el inicio: hilos de humo dorado, casi
// transparentes, que suben a los lados del logo y se deshacen. La textura de humo sale de un
// ruido fractal que deforma cada hilo; se calcula una sola vez y luego solo se desplaza y se
// desvanece, así que no carga el celular.

// Cada hilo: dónde nace (en % del ancho), su curva, su grosor y su ritmo.
const WISPS = [
  { x: 14, seed: 3, d: 'M110 900C150 800 70 720 120 620S60 470 115 380S80 250 105 160', w: 26, dur: 19, delay: -4 },
  { x: 31, seed: 11, d: 'M110 900C70 810 150 730 100 640S150 500 95 410S140 280 110 190', w: 20, dur: 23, delay: -13 },
  { x: 69, seed: 7, d: 'M110 900C150 815 75 745 115 650S70 505 120 415S75 285 105 200', w: 22, dur: 21, delay: -8 },
  { x: 86, seed: 19, d: 'M110 900C70 820 145 740 100 645S150 495 100 405S145 275 110 185', w: 26, dur: 25, delay: -17 },
];

// Grabados botánicos antiguos (dominio público, Wikimedia Commons), pasados a dorado sobre
// transparente: jazmín (Sowerby/Curtis, 1787), naranja amarga entera y cortada (G. B. Ferrari,
// 1646) y vainilla (grabado de 1884). Van en las esquinas, apenas visibles, lejos del logo.
const ENGRAVINGS = [
  { src: 'jazmin', place: '-left-[2%] -top-[3%] -rotate-6', size: 'w-[clamp(140px,19vw,320px)]' },
  { src: 'naranja', place: '-right-[1%] top-[2%] rotate-6', size: 'w-[clamp(120px,15vw,250px)]' },
  { src: 'naranja-corte', place: 'bottom-[3%] left-[2%] -rotate-12', size: 'w-[clamp(100px,12vw,200px)]' },
  { src: 'vainilla', place: '-bottom-[2%] -right-[1%] rotate-3', size: 'w-[clamp(130px,17vw,280px)]' },
];

export default function PerfumeryArt() {
  return (
    <div className="perfumery pointer-events-none absolute inset-0" aria-hidden="true">
      {ENGRAVINGS.map(({ src, place, size }) => (
        <img
          key={src}
          src={`/assets/brand/grabados/${src}.webp`}
          alt=""
          decoding="async"
          className={`botanical absolute h-auto ${place} ${size}`}
        />
      ))}
      {WISPS.map((w, i) => (
        <svg
          key={w.x}
          className="vapor-wisp vapor-dark absolute inset-y-0 h-full w-[220px]"
          style={{ left: `calc(${w.x}% - 110px)`, animationDuration: `${w.dur}s`, animationDelay: `${w.delay}s` }}
          viewBox="0 0 220 900"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={`smoke-fade-${i}`} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#e2c77c" stopOpacity="0" />
              <stop offset="0.3" stopColor="#e2c77c" stopOpacity="1" />
              <stop offset="0.75" stopColor="#d4af37" stopOpacity="0.6" />
              <stop offset="1" stopColor="#d4af37" stopOpacity="0" />
            </linearGradient>
            {/* El ruido deforma el trazo en jirones; el difuminado final lo vuelve vapor. */}
            <filter id={`smoke-${i}`} x="-60%" y="-10%" width="220%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.024 0.009" numOctaves="3" seed={w.seed} result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="70" xChannelSelector="R" yChannelSelector="G" result="torn" />
              <feGaussianBlur in="torn" stdDeviation="3.2" />
            </filter>
          </defs>
          {/* Varios hilos finos, separados apenas, que el ruido entrelaza como humo real. */}
          <g filter={`url(#smoke-${i})`} fill="none" stroke={`url(#smoke-fade-${i})`} strokeLinecap="round">
            <path d={w.d} strokeWidth={w.w * 0.28} strokeOpacity="0.7" />
            <path d={w.d} strokeWidth={w.w * 0.16} strokeOpacity="0.55" transform="translate(12 -40)" />
            <path d={w.d} strokeWidth={w.w * 0.1} strokeOpacity="0.5" transform="translate(-10 -90)" />
          </g>
        </svg>
      ))}
      {/* Sobre blanco esos hilos finos se perdían (o parecían grietas): ahí el humo son velos
          tostados ya dibujados, dos dibujos que se alternan y se voltean. */}
      {WISPS.map((w, i) => (
        <span
          key={`claro-${w.x}`}
          className={`vapor-wisp vapor-light absolute inset-y-0 ${i === 1 || i === 2 ? 'vapor-inner' : ''}`}
          style={{ left: `${w.x}%`, animationDuration: `${w.dur}s`, animationDelay: `${w.delay}s` }}
        >
          <img
            src={`/assets/brand/humo-${(i % 2) + 1}.webp`}
            alt=""
            decoding="async"
            className={`h-full w-[clamp(190px,25vw,380px)] max-w-none -translate-x-1/2 ${i > 1 ? '-scale-x-100' : ''}`}
          />
        </span>
      ))}
    </div>
  );
}
