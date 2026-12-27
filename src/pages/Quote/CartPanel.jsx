import { useState } from 'react';
import { CartIcon, DocumentIcon } from '../../components/common/Icons.jsx';
import SendQuote from '../../components/quote/SendQuote.jsx';
import { useCustomerCheck } from '../../components/quote/useCustomerCheck.js';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useOrder } from '../../context/OrderContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { CartItems, PriceNote, PriceSummary } from './CartParts.jsx';
import { copyOrder } from './copyOrder.js';

export default function CartPanel({ onCheckout }) {
  const { t } = useLanguage();
  const { cart, clearCart, customer } = useOrder();
  const checkCustomer = useCustomerCheck();
  const showToast = useToast();
  const [message, setMessage] = useState(null);

  const checkout = () => {
    if (cart.length) onCheckout();
    else showToast(t('Add an item first'));
  };

  const requestCustomQuote = async () => {
    if (!cart.length) {
      showToast(t('Add an item first'));
      return;
    }
    if (!checkCustomer()) return;
    setMessage(
      (await copyOrder(cart, customer, t))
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
      <div className={message && cart.length ? 'msg show' : 'msg'} role="status">
        {message && cart.length > 0 && (
          <>
            {t(message)}<br />
            <SendQuote items={cart} withGst className="btn send" />
          </>
        )}
      </div>
      <PriceNote />
    </div>
  );
}
