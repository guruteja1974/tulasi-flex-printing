import { useEffect, useRef, useState } from 'react';
import { Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import PrimaryNavigation from '../navigation/PrimaryNavigation.jsx';
import BrandLogo from '../common/BrandLogo.jsx';
import WhatsAppLink from '../common/WhatsAppLink.jsx';
import { WHATSAPP_PHONE_NUMBER } from '../../constants/appConstants.js';
import './Header.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="site-header__topbar">
        <div className="container--wide site-header__topbar-inner">
          <span><MapPin aria-hidden="true" size={14} /> Jaggayyapeta, NTR District, Andhra Pradesh, India</span>
          <div className="site-header__topbar-actions">
            <a href={`tel:+${WHATSAPP_PHONE_NUMBER}`}><Phone aria-hidden="true" size={14} /> +91 90145 53365</a>
            <a href="mailto:tulasiflex@gmail.com"><Mail aria-hidden="true" size={14} /> tulasiflex@gmail.com</a>
            <span className="site-header__social">
              <a aria-label="WhatsApp" href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}`} rel="noreferrer" target="_blank">WA</a>
              <a aria-label="Instagram" href="https://instagram.com" rel="noreferrer" target="_blank">IG</a>
              <a aria-label="Facebook" href="https://facebook.com" rel="noreferrer" target="_blank">FB</a>
              <a aria-label="YouTube" href="https://youtube.com" rel="noreferrer" target="_blank">YT</a>
            </span>
          </div>
        </div>
      </div>
      <div className="container--wide site-header__inner">
        <BrandLogo
          className="site-header__brand"
          onClick={closeMenu}
        />

        <p className="site-header__tagline">
          Your Vision, Our Creativity –<br />
          Bringing Ideas to Life.
        </p>

        <div className="site-header__desktop">
          <PrimaryNavigation />
          <WhatsAppLink className="site-header__whatsapp" />
        </div>

        <button
          aria-controls="mobile-primary-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="site-header__menu-toggle"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          ref={menuButtonRef}
          type="button"
        >
          {isMenuOpen ? (
            <X aria-hidden="true" size={24} />
          ) : (
            <Menu aria-hidden="true" size={24} />
          )}
        </button>

        {isMenuOpen && (
          <div
            className="site-header__mobile-menu"
            id="mobile-primary-navigation"
          >
            <PrimaryNavigation
              className="primary-navigation--mobile"
              onNavigate={closeMenu}
            />
            <WhatsAppLink
              className="site-header__whatsapp site-header__whatsapp--mobile"
            />
          </div>
        )}
      </div>
    </header>
  );
}
