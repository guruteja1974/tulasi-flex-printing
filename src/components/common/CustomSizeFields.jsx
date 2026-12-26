import { useLanguage } from '../../context/LanguageContext.jsx';
import { SIZE_LIMITS, customArea, customUnit, isPricedByArea, parseSide } from '../../data/quoteData.js';

const units = [['ft', 'Feet (ft)'], ['in', 'Inches (in)']];

// Width, height and unit, shown when Custom Size is chosen. A wrong value is pointed out as soon as
// it is typed; an empty one only when `showErrors` is set, after the customer tries to go on.
export default function CustomSizeFields({ id, selection, onChange, showErrors }) {
  const { t } = useLanguage();
  const unit = customUnit(selection);
  const area = customArea(selection);
  const { min, max } = SIZE_LIMITS[unit];

  const isWrong = (key) =>
    parseSide(selection[key], unit) === null && (showErrors || String(selection[key] ?? '').trim() !== '');
  const anyWrong = isWrong('width') || isWrong('height');

  const side = (key, label) => {
    const wrong = isWrong(key);
    return (
      <div>
        <label htmlFor={`${id}-${key}`}>{t(label)}<i aria-hidden="true"> *</i></label>
        <input
          id={`${id}-${key}`}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          maxLength={8}
          value={selection[key] ?? ''}
          aria-required="true"
          aria-invalid={wrong}
          aria-describedby={wrong ? `${id}-error` : undefined}
          onChange={(event) => onChange({ [key]: event.target.value })}
        />
      </div>
    );
  };

  return (
    <div className="csz" role="group" aria-label={t('Custom Size')}>
      {side('width', 'Width')}
      {side('height', 'Height')}
      <div>
        <label htmlFor={`${id}-unit`}>{t('Unit')}</label>
        <select id={`${id}-unit`} value={unit} onChange={(event) => onChange({ unit: event.target.value })}>
          {units.map(([key, label]) => <option key={key} value={key}>{t(label)}</option>)}
        </select>
      </div>
      <p id={`${id}-error`} className={anyWrong ? 'note-line bad' : 'note-line'} role="status">
        {anyWrong && t('Enter a number from {min} to {max}.', { min, max })}
        {!anyWrong && area !== null && isPricedByArea(selection) && t('Area: {area} sq ft', { area: Number(area.toFixed(2)) })}
        {!anyWrong && area === null && isPricedByArea(selection) && t('Enter the width and height to see the price.')}
      </p>
    </div>
  );
}
