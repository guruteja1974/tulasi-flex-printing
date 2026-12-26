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
import PrinterBanner from '../../components/printer/PrinterBanner.jsx';
import { portfolioSheet } from '../../components/printer/sheet.js';
import WaveBand from '../../components/common/WaveBand.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { portfolioItems } from '../../data/portfolioData.js';
import { serviceByKey, servicePath } from '../../data/services.js';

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
  const { t } = useLanguage();
  const content = (
    <>
      <Photo name={item.image} alt={t(item.alt)} />
      <span className="cap">
        <b>{t(item.title)}</b>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </>
  );
  return item.service === 'flex' ? (
    <Link className="pc" to={servicePath(serviceByKey.flex)}>{content}</Link>
  ) : (
    <QuoteLink className="pc" service={item.service} item={item.item}>{content}</QuoteLink>
  );
}

export default function Portfolio() {
  const { t, rich } = useLanguage();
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
      <PrinterBanner
        name="portfolio"
        sheet={portfolioSheet}
        title={rich('Our *Portfolio*')}
        subtitle={t('A Showcase of Our Printing & Advertising Work')}
      />
      <div className="w" ref={gallery}>
        <div className="pfil" role="group" aria-label={t('Filter work by category')}>
          {filters.map(([key, label, icon]) => (
            <button
              type="button"
              key={key}
              className={key === filter ? 'on' : undefined}
              aria-pressed={key === filter}
              onClick={() => setFilter(key)}
            >
              {icon}{t(label)}
            </button>
          ))}
        </div>
        <div className="pf">
          {items.map((item) => <WorkCard item={item} key={item.title} />)}
        </div>
      </div>
      <WaveBand>
        <PhotosIcon className="big" />
        <h2>{rich('Want to See *More Work?*')}</h2>
        <p>{t('Explore our complete collection of printing and advertising projects.')}</p>
        <button type="button" className="btn" onClick={showAll}>
          <GridIcon />{t('View Full Portfolio')} →
        </button>
      </WaveBand>
    </>
  );
}
