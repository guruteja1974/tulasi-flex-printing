import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Image as ImageIcon,
  Ruler,
} from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import PageHero from '../../components/common/PageHero.jsx';
import WhatsAppLink from '../../components/common/WhatsAppLink.jsx';
import { serviceDetailsById } from '../../data/serviceDetails.js';
import '../contentPages.css';
import './ServiceDetail.css';

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const service = serviceDetailsById.get(serviceId);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [serviceId]);

  if (!service) {
    return <Navigate replace to="/services" />;
  }

  const quotePath = `/order-online?service=${encodeURIComponent(service.quoteServiceId)}`;
  const enquiryMessage = `Hello Tulasi Flex Printing & Arts, I would like to enquire about ${service.title}. Please help me with options and a quote.`;
  const activeImage = service.images[activeImageIndex];

  return (
    <div className="content-page service-detail">
      <nav aria-label="Breadcrumb" className="service-detail__breadcrumbs container--wide">
        <Link to="/">Home</Link>
        <ChevronRight aria-hidden="true" size={15} />
        <Link to="/services">Services</Link>
        <ChevronRight aria-hidden="true" size={15} />
        <span aria-current="page">{service.title}</span>
      </nav>

      <PageHero
        description={service.description}
        eyebrow="Printing & advertising services"
        title={service.title}
      >
        <Link className="button button--primary" to={quotePath}>
          Order Now <ArrowRight aria-hidden="true" size={16} />
        </Link>
        <Link className="button button--secondary" to={quotePath}>
          Get a Quote
        </Link>
        <WhatsAppLink label="WhatsApp" message={enquiryMessage} />
      </PageHero>

      <section aria-labelledby="service-detail-about" className="service-detail__section">
        <div className="container--wide">
          <div className="service-detail__intro">
            <div>
              <p className="service-detail__eyebrow">About this service</p>
              <h2 id="service-detail-about">{service.title}, shaped around your brief</h2>
              <p>{service.about}</p>
            </div>
            <aside className="service-detail__quote-note">
              <Ruler aria-hidden="true" size={22} />
              <strong>Custom requirements welcome</strong>
              <span>
                Share dimensions, quantity and preferred material to request a tailored quote.
                Prices and availability are confirmed after review.
              </span>
              <Link to={quotePath}>Prepare a quote request <ArrowRight aria-hidden="true" size={15} /></Link>
            </aside>
          </div>

          <div className="service-detail__content-grid">
            <div className="service-detail__information">
              <InfoList heading="Available options" items={service.options} />
              <InfoList heading="Key features" items={service.features} />
              <InfoList heading="Materials we use" items={service.materials} />
              <InfoList heading="Common sizes" items={service.sizes} />
              <p className="service-detail__availability-note">
                Options, materials and sizes are indicative only; confirm current availability and
                production requirements when requesting a quote.
              </p>
            </div>

            <div className="service-detail__gallery">
              <div className="service-detail__gallery-frame">
                <img
                  alt={activeImage.alt}
                  className="service-detail__gallery-image"
                  src={activeImage.src}
                />
                <span className="service-detail__gallery-label">
                  <ImageIcon aria-hidden="true" size={16} />
                  Illustrative service imagery
                </span>
              </div>
              <div aria-label={`${service.title} image gallery`} className="service-detail__thumbnails">
                {service.images.map((image, index) => (
                  <button
                    aria-label={`Show image ${index + 1} of ${service.images.length}`}
                    aria-pressed={index === activeImageIndex}
                    className={index === activeImageIndex ? 'is-active' : ''}
                    key={image.src}
                    onClick={() => setActiveImageIndex(index)}
                    type="button"
                  >
                    <img alt="" src={image.src} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label={`Request ${service.title}`} className="service-detail__cta">
        <div className="container--wide service-detail__cta-inner">
          <div>
            <h2>Have a project in mind?</h2>
            <p>Send your size, quantity and requirements for a custom quotation.</p>
          </div>
          <Link className="button button--primary" to={quotePath}>
            Get a Quote <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}

function InfoList({ heading, items }) {
  return (
    <section className="service-detail__info-group">
      <h3>{heading}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}><Check aria-hidden="true" size={16} />{item}</li>
        ))}
      </ul>
    </section>
  );
}
