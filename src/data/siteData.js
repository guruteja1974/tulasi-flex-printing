import { owner } from './owner.js';

// The phone number (also used for WhatsApp) and the email are in owner.json, which the owner can change
// from the site.
export const PHONE = owner.contact.phone;
// The number as the sample pictures show it. Never put an invented number there: it may be someone's.
export const PICTURE_PHONE = PHONE.replace('+91 ', '');
const phoneDigits = PHONE.replace(/\D/g, '');
export const PHONE_LINK = `tel:+${phoneDigits}`;

// WhatsApp chat with the shop, optionally with a message already typed in.
export const whatsAppLink = (message) =>
  message
    ? // wa.me passes on to this address, but spoils emoji on the way.
      `https://api.whatsapp.com/send?phone=${phoneDigits}&text=${encodeURIComponent(message)}`
    : `https://wa.me/${phoneDigits}`;

// The shop's email address.
export const EMAIL = owner.contact.email;
export const EMAIL_LINK = `mailto:${EMAIL}`;

// The exact place of the shop: latitude,longitude.
const PLACE = '16.8942323,80.097924';
export const mapLink = (language) => `https://www.google.com/maps?q=${PLACE}&z=17&hl=${language}&output=embed`;
export const DIRECTIONS_LINK = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(PLACE)}`;
