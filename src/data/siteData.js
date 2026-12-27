// The shop's phone number, also used for WhatsApp.
export const PHONE = '+91 90145 53365';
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
export const EMAIL = 'tulasiflexprinting@gmail.com';
export const EMAIL_LINK = `mailto:${EMAIL}`;
