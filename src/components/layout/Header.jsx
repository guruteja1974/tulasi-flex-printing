import { useEffect, useRef, useState } from 'react';
import {
  Award,
  Camera,
  Mail,
  MessageCircle,
  MapPin,
  Menu,
  Phone,
  Play,
  ShoppingCart,
  ThumbsUp,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import PrimaryNavigation from '../navigation/PrimaryNavigation.jsx';
import BrandLogo from '../common/BrandLogo.jsx';
import WhatsAppLink from '../common/WhatsAppLink.jsx';
import { BUSINESS_CONFIG } from '../../constants/appConstants.js';
import { createWhatsAppUrl } from '../../utils/whatsapp.js';
import './Header.css';

const socialProfiles = [
  { label: 'Instagram', key: 'instagram', icon: Camera },
  { label: 'Facebook', key: 'facebook', icon: ThumbsUp },
  { label: 'YouTube', key: 'youtube', icon: Play },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const whatsappUrl = createWhatsAppUrl(
    'Hello Tulasi Flex Printing & Arts, I would like to enquire about your services.',
  );
  const configuredSocialProfiles = socialProfiles
    .map(({ label, key, icon }) => ({
      label,
      icon,
      url: BUSINESS_CONFIG.socials[key],
    }))
    .filter(({ url }) => url);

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
          <span><MapPin aria-hidden="true" size={14} /> {BUSINESS_CONFIG.address}</span>
          <div className="site-header__topbar-actions">
            {BUSINESS_CONFIG.phone && (
              <a href={BUSINESS_CONFIG.phoneHref}><Phone aria-hidden="true" size={14} />{BUSINESS_CONFIG.phone}</a>
            )}
            {BUSINESS_CONFIG.email && (
              <a href={`mailto:${BUSINESS_CONFIG.email}`}><Mail aria-hidden="true" size={14} />{BUSINESS_CONFIG.email}</a>
            )}
            {whatsappUrl && (
              <a href={whatsappUrl} rel="noopener noreferrer" target="_blank">
                <MessageCircle aria-hidden="true" size={14} /> WhatsApp
              </a>
            )}
            {configuredSocialProfiles.length > 0 && (
              <span className="site-header__social">
                <span className="site-header__follow-label">Follow Us:</span>
                {configuredSocialProfiles.map(({ label, icon: Icon, url }) => (
                  <a aria-label={label} href={url} key={label} rel="noopener noreferrer" target="_blank">
                    <Icon aria-hidden="true" size={15} />
                  </a>
                ))}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="container--wide site-header__inner">
        <BrandLogo
          className="site-header__brand"
          onClick={closeMenu}
        />

        <div className="site-header__experience">
          <Award aria-hidden="true" size={27} />
          <span>
            <strong>30+ Years of</strong>
            <small>Industry Experience</small>
          </span>
          <Award aria-hidden="true" size={27} />
        </div>

        <div className="site-header__desktop">
          <PrimaryNavigation />
          <Link className="site-header__quote" to="/order-online">
            <ShoppingCart aria-hidden="true" size={17} /> Get Quote
          </Link>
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
