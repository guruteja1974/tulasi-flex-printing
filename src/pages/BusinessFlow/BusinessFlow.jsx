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
import { images } from '../../data/images.js';

const steps = [
  ['Enquiry & Requirement', 'Share your printing needs, ideas, size, quantity and material preferences.', 'flow-enquiry', '#fcedf9'],
  ['Design & Consultation', 'We discuss your requirements and create a custom design (or use your design).', 'flow-design', '#fef6ea'],
  ['Quotation & Approval', 'Get a clear and competitive quote. Once you approve, we move to production.', 'flow-quotation', '#e9f2fe'],
  ['Printing & Production', 'High-quality printing with premium materials and advanced machines.', 'flow-printing', '#f0f9f0'],
  ['Quality Check', 'Every print is verified for color, clarity and finish to ensure the best quality.', 'flow-quality', '#feebf3'],
  ['Delivery & Installation', 'On-time delivery with optional installation support (sign boards, hoardings, etc.).', 'flow-delivery', '#f5ebfd'],
];

export default function BusinessFlow() {
  return (
    <>
      <PrinterBanner
        name="flow"
        sheet={flowSheet}
        title={<>Our <em>Business Flow</em></>}
        subtitle="From Your Idea to Final Print – A Simple, Transparent & Reliable Process."
      />
      <div className="fw">
        <div className="fh">
          <h2>How We <em>Work?</em></h2>
          <p>A clear and simple process to get your printing &amp; advertising work done with quality and on time.</p>
        </div>
        <ol className="fs">
          {steps.map(([title, text, image, background], index) => (
            <li key={title} style={{ background }}>
              <span className="no">Step 0{index + 1}</span>
              <img src={images[image]} alt="" width="216" height="129" />
              <h3>{title}</h3>
              <p>{text}</p>
              {index < steps.length - 1 && (
                <svg className="go" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </li>
          ))}
        </ol>
        <div className="ff">
          <div><AwardIcon /><span>Premium<br />Quality Prints</span></div>
          <div><BoltIcon /><span>Fast<br />Turnaround</span></div>
          <div><LayersIcon /><span>Wide Range<br />of Materials</span></div>
          <div><DesignToolsIcon /><span>Custom<br />Design Support</span></div>
          <div><PeopleIcon /><span>End-to-End<br />Service</span></div>
          <div><TruckIcon /><span>On-Time<br />Delivery</span></div>
        </div>
      </div>
      <WaveBand className="flow">
        <HeadsetIcon className="big" />
        <div className="ask">
          <h2>Have a <em>Printing Project?</em></h2>
          <p>Get expert guidance and a quick quote today!</p>
        </div>
        <Link className="btn" to="/quote"><CartIcon />Get a Quote</Link>
        <WhatsAppButton className="wt" label="WhatsApp Us" />
      </WaveBand>
    </>
  );
}
