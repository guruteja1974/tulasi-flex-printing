import { useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  MessageCircle,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import { BUSINESS_CONFIG } from '../../constants/appConstants.js';
import { quoteEnquiryOptions } from '../../data/homeData.js';
import { createWhatsAppUrl } from '../../utils/whatsapp.js';
import './QuoteSection.css';

export default function QuoteSection() {
  const [previewShown, setPreviewShown] = useState(false);
  const [whatsAppMessage, setWhatsAppMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setWhatsAppMessage(
      `Hello Tulasi Flex Printing & Arts,\n\nProject enquiry: ${formData.get('production_domain')}\nName: ${formData.get('entity_name')}\nContact: ${formData.get('contact_number') || 'Not provided'}\nEmail: ${formData.get('contact_email') || 'Not provided'}\nRequirements: ${formData.get('project_notes') || 'To be discussed'}`,
    );
    setPreviewShown(true);
  }

  const enquiryWhatsAppUrl = createWhatsAppUrl(whatsAppMessage);

  return (
    <section
      aria-labelledby="home-quote-section-title"
      className="home-quote section"
      id="home-quote"
    >
      <div className="container--wide">
        <SectionHeading
          align="center"
          className="home-quote__heading"
          id="home-quote-section-title"
          description="Tell us what you’re planning and prepare a project enquiry."
          eyebrow="Start a conversation"
          title="Need a Custom Print? Get a Quote"
        />

        <div className="home-quote__layout">
          <aside aria-labelledby="home-quote-location-title" className="home-quote__location">
            <div className="home-quote__location-heading">
              <span aria-hidden="true">
                <Building2 size={18} />
              </span>
              <div>
                <p>Business location</p>
                <h3 id="home-quote-location-title">Jaggayyapeta</h3>
              </div>
            </div>

            <div className="home-quote__address">
              <MapPin aria-hidden="true" size={18} />
              <p>{BUSINESS_CONFIG.address}</p>
            </div>

            <a
              className="home-quote__map-link"
              href={BUSINESS_CONFIG.mapUrl}
              rel="noreferrer"
              target="_blank"
            >
              Open location in Maps
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>

            <p className="home-quote__reference-note">Address supplied in the business brief.</p>
          </aside>

          <form className="home-quote__form" onSubmit={handleSubmit}>
            <div className="home-quote__form-heading">
              <div>
                <p>Project enquiry</p>
                <h3 id="home-quote-title">Tell us what you’re planning</h3>
              </div>
              <Mail aria-hidden="true" size={18} />
            </div>

            <div className="home-quote__fields">
              <label className="home-quote__field">
                <span>Name or organization <b aria-hidden="true">*</b></span>
                <input
                  autoComplete="name"
                  minLength={2}
                  name="entity_name"
                  placeholder="Your name"
                  required
                />
              </label>

              <label className="home-quote__field">
                <span>WhatsApp / mobile number</span>
                <input
                  autoComplete="tel"
                  inputMode="tel"
                  name="contact_number"
                  placeholder="Your preferred contact number"
                  type="tel"
                />
              </label>

              <label className="home-quote__field">
                <span>Email address</span>
                <input
                  autoComplete="email"
                  name="contact_email"
                  placeholder="Email address for replies"
                  type="email"
                />
              </label>

              <label className="home-quote__field">
                <span>Production category <b aria-hidden="true">*</b></span>
                <select defaultValue="" name="production_domain" required>
                  <option disabled value="">
                    Select a category
                  </option>
                  {quoteEnquiryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="home-quote__field home-quote__field--full">
                <span>Project size, quantity, or notes</span>
                <textarea
                  maxLength={1000}
                  name="project_notes"
                  placeholder="Describe sizes, quantities, preferred finish, location, or timing."
                  rows={4}
                />
              </label>
            </div>

            <p className="home-quote__privacy-note">
              Preview only. This form does not transmit or store your information.
            </p>
            <button className="button button--secondary home-quote__submit" type="submit">
              Preview enquiry request
              <ArrowUpRight aria-hidden="true" size={16} />
            </button>
            <p aria-live="polite" className="home-quote__status" role="status">
              {previewShown
                ? 'Preview prepared only. Nothing has been sent or saved.'
                : ''}
            </p>
            <div className="home-quote__contact-links">
              {BUSINESS_CONFIG.phone && (
                <a href={BUSINESS_CONFIG.phoneHref}><Phone aria-hidden="true" size={15} />{BUSINESS_CONFIG.phone}</a>
              )}
              {BUSINESS_CONFIG.email && (
                <a href={`mailto:${BUSINESS_CONFIG.email}`}><Mail aria-hidden="true" size={15} />{BUSINESS_CONFIG.email}</a>
              )}
              {enquiryWhatsAppUrl && (
                <a href={enquiryWhatsAppUrl} rel="noopener noreferrer" target="_blank">
                  <MessageCircle aria-hidden="true" size={15} />
                  {previewShown ? 'Open WhatsApp to send enquiry' : 'WhatsApp'}
                </a>
              )}
            </div>
            <p className="home-quote__verification-note">Contact details were provided by the business owner and have not been independently verified.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
