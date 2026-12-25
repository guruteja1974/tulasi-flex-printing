import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  EnvelopeIcon,
  GridIcon,
  HoardingIcon,
  LayersIcon,
  MegaphoneIcon,
  PhotosIcon,
  StandeeIcon,
  StickerIcon,
} from '../../components/common/Icons.jsx';
import Photo from '../../components/common/Photo.jsx';
import QuoteLink from '../../components/common/QuoteLink.jsx';
import { portfolioItems } from '../../data/portfolioData.js';
import PrinterBanner from './PrinterBanner.jsx';

const filters = [
  ['all', 'All Work', <GridIcon />],
  ['banners', 'Banners', <MegaphoneIcon />],
  ['hoardings', 'Hoardings', <HoardingIcon />],
  ['signs', 'Sign Boards', <HoardingIcon />],
  ['wedding', 'Wedding Prints', <EnvelopeIcon />],
  ['brochures', 'Brochures', <LayersIcon />],
  ['stickers', 'Stickers', <StickerIcon />],
  ['standees', 'Standees & Events', <StandeeIcon />],
];

function WorkCard({ item }) {
  const content = (
    <>
      <Photo name={item.image} alt={item.alt} />
      <span className="cap">
        <b>{item.title}</b>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </>
  );
  return item.service === 'banners' ? (
    <Link className="pc" to="/banners">{content}</Link>
  ) : (
    <QuoteLink className="pc" service={item.service}>{content}</QuoteLink>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState('all');
  const gallery = useRef();
  const items = portfolioItems.filter((item) => filter === 'all' || item.filters.includes(filter));

  const showAll = () => {
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setFilter('all');
    gallery.current.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <>
      <PrinterBanner />
      <div className="w" ref={gallery}>
        <div className="pfil" role="group" aria-label="Filter work by category">
          {filters.map(([key, label, icon]) => (
            <button
              type="button"
              key={key}
              className={key === filter ? 'on' : undefined}
              aria-pressed={key === filter}
              onClick={() => setFilter(key)}
            >
              {icon}{label}
            </button>
          ))}
        </div>
        <div className="pf">
          {items.map((item) => <WorkCard item={item} key={item.title} />)}
        </div>
      </div>
      <section className="more">
        <div className="bar">
          <PhotosIcon className="big" />
          <h2>Want to See <em>More Work?</em></h2>
          <p>Explore our complete collection of printing and advertising projects.</p>
          <button type="button" className="btn" onClick={showAll}>
            <GridIcon />View Full Portfolio →
          </button>
        </div>
        <svg className="wv l" viewBox="0 0 226 97" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0C70 14 90 78 172 82H0z" fill="#ffb80a" />
          <path d="M0 37C70 46 90 80 226 97H0z" fill="#dd0098" />
          <path d="M0 69C50 69 70 88 112 97H0z" fill="#74008c" />
        </svg>
        <svg className="wv r" viewBox="0 0 226 97" preserveAspectRatio="none" aria-hidden="true">
          <path d="M226 0C156 14 136 78 54 82H226z" fill="#ffb80a" />
          <path d="M226 37C156 46 136 80 0 97H226z" fill="#dd0098" />
          <path d="M226 69C176 69 156 88 114 97H226z" fill="#74008c" />
        </svg>
      </section>
    </>
  );
}
