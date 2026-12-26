// The shop's phone number, also used for WhatsApp.
export const PHONE = '+91 90145 53365';
const phoneDigits = PHONE.replace(/\D/g, '');
export const PHONE_LINK = `tel:+${phoneDigits}`;

// WhatsApp chat with the shop, optionally with a message already typed in.
export const whatsAppLink = (message) =>
  `https://wa.me/${phoneDigits}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

// PLACEHOLDERS: sample email addresses from the approved design.
// The prices in quoteData.js are samples too.
export const EMAIL_INFO = 'info@tulasiprints.com';
export const EMAIL_ORDERS = 'orders@tulasiprints.com';
