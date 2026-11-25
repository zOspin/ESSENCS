import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import { BRAND } from '../../config/constants.js';
import { useI18n } from '../../i18n/I18n.jsx';
import RevealTitle from '../common/RevealTitle.jsx';
import { getWhatsAppUrl } from '../../services/whatsappService.js';
import { useReveal } from '../../utils/useReveal.js';

// Qué es ESSENCS y cómo se compra. Solo lo que la tienda ya dice en otras partes: las marcas salen
// del catálogo y el pedido es por WhatsApp. Los textos (en i18n/messages.js, 'about.*') están para
// que el dueño los revise.

// El número como se marca en Colombia: 304 337 3668.
const PHONE = BRAND.whatsapp.replace(/^57/, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');

export default function About() {
  const ref = useReveal();
  const { t } = useI18n();

  return (
    <section ref={ref} id="nosotros" aria-labelledby="nosotros-titulo" className="relative overflow-hidden">
      {/* Grabado de jazmín en dorado, muy tenue, al costado: el mismo del fondo del inicio. */}
      <img
        src="/assets/brand/grabados/jazmin.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-10 hidden w-[min(34vw,460px)] rotate-6 opacity-[0.12] lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-32 pt-12 sm:px-8 lg:pt-16">
        <RevealTitle
          id="nosotros-titulo"
          lines={[t('about.title')]}
          className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.05] tracking-[0.01em] text-gold-soft"
        />
        <div aria-hidden="true" className="title-rule rule-grow mt-5 h-[2px] w-44 origin-left sm:w-64" />
        <p className="fade-up mt-7 max-w-xl text-xl leading-relaxed text-soft" style={{ '--d': '250ms' }}>
          {t('about.lead', BRAND.name)}
        </p>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10 lg:max-w-5xl">
          {t('about.blocks').map(({ title, text }, i) => (
            <div key={i} data-reveal style={{ '--d': `${[0, 110, 190][i]}ms` }}>
              <h2 className="font-display text-2xl text-gold-soft">{title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-soft">{text}</p>
            </div>
          ))}
        </div>

        <div className="fade-up mt-16 flex flex-wrap items-center gap-x-6 gap-y-4" style={{ '--d': '400ms' }}>
          <a
            href={getWhatsAppUrl(t('wa.greeting', BRAND.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-gold-soft px-6 py-3.5 text-[15px] font-medium text-ink transition-[filter,scale] duration-300 hover:brightness-110 active:scale-[0.97] active:duration-100"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {t('header.whatsapp')}
          </a>
          <p className="text-lg text-muted tabular-nums">{PHONE}</p>
        </div>
      </div>
    </section>
  );
}
