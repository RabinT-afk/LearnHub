import { useTheme } from '../../hooks/useTheme';

/**
 * Button that switches between light and dark themes.
 * aria-pressed tells screen readers whether dark mode is on.
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button type="button" className="theme-toggle" aria-pressed={isDark} onClick={toggleTheme}>
      <span aria-hidden="true">{isDark ? '☀' : '☾'}</span>
      <span className="visually-hidden">Dark mode</span>
    </button>
  );
}
