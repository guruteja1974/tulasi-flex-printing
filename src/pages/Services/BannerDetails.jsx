import { AwardIcon, LayersIcon, MegaphoneIcon } from '../../components/common/Icons.jsx';
import Photo from '../../components/common/Photo.jsx';
import BannerGallery from './BannerGallery.jsx';

const headingStyle = { display: 'flex', gap: 12, alignItems: 'center' };

const materials = [
  ['mat-flex', 'Flex (Frontlit)'],
  ['mat-vinyl', 'Vinyl'],
  ['mat-mesh', 'Mesh'],
  ['mat-fabric', 'Fabric'],
  ['mat-sun', 'Sun Board'],
];

// Materials, sizes and samples shown below the flex and banner services.
export default function BannerDetails() {
  return (
    <div className="det">
      <div className="col">
        <div className="sh">
          <span className="ic"><MegaphoneIcon color="#e91e63" /></span>
          <div>
            <h2>About Banners &amp; Hoardings</h2>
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
  );
}
