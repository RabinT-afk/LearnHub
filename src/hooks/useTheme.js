import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'learnhub:theme';

/**
 * Light / dark theme. The first visit follows the operating system setting;
 * after the user picks one, their choice is remembered in localStorage.
 * The theme is applied as <html data-theme="…">, which switches the
 * colour tokens in styles/tokens.css.
 */
function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // localStorage can be unavailable (e.g. some private modes); fall through.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore: the theme still works for this visit.
    }
  }, [theme]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);

  return { theme, toggleTheme };
}
