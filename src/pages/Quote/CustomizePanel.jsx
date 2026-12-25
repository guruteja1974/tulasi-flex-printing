import { useState } from 'react';
import { CartIcon, DocumentIcon, EditIcon } from '../../components/common/Icons.jsx';
import Photo from '../../components/common/Photo.jsx';
import QuantityField from '../../components/common/QuantityField.jsx';
import { useOrder } from '../../context/OrderContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { categories } from '../../data/categories.jsx';
import { formatRupees, itemPrice, quoteOptions } from '../../data/quoteData.js';

function OptionSelect({ id, label, options, value, onChange }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(event) => onChange(Number(event.target.value))}>
        {options.map(([name], index) => <option key={name} value={index}>{name}</option>)}
      </select>
    </div>
  );
}

export default function CustomizePanel() {
  const { selection, step, selectService, updateSelection, addToCart } = useOrder();
  const showToast = useToast();
  const [fileName, setFileName] = useState('');
  const { sizes, materials, finishes, preview } = quoteOptions[selection.service];

  return (
    <div className="box">
      <div className="bh">
        <h2><CartIcon />Customize Your Print</h2>
        <div className="steps">
          {['Customize', 'Review', 'Checkout'].map((label, index) => (
            <span className={step === index + 1 ? 'on' : ''} key={label}><b>{index + 1}</b>{label}</span>
          ))}
        </div>
      </div>
      <div className="q1">
        <div>
          <div className="lbl"><DocumentIcon />1. Select Service</div>
          <div className="svs">
            {categories.map(({ key, tile, icon, quoteIcon }) => (
              <button
                type="button"
                key={key}
                className={key === selection.service ? 'on' : ''}
                aria-pressed={key === selection.service}
                onClick={() => selectService(key)}
              >
                {quoteIcon ?? icon}<span>{tile}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="prev">
          <Photo name={preview} />
          <div className="dots"><i /><i /><i /></div>
        </div>
      </div>
      <div className="lbl" style={{ marginTop: 20 }}><EditIcon width="22" height="22" />2. Print Details</div>
      <div className="pd" style={{ marginTop: 0 }}>
        <OptionSelect
          id="quote-size"
          label="Size (W × H)"
          options={sizes}
          value={selection.size}
          onChange={(size) => updateSelection({ size })}
        />
        <OptionSelect
          id="quote-material"
          label="Material"
          options={materials}
          value={selection.material}
          onChange={(material) => updateSelection({ material })}
        />
        <div>
          <label htmlFor="quote-quantity">Quantity</label>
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
          label="Finishing (Optional)"
          options={finishes}
          value={selection.finish}
          onChange={(finish) => updateSelection({ finish })}
        />
      </div>
      <div className="lbl" style={{ marginTop: 20 }}>
        <DocumentIcon />3. Upload Design <span style={{ fontWeight: 400, fontSize: 15 }}>(Optional)</span>
      </div>
      <div className="up">
        <div className="drop">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 9a4 4 0 0 1 0 9M12 12v8M9 15l3-3 3 3" />
          </svg>
          <div>
            Drag &amp; drop your file here or<br />
            <label htmlFor="quote-file">Browse File</label>
            <input
              type="file"
              id="quote-file"
              onChange={(event) => setFileName(event.target.files[0]?.name ?? '')}
            />
            <div className="hint">
              {fileName && `Chosen: ${fileName}. It stays on your device in this preview.`}
            </div>
          </div>
        </div>
        <div className="hint">
          <span>ⓘ Supported formats: JPG, PNG, PDF, CDR, AI</span>
          <span>ⓘ Max file size: <b>50 MB</b></span>
        </div>
      </div>
      <button
        type="button"
        className="btn o add"
        onClick={() => {
          addToCart();
          showToast('Added to cart');
        }}
      >
        <CartIcon />Add to Cart · <span>{formatRupees(itemPrice(selection))}</span>
      </button>
    </div>
  );
}
