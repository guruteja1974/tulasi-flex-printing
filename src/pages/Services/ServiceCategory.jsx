import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { CartIcon } from '../../components/common/Icons.jsx';
import PageBanner from '../../components/common/PageBanner.jsx';
import QuoteLink from '../../components/common/QuoteLink.jsx';
import ServiceIcon from '../../components/common/ServiceIcon.jsx';
import ServicePicture from '../../components/common/ServicePicture.jsx';
import { services } from '../../data/services.js';
import BannerDetails from './BannerDetails.jsx';

function CategoryContent({ service }) {
  const [chosen, setChosen] = useState(null);

  return (
    <>
      <PageBanner
        title={service.title}
        subtitle={service.text}
        image={service.key === 'flex' ? 'banners-header' : 'services-banner'}
        breadcrumb={
          <div className="crumb">
            <Link to="/">Home</Link> › <Link to="/services">Services</Link> › <em>{service.title}</em>
          </div>
        }
      />
      <div className="w">
        <section className="cat">
          <div className="pic"><ServicePicture service={service} /></div>
          <div>
            <h2>Our {service.title} Services</h2>
            <div className="uline" />
            <p>Choose the one you need, then press Get Quote.</p>
            <div className="subs">
              {service.items.map((item, index) => (
                <button
                  type="button"
                  key={item}
                  className={index === chosen ? 'on' : ''}
                  aria-pressed={index === chosen}
                  onClick={() => setChosen(index === chosen ? null : index)}
                >
                  <span className="ic" style={{ background: service.background }}><ServiceIcon service={service} /></span>
                  {item}
                </button>
              ))}
            </div>
            <div className="btns">
              <QuoteLink className="btn o" service={service.key} item={chosen ?? 0}><CartIcon />GET QUOTE</QuoteLink>
              <Link className="btn pl" to="/services">← All Services</Link>
            </div>
          </div>
        </section>
        {service.key === 'flex' && <BannerDetails />}
      </div>
    </>
  );
}

// One category with its sub-services, e.g. /services/vehicle-branding.
export default function ServiceCategory() {
  const { slug } = useParams();
  const service = services.find((entry) => entry.slug === slug);
  if (!service) return <Navigate replace to="/services" />;
  return <CategoryContent key={slug} service={service} />;
}
