import { Link } from 'react-router-dom';

const petals = [
  ['#7b2ff7', -64],
  ['#2f80ed', -32],
  ['#e91e63', 0],
  ['#ff7a00', 32],
  ['#ffc107', 64],
];

export default function BrandLogo() {
  return (
    <Link className="logo" to="/" aria-label="Tulasi home">
      <svg width="64" height="64" viewBox="-60 -70 120 120">
        {petals.map(([color, angle]) => (
          <path
            key={color}
            d="M0 0C-16-18-14-44 0-62C14-44 16-18 0 0z"
            fill={color}
            opacity=".92"
            transform={`rotate(${angle})`}
          />
        ))}
        <path d="M0 6c-7 0-10 6-10 10 0 6 10 14 10 14s10-8 10-14c0-4-3-10-10-10z" fill="#7b1fa2" />
        <circle cx="0" cy="16" r="3.5" fill="#fff" />
      </svg>
      <span><b>TULASI</b><small>FLEX PRINTING &amp; ARTS</small></span>
    </Link>
  );
}
