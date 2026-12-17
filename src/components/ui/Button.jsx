import { Link } from 'react-router-dom';

/**
 * One button component for the whole app, so every action looks and behaves
 * the same. Renders a router <Link> when given `to`, otherwise a <button>.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  to,
  isLoading = false,
  className = '',
  children,
  ...props
}) {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      disabled={isLoading || props.disabled}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {isLoading && <span className="spinner spinner--inline" aria-hidden="true" />}
      {children}
    </button>
  );
}
