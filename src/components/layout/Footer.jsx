import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import RevealTitle from '../common/RevealTitle.jsx';
import { BRAND } from '../../config/constants.js';
import { useI18n } from '../../i18n/I18n.jsx';
import { getWhatsAppUrl } from '../../services/whatsappService.js';

// Cierre de la página: el nombre vuelve a todo lo ancho, con el contacto encima.
export default function Footer() {
  const { t } = useI18n();
  return (
    <footer id="contacto" className="overflow-hidden bg-ink">
      <div className="mx-auto max-w-7xl px-4 pt-24 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-3xl text-soft sm:text-4xl">{t('footer.title')}</h2>
            <p className="mt-3 max-w-md text-lg leading-relaxed text-soft">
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

        {/* La firma gigante entra letra por letra, como los títulos, cuando se llega al final. */}
        <div aria-hidden="true">
          <RevealTitle
            as="p"
            lines={[BRAND.name]}
            className="mt-20 select-none text-center font-display text-[15vw] font-medium leading-[0.9] tracking-[0.01em] text-gold-soft xl:text-[12.5rem]"
          />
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
