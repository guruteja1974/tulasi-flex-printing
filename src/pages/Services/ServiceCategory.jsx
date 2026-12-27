import { useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { FeatureIcon } from '../../components/common/DetailIcons.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { images } from '../../data/images.js';
import { defaultSelection } from '../../data/quoteData.js';
import { serviceDetails } from '../../data/serviceDetails.js';
import { services } from '../../data/services.js';
import { FaqBox } from './FaqList.jsx';
import QuoteForm from './QuoteForm.jsx';
import ServiceSidebar from './ServiceSidebar.jsx';
import ServiceTabs from './ServiceTabs.jsx';

function DetailBanner({ service, details }) {
  const { t, rich } = useLanguage();
  return (
    <section className="sdb">
      <svg className="wv" viewBox="0 0 160 160" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 74C50 92 84 150 160 160H0z" fill="#ffb80a" />
        <path d="M0 106C40 116 70 152 112 160H0z" fill="#b3128f" />
      </svg>
      <div className="art">
        <img src={images[details.banner ?? 'hoarding']} data-slot={`picture:${details.banner ?? 'hoarding'}`} alt="" width="1160" height="752" />
      </div>
      <div className="in">
        <div className="tx">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link to="/">{t('Home')}</Link> › <Link to="/services">{t('Services')}</Link> ›{' '}
            <em>{t(service.title)}</em>
          </nav>
          <h1>{rich(details.title)}</h1>
          <p>{t(details.subtitle)}</p>
        </div>
        <ul>
          {details.features.map(([icon, label]) => (
            <li key={label}><FeatureIcon name={icon} /><span>{t(label)}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CategoryContent({ service }) {
  const details = serviceDetails[service.key];
  const [selection, setSelection] = useState(() => defaultSelection(service.key));
  const form = useRef();

  // Picking a sub-service fills in the quote form, and brings it into view when it is elsewhere.
  const chooseItem = (item) => {
    setSelection(defaultSelection(service.key, item));
    const { top, bottom } = form.current.getBoundingClientRect();
    if (top < 0 || bottom > innerHeight) {
      const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      form.current.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <DetailBanner service={service} details={details} />
      <div className="sd">
        <ServiceSidebar current={service} />
        <ServiceTabs
          service={service}
          details={details}
          chosen={selection.service === service.key ? selection.item : -1}
          onChoose={chooseItem}
        />
        <aside className="right">
          <div ref={form} className="anchor">
            <QuoteForm selection={selection} onChange={setSelection} />
          </div>
          <FaqBox faqs={details.faqs} />
        </aside>
      </div>
      <div className="sdf" aria-hidden="true" />
    </>
  );
}

// One category with all its details, e.g. /services/vehicle-branding.
export default function ServiceCategory() {
  const { slug } = useParams();
  const service = services.find((entry) => entry.slug === slug);
  if (!service) return <Navigate replace to="/services" />;
  return <CategoryContent key={slug} service={service} />;
}
