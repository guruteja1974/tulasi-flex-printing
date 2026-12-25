import { whatsAppLink } from '../../data/siteData.js';
import { WhatsAppIcon } from './Icons.jsx';

export default function WhatsAppButton({ className, style, label = 'Chat on WhatsApp' }) {
  return (
    <a
      className={`btn ${className} wa`}
      style={style}
      href={whatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon />{label}
    </a>
  );
}
