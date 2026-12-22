import { useEffect, useState } from 'react';
import Logo from '../common/Logo.jsx';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import SegmentedToggle from '../common/SegmentedToggle.jsx';
import LanguageMenu from '../common/LanguageMenu.jsx';
import { BRAND } from '../../config/constants.js';
import { getWhatsAppUrl } from '../../services/whatsappService.js';
import { useI18n } from '../../i18n/I18n.jsx';
import { useTheme } from '../../utils/useTheme.js';

// Secciones de la tienda (cada una es una vista según el hash).
const NAV = ['#coleccion', '#promociones', '#nosotros'];

// Encabezado: el logo vuelve al inicio, las secciones van al centro (en el celular, en una segunda
// línea debajo) y a la derecha: tema claro/oscuro, WhatsApp, el carrito y el selector de idioma.
// `current` es el hash de la vista abierta.
export default function Header({ cartCount, onOpenCart, current }) {
  const [bump, setBump] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8);
  // En el celular, la línea de secciones se guarda al bajar y vuelve al subir: más pantalla para
  // los perfumes. El encabezado conserva su alto, así la página no salta.
  const [tucked, setTucked] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y < 140) setTucked(false);
      else if (Math.abs(y - last) > 6) setTucked(y > last);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const [theme, setTheme] = useTheme();
  const { t } = useI18n();

  // Rebote del contador cada vez que cambia la cantidad.
  useEffect(() => {
    if (cartCount === 0) return;
    setBump(true);
    const timer = setTimeout(() => setBump(false), 300);
    return () => clearTimeout(timer);
  }, [cartCount]);

  return (
    <header className={`site-header sticky top-0 z-40 ${scrolled ? 'is-scrolled' : ''} ${tucked ? 'is-tucked' : ''}`}>
      <div className="site-header-top relative z-10 bg-ink">
      <div className="mx-auto grid h-16 max-w-7xl lg:h-20 grid-cols-[1fr_auto] items-center gap-3 px-4 sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
        <Logo />

        <SectionNav current={current} className="hidden lg:flex" />

        <div className="flex items-center justify-end gap-1.5 sm:gap-3">
          <SegmentedToggle
            label={t('header.theme')}
            value={theme}
            onChange={setTheme}
            options={[
              { value: 'dark', title: t('header.dark'), label: <MoonIcon /> },
              { value: 'light', title: t('header.light'), label: <SunIcon /> },
            ]}
          />

          <a
            href={getWhatsAppUrl(t('wa.greeting', BRAND.name))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('header.whatsapp')}
            className="rounded-full p-1.5 text-gold-soft transition-[color,scale] duration-300 hover:text-gold-light active:scale-[0.92] active:duration-100 sm:p-2"
          >
            <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={t('header.cart', cartCount)}
            className="relative cursor-pointer rounded-full p-1.5 text-gold-soft transition-[color,scale] duration-300 hover:text-gold-light active:scale-[0.92] active:duration-100 sm:p-2"
          >
            <CartIcon />
            {cartCount > 0 && (
              <span
                className={`absolute -right-1 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold-soft px-1 text-[13px] font-semibold text-ink ${bump ? 'bump' : ''}`}
              >
                {cartCount}
              </span>
            )}
          </button>

          <LanguageMenu />
        </div>
      </div>
      </div>
      <SectionNav current={current} className="site-header-nav flex justify-center bg-ink pb-3 pt-1 lg:hidden" />
    </header>
  );
}

// Enlaces de texto, sin cajas: la sección abierta va en dorado con su línea debajo; las demás en
// blanco cálido, y al pasar el mouse la línea dorada se dibuja de izquierda a derecha.
function SectionNav({ current, className = '' }) {
  const { t } = useI18n();
  return (
    <nav aria-label={t('nav.label')} className={`items-center gap-6 sm:gap-10 ${className}`}>
      {NAV.map((hash) => {
        const active = current === hash;
        return (
          <a
            key={hash}
            href={hash}
            aria-current={active ? 'page' : undefined}
            className={`nav-link link-underline font-brand text-[15px] font-medium uppercase tracking-[0.1em] transition-colors duration-300 sm:text-[15px] sm:tracking-[0.14em] ${
              active ? 'is-active text-gold-soft' : 'text-soft hover:text-gold-soft'
            }`}
          >
            {t(`nav.${hash.slice(1)}`)}
          </a>
        );
      })}
    </nav>
  );
}

function CartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 3.5h2.2l2.5 11.3a1.2 1.2 0 001.2.95h9.1a1.2 1.2 0 001.17-.93L20.8 7.5H5.6" />
      <circle cx="9.5" cy="19.6" r="1.3" />
      <circle cx="17" cy="19.6" r="1.3" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z" strokeLinejoin="round" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </svg>
  );
}
