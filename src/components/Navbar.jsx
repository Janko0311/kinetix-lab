import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { siteMeta } from '../data/portfolioData';

function Navbar({ onOpenBooking }) {
  return (
    <header className="navbar">
      <div className="page-shell navbar__inner glass-panel">
        <Link to="/" className="navbar__brand" aria-label={`${siteMeta.brand} home`}>
          <img
            className="navbar__brand-mark"
            src="/Kinetic%20Lab%20Logo.svg"
            alt=""
            width="40"
            height="42"
          />
          <span className="navbar__brand-text">
            {siteMeta.brand}
            <small>by {siteMeta.founder}</small>
          </span>
        </Link>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/work"
            className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}
          >
            Work
          </NavLink>
          <NavLink
            to="/story"
            className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}
          >
            Story
          </NavLink>
        </nav>

        <button type="button" className="button-primary navbar__cta" onClick={onOpenBooking}>
          Reserve a 1-on-1 Chat
          <ArrowUpRight size={16} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
