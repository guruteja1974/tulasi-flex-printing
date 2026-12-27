import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { shownItems } from '../data/owner.js';
import { serviceProducts } from '../data/serviceProducts.js';
import { useOwner } from './OwnerContext.jsx';
import OwnerDialog from './OwnerDialog.jsx';
import { ServiceError } from './service.js';
import { useSave } from './useSave.js';

const same = (a, b) => a.toLowerCase() === b.toLowerCase();

// Adds an item to one product list of a service, or brings back one that was deleted.
export default function AddItem({ service, title, onSaved, onClose }) {
  const { t } = useLanguage();
  const { lists } = useOwner();
  const [english, setEnglish] = useState('');
  const [telugu, setTelugu] = useState('');
  const { save, busy, error, setError } = useSave((answer) => {
    onSaved(answer);
    onClose();
  });
  const list = `${service}/${title[0]}`;
  const { items } = serviceProducts[service].find((entry) => entry.title[0] === title[0]);
  const deleted = items.filter(([name]) => lists[list]?.removed.includes(name));

  const submit = (event) => {
    event.preventDefault();
    const name = english.trim().replace(/\s+/g, ' ');
    const old = deleted.find((item) => same(item[0], name));
    // Two items of one service cannot share a name, because their pictures are kept by name.
    const shown = serviceProducts[service].flatMap((entry) => shownItems(lists, `${service}/${entry.title[0]}`, entry.items));
    if (!old && shown.some((item) => same(item[0], name))) setError(new ServiceError('exists').text);
    else save(() => ({ list, add: old ?? [name, telugu.trim() || name] }));
  };

  return (
    <OwnerDialog title={t(['Add an item', 'కొత్త ఐటమ్ చేర్చండి'])} onClose={onClose}>
      <p><b>{t(title)}</b></p>
      <form onSubmit={submit}>
        <label>
          {t(['Name in English', 'ఇంగ్లీష్‌లో పేరు'])}
          <input
            required
            maxLength="60"
            pattern="\s*[A-Za-z0-9][A-Za-z0-9 &\(\)'’.,\/+\-]*"
            title={t(['English letters and numbers only', 'ఇంగ్లీష్ అక్షరాలు, అంకెలు మాత్రమే'])}
            value={english}
            onChange={(event) => setEnglish(event.target.value)}
          />
        </label>
        <label>
          {t(['Name in Telugu (if you like)', 'తెలుగులో పేరు (కావాలంటే)'])}
          <input maxLength="60" value={telugu} onChange={(event) => setTelugu(event.target.value)} />
        </label>
        {error && <p className="bad" role="alert">{t(error)}</p>}
        <div className="do">
          <button type="submit" className="go" disabled={busy}>{busy ? t(['Saving…', 'సేవ్ అవుతోంది…']) : t(['Add', 'చేర్చండి'])}</button>
        </div>
      </form>
      {deleted.length > 0 && (
        <>
          <small>{t(['Deleted items. Tap one to bring it back:', 'తొలగించినవి. తిరిగి తేవడానికి నొక్కండి:'])}</small>
          <div className="do back">
            {deleted.map((item) => (
              <button type="button" key={item[0]} disabled={busy} onClick={() => save(() => ({ list, add: item }))}>↺ {t(item)}</button>
            ))}
          </div>
        </>
      )}
    </OwnerDialog>
  );
}
