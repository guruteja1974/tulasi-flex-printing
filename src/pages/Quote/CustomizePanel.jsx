import { useState } from 'react';
import { CartIcon, DocumentIcon, EditIcon } from '../../components/common/Icons.jsx';
import CustomSizeFields from '../../components/common/CustomSizeFields.jsx';
import NotesField from '../../components/common/NotesField.jsx';
import QuantityField from '../../components/common/QuantityField.jsx';
import ServiceIcon from '../../components/common/ServiceIcon.jsx';
import ConfirmNote from '../../components/quote/ConfirmNote.jsx';
import CustomerFields from '../../components/quote/CustomerFields.jsx';
import { useCustomerCheck } from '../../components/quote/useCustomerCheck.js';
import PreviewSlides from './PreviewSlides.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useOrder } from '../../context/OrderContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import {
  hasRate,
  isCustomSize,
  isPricedByArea,
  isSizeMissing,
  priceOf,
  quoteOptions,
  sizeChoices,
} from '../../data/quoteData.js';
import { serviceDetails } from '../../data/serviceDetails.js';
import { serviceByKey, services } from '../../data/services.js';

function OptionSelect({ id, label, options, value, onChange }) {
  const { t } = useLanguage();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(event) => onChange(Number(event.target.value))}>
        {options.map(([name, position], index) => <option key={name} value={position ?? index}>{t(name)}</option>)}
      </select>
    </div>
  );
}

// Three pictures: the chosen sub-service, the service itself, and the next sub-services.
function slidesFor(service, item, main) {
  const { photos } = serviceDetails[service.key];
  const following = photos.map((_, index) => (item + index) % photos.length);
  const all = following.map((index) => [photos[index], service.items[index]]);
  all.splice(1, 0, [main, service.title]);
  return all.filter(([name], index) => all.findIndex(([other]) => other === name) === index).slice(0, 3);
}

export default function CustomizePanel({ onReview }) {
  const { t } = useLanguage();
  const { cart, selection, selectService, updateSelection, addToCart } = useOrder();
  const showToast = useToast();
  const checkCustomer = useCustomerCheck();
  const [fileName, setFileName] = useState('');
  const [notes, setNotes] = useState('');
  const [showSizeErrors, setShowSizeErrors] = useState(false);
  const sizeMissing = isSizeMissing(selection);
  const waitsForSize = sizeMissing && isPricedByArea(selection);
  const chooseService = (service, item) => {
    setShowSizeErrors(false);
    selectService(service, item);
  };
  const current = serviceByKey[selection.service];
  const rated = hasRate(selection);
  const { materials, finishes, preview } = quoteOptions[selection.service];
  const slides = slidesFor(current, selection.item ?? 0, preview ?? current.image);

  return (
    <>
      <div className="q1">
        <div>
          <div className="lbl"><DocumentIcon />1. {t('Select Service')}</div>
          <div className="svs">
            {services.map((service) => (
              <button
                type="button"
                key={service.key}
                className={service.key === selection.service ? 'on' : ''}
                aria-pressed={service.key === selection.service}
                onClick={() => chooseService(service.key)}
              >
                <ServiceIcon service={service} /><span>{t(service.name)}</span>
              </button>
            ))}
          </div>
          <div className="subsel">
            <OptionSelect
              id="quote-item"
              label={t('{name}: which one?', { name: t(current.title) })}
              options={current.items.map((name) => [name])}
              value={selection.item ?? 0}
              onChange={(item) => chooseService(selection.service, item)}
            />
          </div>
        </div>
        <PreviewSlides
          key={`${selection.service}-${selection.item}`}
          names={slides.map(([name]) => name)}
          labels={slides.map(([, label]) => label)}
        />
      </div>
      <div className="lbl" style={{ marginTop: 20 }}><EditIcon width="22" height="22" />2. {t('Print Details')}</div>
      <div className="pd" style={{ marginTop: 0 }}>
        <OptionSelect
          id="quote-size"
          label={t('Size (W × H)')}
          options={sizeChoices(selection.service).map(([index, name]) => [name, index])}
          value={selection.size}
          onChange={(size) => {
            setShowSizeErrors(false);
            updateSelection({ size });
          }}
        />
        {isCustomSize(selection) && (
          <CustomSizeFields
            id="quote"
            selection={selection}
            onChange={updateSelection}
            showErrors={showSizeErrors}
          />
        )}
        <OptionSelect
          id="quote-material"
          label={t('Material')}
          options={materials.map(([name]) => [name])}
          value={selection.material}
          onChange={(material) => updateSelection({ material })}
        />
        <div>
          <label htmlFor="quote-quantity">{t('Quantity')}</label>
          <QuantityField
            id="quote-quantity"
            type="number"
            min="1"
            live
            value={selection.quantity}
            onChange={(quantity) => updateSelection({ quantity })}
          />
        </div>
        <OptionSelect
          id="quote-finish"
          label={t('Finishing (Optional)')}
          options={finishes.map(([name]) => [name])}
          value={selection.finish}
          onChange={(finish) => updateSelection({ finish })}
        />
        {!rated && !waitsForSize && (
          <p className="hint ask">{t('The shop will confirm the price for this choice.')}</p>
        )}
      </div>
      <div className="lbl" style={{ marginTop: 20 }}>
        <DocumentIcon />3. {t('Upload Design')} <span style={{ fontWeight: 400, fontSize: 15 }}>({t('Optional')})</span>
      </div>
      <div className="up">
        <div
          className="drop"
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            setFileName(event.dataTransfer.files[0]?.name ?? '');
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 9a4 4 0 0 1 0 9M12 12v8M9 15l3-3 3 3" />
          </svg>
          <div>
            {t('Drag & drop your file here or')}<br />
            <label htmlFor="quote-file">{t('Browse File')}</label>
            <input
              type="file"
              id="quote-file"
              onChange={(event) => setFileName(event.target.files[0]?.name ?? '')}
            />
            <div className="hint">
              {fileName && t('Chosen: {name}. Please attach it in the WhatsApp chat when you send the order.', { name: fileName })}
            </div>
          </div>
        </div>
        <div className="hint">
          <span>ⓘ {t('Supported formats:')} JPG, PNG, PDF, CDR, AI</span>
          <span>ⓘ {t('Max file size:')} <b>50 MB</b></span>
        </div>
      </div>
      <NotesField id="quote-notes" value={notes} onChange={setNotes} />
      <div className="lbl" style={{ marginTop: 20 }}><EditIcon width="22" height="22" />4. {t('Your Details')}</div>
      <CustomerFields id="quote" />
      <button
        type="button"
        className="btn o add"
        onClick={() => {
          if (sizeMissing) {
            setShowSizeErrors(true);
            showToast(t('Enter the width and height'));
            document.getElementById('quote-width').focus();
            return;
          }
          setShowSizeErrors(false);
          if (!checkCustomer()) return;
          addToCart({ fileName, notes });
          setNotes('');
          showToast(t('Added to cart'));
        }}
      >
        <CartIcon />{t('Add to Cart')} · <span>{priceOf(selection) ?? (waitsForSize ? '₹ –' : t('To be discussed'))}</span>
      </button>
      {cart.length > 0 && (
        <button type="button" className="btn bk next" onClick={onReview}>{t('Continue to Review')}</button>
      )}
      {rated && <ConfirmNote />}
    </>
  );
}
