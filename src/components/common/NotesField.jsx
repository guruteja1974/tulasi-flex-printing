import { useLanguage } from '../../context/LanguageContext.jsx';
import { NOTES_LIMIT } from '../../data/quoteMessage.js';

// Anything else the shop should know. It is sent with the quotation on WhatsApp.
export default function NotesField({ id, value, onChange }) {
  const { t } = useLanguage();
  return (
    <div className="notes">
      <label htmlFor={id}>{t('Additional Notes (Optional)')}</label>
      <textarea
        id={id}
        rows="2"
        maxLength={NOTES_LIMIT}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
