import { useReveal } from '../../utils/useReveal.js';
import { useI18n } from '../../i18n/I18n.jsx';
import RevealTitle from '../common/RevealTitle.jsx';

// Cómo se compra aquí, en tres verbos: no hay pago en la web, el pedido se cierra por WhatsApp.
// Los pasos están en i18n/messages.js ('how.steps').

export default function HowToOrder() {
  const ref = useReveal();
  const { t } = useI18n();

  return (
    <section ref={ref} aria-labelledby="como-pedir" className="bg-ink-2">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-8 lg:py-32">
        {/* El enlace a WhatsApp vive en el cierre, justo debajo: aquí solo se explica. */}
        <RevealTitle
          as="h2"
          id="como-pedir"
          lines={[t('how.title')]}
          className="font-display text-5xl font-medium tracking-[0.01em] text-soft sm:text-6xl"
        />

        <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
          {/* La clave es la posición: al cambiar de idioma el paso no se vuelve a montar (y no se oculta). */}
          {t('how.steps').map(({ verb, text }, i) => (
            <li key={i} data-reveal style={{ '--d': `${[0, 110, 190][i]}ms` }}>
              <p className="font-display text-[clamp(2.6rem,5vw,4.75rem)] font-medium leading-none tracking-[0.01em] text-gold-soft">
                {verb}
              </p>
              <p className="mt-5 max-w-xs text-lg leading-relaxed text-soft">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
