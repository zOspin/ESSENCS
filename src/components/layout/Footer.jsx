import RevealTitle from '../common/RevealTitle.jsx';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import { useReveal } from '../../utils/useReveal.js';
import { BRAND } from '../../config/constants.js';
import { useI18n } from '../../i18n/I18n.jsx';
import { getWhatsAppUrl } from '../../services/whatsappService.js';

// Cierre de la página: el nombre vuelve a todo lo ancho, con el contacto encima.
export default function Footer() {
  const { t } = useI18n();
  const ref = useReveal();
  return (
    <footer ref={ref} id="contacto" className="overflow-hidden bg-ink">
      <div className="mx-auto max-w-7xl px-4 pt-24 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <RevealTitle
              as="h2"
              lines={[t('footer.title'), t('footer.title2')]}
              className="title-duo title-full font-serif text-[clamp(2.15rem,4.6vw,4.5rem)] leading-[0.95] text-soft"
            />
            <p className="mt-6 max-w-md text-lg leading-relaxed text-soft">
              {t('footer.text')}
            </p>
          </div>
          <a
            href={getWhatsAppUrl(t('wa.greeting', BRAND.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-3 self-start text-xl text-gold-soft md:self-auto"
          >
            <WhatsAppIcon className="h-6 w-6" />
            {t('header.whatsapp')}
          </a>
        </div>

        {/* La firma gigante: el mismo oro 3D de la portada, que se descubre de izquierda a derecha. */}
        <div aria-hidden="true" data-reveal className="house-sign gold-shadow mt-20 select-none lg:mt-28">
          <img src="/assets/nicho/essencs-oro.webp" alt="" width="2310" height="646" loading="lazy" decoding="async" className="block h-auto w-full" />
        </div>

        <div className="flex flex-col gap-2 py-8 text-[15px] text-muted sm:flex-row sm:justify-between">
          <p>{t('footer.line')}</p>
          <p>
            © {new Date().getFullYear()} {BRAND.name} {t('tagline')}
          </p>
        </div>
      </div>
    </footer>
  );
}
