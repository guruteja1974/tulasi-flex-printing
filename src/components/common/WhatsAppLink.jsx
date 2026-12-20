import { MessageCircle } from 'lucide-react';
import { createWhatsAppUrl } from '../../utils/whatsapp.js';

const defaultMessage =
  'Hello Tulasi Flex Printing & Arts, I would like to enquire about printing services.';

export default function WhatsAppLink({
  className = '',
  label = 'WhatsApp Enquiry',
  message = defaultMessage,
}) {
  const classes = `button button--secondary whatsapp-link ${className}`.trim();
  const href = createWhatsAppUrl(message);

  if (!href) {
    return (
      <button
        aria-disabled="true"
        className={classes}
        disabled
        data-enquiry-unavailable="true"
        title="Add the business WhatsApp number to the environment configuration to enable this link."
        type="button"
      >
        <MessageCircle aria-hidden="true" size={18} />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <a
      className={classes}
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      <MessageCircle aria-hidden="true" size={18} />
      <span>{label}</span>
    </a>
  );
}
