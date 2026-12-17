import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useEnrolments } from '../../context/EnrolmentContext';
import { ThemeToggle } from '../ui/ThemeToggle';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/courses', label: 'Courses' },
  { to: '/dashboard', label: 'My learning' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { enrolments } = useEnrolments();
  const enrolledCount = Object.keys(enrolments).length;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo__mark" aria-hidden="true">
            L
          </span>
          LearnHub
        </Link>

        <div className="site-header__actions">
          <ThemeToggle />
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-toggle__bars" aria-hidden="true" />
            <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>

        <nav id="primary-nav" aria-label="Main" className={`nav ${menuOpen ? 'nav--open' : ''}`}>
          <ul className="nav__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end} className="nav__link" onClick={closeMenu}>
                  {item.label}
                  {item.to === '/dashboard' && enrolledCount > 0 && (
                    <span className="nav__count" aria-label={`${enrolledCount} enrolled`}>
                      {enrolledCount}
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
