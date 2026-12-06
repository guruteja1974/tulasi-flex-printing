import { useId, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const navigationItems = [
  { label: 'Home', to: '/', end: true },
  { label: 'About Us', to: '/about' },
  {
    label: 'Services',
    to: '/services',
    children: [
      { label: 'Flex Printing', to: '/services#service-03' },
      { label: 'Digital Printing', to: '/services#service-02' },
      { label: 'Sign Boards & Fabrication', to: '/services#service-04' },
      { label: 'Wedding & Invitation Printing', to: '/services#service-01' },
      { label: 'Graphic Designing', to: '/services#service-05' },
      { label: 'Advertising Solutions', to: '/services#service-06' },
    ],
  },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Order Online', to: '/order-online' },
  { label: 'Contact', to: '/contact' },
];

export default function PrimaryNavigation({ onNavigate, className = '' }) {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesMenuId = `services-submenu-${useId()}`;

  return (
    <nav
      aria-label="Primary navigation"
      className={`primary-navigation ${className}`.trim()}
    >
      <ul className="primary-navigation__list">
        {navigationItems.map(({ label, to, end, children }) => (
          <li
            className={`primary-navigation__item${children ? ` primary-navigation__item--has-menu${isServicesOpen ? ' is-open' : ''}` : ''}`}
            key={to}
            onBlur={children ? (event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setIsServicesOpen(false);
              }
            } : undefined}
            onFocus={children ? () => setIsServicesOpen(true) : undefined}
            onMouseEnter={children ? () => setIsServicesOpen(true) : undefined}
            onMouseLeave={children ? () => setIsServicesOpen(false) : undefined}
          >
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
            {children && (
              <button
                aria-controls={servicesMenuId}
                aria-expanded={isServicesOpen}
                aria-label={`${isServicesOpen ? 'Close' : 'Open'} Services menu`}
                className="primary-navigation__submenu-toggle"
                onClick={() => setIsServicesOpen((isOpen) => !isOpen)}
                type="button"
              >
                <span aria-hidden="true">⌄</span>
              </button>
            )}
            {children && (
              <ul
                aria-label="Services"
                className="primary-navigation__submenu"
                id={servicesMenuId}
              >
                {children.map((child) => (
                  <li key={child.to}>
                    <Link
                      onClick={() => {
                        setIsServicesOpen(false);
                        onNavigate?.();
                      }}
                      to={child.to}
                    >
                      {child.label}
                      <span aria-hidden="true">›</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
