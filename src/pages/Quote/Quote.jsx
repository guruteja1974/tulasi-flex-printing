import {
  AwardIcon,
  EditIcon,
  HeadsetIcon,
  TruckIcon,
} from '../../components/common/Icons.jsx';
import PageBanner from '../../components/common/PageBanner.jsx';
import WhatsAppButton from '../../components/common/WhatsAppButton.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { PHONE, PHONE_LINK } from '../../data/siteData.js';
import CartPanel from './CartPanel.jsx';
import CustomizePanel from './CustomizePanel.jsx';

export default function Quote() {
  const { t, rich } = useLanguage();
  return (
    <>
      <PageBanner
        title={rich('Get Quote / *Add to Cart*')}
        subtitle={rich('Select a Printing Service, Customize Your Requirement\nand Get an Instant Quote')}
        image="quote-header"
        className="qh"
      />
      <div className="w">
        <div className="qt">
          <CustomizePanel />
          <CartPanel />
        </div>
      </div>
      <section className="qband">
        <div className="w">
          <div><TruckIcon /><span>{rich('Fast Turnaround\n& On-Time Delivery')}</span></div>
          <div><AwardIcon /><span>{rich('High-Quality\nPrint Output')}</span></div>
          <div><EditIcon /><span>{rich('Custom Sizes\n& Materials')}</span></div>
          <div><HeadsetIcon /><span>{t('Need Help?')}<br /><a href={PHONE_LINK}>{PHONE}</a></span></div>
          <WhatsAppButton className="gl" style={{ background: 'var(--gr)', color: '#fff' }} />
        </div>
      </section>
    </>
  );
}
