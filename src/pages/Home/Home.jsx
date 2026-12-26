import { Link } from 'react-router-dom';
import { CartIcon, GridIcon } from '../../components/common/Icons.jsx';
import ServiceIcon from '../../components/common/ServiceIcon.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { serviceByKey, servicePath } from '../../data/services.js';
import HeroPicture from './HeroPicture.jsx';

const tiles = ['flex', 'digital', 'vinyl', 'signs', 'wedding'].map((key) => serviceByKey[key]);

export default function Home() {
  const { t, rich } = useLanguage();
  return (
    <>
      <section className="hero">
        <svg className="wave" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0 70C240 20 420 120 720 80s520-60 720 10v40H0z" fill="#ff7a00" opacity=".85" />
          <path d="M0 95C300 60 520 130 820 95s460-40 620 0v25H0z" fill="#ffb300" />
        </svg>
        <div className="w">
          <div>
            <h1>{rich('Your Vision,\n*Our Creativity –*\nBringing Ideas to Life.')}</h1>
            <div className="uline" />
            <p>{t('Digital Printing, Flex Printing, Advertising Solutions, Graphic Designing & More...')}</p>
            <div className="btns">
              <Link className="btn o" to="/quote"><CartIcon />{t('Get Quote')}</Link>
              <Link className="btn wt" to="/portfolio"><GridIcon />{t('View Portfolio')}</Link>
            </div>
          </div>
          <HeroPicture />
        </div>
      </section>
      <div className="tband">
        <div className="w tiles">
          {tiles.map((service) => (
            <Link className="tile" key={service.key} to={servicePath(service)} style={{ '--c': service.color }}>
              <ServiceIcon service={service} /><span>{t(service.name)}</span>
            </Link>
          ))}
          <Link className="tile" to="/services" style={{ '--c': '#d81b60' }}>
            <GridIcon style={{ color: '#d81b60' }} aria-hidden="true" /><span>{t('All Services')}</span>
          </Link>
        </div>
      </div>
    </>
  );
}
