import { useLanguage } from '../../context/LanguageContext.jsx';
import { whatsAppLink } from '../../data/siteData.js';
import { WhatsAppIcon } from './Icons.jsx';

export default function WhatsAppButton({
  className,
  style,
  label = 'Chat on WhatsApp',
  href = whatsAppLink(),
}) {
  const { t } = useLanguage();
  return (
    <a
      className={`btn ${className} wa`}
      style={style}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon />{t(label)}
    </a>
  );
}
