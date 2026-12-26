import { useState } from 'react';
import { CartIcon, DocumentIcon, StarIcon } from '../../components/common/Icons.jsx';
import Photo from '../../components/common/Photo.jsx';
import QuantityField from '../../components/common/QuantityField.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useOrder } from '../../context/OrderContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import {
  GST_RATE,
  cartTotal,
  formatRupees,
  hasRate,
  itemName,
  orderText,
  priceOf,
  quoteOptions,
} from '../../data/quoteData.js';
import { serviceByKey } from '../../data/services.js';
import { whatsAppLink } from '../../data/siteData.js';

function CartItem({ item, onQuantityChange, onRemove }) {
  const { t } = useLanguage();
  const { sizes, materials, finishes, cartImage } = quoteOptions[item.service];
  return (
    <div className="it">
      <Photo name={cartImage ?? serviceByKey[item.service].image} />
      <div>
        <b>{t(itemName(item))}</b>
        <small>
          {t(serviceByKey[item.service].title)}
          <br />{t('Size')}: {t(sizes[item.size][0])} | {t('Material')}: {t(materials[item.material][0])}
          <br />{t('Finishing')}: {t(finishes[item.finish][0])}
        </small>
      </div>
      <QuantityField aria-label={t('Quantity')} value={item.quantity} onChange={onQuantityChange} />
      <span className={hasRate(item) ? 'pr' : 'pr ask'}>{priceOf(item) ?? t('On request')}</span>
      <button type="button" className="x" aria-label={t('Remove')} onClick={onRemove}>✕</button>
    </div>
  );
}

export default function CartPanel() {
  const { t } = useLanguage();
  const { cart, step, setStep, setItemQuantity, removeItem, clearCart } = useOrder();
  const showToast = useToast();
  const [message, setMessage] = useState(null);
  const total = cartTotal(cart);
  const hasUnpriced = cart.some((item) => !hasRate(item));

  const copyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderText(cart));
      return true;
    } catch {
      return false;
    }
  };

  const checkout = () => {
    if (!cart.length) {
      showToast(t('Add an item first'));
      return;
    }
    const nextStep = Math.min(step + 1, 3);
    setStep(nextStep);
    setMessage(nextStep === 2 ? 'review' : 'payment');
  };

  const requestCustomQuote = async () => {
    setMessage((await copyOrder()) ? 'copied' : 'blocked');
  };

  const sendOnWhatsApp = (
    <a
      className="ol"
      style={{ marginTop: 8, marginRight: 8 }}
      href={whatsAppLink(orderText(cart))}
      target="_blank"
      rel="noopener noreferrer"
    >
      {t('Send on WhatsApp')}
    </a>
  );

  const messages = {
    review: t('Review: check the items above, then press Proceed to Checkout again.'),
    payment: (
      <>
        {t("Online payment isn't set up in this preview. Send the order to the shop on WhatsApp, or copy it.")}<br />
        {sendOnWhatsApp}
        <button
          type="button"
          className="ol"
          style={{ marginTop: 8 }}
          onClick={async () => showToast((await copyOrder()) ? t('Order copied') : t('Copy is blocked here'))}
        >
          {t('Copy order')}
        </button>
      </>
    ),
    copied: <>{t('Your request is copied. You can also send it to the shop now.')}<br />{sendOnWhatsApp}</>,
    blocked: <>{t('Send your request to the shop on WhatsApp.')}<br />{sendOnWhatsApp}</>,
  };

  return (
    <div className="box cart">
      <div className="ch">
        <h2>
          <CartIcon />{t('Your Cart')}{' '}
          <span style={{ fontWeight: 500 }}>{t(cart.length === 1 ? '({count} Item)' : '({count} Items)', { count: cart.length })}</span>
        </h2>
        <button type="button" onClick={clearCart}>🗑 {t('Clear All')}</button>
      </div>
      <div className="items">
        {cart.map((item, index) => (
          <CartItem
            key={index}
            item={item}
            onQuantityChange={(quantity) => setItemQuantity(index, quantity)}
            onRemove={() => removeItem(index)}
          />
        ))}
        {!cart.length && <div className="empty">{t('Your cart is empty. Pick a service and add it.')}</div>}
      </div>
      <div className="sum">
        <h4>
          <span style={{ color: 'var(--ye)' }}><StarIcon width="20" height="20" /></span>{t('Price Summary')}
        </h4>
        <div className="s"><span>{t('Items Total')}</span><b>{formatRupees(total)}</b></div>
        <div className="s"><span>GST (18%)</span><b>{formatRupees(total * GST_RATE)}</b></div>
        <div className="s tot">
          <span>{t('Total Amount')}</span><span>{formatRupees(total * (1 + GST_RATE))}</span>
        </div>
      </div>
      <div className="cbt">
        <button type="button" className="btn o" onClick={checkout}><CartIcon />{t('Proceed to Checkout')}</button>
        <button type="button" className="btn o" onClick={requestCustomQuote}>
          <DocumentIcon />{t('Request a Custom Quote')}
        </button>
      </div>
      <div className={message ? 'msg show' : 'msg'} role="status">{messages[message]}</div>
      <p className="smp">
        {t('Sample prices for the design preview. The shop will set the real rates.')}
        {hasUnpriced && ` ${t('Items marked “On request” are not in the total.')}`}
      </p>
    </div>
  );
}
