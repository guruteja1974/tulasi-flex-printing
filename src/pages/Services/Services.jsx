import { Link } from 'react-router-dom';
import {
  AwardIcon,
  BoltIcon,
  CartIcon,
  DesignToolsIcon,
  LayersIcon,
  TruckIcon,
} from '../../components/common/Icons.jsx';
import ServiceLineIcon from '../../components/common/ServiceLineIcon.jsx';
import WaveBand from '../../components/common/WaveBand.jsx';
import WhatsAppButton from '../../components/common/WhatsAppButton.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { images } from '../../data/images.js';
import { isReplaced } from '../../data/owner.js';
import { servicePath, services } from '../../data/services.js';

function ServiceCard({ service, number }) {
  const { t } = useLanguage();
  return (
    <article className="svc">
      <div className="ph">
        <img src={images[`srv-${service.key}`]} data-slot={`picture:srv-${service.key}`} alt="" />
        <span className="no">{String(number).padStart(2, '0')}</span>
      </div>
      <div className="hd">
        {service.key === 'digital'
          ? <img className="machine" src={images['printer-machine']} data-slot="picture:printer-machine" width="320" height="134" alt="" />
          : <ServiceLineIcon service={service} />}
        <h2>{t(service.title)}</h2>
      </div>
      <ul>
        {service.items.map((item) => (
          <li key={item}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m4 13 5 5L20 6" fill="none" stroke="currentColor" strokeWidth="3" />
            </svg>
            {t(item)}
          </li>
        ))}
      </ul>
      <Link className="vd" to={servicePath(service)} aria-label={`${t('View Details')}: ${t(service.title)}`}>
        {t('View Details')}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 12h17M14 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </article>
  );
}

export default function Services() {
  const { t, rich } = useLanguage();
  return (
    <>
      <section className="pban serv">
        <div className="tx">
          <h1>{rich('Our *Services*')}</h1>
          <div className="uline" />
          <p>{rich('Complete Printing, Designing, Fabrication & Installation \nSolutions Under One Roof')}</p>
        </div>
        <div className={isReplaced('srv-header') ? 'art own' : 'art'}>
          <img
            src={images['srv-header']}
            data-slot="picture:srv-header"
            width="1536"
            height="147"
            alt="Wide-format printer with ink bottles and rolls beside a Tulasi Flex Printing & Arts hoarding"
          />
        </div>
      </section>
      <div className="svcs">
        {services.map((service, index) => (
          <ServiceCard key={service.key} service={service} number={index + 1} />
        ))}
      </div>
      <WaveBand className="serv">
        <ul className="fts">
          <li><AwardIcon /><span>{rich('Premium\nPrint Quality')}</span></li>
          <li><BoltIcon /><span>{rich('Fast\nTurnaround')}</span></li>
          <li><LayersIcon /><span>{rich('Wide Material\nOptions')}</span></li>
          <li><DesignToolsIcon /><span>{rich('Design &\nFabrication Support')}</span></li>
          <li><TruckIcon /><span>{rich('On-Time\nDelivery')}</span></li>
        </ul>
        <div className="bts">
          <Link className="btn" to="/quote"><CartIcon />{t('Get a Quote Now')}</Link>
          <WhatsAppButton className="wt" />
        </div>
      </WaveBand>
    </>
  );
}
