import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import loadSamples from './loadSamples.js';
import ProductBox from './ProductBox.jsx';

// A list of products. Tapping one opens a box with its picture and details.
export default function ProductList({ service, title, items }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(null);

  // Fetched ahead, so that the box opens at once. A failure is shown in the box itself.
  useEffect(() => {
    loadSamples(service).catch(() => {});
  }, [service]);

  return (
    <section>
      <h2>{t(title)}</h2>
      <div className="uline" />
      <ul className="plist">
        {items.map((item) => (
          <li key={item[0]}>
            <button type="button" aria-haspopup="dialog" data-slot={`product:${service}/${item[0]}`} onClick={() => setOpen(item)}>{t(item)}</button>
          </li>
        ))}
      </ul>
      {open && <ProductBox service={service} name={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
