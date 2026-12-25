import { Link } from 'react-router-dom';
import {
  AwardIcon,
  BoltIcon,
  CartIcon,
  DesignToolsIcon,
  EnvelopeIcon,
  GearIcon,
  GiftIcon,
  HoardingIcon,
  LayersIcon,
  PenIcon,
  PrinterLineIcon,
  SignBoardIcon,
  StandeeIcon,
  TruckIcon,
} from '../../components/common/Icons.jsx';
import WaveBand from '../../components/common/WaveBand.jsx';
import WhatsAppButton from '../../components/common/WhatsAppButton.jsx';
import { images } from '../../data/images.js';
import { servicePath, services } from '../../data/services.js';

const icons = {
  flex: HoardingIcon,
  vinyl: LayersIcon,
  signs: SignBoardIcon,
  wedding: EnvelopeIcon,
  display: StandeeIcon,
  digital: PrinterLineIcon,
  vehicle: TruckIcon,
  boards: LayersIcon,
  design: PenIcon,
  gifts: GiftIcon,
  fabrication: GearIcon,
};

function ServiceCard({ service, number }) {
  const Icon = icons[service.key];
  return (
    <article className="svc">
      <div className="ph">
        <img src={images[`srv-${service.key}`]} alt="" />
        <span className="no">{String(number).padStart(2, '0')}</span>
      </div>
      <div className="hd"><Icon aria-hidden="true" /><h2>{service.title}</h2></div>
      <ul>
        {service.items.map((item) => (
          <li key={item}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m4 13 5 5L20 6" fill="none" stroke="currentColor" strokeWidth="3" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
      <Link className="vd" to={servicePath(service)} aria-label={`View Details: ${service.title}`}>
        View Details
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 12h17M14 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </article>
  );
}

export default function Services() {
  return (
    <>
      <section className="pban serv">
        <div className="tx">
          <h1>Our <em>Services</em></h1>
          <div className="uline" />
          <p>Complete Printing, Designing, Fabrication &amp; Installation <br />Solutions Under One Roof</p>
        </div>
        <div className="art">
          <img
            src={images['srv-header']}
            width="1536"
            height="147"
            alt="Wide-format printer with ink bottles and rolls beside a Tulasi Flex Printing & Arts hoarding"
          />
        </div>
      </section>
      <div className="svcs">
        {services.map((service, index) => (
          <ServiceCard key={service.key} service={service} number={index + 1} />
        ))}
      </div>
      <WaveBand className="serv">
        <ul className="fts">
          <li><AwardIcon /><span>Premium<br />Print Quality</span></li>
          <li><BoltIcon /><span>Fast<br />Turnaround</span></li>
          <li><LayersIcon /><span>Wide Material<br />Options</span></li>
          <li><DesignToolsIcon /><span>Design &amp;<br />Fabrication Support</span></li>
          <li><TruckIcon /><span>On-Time<br />Delivery</span></li>
        </ul>
        <div className="bts">
          <Link className="btn" to="/quote"><CartIcon />Get a Quote Now</Link>
          <WhatsAppButton className="wt" />
        </div>
      </WaveBand>
    </>
  );
}
