import { useRef, useState } from 'react';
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
import { submitQuoteRequest } from '../../services/api/quotes.js';
import { createWhatsAppUrl } from '../../utils/whatsapp.js';
import './QuoteSection.css';

export default function QuoteSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const [submissionSuccess, setSubmissionSuccess] = useState('');
  const [whatsAppMessage, setWhatsAppMessage] = useState('');
  const submissionLock = useRef(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submissionLock.current) {
      return;
    }

    submissionLock.current = true;
    setIsSubmitting(true);
    setSubmissionError('');
    setSubmissionSuccess('');

    try {
      const formData = new FormData(event.currentTarget);
      const customer = {
        name: String(formData.get('entity_name') || '').trim(),
        phone: String(formData.get('contact_number') || '').trim(),
        email: String(formData.get('contact_email') || '').trim(),
      };
      const category = String(formData.get('production_domain') || '').trim();
      const notes = String(formData.get('project_notes') || '').trim();
      setWhatsAppMessage(
        `Hello Tulasi Flex Printing & Arts,\n\nProject enquiry: ${category}\nName: ${customer.name}\nContact: ${customer.phone || 'Not provided'}\nEmail: ${customer.email || 'Not provided'}\nRequirements: ${notes || 'To be discussed'}`,
      );

      await submitQuoteRequest({ customer, category, notes });
      setSubmissionSuccess('Your quote request was submitted successfully. We will follow up using your contact details.');
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : 'The quote request could not be submitted. Please try again.',
      );
    } finally {
      submissionLock.current = false;
      setIsSubmitting(false);
    }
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
          description="Tell us what you’re planning and request a quote."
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

          <form
            aria-busy={isSubmitting}
            className="home-quote__form"
            onSubmit={handleSubmit}
          >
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
              Submission requires a configured online quote service.
            </p>
            <button
              className="button button--secondary home-quote__submit"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? 'Sending...' : 'Send Quote Request'}
              <ArrowUpRight aria-hidden="true" size={16} />
            </button>
            <p aria-live="polite" className="home-quote__status" role="status">
              {submissionSuccess}
            </p>
            {submissionError && (
              <p aria-live="assertive" className="home-quote__error" role="alert">
                {submissionError}
              </p>
            )}
            <div className="home-quote__contact-links">
              {BUSINESS_CONFIG.phone && (
                <a href={BUSINESS_CONFIG.phoneHref}><Phone aria-hidden="true" size={15} />{BUSINESS_CONFIG.phone}</a>
              )}
              {BUSINESS_CONFIG.email && (
                <a href={`mailto:${BUSINESS_CONFIG.email}`}><Mail aria-hidden="true" size={15} />{BUSINESS_CONFIG.email}</a>
              )}
              {submissionError && enquiryWhatsAppUrl && (
                <a href={enquiryWhatsAppUrl} rel="noopener noreferrer" target="_blank">
                  <MessageCircle aria-hidden="true" size={15} />
                  Send enquiry manually on WhatsApp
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
