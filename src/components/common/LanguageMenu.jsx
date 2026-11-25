import { useEffect, useRef, useState } from 'react';
import { LANGUAGES, findLanguage } from '../../i18n/languages.js';
import { useI18n } from '../../i18n/I18n.jsx';

// Selector de idioma: una cápsula con un globo y el idioma actual (ES); al tocarla se despliega la
// lista de idiomas, cada uno escrito en su propio idioma. Se cierra al elegir, con Escape o tocando
// fuera. Con el teclado: flechas arriba/abajo, Inicio/Fin y Enter.
export default function LanguageMenu() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    // Al abrir, el foco va al idioma actual.
    const current = LANGUAGES.findIndex((l) => l.code === lang);
    itemsRef.current[current]?.focus();
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open, lang]);

  function onMenuKey(e) {
    const items = itemsRef.current;
    const i = items.indexOf(document.activeElement);
    const go = (n) => {
      e.preventDefault();
      items[(n + items.length) % items.length]?.focus();
    };
    if (e.key === 'ArrowDown') go(i + 1);
    else if (e.key === 'ArrowUp') go(i - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(items.length - 1);
    else if (e.key === 'Escape' || e.key === 'Tab') {
      setOpen(false);
      if (e.key === 'Escape') buttonRef.current?.focus();
    }
  }

  function choose(code) {
    setLang(code);
    setOpen(false);
    buttonRef.current?.focus();
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${t('header.lang')}: ${findLanguage(lang).name}`}
        onClick={() => setOpen((v) => !v)}
        className={`flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 font-ui text-[13px] font-semibold uppercase transition-colors duration-300 ${
          open ? 'border-gold-soft/60 bg-gold-soft/15 text-gold-soft' : 'border-gold-soft/35 text-soft hover:text-gold-soft'
        }`}
      >
        <GlobeIcon />
        <span>{lang}</span>
        <svg
          viewBox="0 0 12 12"
          className={`h-2.5 w-2.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        >
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          aria-label={t('header.lang')}
          onKeyDown={onMenuKey}
          className="lang-menu absolute end-0 top-full z-50 mt-2 w-48 overflow-hidden rounded-2xl border border-gold-soft/25 bg-surface p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
        >
          {LANGUAGES.map((l, i) => {
            const active = l.code === lang;
            return (
              <button
                key={l.code}
                ref={(el) => (itemsRef.current[i] = el)}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => choose(l.code)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-start text-[15px] outline-none transition-colors duration-200 focus-visible:bg-surface-2 ${
                  active ? 'bg-gold-soft/15 text-gold-soft' : 'text-soft hover:bg-surface-2'
                }`}
              >
                <span lang={l.code} dir={l.dir ?? 'ltr'}>
                  {l.name}
                </span>
                <span className="font-ui text-[11px] uppercase text-muted">{l.code}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </svg>
  );
}
