import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import BrandLogo from '../common/BrandLogo.jsx';
import { CartIcon } from '../common/Icons.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import OwnerLoginButton from '../../owner/OwnerLoginButton.jsx';
import LanguageToggle from './LanguageToggle.jsx';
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
  const { t, rich } = useLanguage();
  const [navOpen, setNavOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const closeTimer = useRef();

  // Close both menus after every navigation, including to the current page.
  useEffect(() => {
    setNavOpen(false);
    setMegaOpen(false);
  }, [key]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMegaOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      clearTimeout(closeTimer.current);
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
          <Laurel /><span>{rich('30+ Years of\nIndustry Experience')}</span><Laurel style={{ transform: 'scaleX(-1)' }} />
        </div>
        <button
          type="button"
          className="burger"
          aria-label={t('Menu')}
          aria-expanded={navOpen}
          aria-controls="nav"
          onClick={() => setNavOpen((open) => !open)}
        >
          ☰
        </button>
        <nav className={navOpen ? 'main open' : 'main'} id="nav">
          <NavLink className={activeClass} to="/" end>{t('Home')}</NavLink>
          <NavLink className={activeClass} to="/portfolio">{t('Portfolio')}</NavLink>
          <NavLink className={activeClass} to="/about">{t('About Us')}</NavLink>
          <Link
            id="services-button"
            className={pathname.startsWith('/services') ? 'on' : undefined}
            to="/services"
            {...hoverProps}
          >
            {t('Services')}
            <svg className="down" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="3" />
            </svg>
          </Link>
          <MegaMenu open={megaOpen} {...hoverProps} />
          <NavLink className={activeClass} to="/business-flow">{t('Business Flow')}</NavLink>
          {navOpen && <Link className="gq" to="/quote">{t('Get Quote')}</Link>}
        </nav>
        <Link className="gq hdr" to="/quote"><CartIcon />{t('Get Quote')}</Link>
        <LanguageToggle />
        <OwnerLoginButton />
      </div>
    </header>
  );
}
