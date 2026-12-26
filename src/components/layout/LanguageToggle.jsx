import { useLanguage } from '../../context/LanguageContext.jsx';

// On/off style switch: English on the left, Telugu on the right.
export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  const telugu = language === 'te';
  return (
    <button
      type="button"
      role="switch"
      className="lang"
      aria-checked={telugu}
      aria-label="తెలుగు (Telugu)"
      onClick={() => setLanguage(telugu ? 'en' : 'te')}
    >
      <span lang="en" className={telugu ? undefined : 'on'}>English</span>
      <span lang="te" className={telugu ? 'on' : undefined}>తెలుగు</span>
    </button>
  );
}
