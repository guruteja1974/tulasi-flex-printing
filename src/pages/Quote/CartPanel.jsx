import { useState } from 'react';
import { CartIcon, DocumentIcon } from '../../components/common/Icons.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useOrder } from '../../context/OrderContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { orderText } from '../../data/quoteData.js';
import { whatsAppLink } from '../../data/siteData.js';
import { CartItems, PriceNote, PriceSummary } from './CartParts.jsx';
import { copyOrder } from './copyOrder.js';

export default function CartPanel({ onCheckout }) {
  const { t } = useLanguage();
  const { cart, clearCart } = useOrder();
  const showToast = useToast();
  const [message, setMessage] = useState(null);

  const checkout = () => {
    if (cart.length) onCheckout();
    else showToast(t('Add an item first'));
  };

  const requestCustomQuote = async () => {
    setMessage(
      (await copyOrder(cart))
        ? 'Your request is copied. You can also send it to the shop now.'
        : 'Send your request to the shop on WhatsApp.',
    );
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
        <CartItems />
        {!cart.length && <div className="empty">{t('Your cart is empty. Pick a service and add it.')}</div>}
      </div>
      <PriceSummary />
      <div className="cbt">
        <button type="button" className="btn o" onClick={checkout}><CartIcon />{t('Proceed to Checkout')}</button>
        <button type="button" className="btn o" onClick={requestCustomQuote}>
          <DocumentIcon />{t('Request a Custom Quote')}
        </button>
      </div>
      <div className={message ? 'msg show' : 'msg'} role="status">
        {message && (
          <>
            {t(message)}<br />
            <a
              className="ol"
              style={{ marginTop: 8, marginRight: 8 }}
              href={whatsAppLink(orderText(cart))}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('Send on WhatsApp')}
            </a>
          </>
        )}
      </div>
      <PriceNote />
    </div>
  );
}
