import {
  ArrowRight,
  Award,
  Layers3,
  Ruler,
  Truck,
  UsersRound,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import WhatsAppLink from '../../components/common/WhatsAppLink.jsx';
import { servicesData } from '../../data/servicesData.js';
import servicesHeader from '../../assets/images/supplied/services-banner.jpg';
import '../contentPages.css';
import './Services.css';

const serviceCards = [
  {
    service: servicesData[2],
    title: 'Flex Printing',
    description:
      'High-quality, weatherproof flex prints for banners, hoardings and shop displays.',
  },
  {
    service: servicesData[3],
    title: 'Sign Boards & Fabrication',
    description:
      'LED, acrylic, metal and custom signage with fabrication and installation.',
  },
  {
    service: servicesData[1],
    title: 'Digital Printing',
    description:
      'Vibrant, high-resolution prints with sharp details and quick turnaround.',
  },
  {
    service: servicesData[0],
    title: 'Wedding & Invitation Printing',
    description:
      'Premium wedding cards, invitation cards and custom designs for all occasions.',
  },
  {
    service: servicesData[4],
    title: 'Graphic Designing',
    description:
      'Creative designs for print, digital and branding, from concept to final print.',
  },
  {
    service: servicesData[5],
    title: 'Advertising Solutions',
    description:
      'Banners, standees, posters, vinyl and complete branding solutions.',
  },
];

const highlights = [
  { title: 'Quality', detail: 'Printing', icon: Award },
  { title: 'Plan Your', detail: 'Turnaround', icon: Truck },
  { title: 'Custom', detail: 'Sizes & Designs', icon: Ruler },
  { title: 'Order', detail: 'Coordination', icon: Layers3 },
  { title: 'Friendly', detail: 'Project Support', icon: UsersRound },
];

const additionalSolutions = [
  'Vehicle Graphics',
  'Glass & Window Graphics',
  'Indoor & Outdoor Branding',
  'Stickers & Labels',
  'Promotional Printing',
  'Corporate Printing',
];

export default function Services() {
  return (
    <div className="content-page services-page">
      <header className="services-showcase__hero">
        <div className="services-showcase__hero-image">
          <img
            alt="Large-format printer producing a vibrant flex banner"
            fetchPriority="high"
            src={servicesHeader}
          />
        </div>
        <div className="container--wide services-showcase__hero-inner">
          <p className="services-showcase__eyebrow">Our Services</p>
          <h1>Complete Printing &amp; <span>Branding</span> Solutions</h1>
          <p>
            From Flex Printing to Wedding Cards, explore printing, branding and
            advertising options for your next project.
          </p>
          <div className="services-showcase__actions">
            <Link className="button services-showcase__quote" to="/contact">
              Get a Quote <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <WhatsAppLink label="Order on WhatsApp" />
          </div>
        </div>
      </header>

      <section
        aria-label="Service highlights"
        className="services-showcase__highlights"
      >
        <div className="container--wide services-showcase__highlights-inner">
          {highlights.map(({ title, detail, icon: Icon }) => (
            <div className="services-showcase__highlight" key={title}>
              <Icon aria-hidden="true" size={28} strokeWidth={1.8} />
              <span>
                <strong>{title}</strong>
                <small>{detail}</small>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="services-showcase-title"
        className="services-showcase__catalog"
        id="service-catalog"
      >
        <div className="container--wide">
          <header className="services-showcase__section-heading">
            <h2 id="services-showcase-title">Our Printing Services</h2>
            <p>
              Explore our wide range of printing, branding and advertising
              solutions.
            </p>
          </header>

          <div className="services-showcase__grid">
            {serviceCards.map(({ service, title, description }, index) => {
              const Icon = service.icon;
              return (
                <article
                  className="services-showcase__card"
                  id={`service-${service.number}`}
                  key={title}
                >
                  <div className="services-showcase__card-image">
                    <img alt={service.imageAlt} loading="lazy" src={service.image} />
                    <span className="services-showcase__card-icon">
                      <Icon aria-hidden="true" size={19} />
                    </span>
                  </div>
                  <div className="services-showcase__card-body">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <Link to="/contact" aria-label={`Enquire about ${title}`}>
                      <ArrowRight aria-hidden="true" size={15} />
                    </Link>
                  </div>
                  <span className="services-showcase__card-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </article>
              );
            })}
          </div>
          <p className="services-showcase__note">
            Images are illustrative design references. Confirm service scope,
            materials and availability when requesting a quote.
          </p>
        </div>
      </section>

      <section
        aria-label="More printing solutions"
        className="services-showcase__more"
      >
        <div className="container--wide services-showcase__more-inner">
          <h2>More Printing <span>Solutions</span></h2>
          <div className="services-showcase__more-list">
            {additionalSolutions.map((solution) => (
              <Link key={solution} to="/contact">
                {solution}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="services-showcase__cta">
        <div className="container--wide services-showcase__cta-inner">
          <div>
            <h2>Need a Custom Printing Solution?</h2>
            <p>Tell us your requirement and request a project-specific quote.</p>
          </div>
          <div className="services-showcase__cta-actions">
            <Link className="button services-showcase__quote" to="/contact">
              Get a Quote <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <WhatsAppLink label="Chat on WhatsApp" />
          </div>
        </div>
      </section>
    </div>
  );
}
