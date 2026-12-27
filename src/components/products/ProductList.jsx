import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { shownItems } from '../../data/owner.js';
import { useOwner } from '../../owner/OwnerContext.jsx';
import loadSamples from './loadSamples.js';
import ProductBox from './ProductBox.jsx';

// A list of products. Tapping one opens a box with its picture and details.
export default function ProductList({ service, title, items }) {
  const { t } = useLanguage();
  const { session, edit, lists } = useOwner();
  const shown = shownItems(lists, `${service}/${title[0]}`, items);
  const [open, setOpen] = useState(null);

  // Fetched ahead, so that the box opens at once. A failure is shown in the box itself.
  useEffect(() => {
    loadSamples(service).catch(() => {});
  }, [service]);

  if (!shown.length && !session) return null;
  return (
    <section>
      <h2>{t(title)}</h2>
      <div className="uline" />
      <ul className="plist">
        {shown.map((item) => (
          <li key={item[0]}>
            <button type="button" aria-haspopup="dialog" data-slot={`product:${service}/${item[0]}`} onClick={() => setOpen(item)}>{t(item)}</button>
            {session && (
              <button type="button" className="rm" aria-label={`${t(['Delete', 'తొలగించండి'])}: ${t(item)}`} onClick={() => edit({ service, title, item })}>✕</button>
            )}
          </li>
        ))}
      </ul>
      {session && (
        <button type="button" className="padd" onClick={() => edit({ service, title })}>+ {t(['Add an item', 'కొత్త ఐటమ్ చేర్చండి'])}</button>
      )}
      {open && <ProductBox service={service} name={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
