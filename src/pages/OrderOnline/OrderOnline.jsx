import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  ClipboardCheck,
  FileImage,
  Info,
  Layers3,
  Megaphone,
  MessageCircle,
  Minus,
  Plus,
  Printer,
  Ruler,
  ShoppingCart,
  Sparkles,
  Store,
  Trash2,
  Truck,
  Upload,
  X,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import WhatsAppLink from '../../components/common/WhatsAppLink.jsx';
import { BUSINESS_CONFIG } from '../../constants/appConstants.js';
import { submitQuoteRequest } from '../../services/api/quotes.js';
import advertisingImage from '../../assets/images/reference/services/showcase/advertising-solutions.jpg';
import digitalImage from '../../assets/images/reference/services/showcase/digital-printing.jpg';
import flexImage from '../../assets/images/reference/services/showcase/flex-printing.jpg';
import otherPrintingImage from '../../assets/images/reference/services/showcase/other-printing.jpg';
import quoteHeroImage from '../../assets/images/reference/services/showcase/quote-hero.jpg';
import signBoardsImage from '../../assets/images/reference/services/showcase/sign-boards.jpg';
import weddingImage from '../../assets/images/reference/services/showcase/wedding-printing.jpg';
import { quotePricing } from '../../data/quotePricing.js';
import {
  calculateQuoteLinePrice,
  calculateQuoteTotals,
  quoteUnitsToFeet,
} from '../../utils/quoteCalculations.js';
import './OrderOnline.css';

const CART_STORAGE_KEY = 'tulasi.quote.cart.v1';
const MAX_UPLOAD_BYTES = 50 * 1024 * 1024;
const allowedFileExtensions = new Set(['jpg', 'jpeg', 'png', 'pdf', 'cdr', 'ai']);

const quoteServices = [
  {
    id: 'flex-printing',
    title: 'Flex Printing',
    image: flexImage,
    imageAlt: 'Illustrative flex printing billboard with a colourful promotional design.',
    icon: Printer,
    materials: ['Frontlit Flex', 'Backlit Flex', 'Vinyl', 'Other Material'],
    finishings: ['Eyelets (Holes)', 'Hemming', 'Lamination', 'None'],
    sizes: [
      { id: '10x5-ft', label: '10 ft × 5 ft', width: 10, height: 5, unit: 'ft' },
      { id: '8x4-ft', label: '8 ft × 4 ft', width: 8, height: 4, unit: 'ft' },
      { id: '6x3-ft', label: '6 ft × 3 ft', width: 6, height: 3, unit: 'ft' },
      { id: 'custom', label: 'Custom size' },
    ],
  },
  {
    id: 'digital-printing',
    title: 'Digital Printing',
    image: digitalImage,
    imageAlt: 'Illustrative printed company brochures and marketing materials.',
    icon: FileImage,
    materials: ['Coated Paper', 'Matte Paper', 'Gloss Paper', 'Card Stock'],
    finishings: ['Matte Lamination', 'Gloss Lamination', 'Folding', 'None'],
    sizes: [
      { id: 'a4', label: 'A4 · 8.27 in × 11.69 in', width: 8.27, height: 11.69, unit: 'in' },
      { id: 'a3', label: 'A3 · 11.7 in × 16.5 in', width: 11.7, height: 16.5, unit: 'in' },
      { id: '12x18-in', label: '12 in × 18 in', width: 12, height: 18, unit: 'in' },
      { id: 'custom', label: 'Custom size' },
    ],
  },
  {
    id: 'banners-hoardings',
    title: 'Banners & Hoardings',
    image: advertisingImage,
    imageAlt: 'Illustrative outdoor advertising billboard at sunset.',
    icon: Megaphone,
    materials: ['Frontlit Flex', 'Backlit Flex', 'Vinyl', 'Other Material'],
    finishings: ['Eyelets (Holes)', 'Hemming', 'Pole Pockets', 'None'],
    sizes: [
      { id: '10x5-ft', label: '10 ft × 5 ft', width: 10, height: 5, unit: 'ft' },
      { id: '20x10-ft', label: '20 ft × 10 ft', width: 20, height: 10, unit: 'ft' },
      { id: '6x3-ft', label: '6 ft × 3 ft', width: 6, height: 3, unit: 'ft' },
      { id: 'custom', label: 'Custom size' },
    ],
  },
  {
    id: 'sign-boards',
    title: 'Sign Boards',
    image: signBoardsImage,
    imageAlt: 'Illustrative illuminated sign board on a business storefront.',
    icon: Store,
    materials: ['Acrylic', 'ACP', 'Metal', 'Sunboard'],
    finishings: ['LED Lighting', 'Mounting', 'Acrylic Polish', 'None'],
    sizes: [
      { id: '6x3-ft', label: '6 ft × 3 ft', width: 6, height: 3, unit: 'ft' },
      { id: '8x4-ft', label: '8 ft × 4 ft', width: 8, height: 4, unit: 'ft' },
      { id: '10x5-ft', label: '10 ft × 5 ft', width: 10, height: 5, unit: 'ft' },
      { id: 'custom', label: 'Custom size' },
    ],
  },
  {
    id: 'wedding-printing',
    title: 'Wedding Printing',
    image: weddingImage,
    imageAlt: 'Illustrative floral wedding invitation design.',
    icon: Sparkles,
    materials: ['Card Stock', 'Textured Card', 'Matte Card', 'Glossy Card'],
    finishings: ['Matte Finish', 'Foil Stamping', 'Embossing', 'None'],
    sizes: [
      { id: '5x7-in', label: '5 in × 7 in', width: 5, height: 7, unit: 'in' },
      { id: 'a5', label: 'A5 · 5.8 in × 8.3 in', width: 5.8, height: 8.3, unit: 'in' },
      { id: 'a4', label: 'A4 · 8.27 in × 11.69 in', width: 8.27, height: 11.69, unit: 'in' },
      { id: 'custom', label: 'Custom size' },
    ],
  },
  {
    id: 'other-prints',
    title: 'Other Prints',
    image: otherPrintingImage,
    imageAlt: 'Illustrative colourful rolls of printing vinyl and material.',
    icon: Layers3,
    materials: ['Adhesive Vinyl', 'Paper Sticker', 'Printable Vinyl', 'One-way Vision'],
    finishings: ['Die-cut', 'Lamination', 'Kiss-cut', 'None'],
    sizes: [
      { id: '12x18-in', label: '12 in × 18 in', width: 12, height: 18, unit: 'in' },
      { id: 'a3', label: 'A3 · 11.7 in × 16.5 in', width: 11.7, height: 16.5, unit: 'in' },
      { id: '10x5-ft', label: '10 ft × 5 ft', width: 10, height: 5, unit: 'ft' },
      { id: 'custom', label: 'Custom size' },
    ],
  },
];

const serviceById = new Map(quoteServices.map((service) => [service.id, service]));
const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
});
const steps = [
  { id: 'customize', title: 'Customize' },
  { id: 'review', title: 'Review' },
  { id: 'checkout', title: 'Checkout' },
];

function isValidCartItem(item) {
  return Boolean(
    item
    && typeof item.id === 'string'
    && serviceById.has(item.serviceId)
    && Number.isFinite(item.width)
    && item.width > 0
    && Number.isFinite(item.height)
    && item.height > 0
    && Object.hasOwn(quoteUnitsToFeet, item.unit)
    && Number.isInteger(item.quantity)
    && item.quantity > 0
    && typeof item.material === 'string'
    && typeof item.finishing === 'string'
    && (item.fileName === undefined || typeof item.fileName === 'string'),
  );
}

function readStoredCart() {
  try {
    const stored = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) {
      return { items: [], message: '' };
    }

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed) || !parsed.every(isValidCartItem)) {
      console.error('Saved quote cart has an unsupported format.');
      return {
        items: [],
        message: 'Saved cart data could not be restored. Clear the saved cart to start again.',
      };
    }

    return { items: parsed, message: '' };
  } catch (error) {
    console.error('Could not read the saved quote cart.', error);
    return {
      items: [],
      message: 'Saved cart data could not be read in this browser.',
    };
  }
}

function formatCurrency(value) {
  return currencyFormatter.format(value);
}

function formatDimension(value) {
  return Number(value).toLocaleString('en-IN', { maximumFractionDigits: 2 });
}

function getSizeLabel(item) {
  if (!Number.isFinite(item.width) || item.width <= 0 || !Number.isFinite(item.height) || item.height <= 0) {
    return 'Size to be confirmed';
  }
  return `${formatDimension(item.width)} ${item.unit} × ${formatDimension(item.height)} ${item.unit}`;
}

function ProgressIndicator({ activeStep, itemCount, onChange }) {
  const activeIndex = steps.findIndex(({ id }) => id === activeStep);

  return (
    <ol aria-label="Quote steps" className="order-page__progress">
      {steps.map(({ id, title }, index) => {
        const complete = index < activeIndex;
        const disabled = index > activeIndex || (id !== 'customize' && itemCount === 0);
        return (
          <li className={complete ? 'is-complete' : ''} key={id}>
            <button
              aria-current={id === activeStep ? 'step' : undefined}
              disabled={disabled}
              onClick={() => onChange(id)}
              type="button"
            >
              <span>{complete ? <Check aria-hidden="true" size={13} /> : index + 1}</span>
              {title}
            </button>
          </li>
        );
      })}
    </ol>
  );
}

function ServiceSelector({ selectedId, onSelect }) {
  return (
    <div aria-label="Printing service" className="order-page__service-grid" role="group">
      {quoteServices.map(({ id, title, icon: Icon }) => (
        <button
          aria-pressed={selectedId === id}
          className={`order-page__service${selectedId === id ? ' is-selected' : ''}`}
          key={id}
          onClick={() => onSelect(id)}
          type="button"
        >
          {selectedId === id && (
            <span className="order-page__check">
              <Check aria-hidden="true" size={13} />
            </span>
          )}
          <Icon aria-hidden="true" size={34} strokeWidth={1.8} />
          <strong>{title}</strong>
        </button>
      ))}
    </div>
  );
}

function QuantityControl({ value, onChange, label, compact = false }) {
  return (
    <div className={`order-page__quantity${compact ? ' is-compact' : ''}`}>
      <button
        aria-label={`Decrease ${label} quantity`}
        disabled={value <= 1}
        onClick={() => onChange(Math.max(1, value - 1))}
        type="button"
      >
        <Minus aria-hidden="true" size={14} />
      </button>
      <input
        aria-label={`${label} quantity`}
        min="1"
        onChange={(event) => {
          const next = Number.parseInt(event.target.value, 10);
          if (Number.isInteger(next) && next > 0) {
            onChange(next);
          }
        }}
        type="number"
        value={value}
      />
      <button
        aria-label={`Increase ${label} quantity`}
        onClick={() => onChange(value + 1)}
        type="button"
      >
        <Plus aria-hidden="true" size={14} />
      </button>
    </div>
  );
}

function DesignUpload({ file, fileError, inputRef, onFile, onRemove }) {
  const [isDragging, setIsDragging] = useState(false);

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    onFile(event.dataTransfer.files?.[0]);
  }

  return (
    <div className="order-page__upload-layout">
      <div
        className={`order-page__upload${isDragging ? ' is-dragging' : ''}`}
        onDragLeave={() => setIsDragging(false)}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDrop={handleDrop}
      >
        <Upload aria-hidden="true" size={39} />
        <div className="order-page__upload-copy">
          {file ? (
            <>
              <strong>{file.name}</strong>
              <small>{(file.size / (1024 * 1024)).toFixed(2)} MB selected</small>
            </>
          ) : (
            <>
              <strong>Drag &amp; drop your file here or</strong>
              <small>JPG, PNG, PDF, CDR, AI · Max file size: 50 MB</small>
            </>
          )}
        </div>
        <div className="order-page__upload-actions">
          <button onClick={() => inputRef.current?.click()} type="button">
            {file ? 'Replace File' : 'Browse File'}
          </button>
          {file && (
            <button
              aria-label="Remove uploaded design"
              className="order-page__remove-file"
              onClick={onRemove}
              type="button"
            >
              <X aria-hidden="true" size={16} />
            </button>
          )}
        </div>
        <input
          accept=".jpg,.jpeg,.png,.pdf,.cdr,.ai"
          className="order-page__file-input"
          onChange={(event) => {
            onFile(event.target.files?.[0]);
            event.target.value = '';
          }}
          ref={inputRef}
          type="file"
        />
      </div>
      <div className="order-page__upload-info">
        <p><Info aria-hidden="true" size={16} /> Supported formats: JPG, PNG, PDF, CDR, AI</p>
        <p><Info aria-hidden="true" size={16} /> Maximum file size: 50 MB</p>
        <p className="order-page__upload-disclaimer">
          Files stay in this browser preview; they are not uploaded or sent.
        </p>
        {fileError && <p className="order-page__field-error" role="alert">{fileError}</p>}
      </div>
    </div>
  );
}

function CartItem({ item, service, price, onQuantityChange, onRemove }) {
  return (
    <article className="order-page__cart-item">
      <img alt={service.imageAlt} src={service.image} />
      <div className="order-page__cart-copy">
        <strong>{service.title}</strong>
        <span>Size: {getSizeLabel(item)} <i /> Material: {item.material}</span>
        <span>Finishing: {item.finishing === 'None' ? 'None' : item.finishing}</span>
        {item.fileName && <span className="order-page__cart-file">Design: {item.fileName}</span>}
      </div>
      <QuantityControl
        compact
        label={service.title}
        onChange={(quantity) => onQuantityChange(item.id, quantity)}
        value={item.quantity}
      />
      <strong className="order-page__cart-price">
        {price === null ? 'Quote required' : formatCurrency(price)}
      </strong>
      <button
        aria-label={`Remove ${service.title} from cart`}
        className="order-page__remove-item"
        onClick={() => onRemove(item.id)}
        type="button"
      >
        <X aria-hidden="true" size={17} />
      </button>
    </article>
  );
}

function PriceSummary({ totals }) {
  const taxLabel = totals.taxConfigured
    ? `GST (${Math.round(quotePricing.taxRate * 100)}%)`
    : 'GST (rate pending)';
  const showValue = (value) => (
    value === null ? 'Pending rate confirmation' : formatCurrency(value)
  );

  return (
    <section aria-label="Price summary" className="order-page__summary">
      <h3><span aria-hidden="true">◆</span> Price Summary</h3>
      <div><span>Items Total</span><strong>{showValue(totals.subtotal)}</strong></div>
      <div><span>{taxLabel}</span><strong>{showValue(totals.tax)}</strong></div>
      <div className="order-page__total">
        <span>Total Amount</span>
        <strong>{showValue(totals.total)}</strong>
      </div>
      {!totals.configured && (
        <p className="order-page__pricing-note">
          {totals.ratesConfigured
            ? 'The tax rate is awaiting business confirmation; the total is not calculated.'
            : 'No business rates are configured yet. A final quote is confirmed after review.'}
        </p>
      )}
    </section>
  );
}

function ContactFields({ values, onChange, includeAddress = false }) {
  return (
    <div className="order-page__contact-fields">
      <label>
        Full Name *
        <input
          autoComplete="name"
          name="name"
          onChange={onChange}
          placeholder="Enter your name"
          required
          value={values.name}
        />
      </label>
      <label>
        Mobile Number *
        <input
          autoComplete="tel"
          inputMode="tel"
          name="phone"
          onChange={onChange}
          pattern="[0-9]{7,15}"
          placeholder="Enter mobile number (digits only)"
          required
          title="Enter 7 to 15 digits, including any country code."
          value={values.phone}
        />
      </label>
      <label>
        Email Address *
        <input
          autoComplete="email"
          name="email"
          onChange={onChange}
          placeholder="Enter your email"
          required
          type="email"
          value={values.email}
        />
      </label>
      {includeAddress && (
        <label className="order-page__address-field">
          Delivery Address *
          <textarea
            autoComplete="street-address"
            name="address"
            onChange={onChange}
            placeholder="Enter delivery address"
            required
            rows="3"
            value={values.address}
          />
        </label>
      )}
    </div>
  );
}

export default function OrderOnline() {
  const [searchParams] = useSearchParams();
  const requestedService = serviceById.get(searchParams.get('service'));
  const initialDraftService = requestedService || quoteServices[0];
  const initialCart = useRef(null);
  if (initialCart.current === null) {
    initialCart.current = readStoredCart();
  }

  const [cart, setCart] = useState(initialCart.current.items);
  const [storageMessage, setStorageMessage] = useState(initialCart.current.message);
  const [step, setStep] = useState('customize');
  const [draft, setDraft] = useState({
    serviceId: initialDraftService.id,
    sizeId: initialDraftService.sizes[0].id,
    customSize: { width: '', height: '', unit: 'ft' },
    material: initialDraftService.materials[0],
    finishing: initialDraftService.finishings[0],
    quantity: 1,
  });
  const [uploadedFile, setUploadedFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [cartMessage, setCartMessage] = useState('');
  const [cartError, setCartError] = useState('');
  const [customer, setCustomer] = useState({ name: '', phone: '', email: '', address: '' });
  const [orderPrepared, setOrderPrepared] = useState(false);
  const [isQuoteDialogOpen, setIsQuoteDialogOpen] = useState(false);
  const [quoteCustomer, setQuoteCustomer] = useState({ name: '', phone: '', email: '', notes: '' });
  const [isQuoteSubmitting, setIsQuoteSubmitting] = useState(false);
  const [quoteSubmissionError, setQuoteSubmissionError] = useState('');
  const [quoteSubmissionSuccess, setQuoteSubmissionSuccess] = useState('');
  const fileInputRef = useRef(null);
  const quoteDialogRef = useRef(null);
  const quoteSubmissionLock = useRef(false);
  const hasMountedRef = useRef(false);

  const selectedService = serviceById.get(draft.serviceId);
  const selectedSize = selectedService.sizes.find(({ id }) => id === draft.sizeId);
  const currentSize = selectedSize?.id === 'custom'
    ? {
      width: Number(draft.customSize.width),
      height: Number(draft.customSize.height),
      unit: draft.customSize.unit,
    }
    : selectedSize;
  const totals = calculateQuoteTotals(cart, quotePricing);
  const activeStepIndex = steps.findIndex(({ id }) => id === step);

  useEffect(() => {
    if (!requestedService) {
      return;
    }
    setDraft((current) => (
      current.serviceId === requestedService.id
        ? current
        : {
          ...current,
          serviceId: requestedService.id,
          sizeId: requestedService.sizes[0].id,
          material: requestedService.materials[0],
          finishing: requestedService.finishings[0],
        }
    ));
  }, [requestedService]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      setStorageMessage('');
    } catch (error) {
      console.error('Could not save the quote cart.', error);
      setStorageMessage('This browser could not save your cart. Keep this page open while you prepare your quote.');
    }
  }, [cart]);

  useEffect(() => {
    const dialog = quoteDialogRef.current;
    if (!dialog) {
      return;
    }
    if (isQuoteDialogOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isQuoteDialogOpen && dialog.open) {
      dialog.close();
    }
  }, [isQuoteDialogOpen]);

  function changeService(serviceId) {
    const service = serviceById.get(serviceId);
    setDraft((current) => ({
      ...current,
      serviceId,
      sizeId: service.sizes[0].id,
      material: service.materials[0],
      finishing: service.finishings[0],
    }));
    setCartMessage('');
    setCartError('');
  }

  function scrollToCustomizer() {
    document.getElementById('quote-configurator')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  function handleFile(file) {
    if (!file) {
      return;
    }

    const extension = file.name.split('.').pop()?.toLowerCase();
    if (!extension || !allowedFileExtensions.has(extension)) {
      setFileError('Choose a JPG, PNG, PDF, CDR, or AI file.');
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setFileError('The selected file is larger than 50 MB.');
      return;
    }

    setUploadedFile({ name: file.name, size: file.size, type: file.type });
    setFileError('');
  }

  function handleAddToCart(event) {
    event.preventDefault();
    if (fileError) {
      setCartError('Please choose a supported design file or remove the upload error before continuing.');
      return;
    }
    if (
      !currentSize
      || !Number.isFinite(currentSize.width)
      || currentSize.width <= 0
      || !Number.isFinite(currentSize.height)
      || currentSize.height <= 0
    ) {
      setCartError('Enter a valid width and height before adding this item.');
      return;
    }

    const item = {
      id: globalThis.crypto.randomUUID(),
      serviceId: selectedService.id,
      width: currentSize.width,
      height: currentSize.height,
      unit: currentSize.unit,
      material: draft.material,
      finishing: draft.finishing,
      quantity: draft.quantity,
      fileName: uploadedFile?.name || '',
    };
    setCart((items) => [...items, item]);
    setCartMessage(`${selectedService.title} added to your cart.`);
    setCartError('');
    setUploadedFile(null);
    setFileError('');
    setDraft((current) => ({ ...current, quantity: 1 }));
    setOrderPrepared(false);
  }

  function updateCartQuantity(itemId, quantity) {
    setCart((items) => items.map((item) => (
      item.id === itemId ? { ...item, quantity } : item
    )));
    setOrderPrepared(false);
  }

  function removeCartItem(itemId) {
    const remainingItems = cart.filter((item) => item.id !== itemId);
    setCart(remainingItems);
    setOrderPrepared(false);
    setCartError('');
    if (remainingItems.length === 0) {
      setStep('customize');
      scrollToCustomizer();
    }
  }

  function clearCart() {
    setCart([]);
    setStep('customize');
    setCustomer({ name: '', phone: '', email: '', address: '' });
    setCartMessage('');
    setCartError('');
    setOrderPrepared(false);
    scrollToCustomizer();
    try {
      window.localStorage.removeItem(CART_STORAGE_KEY);
      setStorageMessage('');
    } catch (error) {
      console.error('Could not clear the saved quote cart.', error);
      setStorageMessage('Could not clear saved cart data in this browser.');
    }
  }

  function proceedFromCart() {
    setCartError('');
    if (cart.length === 0) {
      setCartError('Add at least one item to continue.');
      return;
    }
    if (step === 'customize') {
      setStep('review');
      setOrderPrepared(false);
      scrollToCustomizer();
      return;
    }
    if (step === 'checkout') {
      setStep('review');
      scrollToCustomizer();
    }
  }

  function changeCustomer(event) {
    setCustomer((current) => ({ ...current, [event.target.name]: event.target.value }));
    setOrderPrepared(false);
  }

  function changeQuoteCustomer(event) {
    setQuoteCustomer((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
    setQuoteSubmissionError('');
    setQuoteSubmissionSuccess('');
  }

  function handleReviewSubmit(event) {
    event.preventDefault();
    setStep('checkout');
    setOrderPrepared(false);
    scrollToCustomizer();
  }

  async function handleQuoteSubmit(event) {
    event.preventDefault();
    if (quoteSubmissionLock.current) {
      return;
    }

    quoteSubmissionLock.current = true;
    setIsQuoteSubmitting(true);
    setQuoteSubmissionError('');
    setQuoteSubmissionSuccess('');

    try {
      const items = quoteItems.map((item) => {
        const service = serviceById.get(item.serviceId);
        return {
          serviceId: item.serviceId,
          serviceName: service.title,
          size: getSizeLabel(item),
          width: item.width,
          height: item.height,
          unit: item.unit,
          material: item.material,
          finishing: item.finishing,
          quantity: item.quantity,
          artworkFileName: item.fileName || '',
        };
      });

      await submitQuoteRequest({
        customer: {
          name: quoteCustomer.name.trim(),
          phone: quoteCustomer.phone.trim(),
          email: quoteCustomer.email.trim(),
        },
        items,
        notes: quoteCustomer.notes.trim(),
      });
      setQuoteSubmissionSuccess('Your quote request was submitted successfully. We will follow up using your contact details.');
    } catch (error) {
      setQuoteSubmissionError(
        error instanceof Error
          ? error.message
          : 'The quote request could not be submitted. Please try again.',
      );
    } finally {
      quoteSubmissionLock.current = false;
      setIsQuoteSubmitting(false);
    }
  }

  const draftRequestItem = {
    serviceId: selectedService.id,
    width: currentSize?.width || 0,
    height: currentSize?.height || 0,
    unit: currentSize?.unit || 'ft',
    material: draft.material,
    finishing: draft.finishing,
    quantity: draft.quantity,
    fileName: uploadedFile?.name || '',
  };
  const quoteItems = cart.length > 0 ? cart : [draftRequestItem];
  const quoteItemDescription = quoteItems.map((item, index) => {
    const service = serviceById.get(item.serviceId);
    return (
      <li key={item.id || `${item.serviceId}-${index}`}>
        <strong>{service.title}</strong>
        <span>{getSizeLabel(item)} · {item.material} · {item.finishing} · Qty {item.quantity}</span>
      </li>
    );
  });
  const quoteWhatsAppMessage = [
    'Hello Tulasi Flex Printing & Arts, I would like to request a quote.',
    ...quoteItems.map((item) => {
      const service = serviceById.get(item.serviceId);
      return `${service.title}: ${getSizeLabel(item)}, ${item.material}, ${item.finishing}, quantity ${item.quantity}`;
    }),
    quoteCustomer.name && `Name: ${quoteCustomer.name}`,
    quoteCustomer.phone && `Phone: ${quoteCustomer.phone}`,
    quoteCustomer.email && `Email: ${quoteCustomer.email}`,
    quoteCustomer.notes && `Additional requirements: ${quoteCustomer.notes}`,
  ].filter(Boolean).join('\n');

  return (
    <div className="content-page order-page">
      <header className="order-page__hero">
        <img
          alt="Illustrative large-format printer, printed flex material, ink bottles and colourful media rolls."
          className="order-page__hero-art"
          fetchPriority="high"
          src={quoteHeroImage}
        />
        <div className="order-page__hero-content">
          <h1>Get Quote / <span>Add to Cart</span></h1>
          <p>Select a service, customize your requirements, and prepare a quote request.</p>
        </div>
      </header>

      <div className="order-page__layout" id="order-form">
        <section
          aria-labelledby="order-page-title"
          className="order-page__customizer"
          id="quote-configurator"
        >
          <header className="order-page__panel-heading">
            <h2 id="order-page-title">
              <ShoppingCart aria-hidden="true" size={31} />
              {step === 'customize' && 'Customize Your Print'}
              {step === 'review' && 'Review Your Order'}
              {step === 'checkout' && 'Checkout Details'}
            </h2>
            <ProgressIndicator
              activeStep={step}
              itemCount={cart.length}
              onChange={(nextStep) => {
                setStep(nextStep);
                setOrderPrepared(false);
                scrollToCustomizer();
              }}
            />
          </header>

          {step === 'customize' && (
            <form className="order-page__customize-form" onSubmit={handleAddToCart}>
              <h3 className="order-page__step-title">
                <span><ShoppingCart aria-hidden="true" size={18} /></span>
                1. Select Service
              </h3>
              <div className="order-page__service-preview">
                <ServiceSelector selectedId={selectedService.id} onSelect={changeService} />
                <div className="order-page__preview">
                  <img alt={selectedService.imageAlt} src={selectedService.image} />
                  <span>{selectedService.title}</span>
                </div>
              </div>

              <h3 className="order-page__step-title order-page__details-title">
                <span><Ruler aria-hidden="true" size={18} /></span>
                2. Print Details
              </h3>
              <p className="order-page__pricing-note">
                Material and size selections are indicative; availability and specifications are confirmed with your quote.
              </p>
              <div className="order-page__fields">
                <label className="order-page__field">
                  Size (W × H)
                  <select
                    onChange={(event) => setDraft((current) => ({
                      ...current,
                      sizeId: event.target.value,
                    }))}
                    value={draft.sizeId}
                  >
                    {selectedService.sizes.map((size) => (
                      <option key={size.id} value={size.id}>{size.label}</option>
                    ))}
                  </select>
                  {selectedSize?.id === 'custom' && (
                    <span className="order-page__custom-size">
                      <input
                        aria-label="Custom width"
                        min="0.1"
                        onChange={(event) => setDraft((current) => ({
                          ...current,
                          customSize: { ...current.customSize, width: event.target.value },
                        }))}
                        placeholder="Width"
                        required
                        step="any"
                        type="number"
                        value={draft.customSize.width}
                      />
                      <span aria-hidden="true">×</span>
                      <input
                        aria-label="Custom height"
                        min="0.1"
                        onChange={(event) => setDraft((current) => ({
                          ...current,
                          customSize: { ...current.customSize, height: event.target.value },
                        }))}
                        placeholder="Height"
                        required
                        step="any"
                        type="number"
                        value={draft.customSize.height}
                      />
                      <select
                        aria-label="Custom size unit"
                        onChange={(event) => setDraft((current) => ({
                          ...current,
                          customSize: { ...current.customSize, unit: event.target.value },
                        }))}
                        value={draft.customSize.unit}
                      >
                        {Object.keys(quoteUnitsToFeet).map((unit) => (
                          <option key={unit} value={unit}>{unit}</option>
                        ))}
                      </select>
                    </span>
                  )}
                </label>
                <label className="order-page__field">
                  Material
                  <select
                    onChange={(event) => setDraft((current) => ({
                      ...current,
                      material: event.target.value,
                    }))}
                    value={draft.material}
                  >
                    {selectedService.materials.map((material) => (
                      <option key={material} value={material}>{material}</option>
                    ))}
                  </select>
                </label>
                <label className="order-page__field">
                  Quantity
                  <QuantityControl
                    label={selectedService.title}
                    onChange={(quantity) => setDraft((current) => ({ ...current, quantity }))}
                    value={draft.quantity}
                  />
                </label>
                <label className="order-page__field">
                  Finishing (Optional)
                  <select
                    onChange={(event) => setDraft((current) => ({
                      ...current,
                      finishing: event.target.value,
                    }))}
                    value={draft.finishing}
                  >
                    {selectedService.finishings.map((finishing) => (
                      <option key={finishing} value={finishing}>{finishing}</option>
                    ))}
                  </select>
                </label>
              </div>

              <h3 className="order-page__step-title order-page__upload-title">
                <span><FileImage aria-hidden="true" size={18} /></span>
                3. Upload Design <small>(Optional)</small>
              </h3>
              <DesignUpload
                file={uploadedFile}
                fileError={fileError}
                inputRef={fileInputRef}
                onFile={handleFile}
                onRemove={() => {
                  setUploadedFile(null);
                  setFileError('');
                }}
              />
              {cartError && <p className="order-page__form-error" role="alert">{cartError}</p>}
              {cartMessage && <p className="order-page__form-status" role="status">{cartMessage}</p>}
              <button className="order-page__add-button" type="submit">
                <ShoppingCart aria-hidden="true" size={18} />
                Add to Cart
              </button>
            </form>
          )}

          {step === 'review' && (
            <form
              className="order-page__step-form"
              id="order-contact-form"
              onSubmit={handleReviewSubmit}
            >
              <h3>Review your items and contact details</h3>
              <p>Confirm how we can reach you. No payment is collected at this step.</p>
              <ul className="order-page__review-items">{quoteItemDescription}</ul>
              <ContactFields onChange={changeCustomer} values={customer} includeAddress />
              <div className="order-page__step-actions">
                <button onClick={() => setStep('customize')} type="button">
                  Back to Customize
                </button>
                <button className="order-page__primary-button" type="submit">
                  Continue to Checkout <ArrowRight aria-hidden="true" size={17} />
                </button>
              </div>
            </form>
          )}

          {step === 'checkout' && (
            <div className="order-page__step-form">
              <h3>Final Order Summary</h3>
              <p>Review the request details before preparing your local order summary.</p>
              <dl className="order-page__customer-summary">
                <div><dt>Name</dt><dd>{customer.name}</dd></div>
                <div><dt>Phone</dt><dd>{customer.phone}</dd></div>
                <div><dt>Email</dt><dd>{customer.email}</dd></div>
                <div><dt>Delivery Address</dt><dd>{customer.address}</dd></div>
              </dl>
              <ul className="order-page__review-items">{quoteItemDescription}</ul>
              {!totals.configured && (
                <p className="order-page__checkout-note">
                  Rates are pending business confirmation. This step does not process a payment.
                </p>
              )}
              {orderPrepared && (
                <p className="order-page__form-status" role="status">
                  Order summary prepared in this browser only. No information has been sent or stored on a server.
                </p>
              )}
              <div className="order-page__step-actions">
                <button onClick={() => setStep('review')} type="button">Back to Review</button>
                <button
                  className="order-page__primary-button"
                  onClick={() => setOrderPrepared(true)}
                  type="button"
                >
                  Prepare Order Summary <Check aria-hidden="true" size={17} />
                </button>
              </div>
            </div>
          )}
        </section>

        <aside aria-label="Your cart" className="order-page__cart">
          <header className="order-page__cart-heading">
            <ShoppingCart aria-hidden="true" size={27} />
            <h2>Your Cart <span>({cart.length} {cart.length === 1 ? 'Item' : 'Items'})</span></h2>
            <button disabled={cart.length === 0} onClick={clearCart} type="button">
              <Trash2 aria-hidden="true" size={15} /> Clear All
            </button>
          </header>
          {storageMessage && <p className="order-page__storage-message" role="alert">{storageMessage}</p>}
          {cart.length === 0 ? (
            <div className="order-page__empty-cart">
              <ShoppingCart aria-hidden="true" size={42} />
              <strong>Your cart is empty</strong>
              <span>Select a service and add it to your cart to begin.</span>
            </div>
          ) : (
            <div className="order-page__cart-list">
              {cart.map((item) => (
                <CartItem
                  item={item}
                  key={item.id}
                  onQuantityChange={updateCartQuantity}
                  onRemove={removeCartItem}
                  price={calculateQuoteLinePrice(
                    item,
                    quotePricing.services[item.serviceId],
                  )}
                  service={serviceById.get(item.serviceId)}
                />
              ))}
            </div>
          )}
          {cartError && <p className="order-page__cart-error" role="alert">{cartError}</p>}
          <PriceSummary totals={totals} />
          <div className="order-page__cart-actions">
            <button
              className="order-page__checkout"
              disabled={cart.length === 0}
              form={step === 'review' ? 'order-contact-form' : undefined}
              onClick={step === 'review' ? undefined : proceedFromCart}
              type={step === 'review' ? 'submit' : 'button'}
            >
              {step === 'customize' && <>Proceed to Checkout <ArrowRight aria-hidden="true" size={17} /></>}
              {step === 'review' && <>Continue to Checkout <ArrowRight aria-hidden="true" size={17} /></>}
              {step === 'checkout' && <>Back to Review <ArrowRight aria-hidden="true" size={17} /></>}
            </button>
            <button
              className="order-page__quote-button"
              onClick={() => {
                setQuoteSubmissionError('');
                setQuoteSubmissionSuccess('');
                setIsQuoteDialogOpen(true);
              }}
              type="button"
            >
              <ClipboardCheck aria-hidden="true" size={18} />
              Request a Custom Quote
            </button>
          </div>
        </aside>
      </div>

      <section aria-label="Printing service support" className="order-page__benefits">
        <div className="order-page__benefits-inner">
          <div><Truck aria-hidden="true" /><strong>Production Timing<br />Confirmed Per Project</strong></div>
          <div><Award aria-hidden="true" /><strong>Print Requirements<br />Reviewed Per Project</strong></div>
          <div><Ruler aria-hidden="true" /><strong>Custom Sizes<br />&amp; Materials</strong></div>
          <Link to="/contact"><MessageCircle aria-hidden="true" /><strong>Need Help?<br />Contact Us</strong></Link>
          <div className="order-page__benefits-whatsapp">
            <WhatsAppLink label="Chat on WhatsApp" message={quoteWhatsAppMessage} />
          </div>
        </div>
      </section>
      <div className="order-page__contact-strip">
        {BUSINESS_CONFIG.phone && <a href={BUSINESS_CONFIG.phoneHref}>Call {BUSINESS_CONFIG.phone}</a>}
        {BUSINESS_CONFIG.email && <a href={`mailto:${BUSINESS_CONFIG.email}`}>{BUSINESS_CONFIG.email}</a>}
        <span>Contact details supplied by the owner; not independently verified.</span>
      </div>

      <dialog
        aria-labelledby="quote-dialog-title"
        className="order-page__quote-dialog"
        onClose={() => setIsQuoteDialogOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setIsQuoteDialogOpen(false);
          }
        }}
        ref={quoteDialogRef}
      >
        <header>
          <div>
            <span>Custom Quote</span>
            <h2 id="quote-dialog-title">Tell Us About Your Project</h2>
          </div>
          <button
            aria-label="Close quote request"
            onClick={() => setIsQuoteDialogOpen(false)}
            type="button"
          >
            <X aria-hidden="true" size={21} />
          </button>
        </header>
        <form
          aria-busy={isQuoteSubmitting}
          className="order-page__quote-form"
          onSubmit={handleQuoteSubmit}
        >
          <p className="order-page__quote-context">Selected service and customization details:</p>
          <ul className="order-page__review-items">{quoteItemDescription}</ul>
          <ContactFields onChange={changeQuoteCustomer} values={quoteCustomer} />
          <label className="order-page__quote-notes">
            Additional Requirements
            <textarea
              name="notes"
              onChange={changeQuoteCustomer}
              placeholder="Tell us about your design, finish, delivery or installation needs..."
              rows="3"
              value={quoteCustomer.notes}
            />
          </label>
          {quoteSubmissionSuccess && (
            <p className="order-page__form-status" role="status">
              {quoteSubmissionSuccess}
            </p>
          )}
          {quoteSubmissionError && (
            <>
              <p className="order-page__form-error" role="alert">
                {quoteSubmissionError}
              </p>
              <WhatsAppLink label="Send enquiry manually on WhatsApp" message={quoteWhatsAppMessage} />
            </>
          )}
          <button
            className="order-page__primary-button"
            disabled={isQuoteSubmitting}
            type="submit"
          >
            {isQuoteSubmitting ? 'Sending Quote Request...' : 'Send Quote Request'}
            <ArrowRight aria-hidden="true" size={17} />
          </button>
        </form>
      </dialog>
    </div>
  );
}
