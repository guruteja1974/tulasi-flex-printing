import { useState } from 'react';
import { ArrowRight, Upload, MessageCircle } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import { quoteEnquiryOptions } from '../../data/homeData.js';
import { WHATSAPP_PHONE_NUMBER } from '../../constants/appConstants.js';
import orderHeader from '../../assets/images/supplied/quote-header.jpg';
import './OrderOnline.css';

export default function OrderOnline() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="content-page order-page">
      <PageHero
        description="Upload your requirements and place a printing request. Our team will confirm the specifications and quote."
        eyebrow="Order Online"
        image={orderHeader}
        title="Printing Made Easy"
      >
        <a className="button button--outline" href="#order-form">Place an order <ArrowRight size={16} /></a>
      </PageHero>

      <section className="order-page__section" id="order-form">
        <div className="container--wide order-page__layout">
          <aside className="order-page__benefits">
            <h2>Why Order Online?</h2>
            {[
              ['Quick & Easy', 'Place your order in minutes.'],
              ['On-Time Delivery', 'Get your prints as scheduled.'],
              ['Premium Quality', 'Vibrant, durable and sharp prints.'],
              ['Dedicated Support', 'We are here to help anytime.'],
            ].map(([title, text]) => (
              <div className="order-page__benefit" key={title}>
                <span />
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </aside>

          <form className="order-page__form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
            <h2>Place Your Order</h2>
            <div className="order-page__fields">
              <label>Full Name *<input required name="name" placeholder="Enter your name" /></label>
              <label>Mobile Number *<input required name="phone" inputMode="tel" placeholder="Enter mobile number" /></label>
              <label>Service Type *<select required defaultValue=""><option value="" disabled>Select a service</option>{quoteEnquiryOptions.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label>Quantity *<input required name="quantity" placeholder="e.g. 1, 10, 50, 100" /></label>
              <label>Size / Dimensions<select name="size"><option>1, 2, 3 ft</option><option>Custom size</option></select></label>
              <label>Material<select name="material"><option>Select material</option><option>Vinyl</option><option>Flex</option><option>Sunboard</option><option>Paper</option></select></label>
              <label className="order-page__full">Additional Requirements<textarea name="notes" placeholder="Tell us about your design, finish or installation needs..." /></label>
            </div>
            <label className="order-page__upload">
              <Upload size={28} />
              <span><strong>Upload Your Design / File</strong><small>PDF, JPG, PNG, AI, CDR (Max 20 MB)</small></span>
              <input type="file" accept=".pdf,.jpg,.jpeg,.png,.ai,.cdr" />
            </label>
            <div className="order-page__actions">
              <button className="button order-page__submit" type="submit">Submit Order Request <ArrowRight size={16} /></button>
              <a className="button order-page__whatsapp" href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}`} rel="noreferrer" target="_blank"><MessageCircle size={18} /> Send on WhatsApp</a>
            </div>
            {submitted && <p className="order-page__status" role="status">Thank you. This preview has recorded your request locally; no file or data has been sent.</p>}
          </form>

          <aside className="order-page__steps">
            <h2>How It Works?</h2>
            {[
              'Fill the order form',
              'Upload your design',
              'Get quote and confirm',
              'Print and deliver',
            ].map((text, index) => <div className="order-page__step" key={text}><span>{index + 1}</span><p>{text}</p></div>)}
          </aside>
        </div>
      </section>
    </div>
  );
}
