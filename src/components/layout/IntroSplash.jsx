import { useEffect, useState } from 'react';
import { BRAND } from '../../config/constants.js';
import GoldDust from './GoldDust.jsx';
import { CTA_FACE, CTA_FRAME, HOME_LOGO_IMG, HOME_STACK } from './homeLayout.js';

// Duración total de la intro (debe coincidir con los tiempos de animations.css).
const INTRO_MS = 4200;
const EXIT_MS = 800;

// Intro al abrir la página: polvo dorado, una línea de luz que se abre en el logo y un destello
// que lo recorre. El fondo y la posición del logo son los mismos del inicio, así que al salir
// solo se desvanece lo que es de la intro y el logo se queda quieto. Un clic o tecla la salta.
// `onLeave` avisa cuando empieza a desvanecerse, para que el botón del inicio vaya entrando.
export default function IntroSplash({ onLeave, onDone }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (leaving) onLeave?.();
  }, [leaving, onLeave]);

  useEffect(() => {
    const exit = setTimeout(() => setLeaving(true), INTRO_MS - EXIT_MS);
    const done = setTimeout(onDone, INTRO_MS);
    const skip = () => {
      clearTimeout(exit);
      clearTimeout(done);
      setLeaving(true);
      setTimeout(onDone, EXIT_MS);
    };
    window.addEventListener('keydown', skip, { once: true });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      clearTimeout(exit);
      clearTimeout(done);
      window.removeEventListener('keydown', skip);
      document.body.style.overflow = prevOverflow;
    };
  }, [onDone]);

  const logoSrc = document.documentElement.dataset.theme === 'light' ? BRAND.logoLight : BRAND.logoTransparent;

  const skipNow = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(onDone, EXIT_MS);
  };

  return (
    <div
      className={`intro fixed inset-0 z-[100] flex cursor-pointer flex-col overflow-hidden bg-ink ${leaving ? 'intro-leave' : ''}`}
      onClick={skipNow}
      aria-hidden="true"
    >
      <GoldDust auraIn />

      <div className={`relative flex-1 ${HOME_STACK}`}>
        <div className="relative grid place-items-center">
          <div className="intro-burst pointer-events-none absolute h-[120%] w-[120%] rounded-full" />
          <div className="intro-logo relative">
            <img src={logoSrc} alt="" width="720" height="720" className={HOME_LOGO_IMG} />
            <div className="intro-shine pointer-events-none absolute inset-0" style={{ '--logo': `url(${logoSrc})` }} />
          </div>
          <div className="intro-line pointer-events-none absolute h-px w-[min(90vw,40rem)]" />
        </div>
        {/* Hueco invisible del tamaño del botón "Catálogo": deja el logo a la misma altura que en el inicio. */}
        <span className={`invisible ${CTA_FRAME}`}>
          <span className={CTA_FACE}>Catálogo</span>
        </span>
      </div>
    </div>
  );
}
