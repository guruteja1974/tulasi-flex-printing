import { ChevronDown } from 'lucide-react';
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
  return (
    <nav
      aria-label="Primary navigation"
      className={`primary-navigation ${className}`.trim()}
    >
      <ul className="primary-navigation__list">
        {navigationItems.map(({ label, to, end, children }) => (
          <li
            className={`primary-navigation__item${children ? ' primary-navigation__item--has-menu' : ''}`}
            key={to}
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
              {children && <ChevronDown aria-hidden="true" size={14} />}
            </NavLink>
            {children && (
              <ul aria-label="Services" className="primary-navigation__submenu">
                {children.map((child) => (
                  <li key={child.to}>
                    <Link onClick={onNavigate} to={child.to}>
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
