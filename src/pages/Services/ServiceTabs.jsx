import { useRef, useState } from 'react';
import {
  ArrowIcon,
  MonitorIcon,
  RequirementIcon,
  RulerIcon,
  SealIcon,
  SizeIcon,
} from '../../components/common/DetailIcons.jsx';
import { LayersIcon, PrinterLineIcon, StarIcon, TruckIcon } from '../../components/common/Icons.jsx';
import Photo from '../../components/common/Photo.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { serviceProducts } from '../../data/serviceProducts.js';
import { FaqList } from './FaqList.jsx';
import WorkCarousel from './WorkCarousel.jsx';

const tabs = [
  ['overview', 'Overview'],
  ['materials', 'Materials & Sizes'],
  ['work', 'Our Work'],
  ['process', 'Process'],
  ['faqs', 'FAQs'],
];

const steps = [
  [RequirementIcon, 'Requirement & Size', 'Tell us what you need, the size, quantity and material.'],
  [MonitorIcon, 'Design & Approval', 'We prepare the design, or check yours, and print only after you approve it.'],
  [PrinterLineIcon, 'Printing & Finishing', 'We print on the material you chose and add the finishing.'],
  [SealIcon, 'Quality Check', 'We check the colors, cutting and finish before it leaves the shop.'],
  [TruckIcon, 'Delivery / Installation', 'Collect it from our shop, or ask us about delivery and fitting.'],
];

function Laurel(props) {
  return (
    <svg viewBox="0 0 30 80" aria-hidden="true" {...props}>
      <path d="M26 4C4 18 2 58 26 76" fill="none" stroke="#f0a800" strokeWidth="2" />
      {[[17, 12, -50], [9, 25, -30], [6, 39, -8], [9, 53, 18], [17, 66, 40]].map(([x, y, angle]) => (
        <g key={y} fill="#ffb300" transform={`translate(${x} ${y}) rotate(${angle})`}>
          <ellipse cx="-3" cy="-4" rx="3" ry="7" transform="rotate(-24)" />
          <ellipse cx="6" cy="-3" rx="2.600" ry="6" transform="rotate(34)" />
        </g>
      ))}
    </svg>
  );
}

function About({ service, details }) {
  const { t, rich } = useLanguage();
  return (
    <section className="about">
      <div>
        <h2>{t('About {name}', { name: t(service.title) })}</h2>
        <div className="uline" />
        <p>{t(details.about)}</p>
      </div>
      <div className="years">
        <Laurel />
        <div><b>30+</b><span>{rich('Years of\nPrinting Excellence')}</span><StarIcon aria-hidden="true" /></div>
        <Laurel style={{ transform: 'scaleX(-1)' }} />
      </div>
    </section>
  );
}

function SubServices({ service, details, chosen, onChoose }) {
  const { t } = useLanguage();
  const count = service.items.length;
  // Up to six cards fit in a row; more than six are split over two rows.
  const columns = count > 6 ? Math.ceil(count / 2) : count;
  return (
    <section>
      <h2>{t('Our {name} Services', { name: t(service.name) })}</h2>
      <div className="uline" />
      <div className="cards" style={{ '--columns': columns }}>
        {service.items.map((item, index) => (
          <button
            type="button"
            key={item}
            className={index === chosen ? 'on' : undefined}
            aria-pressed={index === chosen}
            onClick={() => onChoose(index)}
          >
            <Photo name={details.photos[index]} />
            <span>{t(item)}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function ProductList({ title, items }) {
  const { t } = useLanguage();
  return (
    <section>
      <h2>{t(title)}</h2>
      <div className="uline" />
      <ul className="plist">{items.map((item) => <li key={item[0]}>{t(item)}</li>)}</ul>
    </section>
  );
}

function Swatches({ items }) {
  const { t } = useLanguage();
  return (
    <div className="sw">
      {items.map(([image, label]) => (
        <div key={label}><Photo name={image} /><span>{t(label)}</span></div>
      ))}
    </div>
  );
}

function Options({ details }) {
  const { t } = useLanguage();
  return (
    <div className="opts">
      <section>
        <h3><LayersIcon aria-hidden="true" />{t('Material Options')}</h3>
        <Swatches items={details.materials} />
      </section>
      <section>
        <h3><SizeIcon />{t('Popular Sizes')}</h3>
        <div className="chips">{details.sizes.map((size) => <span key={size}>{t(size)}</span>)}</div>
        <div className="cu"><RulerIcon />{t('Custom Sizes Available')}</div>
      </section>
      <section>
        <h3><SealIcon />{t('Finishing Options')}</h3>
        <Swatches items={details.finishes} />
      </section>
    </div>
  );
}

function Work({ details, all = false }) {
  const { t } = useLanguage();
  return (
    <section>
      <h2>{t('Our Recent Work')}</h2>
      <div className="uline" />
      {all ? (
        <div className="gal">
          {details.work.map(([image, alt]) => (
            <figure key={image}><Photo name={image} /><figcaption>{t(alt)}</figcaption></figure>
          ))}
        </div>
      ) : (
        <WorkCarousel work={details.work} />
      )}
    </section>
  );
}

function ProcessStrip() {
  const { t, rich } = useLanguage();
  return (
    <section className="proc">
      <h2><PrinterLineIcon aria-hidden="true" /><span>{rich('Our Printing\nProcess')}</span></h2>
      <ol>
        {steps.map(([Icon, title], index) => (
          <li key={title}>
            <Icon aria-hidden="true" />
            <span>{index + 1}. {t(title)}</span>
            {index < steps.length - 1 && <ArrowIcon className="to" />}
          </li>
        ))}
      </ol>
    </section>
  );
}

function ProcessSteps() {
  const { t } = useLanguage();
  return (
    <section>
      <h2>{t('Our Printing Process')}</h2>
      <div className="uline" />
      <ol className="steplist">
        {steps.map(([Icon, title, text], index) => (
          <li key={title}>
            <Icon aria-hidden="true" />
            <div><h3>{index + 1}. {t(title)}</h3><p>{t(text)}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}

// The middle column. Overview shows everything; each other tab shows one part in more detail.
export default function ServiceTabs({ service, details, chosen, onChoose }) {
  const { t } = useLanguage();
  const [tab, setTab] = useState('overview');
  const list = useRef();

  const handleKeyDown = (event) => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!direction) return;
    event.preventDefault();
    const index = tabs.findIndex(([key]) => key === tab);
    const next = (index + direction + tabs.length) % tabs.length;
    setTab(tabs[next][0]);
    list.current.children[next].focus();
  };

  const panels = {
    overview: (
      <>
        <About service={service} details={details} />
        <SubServices service={service} details={details} chosen={chosen} onChoose={onChoose} />
        {serviceProducts[service.key].map((list) => <ProductList key={list.title[0]} {...list} />)}
        <Options details={details} />
        <Work details={details} />
        <ProcessStrip />
      </>
    ),
    materials: <div className="big"><Options details={details} /></div>,
    work: <Work details={details} all />,
    process: <ProcessSteps />,
    faqs: (
      <section>
        <h2>{t('Frequently Asked Questions')}</h2>
        <div className="uline" />
        <FaqList faqs={details.faqs} name="faq-tab" />
      </section>
    ),
  };

  return (
    <div className="mid">
      <div className="tabs" role="tablist" ref={list} onKeyDown={handleKeyDown}>
        {tabs.map(([key, label]) => (
          <button
            type="button"
            role="tab"
            key={key}
            id={`tab-${key}`}
            aria-controls="service-panel"
            aria-selected={key === tab}
            tabIndex={key === tab ? 0 : -1}
            onClick={() => setTab(key)}
          >
            {t(label)}
          </button>
        ))}
      </div>
      <div className="panel" role="tabpanel" id="service-panel" aria-labelledby={`tab-${tab}`}>
        {panels[tab]}
      </div>
    </div>
  );
}
