import { useReveal } from '../../utils/useReveal.js';
import { useI18n } from '../../i18n/I18n.jsx';
import RevealTitle from '../common/RevealTitle.jsx';

// La última palabra va aparte, en la manuscrita; un título de una sola palabra queda en una línea.
function titleLines(title) {
  const cut = title.lastIndexOf(' ');
  return cut > 0 ? [title.slice(0, cut), title.slice(cut + 1)] : [title];
}

// Cómo funciona, en tres pasos: la web es el catálogo y un asesor atiende por WhatsApp.
// Los pasos están en i18n/messages.js ('how.steps').

export default function HowToOrder() {
  const ref = useReveal();
  const { t } = useI18n();

  return (
    <section ref={ref} aria-labelledby="como-pedir" className="bg-ink-2">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24 lg:py-32">
        {/* El enlace a WhatsApp vive en el cierre, justo debajo: aquí solo se explica. */}
        <RevealTitle
          as="h2"
          id="como-pedir"
          lines={titleLines(t('how.title'))}
          className="title-duo font-serif text-[clamp(3.2rem,6.4vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.005em] text-soft"
        />

        <ol className="mt-10 grid gap-8 sm:mt-16 sm:gap-12 md:grid-cols-3 md:gap-10">
          {/* La clave es la posición: al cambiar de idioma el paso no se vuelve a montar (y no se oculta). */}
          {t('how.steps').map(({ verb, text }, i) => (
            <li key={i} data-reveal style={{ '--d': `${[0, 110, 190][i]}ms` }}>
              <p className="font-serif text-[clamp(2.5rem,4vw,3.6rem)] font-medium italic leading-none text-gold-soft">
                {verb}
              </p>
              <p className="mt-2 max-w-xs text-lg sm:mt-5 leading-relaxed text-soft">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
