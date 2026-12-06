import { ArrowRight, Award, Gem, MapPin, Truck, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import WhatsAppLink from '../../components/common/WhatsAppLink.jsx';
import { homeServices } from '../../data/homeData.js';
import './HeroSection.css';

const trustHighlights = [
  { title: '30+ Years', detail: 'Trusted Experience', icon: Award },
  { title: 'Premium', detail: 'Print Quality', icon: Gem },
  { title: 'On-Time', detail: 'Delivery', icon: Truck },
  { title: 'Custom', detail: 'Design Support', icon: UsersRound },
  { title: 'Local Service', detail: 'Jaggayyapeta, AP', icon: MapPin },
];

export default function HeroSection() {
  return (
    <section aria-labelledby="home-hero-title" className="home-hero">
      <div className="container--wide home-hero__layout">
        <div className="home-hero__content">
          <p className="home-hero__eyebrow">
            30+ Years of Industry Experience
          </p>
          <h1 className="home-hero__title" id="home-hero-title">
            Premium
            <span>Printing &amp; Branding</span>
            Solutions
          </h1>
          <p className="home-hero__description">
            Flex Printing · Digital Printing · Sign Boards · Graphic Designing ·
            Wedding &amp; Commercial Printing
          </p>
          <div className="home-hero__actions">
            <Link className="button button--secondary" to="/services">
              Get a Quote Today
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <WhatsAppLink label="Order on WhatsApp" />
          </div>
        </div>

        <div
          aria-label="Large-format printing press producing colorful print work"
          className="home-hero__visual"
          role="img"
        >
          <img
            alt="Large-format printer producing a vibrant Tulasi Flex banner"
            fetchPriority="high"
            src={homeServices[2].image}
          />
        </div>
      </div>

      <div aria-label="Service highlights" className="home-trust-strip">
        <div className="container--wide home-trust-strip__inner">
          {trustHighlights.map(({ title, detail, icon: Icon }) => (
            <div className="home-trust-strip__item" key={title}>
              <Icon aria-hidden="true" size={28} strokeWidth={1.8} />
              <span><strong>{title}</strong><small>{detail}</small></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
