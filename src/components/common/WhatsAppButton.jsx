import { useToast } from '../../context/ToastContext.jsx';
import { WHATSAPP_PENDING } from '../../data/siteData.js';
import { WhatsAppIcon } from './Icons.jsx';

export default function WhatsAppButton({ className, style, label = 'Chat on WhatsApp' }) {
  const showToast = useToast();
  return (
    <button
      type="button"
      className={`btn ${className} wa`}
      style={style}
      onClick={() => showToast(WHATSAPP_PENDING)}
    >
      <WhatsAppIcon />{label}
    </button>
  );
}
