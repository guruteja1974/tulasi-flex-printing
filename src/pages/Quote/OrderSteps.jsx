import { CartIcon } from '../../components/common/Icons.jsx';
import CustomerFields from '../../components/quote/CustomerFields.jsx';
import SendQuote from '../../components/quote/SendQuote.jsx';
import { useCustomerCheck } from '../../components/quote/useCustomerCheck.js';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useOrder } from '../../context/OrderContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { itemName, priceOf, sizeText } from '../../data/quoteData.js';
import { CartItems, PriceNote, PriceSummary } from './CartParts.jsx';
import { copyOrder } from './copyOrder.js';

function EmptyStep({ onStep }) {
  const { t } = useLanguage();
  return (
    <div className="nocart">
      <CartIcon aria-hidden="true" />
      <p>{t('Your cart is empty. Pick a service and add it.')}</p>
      <button type="button" className="btn o" onClick={() => onStep(1)}>{t('Choose a Service')}</button>
    </div>
  );
}

export function ReviewStep({ onStep }) {
  const { t } = useLanguage();
  const { cart } = useOrder();
  if (!cart.length) return <EmptyStep onStep={onStep} />;
  return (
    <div className="ostep">
      <h3>{t('Review Your Order')}</h3>
      <p>{t('Check the items, sizes and quantities, then continue to checkout.')}</p>
      <div className="items"><CartItems /></div>
      <PriceSummary />
      <PriceNote />
      <div className="nx">
        <button type="button" className="btn bk" onClick={() => onStep(1)}>{t('Add More Items')}</button>
        <button type="button" className="btn o" onClick={() => onStep(3)}>
          <CartIcon aria-hidden="true" />{t('Continue to Checkout')}
        </button>
      </div>
    </div>
  );
}

export function CheckoutStep({ onStep }) {
  const { t } = useLanguage();
  const { cart, customer } = useOrder();
  const checkCustomer = useCustomerCheck();
  const showToast = useToast();
  if (!cart.length) return <EmptyStep onStep={onStep} />;
  return (
    <div className="ostep">
      <h3>{t('Send Your Order')}</h3>
      <p>{t("Online payment isn't set up in this preview. Send the order to the shop on WhatsApp, or copy it.")}</p>
      <ol className="olist">
        {cart.map((item, index) => (
          <li key={index}>
            <span><b>{t(itemName(item))}</b><small>{sizeText(item, t)} · {t('Quantity')}: {item.quantity}</small></span>
            <b>{priceOf(item) ?? t('To be discussed')}</b>
          </li>
        ))}
      </ol>
      <PriceSummary />
      <PriceNote />
      <CustomerFields id="checkout" />
      <div className="nx">
        <button type="button" className="btn bk" onClick={() => onStep(2)}>{t('Back to Review')}</button>
        <button
          type="button"
          className="btn bk"
          onClick={async () => {
            if (checkCustomer()) showToast(t((await copyOrder(cart, customer, t)) ? 'Order copied' : 'Copy is blocked here'));
          }}
        >
          {t('Copy order')}
        </button>
        <SendQuote items={cart} withGst className="btn send" />
      </div>
    </div>
  );
}
