import { useState } from 'react';
import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import PageHero from '../../components/common/PageHero.jsx';
import { businessAddress, businessMapUrl } from '../../utils/businessLocation.js';
import { WHATSAPP_PHONE_NUMBER } from '../../constants/appConstants.js';
import contactHeader from '../../assets/images/supplied/banners-header.jpg';
import '../contentPages.css';
import './Contact.css';

export default function Contact() {
  const [status, setStatus] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      'Hello Tulasi Flex Printing & Arts, I would like to send an enquiry.',
      `Name: ${formData.get('name')}`,
      `Mobile: ${formData.get('phone')}`,
      `Email: ${formData.get('email') || 'Not provided'}`,
      `Subject: ${formData.get('subject')}`,
      `Message: ${formData.get('message')}`,
    ].join('\n');
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
    const whatsappWindow = window.open(whatsappUrl, '_blank');

    if (whatsappWindow) {
      whatsappWindow.opener = null;
      setStatus('Your enquiry is ready in WhatsApp. Review it there and tap Send.');
      return;
    }

    setStatus('WhatsApp could not be opened. Please allow pop-ups and try again.');
  }

  return (
    <div className="content-page contact-page">
      <PageHero
        description="We're here to help you with all your printing, branding and design needs."
        eyebrow="Contact Us"
        image={contactHeader}
        title="Contact Us"
      />

      <section className="contact-page__section">
        <div className="container--wide contact-page__grid">
          <aside className="contact-page__details">
            <h2>Get in Touch</h2>
            <p>Have a question, need a quote or want to discuss a custom printing project? We’d love to hear from you!</p>
            <a href={`tel:+${WHATSAPP_PHONE_NUMBER}`}><span><Phone size={18} /></span><div><strong>Call Us</strong><b>+91 90145 53365</b></div></a>
            <a href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}`} rel="noreferrer" target="_blank"><span><MessageCircle size={18} /></span><div><strong>WhatsApp</strong><b>+91 90145 53365</b></div></a>
            <a href="mailto:tulasiflex@gmail.com"><span><Mail size={18} /></span><div><strong>Email Us</strong><b>tulasiflex@gmail.com</b></div></a>
            <a href={businessMapUrl} rel="noreferrer" target="_blank"><span><MapPin size={18} /></span><div><strong>Visit Our Shop</strong><b>Jaggayyapeta, Andhra Pradesh</b></div></a>
          </aside>

          <form className="contact-page__form" onSubmit={handleSubmit}>
            <h2><Send size={20} /> Send Us a Message</h2>
            <div className="contact-page__fields">
              <label>Full Name *<input required name="name" placeholder="Enter your name" /></label>
              <label>Mobile Number *<input required name="phone" inputMode="tel" placeholder="Enter mobile number" /></label>
              <label>Email (Optional)<input name="email" type="email" placeholder="Enter your email" /></label>
              <label>Subject *<select name="subject" required defaultValue=""><option value="" disabled>Select a subject</option><option>Quote Request</option><option>Custom Printing</option><option>Bulk Order</option><option>Other</option></select></label>
              <label className="contact-page__message">Your Message *<textarea required name="message" placeholder="Tell us about your requirement..." /></label>
            </div>
            <button className="contact-page__submit" type="submit"><Send size={16} /> Send Message</button>
            {status && <p className="contact-page__status" role="status">{status}</p>}
          </form>

          <aside className="contact-page__location">
            <h2><MapPin size={20} /> Our Location</h2>
            <a href={businessMapUrl} rel="noreferrer" target="_blank">
              <img alt="Map location of Jaggayyapeta" src="https://tile.openstreetmap.org/14/11000/7240.png" />
              <span>{businessAddress}</span>
            </a>
          </aside>
        </div>
      </section>
    </div>
  );
}
