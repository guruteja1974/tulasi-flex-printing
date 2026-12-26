import { Link } from 'react-router-dom';
import { DROP, PETAL, petals } from './lotus.js';

export default function BrandLogo() {
  return (
    <Link className="logo" to="/" aria-label="Tulasi home">
      <svg width="64" height="64" viewBox="-60 -70 120 120">
        {petals.map(([color, angle]) => (
          <path
            key={color}
            d={PETAL}
            fill={color}
            opacity=".92"
            transform={`rotate(${angle})`}
          />
        ))}
        <path d={DROP} fill="#7b1fa2" />
        <circle cx="0" cy="16" r="3.5" fill="#fff" />
      </svg>
      <span><b>TULASI</b><small>FLEX PRINTING &amp; ARTS</small></span>
    </Link>
  );
}
