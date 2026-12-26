import { Link } from 'react-router-dom';
import { servicePath, services } from '../../data/services.js';
import { useLanguage } from '../../context/LanguageContext.jsx';
import Photo from '../common/Photo.jsx';
import ServiceIcon from '../common/ServiceIcon.jsx';

export default function MegaMenu({ open, ...props }) {
  const { t } = useLanguage();
  return (
    <div className={open ? 'mega open' : 'mega'} id="mega" {...props}>
      <div className="rows">
        {services.map((service) => (
          <Link className="row" to={servicePath(service)} key={service.key}>
            <span className="ic" style={{ background: service.background }}><ServiceIcon service={service} /></span>
            <b>{t(service.title)}</b>
          </Link>
        ))}
      </div>
      <div className="side">
        <Photo name="mega-billboard" alt="Tulasi billboard" />
        <h3>{t('Complete Printing Solutions Under One Roof')}</h3>
        <div className="uline" />
        <Link className="ol" to="/services">{t('View All Services')} →</Link>
      </div>
    </div>
  );
}
