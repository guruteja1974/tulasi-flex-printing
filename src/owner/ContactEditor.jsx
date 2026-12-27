import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { EMAIL, PHONE } from '../data/siteData.js';
import OwnerDialog from './OwnerDialog.jsx';
import { useSave } from './useSave.js';

export default function ContactEditor({ onSaved, onClose }) {
  const { t } = useLanguage();
  const [phone, setPhone] = useState(PHONE);
  const [email, setEmail] = useState(EMAIL);
  const { save, busy, error } = useSave((answer) => {
    onSaved(answer);
    onClose();
  });

  return (
    <OwnerDialog title={t(['Phone & email', 'ఫోన్ & ఈమెయిల్'])} onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          save(() => ({ contact: { phone, email } }));
        }}
      >
        <label>
          {t(['Phone and WhatsApp number', 'ఫోన్, వాట్సాప్ నంబర్'])}
          <input type="tel" required value={phone} onChange={(event) => setPhone(event.target.value)} />
        </label>
        <label>
          {t(['Email', 'ఈమెయిల్'])}
          <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <small>{t(['Quotations from customers go to this number on WhatsApp. Please check it carefully.', 'కస్టమర్ల కొటేషన్లు వాట్సాప్‌లో ఈ నంబర్‌కే వస్తాయి. జాగ్రత్తగా చూసుకోండి.'])}</small>
        {error && <p className="bad" role="alert">{t(error)}</p>}
        <div className="do">
          <button type="submit" className="go" disabled={busy}>{busy ? t(['Saving…', 'సేవ్ అవుతోంది…']) : t(['Save', 'సేవ్ చేయండి'])}</button>
        </div>
      </form>
    </OwnerDialog>
  );
}
