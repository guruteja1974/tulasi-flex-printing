import { Link } from 'react-router-dom';
import './BrandLogo.css';

export default function BrandLogo({ onClick, className = '' }) {
  return (
    <Link
      aria-label="Tulasi Flex Printing & Arts home"
      className={`brand-logo ${className}`.trim()}
      onClick={onClick}
      to="/"
    >
      <span aria-hidden="true" className="brand-logo__mark">
        <i /><i /><i /><i /><i /><b />
      </span>
      <span className="brand-logo__wordmark">
        <span className="brand-logo__name"><strong>TULASI</strong> <em>FLEX</em></span>
        <span className="brand-logo__descriptor">PRINTING &amp; ARTS</span>
      </span>
    </Link>
  );
}
