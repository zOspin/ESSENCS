import { useCallback, useState } from 'react';

const KEY = 'essencs-theme';

// Tema claro u oscuro. Cada visita empieza en claro: la elección solo dura mientras la pestaña esté
// abierta (sessionStorage). Se aplica en <html data-theme>; index.html lo pone antes de pintar.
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
      sessionStorage.setItem(KEY, next);
    } catch {
      // Sin almacenamiento (modo privado): el tema dura hasta recargar.
    }
  }, []);

  return [theme, setTheme];
}
