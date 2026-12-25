import {
  AwardIcon,
  EditIcon,
  HeadsetIcon,
  TruckIcon,
} from '../../components/common/Icons.jsx';
import PageBanner from '../../components/common/PageBanner.jsx';
import WhatsAppButton from '../../components/common/WhatsAppButton.jsx';
import { PHONE, PHONE_LINK } from '../../data/siteData.js';
import CartPanel from './CartPanel.jsx';
import CustomizePanel from './CustomizePanel.jsx';

export default function Quote() {
  return (
    <>
      <PageBanner
        title={<>Get Quote / <em>Add to Cart</em></>}
        subtitle={<>Select a Printing Service, Customize Your Requirement<br />and Get an Instant Quote</>}
        image="quote-header"
      />
      <div className="w">
        <div className="qt">
          <CustomizePanel />
          <CartPanel />
        </div>
      </div>
      <section className="qband">
        <div className="w">
          <div><TruckIcon />Fast Turnaround<br />&amp; On-Time Delivery</div>
          <div><AwardIcon />High-Quality<br />Print Output</div>
          <div><EditIcon />Custom Sizes<br />&amp; Materials</div>
          <div><HeadsetIcon /><span>Need Help?<br /><a href={PHONE_LINK}>{PHONE}</a></span></div>
          <WhatsAppButton className="gl" style={{ background: 'var(--gr)', color: '#fff' }} />
        </div>
      </section>
    </>
  );
}
