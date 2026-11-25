import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as es from './locales/es.js';
import * as en from './locales/en.js';
import { DEFAULT_LANG, findLanguage } from './languages.js';

const KEY = 'essencs-lang';
const I18nContext = createContext(null);

// Español e inglés vienen con la página; los demás idiomas se descargan solo cuando alguien los elige.
const LOADERS = {
  pt: () => import('./locales/pt.js'),
  fr: () => import('./locales/fr.js'),
  de: () => import('./locales/de.js'),
  it: () => import('./locales/it.js'),
  zh: () => import('./locales/zh.js'),
  ja: () => import('./locales/ja.js'),
  ko: () => import('./locales/ko.js'),
  ru: () => import('./locales/ru.js'),
  ar: () => import('./locales/ar.js'),
};
const LOADED = { es, en };

async function loadLocale(code) {
  if (!LOADED[code]) LOADED[code] = await LOADERS[code]();
  return LOADED[code];
}

function applyToDocument(code) {
  const root = document.documentElement;
  root.lang = code;
  root.dir = findLanguage(code).dir ?? 'ltr';
}

// Idioma de la tienda. Abre en español; si la persona eligió otro, se recuerda en el navegador.
// Cualquier texto que falte en un idioma sale en inglés (notas, descripciones) o en español.
export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved && (saved in LOADED || saved in LOADERS)) return saved;
    } catch {
      // Sin almacenamiento: español.
    }
    return DEFAULT_LANG;
  });
  const [locale, setLocale] = useState(() => LOADED[lang] ?? null);

  // Descarga el idioma si hace falta; mientras tanto la página sigue en el anterior.
  useEffect(() => {
    let alive = true;
    loadLocale(lang).then((mod) => {
      if (!alive) return;
      setLocale(() => mod);
      applyToDocument(lang);
    });
    return () => {
      alive = false;
    };
  }, [lang]);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Sin almacenamiento (modo privado): el idioma dura hasta recargar.
    }
  }, []);

  const value = useMemo(() => {
    const cur = locale ?? es;
    const pick = (field, key) => cur[field]?.[key] ?? en[field]?.[key];
    // t('clave') devuelve el texto; si es una función, t('clave', dato) la llama con el dato.
    const t = (key, ...args) => {
      const entry = cur.messages?.[key] ?? es.messages[key] ?? key;
      return typeof entry === 'function' ? entry(...args) : entry;
    };
    const isEs = cur === es;
    return {
      lang,
      setLang,
      t,
      // Datos del catálogo (guardado en español) en el idioma elegido.
      note: (name) => (isEs ? name : pick('notes', name) ?? name),
      family: (name) => (isEs ? name : pick('families', name) ?? name),
      gender: (g) => t(`gender.${g}`),
      description: (p) => (isEs ? p.description : pick('descriptions', p.id) ?? p.description),
      subtitle: (s) => (isEs ? s : (cur.subtitle ?? en.subtitle)(s)),
    };
  }, [lang, locale, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
