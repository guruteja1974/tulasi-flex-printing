import { useRef, useState } from 'react';
import {
  AwardIcon,
  CartIcon,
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
import { CheckoutStep, ReviewStep } from './OrderSteps.jsx';

const steps = ['Customize', 'Review', 'Checkout'];

export default function Quote() {
  const { t, rich } = useLanguage();
  // Every visit starts at the first step; the cart itself is remembered.
  const [step, setStep] = useState(1);
  const box = useRef();

  const goTo = (next) => {
    setStep(next);
    // The buttons can be far below the start of the next step.
    if (box.current.getBoundingClientRect().top < 0) box.current.scrollIntoView({ block: 'start' });
  };

  return (
    <>
      <PageBanner
        title={rich('Get Quote / *Add to Cart*')}
        subtitle={rich('Select a Printing Service, Customize Your Requirement\nand Get an Instant Quote')}
        image="quote-header"
        className="qh"
      />
      <div className="w">
        <div className={step === 1 ? 'qt' : 'qt solo'}>
          <div className="box" ref={box}>
            <div className="bh">
              <h2><CartIcon />{t('Customize Your Print')}</h2>
              <nav className="steps" aria-label={t('Order steps')}>
                {steps.map((label, index) => (
                  <button
                    type="button"
                    key={label}
                    className={step === index + 1 ? 'on' : undefined}
                    aria-current={step === index + 1 ? 'step' : undefined}
                    onClick={() => goTo(index + 1)}
                  >
                    <b>{index + 1}</b>{t(label)}
                  </button>
                ))}
              </nav>
            </div>
            {/* Only hidden in the other steps, so that a half-filled form is kept. */}
            <div hidden={step !== 1}><CustomizePanel onReview={() => goTo(2)} /></div>
            {step === 2 && <ReviewStep onStep={goTo} />}
            {step === 3 && <CheckoutStep onStep={goTo} />}
          </div>
          {step === 1 && <CartPanel onCheckout={() => goTo(2)} />}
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
