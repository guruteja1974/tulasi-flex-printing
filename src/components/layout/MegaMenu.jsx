import { Link } from 'react-router-dom';
import { categories } from '../../data/categories.jsx';
import Photo from '../common/Photo.jsx';
import QuoteLink from '../common/QuoteLink.jsx';

function MenuRow({ category }) {
  const content = (
    <>
      <span className="ic" style={{ background: category.background }}>{category.icon}</span>
      <span><b>{category.title}</b><span>{category.description}</span></span>
      <svg viewBox="0 0 24 24" width="20" height="20">
        <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.6" />
      </svg>
    </>
  );
  return category.key === 'banners' ? (
    <Link className="row" to="/banners">{content}</Link>
  ) : (
    <QuoteLink className="row" service={category.key}>{content}</QuoteLink>
  );
}

export default function MegaMenu({ open, ...props }) {
  return (
    <div className={open ? 'mega open' : 'mega'} id="mega" {...props}>
      <div>
        {categories.map((category) => <MenuRow category={category} key={category.key} />)}
      </div>
      <div className="side">
        <Photo name="mega-billboard" alt="Tulasi billboard" />
        <h3>Complete Printing Solutions Under One Roof</h3>
        <div className="uline" />
        <Link className="ol" to="/services">View All Services →</Link>
      </div>
    </div>
  );
}
