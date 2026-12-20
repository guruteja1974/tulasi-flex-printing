import {
  ArrowRight,
  Award,
  FileImage,
  Layers3,
  Mail,
  Megaphone,
  MessageCircle,
  Printer,
  Ruler,
  Phone,
  ShoppingCart,
  Sparkles,
  Store,
  Truck,
  Workflow,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import WhatsAppLink from '../../components/common/WhatsAppLink.jsx';
import { BUSINESS_CONFIG } from '../../constants/appConstants.js';
import advertisingImage from '../../assets/images/reference/services/showcase/advertising-solutions.jpg';
import digitalImage from '../../assets/images/reference/services/showcase/digital-printing.jpg';
import flexImage from '../../assets/images/reference/services/showcase/flex-printing.jpg';
import heroImage from '../../assets/images/reference/services/showcase/hero-art.jpg';
import otherPrintingImage from '../../assets/images/reference/services/showcase/other-printing.jpg';
import signBoardsImage from '../../assets/images/reference/services/showcase/sign-boards.jpg';
import weddingImage from '../../assets/images/reference/services/showcase/wedding-printing.jpg';
import '../contentPages.css';
import './Services.css';

const serviceCards = [
  {
    title: 'Flex Printing',
    description:
      'Large-format flex prints for events, promotions and brand displays.',
    to: '/services/flex-printing',
    image: flexImage,
    imageAlt: 'Flex printing billboard displaying a colourful promotional design.',
    icon: Printer,
    color: '#65138b',
    tint: '#f5effa',
  },
  {
    title: 'Digital Printing',
    description:
      'Vibrant and sharp prints for brochures, banners, posters and marketing material.',
    to: '/services/digital-printing',
    image: digitalImage,
    imageAlt: 'Printed company brochures and marketing materials.',
    icon: FileImage,
    color: '#eb7614',
    tint: '#fff5e9',
  },
  {
    title: 'Banners & Hoardings',
    description:
      'Outdoor and indoor advertising options discussed for each project.',
    to: '/services/advertising-solutions',
    image: advertisingImage,
    imageAlt: 'Outdoor advertising billboard at sunset.',
    icon: Megaphone,
    color: '#dc167e',
    tint: '#fff0f6',
  },
  {
    title: 'Sign Boards & Fabrication',
    description:
      'LED, acrylic, metal and custom sign-board enquiries.',
    to: '/services/sign-boards',
    image: signBoardsImage,
    imageAlt: 'Illuminated sign board on a business storefront.',
    icon: Store,
    color: '#32963f',
    tint: '#eff9f0',
  },
  {
    title: 'Wedding & Invitation Printing',
    description:
      'Invitations, cards, stationery and print options for events.',
    to: '/services/wedding-printing',
    image: weddingImage,
    imageAlt: 'Floral wedding invitation design.',
    icon: Sparkles,
    color: '#6c167f',
    tint: '#f8f0fb',
  },
  {
    title: 'Other Printing Services',
    description:
      'Stickers, vinyl prints, standees, backdrops, labels and more.',
    to: '/services/other-printing',
    image: otherPrintingImage,
    imageAlt: 'Colourful rolls of printing vinyl and material.',
    icon: Layers3,
    color: '#1768c3',
    tint: '#eef5ff',
  },
];

const benefits = [
  { title: 'Print', detail: 'Specifications', icon: Award },
  { title: 'Schedule', detail: 'Confirmed Per Project', icon: Workflow },
  { title: 'Custom', detail: 'Design Support', icon: Ruler },
  { title: 'Material', detail: 'Options Discussed', icon: Layers3 },
  { title: 'Delivery', detail: 'Arranged Per Project', icon: Truck },
];

export default function Services() {
  return (
    <div className="content-page services-page">
      <header className="services-page__hero">
        <img
          alt="Large-format printer, printed material and a Tulasi-branded billboard."
          className="services-page__hero-art"
          fetchPriority="high"
          src={heroImage}
        />
        <div className="services-page__hero-content">
          <h1>
            <em>Our</em> <span>Services</span>
          </h1>
          <span aria-hidden="true" className="services-page__hero-rule" />
          <p>Complete Printing &amp; Advertising Solutions Under One Roof</p>
        </div>
      </header>

      <section
        aria-label="Printing and advertising services"
        className="services-page__catalog"
      >
        <div className="services-page__grid">
          {serviceCards.map(
            ({ title, description, to, image, imageAlt, icon: Icon, color, tint }) => (
              <article
                className="service-card"
                key={to}
                style={{
                  '--service-color': color,
                  '--service-tint': tint,
                }}
              >
                <img
                  alt={imageAlt}
                  className="service-card__image"
                  loading="lazy"
                  src={image}
                />
                <div className="service-card__body">
                  <div className="service-card__heading">
                    <Icon
                      aria-hidden="true"
                      className="service-card__icon"
                      size={34}
                      strokeWidth={2}
                    />
                    <h2>{title}</h2>
                  </div>
                  <p>{description}</p>
                  <Link className="service-card__link" to={to}>
                    Learn More <ArrowRight aria-hidden="true" size={17} />
                  </Link>
                </div>
              </article>
            ),
          )}
        </div>
      </section>

      <section
        aria-label="Service benefits"
        className="services-page__benefits"
      >
        <div className="services-page__benefits-inner">
          {benefits.map(({ title, detail, icon: Icon }) => (
            <div className="service-benefit" key={detail}>
              <Icon aria-hidden="true" size={42} strokeWidth={2} />
              <span>
                <strong>{title}</strong>
                <strong>{detail}</strong>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Request a custom print quote" className="services-page__cta">
        <div className="services-page__cta-inner">
          <div className="services-page__cta-title">
            <MessageCircle aria-hidden="true" size={46} />
            <div>
              <h2>Need a Custom Print?</h2>
              <p>Request a Quote</p>
            </div>
          </div>
          <p className="services-page__cta-message">
            Tell us your requirement and we&apos;ll take care of the rest!
            <span className="services-page__cta-contact">
              {BUSINESS_CONFIG.phone && (
                <a href={BUSINESS_CONFIG.phoneHref}><Phone aria-hidden="true" size={14} />{BUSINESS_CONFIG.phone}</a>
              )}
              {BUSINESS_CONFIG.email && (
                <a href={`mailto:${BUSINESS_CONFIG.email}`}><Mail aria-hidden="true" size={14} />{BUSINESS_CONFIG.email}</a>
              )}
            </span>
          </p>
          <div className="services-page__cta-actions">
            <Link className="services-page__quote-button" to="/order-online">
              <ShoppingCart aria-hidden="true" size={20} />
              Get Quote
            </Link>
            <WhatsAppLink
              className="services-page__whatsapp-button"
              label="Chat on WhatsApp"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
