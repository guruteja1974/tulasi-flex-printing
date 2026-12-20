import {
  ArrowRight,
  Award,
  Image,
  Printer,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import flexReference from '../../assets/images/reference/services/showcase/flex-printing.jpg';
import { serviceNavigationItems } from '../../data/serviceNavigationData.js';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <>
      <section aria-labelledby="home-hero-title" className="home-hero">
        <div className="home-hero__shape home-hero__shape--gold" />
        <div className="home-hero__shape home-hero__shape--pink" />
        <div className="container--wide home-hero__layout">
          <div className="home-hero__content">
            <p className="home-hero__eyebrow">
              <Award aria-hidden="true" size={17} />
              Printing &amp; advertising solutions
            </p>
            <h1 className="home-hero__title" id="home-hero-title">
              Your Vision,
              <span>Our Creativity –</span>
              Bringing Ideas to Life.
            </h1>
            <span aria-hidden="true" className="home-hero__underline" />
            <p className="home-hero__description">
              Creative Printing &amp; Advertising Solutions for Every Business.
            </p>
            <div className="home-hero__actions">
              <Link className="home-hero__button home-hero__button--quote" to="/order-online">
                <Printer aria-hidden="true" size={18} />
                Get Quote
              </Link>
              <Link className="home-hero__button home-hero__button--portfolio" to="/portfolio">
                <Image aria-hidden="true" size={18} />
                View Portfolio
              </Link>
            </div>
          </div>

          <div className="home-hero__visual">
            <img
              alt="Illustrative colorful flex printing billboard."
              fetchPriority="high"
              src={flexReference}
            />
            <div className="home-hero__visual-caption">
              <span className="home-hero__visual-icon">
                <Sparkles aria-hidden="true" size={20} />
              </span>
              <span>
                <strong>Ideas made visible</strong>
                <small>Print, display &amp; design</small>
              </span>
            </div>
            <div className="home-hero__experience">
              <strong>30+</strong>
              <span>Years of<br />Industry Experience</span>
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="Explore printing services" className="home-shortcuts">
        <div className="container--wide home-shortcuts__grid">
          {serviceNavigationItems.map(({ shortcutTitle, icon: Icon, to }) => (
            <Link
              aria-label={`Learn more about ${shortcutTitle}`}
              className="home-shortcut"
              key={to}
              to={to}
            >
              <Icon aria-hidden="true" size={31} strokeWidth={2} />
              <span>{shortcutTitle}</span>
              <ArrowRight aria-hidden="true" className="home-shortcut__arrow" size={15} />
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
