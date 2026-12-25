import { useState } from 'react';
import { parseQuantity } from '../../data/quoteData.js';

// `live` reports every keystroke; otherwise the typed value is applied on blur or Enter.
export default function QuantityField({ value, onChange, live = false, ...inputProps }) {
  const [draft, setDraft] = useState(null);

  const commit = () => {
    if (draft !== null) {
      onChange(parseQuantity(draft));
      setDraft(null);
    }
  };
  const step = (amount) => {
    setDraft(null);
    onChange(Math.max(1, value + amount));
  };

  return (
    <div className="qty">
      <button type="button" aria-label="Less" onClick={() => step(-1)}>−</button>
      <input
        {...inputProps}
        inputMode="numeric"
        value={draft ?? value}
        onChange={(event) => {
          setDraft(event.target.value);
          if (live) onChange(parseQuantity(event.target.value));
        }}
        onBlur={commit}
        onKeyDown={(event) => event.key === 'Enter' && commit()}
      />
      <button type="button" aria-label="More" onClick={() => step(1)}>+</button>
    </div>
  );
}
