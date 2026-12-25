import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import BrandLogo from '../common/BrandLogo.jsx';
import { CartIcon } from '../common/Icons.jsx';
import MegaMenu from './MegaMenu.jsx';

const HOVER_MENU = '(hover: hover) and (min-width: 901px)';
const activeClass = ({ isActive }) => (isActive ? 'on' : undefined);

function Laurel(props) {
  return (
    <svg viewBox="0 0 22 44" {...props}>
      <path d="M18 4C6 10 4 30 16 40" fill="none" stroke="#e0a800" strokeWidth="3" />
      <path
        d="M14 10l-5-2M12 17l-6-1M11 24l-6 1M12 31l-5 3"
        stroke="#e0a800"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Header() {
  const { key, pathname } = useLocation();
  const [navOpen, setNavOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const closeTimer = useRef();
  const servicesActive = pathname.startsWith('/services') || pathname.startsWith('/banners');

  // Close both menus after every navigation, including to the current page.
  useEffect(() => {
    setNavOpen(false);
    setMegaOpen(false);
  }, [key]);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!event.target.closest('#mega, #services-button')) setMegaOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMegaOpen(false);
    };
    document.addEventListener('click', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      clearTimeout(closeTimer.current);
      document.removeEventListener('click', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  const hoverProps = {
    onMouseEnter: () => {
      clearTimeout(closeTimer.current);
      if (matchMedia(HOVER_MENU).matches) setMegaOpen(true);
    },
    onMouseLeave: () => {
      if (matchMedia(HOVER_MENU).matches) {
        closeTimer.current = setTimeout(() => setMegaOpen(false), 220);
      }
    },
  };

  return (
    <header>
      <div className="w" style={{ position: 'relative' }}>
        <BrandLogo />
        <div className="badge">
          <Laurel />30+ Years of<br />Industry Experience<Laurel style={{ transform: 'scaleX(-1)' }} />
        </div>
        <button
          type="button"
          className="burger"
          aria-label="Menu"
          aria-expanded={navOpen}
          aria-controls="nav"
          onClick={() => setNavOpen((open) => !open)}
        >
          ☰
        </button>
        <nav className={navOpen ? 'main open' : 'main'} id="nav">
          <NavLink className={activeClass} to="/" end>Home</NavLink>
          <NavLink className={activeClass} to="/portfolio">Portfolio</NavLink>
          <NavLink className={activeClass} to="/about">About Us</NavLink>
          <button
            type="button"
            id="services-button"
            className={servicesActive ? 'on' : undefined}
            aria-expanded={megaOpen}
            aria-controls="mega"
            onClick={() => setMegaOpen((open) => !open)}
            {...hoverProps}
          >
            Services{' '}
            <svg width="14" height="14" viewBox="0 0 24 24">
              <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="3" />
            </svg>
          </button>
          <MegaMenu open={megaOpen} {...hoverProps} />
          <NavLink className={activeClass} to="/business-flow">Business Flow</NavLink>
          {navOpen && <Link className="gq" to="/quote">Get Quote</Link>}
        </nav>
        <Link className="gq hdr" to="/quote"><CartIcon />Get Quote</Link>
      </div>
    </header>
  );
}
