import { BRAND } from '../../config/constants.js';
import { useI18n } from '../../i18n/I18n.jsx';

// En celulares angostos el encabezado también lleva tema, WhatsApp, carrito e idioma: ahí el logo
// queda solo con el isotipo (desde 440 px suma el nombre; desde tablet, también "Perfumería").
export default function Logo() {
  const { t } = useI18n();
  return (
    <a href="#" className="group flex min-w-0 items-center gap-3" aria-label={`${BRAND.name} ${t('tagline')}`}>
      <img
        src={BRAND.isotipoTransparent}
        alt=""
        width="44"
        height="44"
        className="logo-mark h-10 w-10 shrink-0 transition-[filter] duration-300 group-hover:brightness-125 sm:h-11 sm:w-11"
      />
      <span className="hidden leading-none min-[440px]:block">
        <span className="block font-brand text-lg font-medium tracking-[0.25em] text-gold-soft sm:text-xl sm:tracking-[0.3em]">
          {BRAND.name}
        </span>
        <span className="mt-1 hidden font-brand text-[11px] tracking-[0.34em] text-soft sm:block">{t('tagline')}</span>
      </span>
    </a>
  );
}
