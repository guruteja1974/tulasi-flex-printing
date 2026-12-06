import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import { homeServices } from '../../data/homeData.js';
import './ServicesSection.css';

const featuredServices = [
  { service: homeServices[2], title: 'Flex Printing' },
  { service: homeServices[1], title: 'Digital Printing' },
  { service: homeServices[5], title: 'Sign Boards & Fabrication' },
  { service: homeServices[1], title: 'Graphic Designing' },
  { service: homeServices[0], title: 'Wedding & Invitation Printing' },
  { service: homeServices[4], title: 'Advertising Solutions' },
];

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
          description="Complete Printing & Branding Solutions Under One Roof"
          eyebrow=""
          title="Our Services"
        />
        <p className="home-services__image-note">
          Reference imagery supplied in the design code · not verified photographs
          of Tulasi facilities or client work
        </p>

        <div className="home-services__grid">
          {featuredServices.map(({ service, title }) => {
            const { image, imageAlt } = service;
            return (
              <article className="home-service-card" key={title}>
                <div className="home-service-card__image">
                  <img alt={imageAlt} loading="lazy" src={image} />
                </div>
                <div className="home-service-card__body">
                  <h3>{title}</h3>
                  <Link
                    aria-label={`Explore ${title}`}
                    className="home-service-card__link"
                    to="/services"
                  >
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
