import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandLogo from '../common/BrandLogo.jsx';
import { BUSINESS_CONFIG } from '../../constants/appConstants.js';
import { createWhatsAppUrl } from '../../utils/whatsapp.js';
import './SiteFooter.css';

const navigationLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
];

export default function SiteFooter() {
  const whatsappUrl = createWhatsAppUrl(
    'Hello Tulasi Flex Printing & Arts, I would like to enquire about your services.',
  );

  return (
    <footer className="site-footer">
      <div className="container--wide site-footer__main">
        <div className="site-footer__brand-column">
          <BrandLogo className="site-footer__brand" />
          <p className="site-footer__tagline">
            Your Vision, Our Creativity — Bringing Ideas to Life.
          </p>
          <p className="site-footer__about">
            Printing, display, and fabrication enquiries for businesses and
            individuals.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="site-footer__nav">
          <h2>Explore</h2>
          <ul>
            {navigationLinks.map(({ label, to }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__address">
          <h2>Business address</h2>
          <p>
            <MapPin aria-hidden="true" size={15} />
            <span>{BUSINESS_CONFIG.address}</span>
          </p>
          <a
            href={BUSINESS_CONFIG.mapUrl}
            rel="noreferrer"
            target="_blank"
          >
            View location
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
          {BUSINESS_CONFIG.phone && (
            <a href={BUSINESS_CONFIG.phoneHref}>
              <Phone aria-hidden="true" size={14} />
              {BUSINESS_CONFIG.phone}
            </a>
          )}
          {BUSINESS_CONFIG.email && (
            <a href={`mailto:${BUSINESS_CONFIG.email}`}>
              <Mail aria-hidden="true" size={14} />
              {BUSINESS_CONFIG.email}
            </a>
          )}
          {whatsappUrl && (
            <a href={whatsappUrl} rel="noopener noreferrer" target="_blank">
              <MessageCircle aria-hidden="true" size={14} />
              WhatsApp
            </a>
          )}
          <Link to="/contact">
            Send a project enquiry
            <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container--wide">
          <span>
            © {new Date().getFullYear()} TULASI FLEX PRINTING &amp; ARTS
          </span>
          <span>Jaggayyapeta · Andhra Pradesh, India</span>
        </div>
      </div>
    </footer>
  );
}
