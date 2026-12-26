import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadIcon } from '../../components/common/DetailIcons.jsx';
import { CartIcon } from '../../components/common/Icons.jsx';
import CustomSizeFields from '../../components/common/CustomSizeFields.jsx';
import QuantityField from '../../components/common/QuantityField.jsx';
import WhatsAppButton from '../../components/common/WhatsAppButton.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useOrder } from '../../context/OrderContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import {
  defaultSelection,
  isCustomSize,
  isSizeMissing,
  itemText,
  priceOf,
  quoteOptions,
} from '../../data/quoteData.js';
import { serviceByKey, services } from '../../data/services.js';
import { whatsAppLink } from '../../data/siteData.js';

const MAX_FILE_BYTES = 50 * 1024 * 1024;

function Field({ id, label, required = false, options, value, onChange }) {
  const { t } = useLanguage();
  return (
    <div>
      <label htmlFor={id}>{t(label)}{required && <i aria-hidden="true"> *</i>}</label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map(([key, name]) => <option key={key} value={key}>{t(name)}</option>)}
      </select>
    </div>
  );
}

const numbered = (labels) => labels.map((label, index) => [index, label]);
const names = (options) => numbered(options.map(([name]) => name));

export default function QuoteForm({ selection, onChange }) {
  const { t } = useLanguage();
  const { addItem } = useOrder();
  const showToast = useToast();
  const navigate = useNavigate();
  const [fileName, setFileName] = useState('');
  const [quotedFor, setQuotedFor] = useState(null);
  // Set after asking for a quote without the custom size, so that empty boxes are pointed out.
  const [incomplete, setIncomplete] = useState(false);
  const service = serviceByKey[selection.service];
  const { sizes, materials, finishes } = quoteOptions[selection.service];
  // The quote disappears as soon as anything in the form changes.
  const quoted = quotedFor === selection;
  const price = priceOf(selection);

  const chooseService = (key, item) => {
    setIncomplete(false);
    onChange(defaultSelection(key, item));
  };
  const update = (key) => (value) => onChange({ ...selection, [key]: Number(value) });

  const chooseFile = (file) => {
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) {
      showToast(t('The file is larger than 50 MB'));
      return;
    }
    setFileName(file.name);
  };

  const message = [
    'Quote request for Tulasi Flex Printing & Arts',
    itemText(selection),
    ...(fileName ? [`Design file: ${fileName} (I will attach it here)`] : []),
  ].join('\n');

  return (
    <form
      className="qf"
      onSubmit={(event) => {
        event.preventDefault();
        setIncomplete(isSizeMissing(selection));
        if (isSizeMissing(selection)) {
          showToast(t('Enter the width and height'));
          document.getElementById('qf-width').focus();
          return;
        }
        setQuotedFor(selection);
      }}
    >
      <h2><CartIcon aria-hidden="true" />{t('Get a Quote – {name}', { name: t(service.name) })}</h2>
      <div className="flds">
        <Field
          id="qf-service"
          label="Select Service"
          required
          options={services.map(({ key, title }) => [key, title])}
          value={selection.service}
          onChange={(key) => chooseService(key)}
        />
        <Field
          id="qf-item"
          label="Sub Service"
          required
          options={numbered(service.items)}
          value={selection.item}
          onChange={(item) => chooseService(selection.service, Number(item))}
        />
        <div className="two">
          <Field id="qf-size" label="Size (Width × Height)" required options={names(sizes)} value={selection.size} onChange={(size) => { setIncomplete(false); update('size')(size); }} />
          <div>
            <label htmlFor="qf-quantity">{t('Quantity')}<i aria-hidden="true"> *</i></label>
            <QuantityField id="qf-quantity" live value={selection.quantity} onChange={update('quantity')} />
          </div>
        </div>
        {isCustomSize(selection) && (
          <CustomSizeFields
            id="qf"
            selection={selection}
            onChange={(changes) => onChange({ ...selection, ...changes })}
            showErrors={incomplete}
          />
        )}
        <Field id="qf-material" label="Material" required options={names(materials)} value={selection.material} onChange={update('material')} />
        <Field id="qf-finish" label="Finishing (Optional)" options={names(finishes)} value={selection.finish} onChange={update('finish')} />
        <label
          className="updz"
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            chooseFile(event.dataTransfer.files[0]);
          }}
        >
          <UploadIcon />
          <b>{t('Upload Your Design')}</b>
          <small>{fileName || t('JPG, PNG, PDF, CDR, AI (Max 50 MB)')}</small>
          <input
            type="file"
            accept=".jpg,.jpeg,.png,.pdf,.cdr,.ai"
            onChange={(event) => chooseFile(event.target.files[0])}
          />
        </label>
        <button type="submit" className="btn o"><CartIcon aria-hidden="true" />{t('Get Instant Quote')}</button>
        <div className="res" role="status">
          {quoted && (
            <>
              <p>
                {price ? t('Sample price') : t('Price')}: <b>{price ?? t('On request')}</b>
              </p>
              <small>
                {price
                  ? t('Before GST. The shop will confirm the final price.')
                  : t('Send your request and the shop will reply with the price.')}
                {fileName && ` ${t('Please attach your design file in the WhatsApp chat.')}`}
              </small>
              <WhatsAppButton className="gl" label="Send on WhatsApp" href={whatsAppLink(message)} />
              <button
                type="button"
                className="btn pl"
                onClick={() => {
                  addItem(selection);
                  showToast(t('Added to cart'));
                  navigate('/quote');
                }}
              >
                <CartIcon aria-hidden="true" />{t('Add to Cart')}
              </button>
            </>
          )}
        </div>
      </div>
    </form>
  );
}
