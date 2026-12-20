import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import { serviceDetails } from '../../data/serviceDetails.js';
import './ServicesSection.css';

const featuredServices = serviceDetails.map((service) => ({
  service: {
    image: service.images[0].src,
    imageAlt: service.images[0].alt,
  },
  title: service.title,
  description: service.description,
  to: `/services/${service.id}`,
}));

export default function ServicesSection() {
  return (
    <section
      aria-labelledby="home-services-title"
      className="home-services section"
      id="home-services"
    >
      <div className="container--wide">
        <SectionHeading
          align="center"
          className="home-services__heading"
          id="home-services-title"
          description="Complete printing and advertising solutions for your next idea."
          eyebrow="Made for your brief"
          title="Our Services"
        />

        <div className="home-services__grid">
          {featuredServices.map(({ service, title, description, to }, index) => {
            const { image, imageAlt } = service;
            return (
              <article className="home-service-card" key={title}>
                <Link
                  aria-label={`Learn more about ${title}`}
                  className="home-service-card__image"
                  to={to}
                >
                  <img alt={imageAlt} loading="lazy" src={image} />
                  <span className="home-service-card__number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </Link>
                <div className="home-service-card__body">
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Link className="home-service-card__link" to={to}>
                    Learn More
                    <ArrowRight aria-hidden="true" size={15} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
