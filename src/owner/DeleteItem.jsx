import { useLanguage } from '../context/LanguageContext.jsx';
import OwnerDialog from './OwnerDialog.jsx';
import { useSave } from './useSave.js';

// Asks once, then takes an item off a product list.
export default function DeleteItem({ service, title, item, onSaved, onClose }) {
  const { t } = useLanguage();
  const { save, busy, error } = useSave((answer) => {
    onSaved(answer);
    onClose();
  });

  return (
    <OwnerDialog title={t(['Delete this item?', 'ఈ ఐటమ్ తొలగించాలా?'])} onClose={onClose}>
      <p><b>{t(item)}</b></p>
      <p>{t(['Customers will no longer see it in this list.', 'ఇక ఈ లిస్ట్‌లో కస్టమర్లకు కనిపించదు.'])}</p>
      {error && <p className="bad" role="alert">{t(error)}</p>}
      <div className="do">
        <button type="button" disabled={busy} onClick={onClose}>{t(['Cancel', 'వద్దు'])}</button>
        <button type="button" className="del" disabled={busy} onClick={() => save(() => ({ list: `${service}/${title[0]}`, remove: item[0] }))}>
          {busy ? t(['Deleting…', 'తొలగిస్తోంది…']) : t(['Delete', 'తొలగించండి'])}
        </button>
      </div>
    </OwnerDialog>
  );
}
