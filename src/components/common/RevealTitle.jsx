import { Fragment, useEffect, useRef, useState } from 'react';
import { useI18n } from '../../i18n/I18n.jsx';

// Título que entra deslizándose letra por letra: cada letra sube desde detrás de su línea con un
// leve giro, en una ola que arranca rápida y se va asentando (la primera letra manda; las demás
// la siguen cada vez más juntas). Empieza cuando el título entra en pantalla.
// `lines`: las líneas del título (las vacías se omiten). El texto completo va aparte para los
// lectores de pantalla; las letras sueltas se ocultan a ellos.
// En árabe las letras van unidas entre sí: ahí se desliza palabra por palabra.
export default function RevealTitle({ as: Tag = 'h1', lines, id, className = '', delay = 0 }) {
  const { lang } = useI18n();
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        io.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const byWord = lang === 'ar';
  const shown = lines.filter(Boolean);
  let n = 0;
  // Retraso de cada letra: raíz cuadrada, así la ola se acelera al principio y se junta al final.
  const delayOf = (i) => `${delay + Math.round(Math.sqrt(i) * 95)}ms`;

  return (
    <Tag ref={ref} id={id} className={`${className} ${inView ? 'is-in' : ''}`}>
      <span className="sr-only">{shown.join(' ')}</span>
      {shown.map((line, li) => (
        <span key={`${lang}-${li}`} aria-hidden="true" className="block overflow-hidden pb-[0.12em]">
          {line.split(' ').map((word, wi) => (
            <Fragment key={wi}>
              {wi > 0 && ' '}
              {/* La palabra no se parte entre dos líneas. */}
              <span className="inline-block whitespace-nowrap">
                {(byWord ? [word] : [...word]).map((ch, ci) => (
                  <span key={ci} className="title-char" style={{ '--d': delayOf(n++) }}>
                    {ch}
                  </span>
                ))}
              </span>
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}
