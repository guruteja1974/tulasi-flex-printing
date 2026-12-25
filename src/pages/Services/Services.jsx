import { Link } from 'react-router-dom';
import {
  AwardIcon,
  BoltIcon,
  CartIcon,
  EditIcon,
  EnvelopeIcon,
  HeadsetIcon,
  LayersIcon,
  MegaphoneIcon,
  PrinterIcon,
  SignBoardIcon,
  TruckIcon,
} from '../../components/common/Icons.jsx';
import PageBanner from '../../components/common/PageBanner.jsx';
import Photo from '../../components/common/Photo.jsx';
import QuoteLink from '../../components/common/QuoteLink.jsx';
import WhatsAppButton from '../../components/common/WhatsAppButton.jsx';

const services = [
  {
    key: 'flex',
    title: 'Flex Printing',
    text: 'Durable, high-quality flex prints for events, promotions and brand visibility.',
    image: 'svc-flex',
    icon: <PrinterIcon color="#6a1fa0" />,
    color: '#6a1fa0',
  },
  {
    key: 'digital',
    title: 'Digital Printing',
    text: 'Vibrant and sharp prints for brochures, banners, posters and marketing material.',
    image: 'svc-digital',
    icon: <PrinterIcon color="#ff7a00" />,
    color: '#ff7a00',
  },
  {
    key: 'banners',
    title: 'Advertising Solutions',
    text: 'Creative and cost-effective outdoor & indoor advertising for every business.',
    image: 'svc-adv',
    icon: <MegaphoneIcon color="#e91e63" />,
    color: '#e91e63',
  },
  {
    key: 'signs',
    title: 'Sign Boards & Fabrication',
    text: 'LED, acrylic, metal and custom sign boards with complete fabrication.',
    image: 'svc-sign',
    icon: <SignBoardIcon color="#1fa64a" />,
    color: '#1fa64a',
  },
  {
    key: 'wedding',
    title: 'Wedding & Commercial Printing',
    text: 'Premium invitations, cards, stationery and customized printing for all occasions.',
    image: 'svc-wedding',
    icon: <EnvelopeIcon color="#8e24aa" />,
    color: '#6a1fa0',
  },
  {
    key: 'other',
    title: 'Other Printing Services',
    text: 'Stickers, vinyl prints, standees, backdrops, label prints and more.',
    image: 'svc-rolls',
    icon: <LayersIcon color="#1e88e5" />,
    color: '#1e88e5',
  },
];

function LearnMore({ service }) {
  const props = { className: 'lm', style: { color: service.color }, children: 'Learn More →' };
  return service.key === 'banners' ? (
    <Link to="/banners" {...props} />
  ) : (
    <QuoteLink service={service.key} {...props} />
  );
}

export default function Services() {
  return (
    <>
      <PageBanner
        title={<>Our <em>Services</em></>}
        subtitle={<>Complete Printing &amp; Advertising Solutions<br />Under One Roof</>}
        image="services-banner"
      />
      <div className="w">
        <div className="sv">
          {services.map((service) => (
            <div className="sc" key={service.key}>
              <Photo name={service.image} />
              <div className="tx">
                <div className="hd">{service.icon}<h3>{service.title}</h3></div>
                <p>{service.text}</p>
                <LearnMore service={service} />
              </div>
            </div>
          ))}
        </div>
        <div className="feat">
          <div><AwardIcon /><span>Premium<br />Print Quality</span></div>
          <div><BoltIcon /><span>Quick<br />Turnaround</span></div>
          <div><EditIcon /><span>Custom<br />Design Support</span></div>
          <div><LayersIcon /><span>Wide Material<br />Options</span></div>
          <div><TruckIcon /><span>Delivery<br />On Time</span></div>
        </div>
        <div className="cta">
          <HeadsetIcon className="big" fill="#000" stroke="none" />
          <h3><em>Need a Custom Print?</em><br />Get a Free Quote Now!</h3>
          <p>Tell us your requirement and<br />we'll take care of the rest!</p>
          <Link className="btn y" to="/quote"><CartIcon />Get Quote</Link>
          <WhatsAppButton className="line" />
        </div>
      </div>
    </>
  );
}
