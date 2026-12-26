import { useLanguage } from '../../context/LanguageContext.jsx';
import { CONFIRM_NOTE } from '../../data/quoteMessage.js';

// Shown beside every calculated price.
export default function ConfirmNote() {
  const { t } = useLanguage();
  return (
    <div className="confirm">
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="#c94f00" />
        <path d="M12 10.500V17.500M12 6.500V7" stroke="#fff" strokeWidth="2.800" strokeLinecap="round" />
      </svg>
      <b>{t(CONFIRM_NOTE)}</b>
    </div>
  );
}
