import {
  ArrowRight,
  Check,
  Leaf,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  UsersRound,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import digitalPrintingImage from '../../assets/images/reference/services/reference-02.jpg';
import flexPrintingImage from '../../assets/images/reference/services/showcase/flex-printing.jpg';
import storefrontImage from '../../assets/images/reference/services/reference-04.jpg';
import weddingPrintingImage from '../../assets/images/reference/services/reference-01.jpg';
import advertisingImage from '../../assets/images/reference/services/showcase/advertising-solutions.jpg';
import otherPrintingImage from '../../assets/images/reference/services/showcase/other-printing.jpg';
import { BUSINESS_CONFIG } from '../../constants/appConstants.js';
import '../contentPages.css';
import './About.css';

const serviceCards = [
  {
    title: 'Digital Printing',
    description: 'High-Resolution & Vibrant Prints',
    image: digitalPrintingImage,
    imageAlt: 'Illustrative reference of printed commercial material.',
    className: 'about-service-card--lilac',
  },
  {
    title: 'Flex Printing',
    description: 'Big & Bold Displays',
    image: flexPrintingImage,
    imageAlt: 'Illustrative reference of a large-format flex printing machine.',
    className: 'about-service-card--cream',
  },
  {
    title: 'Banners & Hoardings',
    description: 'Banners, Hoardings & Branding',
    image: advertisingImage,
    imageAlt: 'Illustrative reference of an outdoor advertising display.',
    className: 'about-service-card--blue',
  },
  {
    title: 'Sign Boards & Fabrication',
    description: 'Design, Fabrication & Installation',
    image: storefrontImage,
    imageAlt: 'Illustrative reference of illuminated business signage.',
    className: 'about-service-card--mint',
  },
  {
    title: 'Wedding & Invitation Printing',
    description: 'Invitations, Cards, Brochures & More',
    image: weddingPrintingImage,
    imageAlt: 'Illustrative reference of wedding invitation printing.',
    className: 'about-service-card--rose',
  },
  {
    title: 'Other Printing Services',
    description: 'Stickers, labels, vinyl graphics and display prints',
    image: otherPrintingImage,
    imageAlt: 'Illustrative reference of printing vinyl and display materials.',
    className: 'about-service-card--lilac',
  },
];

const reasons = [
  '30+ Years of Experience',
  'Creative & Custom Designs',
  'Print Options for Different Project Needs',
  'Project Scope Confirmed Before Production',
  'Local Support in Jaggayyapeta',
];

const storyHighlights = [
  { title: 'For', detail: 'Businesses & Individuals', icon: UsersRound },
  { title: 'Print & Material', detail: 'Options Discussed Per Project', icon: ShieldCheck },
  { title: 'Timing & Support', detail: 'Confirmed Per Enquiry', icon: Truck },
];

function ExperienceBadge() {
  return (
    <div aria-label="More than 30 years of industry experience" className="about-experience">
      <span aria-hidden="true" className="about-experience__laurel about-experience__laurel--left">
        <Leaf /><Leaf /><Leaf /><Leaf />
      </span>
      <div className="about-experience__copy">
        <strong>30+</strong>
        <span>Years of<br />Industry Experience</span>
        <span aria-hidden="true" className="about-experience__star">★</span>
      </div>
      <span aria-hidden="true" className="about-experience__laurel about-experience__laurel--right">
        <Leaf /><Leaf /><Leaf /><Leaf />
      </span>
    </div>
  );
}

export default function About() {
  return (
    <div className="content-page about-page">
      <section aria-labelledby="about-hero-title" className="about-hero">
        <div className="about-hero__storefront">
          <img
            alt="Illustrative reference of a Tulasi-branded printing storefront."
            fetchPriority="high"
            src={storefrontImage}
          />
        </div>
        <div className="container--wide about-hero__inner">
          <p className="about-hero__breadcrumb">
            <Link to="/">Home</Link><span aria-hidden="true">›</span> About Us
          </p>
          <h1 id="about-hero-title">About <span>Us</span></h1>
          <span aria-hidden="true" className="about-hero__rule" />
          <p className="about-hero__subtitle">
            Printing &amp; Advertising Services<br />
            for Over 30 Years
          </p>
        </div>
      </section>

      <section aria-labelledby="about-story-title" className="about-story">
        <div className="container--wide about-story__layout">
          <div className="about-story__image">
            <img
              alt="Illustrative reference of a large-format flex printing machine producing printed material."
              loading="lazy"
              src={flexPrintingImage}
            />
          </div>

          <div className="about-story__copy">
            <h2 id="about-story-title">Our <span>Story</span></h2>
            <span aria-hidden="true" className="about-story__rule" />
            <p>
              <strong>TULASI FLEX PRINTING &amp; ARTS</strong> provides printing
              and advertising services in Jaggayyapeta. The business brief
              records more than 30 years of industry experience. Share your
              project scope to discuss print, design, and display options.
            </p>
          </div>

          <ExperienceBadge />

          <ul aria-label="Our service highlights" className="about-story__highlights">
            {storyHighlights.map(({ title, detail, icon: Icon }) => (
              <li key={title}>
                <Icon aria-hidden="true" size={29} />
                <span><strong>{title}</strong><small>{detail}</small></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="about-services-title" className="about-services">
        <div className="container--wide">
          <div className="about-services__layout">
            <div className="about-services__main">
              <h2 className="about-section-title" id="about-services-title">
                What <span>We Do</span>
              </h2>
              <span aria-hidden="true" className="about-story__rule" />
              <div className="about-services__cards">
                {serviceCards.map(({ title, description, image, imageAlt, className }) => (
                  <article className={`about-service-card ${className}`} key={title}>
                    <div className="about-service-card__image">
                      <img alt={imageAlt} loading="lazy" src={image} />
                    </div>
                    <div className="about-service-card__body">
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <aside aria-labelledby="about-why-title" className="about-why">
              <h2 id="about-why-title">Why <span>Choose Us?</span></h2>
              <ul>
                {reasons.map((reason) => (
                  <li key={reason}>
                    <span><Check aria-hidden="true" size={13} /></span>
                    {reason}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section aria-label="Contact and inquiry details" className="about-contact">
        <div className="container--wide about-contact__layout">
          <div className="about-contact__item">
            <MapPin aria-hidden="true" size={32} />
            <div>
              <h2>Our Location</h2>
              <p>{BUSINESS_CONFIG.address}</p>
            </div>
          </div>
          <div className="about-contact__item">
            <Phone aria-hidden="true" size={30} />
            <div>
              <h2>Contact Us</h2>
              {BUSINESS_CONFIG.phone
                ? <p><a href={BUSINESS_CONFIG.phoneHref}>{BUSINESS_CONFIG.phone}</a></p>
                : <p>Phone details not configured.</p>}
            </div>
          </div>
          <div className="about-contact__item">
            <Mail aria-hidden="true" size={31} />
            <div>
              <h2>Email Us</h2>
              {BUSINESS_CONFIG.email
                ? <p><a href={`mailto:${BUSINESS_CONFIG.email}`}>{BUSINESS_CONFIG.email}</a></p>
                : <p>Email details not configured.</p>}
            </div>
          </div>
          <Link className="about-contact__button" to="/contact">
            Send Inquiry
            <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
