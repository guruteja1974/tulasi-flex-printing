import { Link } from 'react-router-dom';
import {
  AwardIcon,
  CartIcon,
  DocumentIcon,
  EnvelopeIcon,
  LayersIcon,
  MegaphoneIcon,
  SignBoardIcon,
} from '../../components/common/Icons.jsx';
import PageBanner from '../../components/common/PageBanner.jsx';
import Photo from '../../components/common/Photo.jsx';
import QuoteLink from '../../components/common/QuoteLink.jsx';
import WhatsAppButton from '../../components/common/WhatsAppButton.jsx';
import BannerGallery from './BannerGallery.jsx';

const headingStyle = { display: 'flex', gap: 12, alignItems: 'center' };

const options = [
  ['Event Banners', '#ffe9f0', <EnvelopeIcon color="#e91e63" />],
  ['Promotional Banners', '#fff0e0', <LayersIcon color="#ff7a00" />],
  ['Outdoor Hoardings', '#e3f1fd', <SignBoardIcon color="#1e88e5" />],
  ['Event Backdrops', '#e3f6e8', <SignBoardIcon color="#1fa64a" />],
];

const materials = [
  ['mat-flex', 'Flex (Frontlit)'],
  ['mat-vinyl', 'Vinyl'],
  ['mat-mesh', 'Mesh'],
  ['mat-fabric', 'Fabric'],
  ['mat-sun', 'Sun Board'],
];

export default function Banners() {
  return (
    <>
      <PageBanner
        title={<>Banners &amp; <em>Hoardings</em></>}
        subtitle="Eye-catching banners and hoardings for events, promotions and brand visibility."
        image="banners-header"
        breadcrumb={
          <div className="crumb">
            <Link to="/">Home</Link> › <Link to="/services">Services</Link> › <em>Banners &amp; Hoardings</em>
          </div>
        }
      />
      <div className="w">
        <div className="det">
          <div className="col">
            <div className="sh">
              <span className="ic"><MegaphoneIcon color="#e91e63" /></span>
              <div>
                <h2>About This Service</h2>
                <div className="uline" />
                <p>
                  We design and print high-quality banners and hoardings for businesses, events,
                  product launches and promotions. Our banners are durable, vibrant and perfect for
                  both indoor and outdoor use.
                </p>
              </div>
            </div>
            <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: 0 }} />
            <h2 style={headingStyle}>
              <LayersIcon color="#6a1fa0" width="34" height="34" />Available Options
            </h2>
            <div className="opts">
              {options.map(([label, background, icon]) => (
                <div key={label} style={{ background, color: '#1d1230' }}>{icon}{label}</div>
              ))}
            </div>
            <h2 style={headingStyle}>
              <LayersIcon color="#6a1fa0" width="34" height="34" />Materials We Use
            </h2>
            <div className="mats">
              {materials.map(([image, label]) => (
                <div key={image}><Photo name={image} /><span>{label}</span></div>
              ))}
            </div>
          </div>
          <div className="col c2">
            <h2 style={headingStyle}>
              <span style={{ color: 'var(--or)' }}><AwardIcon width="40" height="40" /></span>Key Features
            </h2>
            <div className="uline" style={{ marginTop: -12 }} />
            <ul className="chk">
              <li>High-Resolution Printing</li>
              <li>Weather &amp; UV Resistant</li>
              <li>Vibrant &amp; Long-Lasting Colors</li>
              <li>Custom Sizes &amp; Designs</li>
              <li>Indoor &amp; Outdoor Use</li>
            </ul>
            <h2 style={{ marginTop: 20 }}>Common Sizes</h2>
            <div className="sizes">
              <div className="r"><span>6 ft × 3 ft</span><span>8 ft × 4 ft</span></div>
              <div className="r"><span>10 ft × 5 ft</span><span>12 ft × 6 ft</span></div>
              <div className="cu">Custom Sizes Available</div>
            </div>
          </div>
          <BannerGallery />
        </div>
        <div className="bcta">
          <svg className="big" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3">
            <rect x="4" y="6" width="40" height="28" rx="3" />
            <path d="M18 42h12M24 34v8M12 26l8-8 6 5 10-10" />
          </svg>
          <div>
            <h3>Need a Custom Banner?</h3>
            <p>Share your requirement and get a quick quote from our team.</p>
          </div>
          <QuoteLink className="btn o" service="banners"><CartIcon />Order Now</QuoteLink>
          <QuoteLink className="btn pl" service="banners"><DocumentIcon />Get a Quote</QuoteLink>
          <WhatsAppButton className="gl" />
        </div>
      </div>
    </>
  );
}
