import { Link } from 'react-router-dom';
import {
  AwardIcon,
  BoltIcon,
  CartIcon,
  DesignToolsIcon,
  HeadsetIcon,
  LayersIcon,
  PeopleIcon,
  TruckIcon,
} from '../../components/common/Icons.jsx';
import WaveBand from '../../components/common/WaveBand.jsx';
import WhatsAppButton from '../../components/common/WhatsAppButton.jsx';
import PrinterBanner from '../../components/printer/PrinterBanner.jsx';
import { flowSheet } from '../../components/printer/sheet.js';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { images } from '../../data/images.js';
import { isReplaced } from '../../data/owner.js';
import { DesignSketch, VanWheels } from './StepAnimations.jsx';

// Steps whose picture moves: [class, the parts laid over it].
const moving = {
  'flow-design': ['sketch', <DesignSketch key="sketch" />],
  'flow-delivery': ['drive', <VanWheels key="wheels" />],
};

const steps = [
  ['Enquiry & Requirement', 'Share your printing needs, ideas, size, quantity and material preferences.', 'flow-enquiry', '#fcedf9'],
  ['Design & Consultation', 'We discuss your requirements and create a custom design (or use your design).', 'flow-design', '#fef6ea'],
  ['Quotation & Approval', 'Get a clear and competitive quote. Once you approve, we move to production.', 'flow-quotation', '#e9f2fe'],
  ['Printing & Production', 'High-quality printing with premium materials and advanced machines.', 'flow-printing', '#f0f9f0'],
  ['Quality Check', 'Every print is verified for color, clarity and finish to ensure the best quality.', 'flow-quality', '#feebf3'],
  ['Delivery & Installation', 'On-time delivery with optional installation support (sign boards, hoardings, etc.).', 'flow-delivery', '#f5ebfd'],
];

export default function BusinessFlow() {
  const { t, rich } = useLanguage();
  return (
    <>
      <PrinterBanner
        name="flow"
        sheet={flowSheet}
        title={rich('Our *Business Flow*')}
        subtitle={t('From Your Idea to Final Print – A Simple, Transparent & Reliable Process.')}
      />
      <div className="fw">
        <div className="fh">
          <h2>{rich('How We *Work?*')}</h2>
          <p>{t('A clear and simple process to get your printing & advertising work done with quality and on time.')}</p>
        </div>
        <ol className="fs">
          {steps.map(([title, text, image, background], index) => (
            <li key={title} style={{ background }}>
              <span className="no">{t('Step')} 0{index + 1}</span>
              <div className={moving[image] && !isReplaced(image) ? `pic ${moving[image][0]}` : 'pic'}>
                <div>
                  <img src={images[image]} data-slot={`picture:${image}`} alt="" width="216" height="129" />
                  {!isReplaced(image) && moving[image]?.[1]}
                </div>
              </div>
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
              {index < steps.length - 1 && (
                <svg className="go" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </li>
          ))}
        </ol>
        <div className="ff">
          <div><AwardIcon /><span>{rich('Premium\nQuality Prints')}</span></div>
          <div><BoltIcon /><span>{rich('Fast\nTurnaround')}</span></div>
          <div><LayersIcon /><span>{rich('Wide Range\nof Materials')}</span></div>
          <div><DesignToolsIcon /><span>{rich('Custom\nDesign Support')}</span></div>
          <div><PeopleIcon /><span>{rich('End-to-End\nService')}</span></div>
          <div><TruckIcon /><span>{rich('On-Time\nDelivery')}</span></div>
        </div>
      </div>
      <WaveBand className="flow">
        <HeadsetIcon className="big" />
        <div className="ask">
          <h2>{rich('Have a *Printing Project?*')}</h2>
          <p>{t('Get expert guidance and a quick quote today!')}</p>
        </div>
        <Link className="btn" to="/quote"><CartIcon />{t('Get a Quote')}</Link>
        <WhatsAppButton className="wt" label="WhatsApp Us" />
      </WaveBand>
    </>
  );
}
