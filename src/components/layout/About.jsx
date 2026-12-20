import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import { BRAND } from '../../config/constants.js';
import { useI18n } from '../../i18n/I18n.jsx';
import RevealTitle from '../common/RevealTitle.jsx';
import { getWhatsAppUrl } from '../../services/whatsappService.js';
import { useReveal } from '../../utils/useReveal.js';

// Quiénes somos, con los textos del dueño (i18n 'about.*'): un manifiesto grande, la historia al lado
// y Misión y Visión en dos tarjetas. Cierra con el botón de WhatsApp.

// El número como se marca en Colombia: 304 337 3668.
const PHONE = BRAND.whatsapp.replace(/^57/, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');

// "texto *resaltado* texto": lo que va entre asteriscos sale en dorado.
function Highlighted({ text }) {
  return text.split('*').map((part, i) =>
    i % 2 ? (
      <em key={i} className="not-italic text-gold-soft">
        {part}
      </em>
    ) : (
      part
    ),
  );
}

// Tarjeta de Misión o Visión: numeral romano, título y texto, con un grabado dorado muy tenue detrás.
function Pillar({ numeral, title, text, engraving, delay }) {
  return (
    <article
      data-reveal
      style={{ '--d': delay }}
      className="group relative overflow-hidden rounded-3xl border border-gold-line bg-surface/60 p-8 transition-[border-color] duration-500 hover:border-gold-soft/45 sm:p-10"
    >
      <img
        src={engraving}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -end-10 w-56 opacity-[0.08] transition-[opacity,transform] duration-700 ease-[var(--ease-out)] group-hover:-translate-y-1 group-hover:opacity-[0.14]"
      />
      <div className="relative">
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="font-display text-lg tracking-[0.2em] text-gold">
            {numeral}
          </span>
          <span aria-hidden="true" className="h-px w-10 bg-gold-line" />
        </div>
        <h2 className="mt-5 font-display text-3xl font-medium tracking-[0.01em] text-gold-soft sm:text-4xl">{title}</h2>
        <p className="mt-5 text-lg leading-relaxed text-soft">{text}</p>
      </div>
    </article>
  );
}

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

        {/* Manifiesto: la idea de la marca en grande, con la frase clave en dorado. */}
        <p
          className="fade-up mt-12 max-w-4xl font-display text-[clamp(1.45rem,2.4vw,2.15rem)] leading-[1.38] text-soft"
          style={{ '--d': '250ms' }}
        >
          <Highlighted text={t('about.lead')} />
        </p>

        {/* La historia, corrida a la derecha y apoyada en un filete dorado. */}
        <div className="mt-14 lg:ms-[38%]">
          <p data-reveal style={{ '--d': '0ms' }} className="max-w-2xl border-s border-gold-line ps-6 text-lg leading-relaxed text-soft/90 sm:ps-8">
            {t('about.story')}
          </p>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:gap-8">
          <Pillar
            numeral="I"
            title={t('about.missionTitle')}
            text={t('about.mission')}
            engraving="/assets/brand/grabados/naranja.webp"
            delay="0ms"
          />
          <Pillar
            numeral="II"
            title={t('about.visionTitle')}
            text={t('about.vision')}
            engraving="/assets/brand/grabados/vainilla.webp"
            delay="120ms"
          />
        </div>

        <div data-reveal style={{ '--d': '0ms' }} className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-4">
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
