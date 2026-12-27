import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';
import { OWNER_SERVICE } from '../data/ownerService.js';
import { useOwner } from './OwnerContext.jsx';

export default function OwnerLoginButton() {
  const { t } = useLanguage();
  const { session } = useOwner();
  if (!OWNER_SERVICE) return null;
  const label = session ? t(['Owner: logged in', 'యజమాని: లాగిన్ అయ్యారు']) : t(['Owner login', 'యజమాని లాగిన్']);
  return (
    <Link className={session ? 'olog on' : 'olog'} to="/owner" aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4.500 20.500c.8-4.200 3.700-6 7.500-6s6.700 1.800 7.500 6" /></g>
      </svg>
    </Link>
  );
}
