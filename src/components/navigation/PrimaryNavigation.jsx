import { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import billboardImage from '../../assets/images/reference/navigation/tulasi-billboard.jpg';
import { serviceNavigationItems } from '../../data/serviceNavigationData.js';

const navigationItems = [
  { label: 'Home', to: '/', end: true },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services', hasMenu: true },
  { label: 'Business Flow', to: '/experience' },
];

export default function PrimaryNavigation({ onNavigate, className = '' }) {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesMenuId = `services-submenu-${useId()}`;
  const servicesMenuRef = useRef(null);
  const servicesToggleRef = useRef(null);
  const { pathname } = useLocation();
  const isServicesActive = pathname.startsWith('/services');

  useEffect(() => {
    if (!isServicesOpen) {
      return undefined;
    }

    function handlePointerDown(event) {
      if (!servicesMenuRef.current?.contains(event.target)) {
        setIsServicesOpen(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isServicesOpen]);

  function handleKeyDown(event) {
    if (event.key === 'Escape' && isServicesOpen) {
      event.stopPropagation();
      setIsServicesOpen(false);
      servicesToggleRef.current?.focus();
    }
  }

  return (
    <nav
      aria-label="Primary navigation"
      className={`primary-navigation ${className}`.trim()}
      onKeyDown={handleKeyDown}
    >
      <ul className="primary-navigation__list">
        {navigationItems.map(({ label, to, end, hasMenu }) => {
          if (hasMenu) {
            return (
              <li
                className={`primary-navigation__item primary-navigation__item--has-menu${isServicesOpen ? ' is-open' : ''}${isServicesActive ? ' is-current' : ''}`}
                key={to}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setIsServicesOpen(false);
                  }
                }}
                ref={servicesMenuRef}
              >
                <button
                  aria-controls={servicesMenuId}
                  aria-current={isServicesActive ? 'page' : undefined}
                  aria-expanded={isServicesOpen}
                  className={`primary-navigation__link primary-navigation__services-toggle${isServicesActive ? ' is-current' : ''}`}
                  onClick={() => setIsServicesOpen((isOpen) => !isOpen)}
                  ref={servicesToggleRef}
                  type="button"
                >
                  Services
                  <ChevronDown
                    aria-hidden="true"
                    className="primary-navigation__services-chevron"
                    size={16}
                  />
                </button>
                <div
                  aria-hidden={!isServicesOpen}
                  className="primary-navigation__submenu"
                  id={servicesMenuId}
                  inert={!isServicesOpen}
                >
                  <ul className="primary-navigation__submenu-list">
                    {serviceNavigationItems.map(({ menuTitle, to: childTo, description, icon: Icon, color, background }) => (
                      <li key={childTo}>
                        <Link
                          onClick={() => {
                            setIsServicesOpen(false);
                            onNavigate?.();
                          }}
                          style={{
                            '--service-icon-color': color,
                            '--service-icon-background': background,
                          }}
                          to={childTo}
                        >
                          <span className="primary-navigation__service-icon">
                            <Icon aria-hidden="true" size={26} />
                          </span>
                          <span className="primary-navigation__service-copy">
                            <strong>{menuTitle}</strong>
                            <small>{description}</small>
                          </span>
                          <ChevronRight
                            aria-hidden="true"
                            className="primary-navigation__service-arrow"
                            size={20}
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <aside className="primary-navigation__submenu-feature">
                    <img alt="TULASI Flex Printing & Arts billboard at sunset" src={billboardImage} />
                    <h2>Complete Printing Solutions Under One Roof</h2>
                    <span aria-hidden="true" className="primary-navigation__feature-underline" />
                    <Link
                      onClick={() => {
                        setIsServicesOpen(false);
                        onNavigate?.();
                      }}
                      to="/services"
                    >
                      View All Services
                      <ArrowRight aria-hidden="true" size={17} />
                    </Link>
                  </aside>
                  <Link
                    className="primary-navigation__mobile-all-services"
                    onClick={() => {
                      setIsServicesOpen(false);
                      onNavigate?.();
                    }}
                    to="/services"
                  >
                    View All Services
                    <ArrowRight aria-hidden="true" size={16} />
                  </Link>
                </div>
              </li>
            );
          }

          return (
            <li className="primary-navigation__item" key={to}>
              <NavLink
                className={({ isActive }) =>
                  `primary-navigation__link${isActive ? ' is-active' : ''}`
                }
                end={end}
                onClick={onNavigate}
                to={to}
              >
                {label}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
