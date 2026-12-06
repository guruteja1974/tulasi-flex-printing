import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import WhatsAppLink from '../../components/common/WhatsAppLink.jsx';
import { homeMetrics, homeServices } from '../../data/homeData.js';
import './HeroSection.css';

const heroImages = [
  homeServices[2],
  homeServices[0],
  homeServices[3],
];

export default function HeroSection() {
  return (
    <section aria-labelledby="home-hero-title" className="home-hero">
      <div className="container--wide home-hero__layout">
        <div className="home-hero__content">
          <p className="home-hero__eyebrow">
            <span aria-hidden="true" className="home-hero__eyebrow-dot" />
            30+ Years of Industry Experience
          </p>
          <h1 className="home-hero__title" id="home-hero-title">
            Premium
            <span> Printing &amp; Branding </span>
            Solutions
          </h1>
          <p className="home-hero__description">
            Flex Printing · Digital Printing · Sign Boards · Graphic Designing ·
            Wedding &amp; Commercial Printing
          </p>
          <p className="home-hero__location">
            <MapPin aria-hidden="true" size={15} />
            Jaggayyapeta, NTR District, Andhra Pradesh
          </p>
          <div className="home-hero__actions">
            <Link className="button button--secondary" to="/services">
              Get a Quote Today
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <WhatsAppLink label="Order on WhatsApp" />
          </div>
          <p className="home-hero__contact-note">
            Review your enquiry in WhatsApp before you send it.
          </p>
          <a className="home-hero__scroll" href="#home-heritage">
            Explore the story
            <ArrowDown aria-hidden="true" size={15} />
          </a>
        </div>

        <div
          aria-label="Premium printing press and branded display"
          className="home-hero__visual"
          role="img"
        >
          <img
            alt="Colorful large-format print emerging from a professional printing press"
            fetchPriority="high"
            src={heroImages[0].image}
          />
          <span className="home-hero__visual-label">Vibrant · Precise · Premium</span>
        </div>
      </div>

      <div aria-label="Business overview" className="container--wide home-metrics">
        {homeMetrics.map((metric) => (
          <div className="home-metrics__item" key={metric.label}>
            <span className="home-metrics__value">{metric.value}</span>
            <span className="home-metrics__label">{metric.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
