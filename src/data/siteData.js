// The shop's phone number, also used for WhatsApp.
export const PHONE = '+91 90145 53365';
const phoneDigits = PHONE.replace(/\D/g, '');
export const PHONE_LINK = `tel:+${phoneDigits}`;

// WhatsApp chat with the shop, optionally with a message already typed in.
export const whatsAppLink = (message) =>
  `https://wa.me/${phoneDigits}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

// PLACEHOLDERS: sample email addresses from the approved design.
// Once these and the prices are real, remove the preview note (PREVIEW_NOTE)
// that is shown at the top of every page.
export const EMAIL_INFO = 'info@tulasiprints.com';
export const EMAIL_ORDERS = 'orders@tulasiprints.com';

export const PREVIEW_NOTE =
  'Design preview: the emails, prices and sizes are sample values from the design.';
