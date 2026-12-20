import { useState } from 'react';
import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import { BUSINESS_CONFIG } from '../../constants/appConstants.js';
import { createWhatsAppUrl } from '../../utils/whatsapp.js';
import '../contentPages.css';
import './Contact.css';

export default function Contact() {
  const [status, setStatus] = useState('');
  const [preparedMessage, setPreparedMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    setPreparedMessage(
      `Hello Tulasi Flex Printing & Arts,\n\n${subject}\n${message}\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email || 'Not provided'}`,
    );
    setStatus('Enquiry preview prepared. Nothing has been sent or stored.');
  }

  const whatsappUrl = createWhatsAppUrl(preparedMessage);

  return (
    <div className="content-page contact-page">
      <PageHero
        description="We're here to help you with all your printing, branding and design needs."
        eyebrow="Contact Us"
        title="Contact Us"
      />

      <section className="contact-page__section">
        <div className="container--wide contact-page__grid">
          <aside className="contact-page__details">
            <h2>Get in Touch</h2>
            <p>Have a question, need a quote or want to discuss a custom printing project? Prepare an enquiry below.</p>
            <div className="contact-page__detail">
              <span><Phone size={18} /></span>
              <div><strong>Call Us</strong>
                {BUSINESS_CONFIG.phone
                  ? <a href={BUSINESS_CONFIG.phoneHref}>{BUSINESS_CONFIG.phone}</a>
                  : <b>Phone details not configured</b>}
              </div>
            </div>
            <div className="contact-page__detail">
              <span><MessageCircle size={18} /></span>
              <div><strong>WhatsApp</strong>
                {BUSINESS_CONFIG.whatsappNumber
                  ? <a href={createWhatsAppUrl('Hello Tulasi Flex Printing & Arts, I would like to enquire.')} rel="noopener noreferrer" target="_blank">+{BUSINESS_CONFIG.whatsappNumber}</a>
                  : <b>WhatsApp details not configured</b>}
              </div>
            </div>
            <div className="contact-page__detail">
              <span><Mail size={18} /></span>
              <div><strong>Email Us</strong>
                {BUSINESS_CONFIG.email
                  ? <a href={`mailto:${BUSINESS_CONFIG.email}`}>{BUSINESS_CONFIG.email}</a>
                  : <b>Email details not configured</b>}
              </div>
            </div>
            <a href={BUSINESS_CONFIG.mapUrl} rel="noreferrer" target="_blank"><span><MapPin size={18} /></span><div><strong>Visit Our Shop</strong><b>{BUSINESS_CONFIG.address}</b></div></a>
            <p className="contact-page__verification-note">Phone and email were provided by the business owner and have not been independently verified.</p>
          </aside>

          <form className="contact-page__form" onSubmit={handleSubmit}>
            <h2><Send size={20} /> Prepare an Enquiry</h2>
            <p className="contact-page__notice">Preview only: this form does not transmit or store your information. Contact details were supplied by the business owner and are not independently verified.</p>
            <div className="contact-page__fields">
              <label>Full Name *<input required name="name" placeholder="Enter your name" /></label>
              <label>Mobile Number *<input required name="phone" inputMode="tel" placeholder="Enter mobile number" /></label>
              <label>Email (Optional)<input name="email" type="email" placeholder="Email address for replies" /></label>
              <label>Subject *<select name="subject" required defaultValue=""><option value="" disabled>Select a subject</option><option>Quote Request</option><option>Custom Printing</option><option>Bulk Order</option><option>Other</option></select></label>
              <label className="contact-page__message">Your Message *<textarea required name="message" placeholder="Tell us about your requirement..." /></label>
            </div>
            <button className="contact-page__submit" type="submit"><Send size={16} /> Prepare Enquiry</button>
            {status && (
              <div className="contact-page__status" role="status">
                <p>{status}</p>
                {whatsappUrl && <a href={whatsappUrl} rel="noopener noreferrer" target="_blank">Open WhatsApp to send this enquiry</a>}
              </div>
            )}
          </form>

          <aside className="contact-page__location">
            <h2><MapPin size={20} /> Our Location</h2>
            <a href={BUSINESS_CONFIG.mapUrl} rel="noreferrer" target="_blank">
              {BUSINESS_CONFIG.mapPreviewTileUrl
                ? <img alt="Map tile for the configured business location" src={BUSINESS_CONFIG.mapPreviewTileUrl} />
                : <span className="contact-page__map-unavailable">Open the map link to view the business location.</span>}
              <span>{BUSINESS_CONFIG.address}</span>
            </a>
            {BUSINESS_CONFIG.mapPreviewTileUrl && (
              <p className="contact-page__map-attribution">
                Map data © <a href="https://www.openstreetmap.org/copyright" rel="noreferrer" target="_blank">OpenStreetMap contributors</a>
              </p>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
