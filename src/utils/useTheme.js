import { useCallback, useState } from 'react';

const KEY = 'essencs-theme';

// Tema claro u oscuro. Se guarda en el navegador y se aplica en <html data-theme>; index.html lo
// pone antes de pintar para que no parpadee.
export function useTheme() {
  const [theme, setThemeState] = useState(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  );

  const setTheme = useCallback((next) => {
    setThemeState(next);
    const root = document.documentElement;
    if (next === 'light') root.dataset.theme = 'light';
    else delete root.dataset.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#f6f2ea' : '#0a0a0c');
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Sin almacenamiento (modo privado): el tema dura hasta recargar.
    }
  }, []);

  return [theme, setTheme];
}
