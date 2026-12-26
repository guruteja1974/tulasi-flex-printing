import { StarIcon } from '../../components/common/Icons.jsx';
import Photo from '../../components/common/Photo.jsx';
import QuantityField from '../../components/common/QuantityField.jsx';
import ConfirmNote from '../../components/quote/ConfirmNote.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useOrder } from '../../context/OrderContext.jsx';
import {
  GST_RATE,
  cartTotal,
  formatRupees,
  hasRate,
  itemName,
  priceOf,
  quoteOptions,
  sizeText,
} from '../../data/quoteData.js';
import { CHARGE_GST, GST_PERCENT } from '../../data/rates.js';
import { serviceByKey } from '../../data/services.js';

function CartItem({ item, onQuantityChange, onRemove }) {
  const { t } = useLanguage();
  const { materials, finishes, cartImage } = quoteOptions[item.service];
  return (
    <div className="it">
      <Photo name={cartImage ?? serviceByKey[item.service].image} />
      <div>
        <b>{t(itemName(item))}</b>
        <small>
          {t(serviceByKey[item.service].title)}
          <br />{t('Size')}: {sizeText(item, t)} | {t('Material')}: {t(materials[item.material][0])}
          <br />{t('Finishing')}: {t(finishes[item.finish][0])}
        </small>
      </div>
      <QuantityField aria-label={t('Quantity')} value={item.quantity} onChange={onQuantityChange} />
      <span className={hasRate(item) ? 'pr' : 'pr ask'}>{priceOf(item) ?? t('To be discussed')}</span>
      <button type="button" className="x" aria-label={t('Remove')} onClick={onRemove}>✕</button>
    </div>
  );
}

// The items in the cart, whose quantity can be changed.
export function CartItems() {
  const { cart, setItemQuantity, removeItem } = useOrder();
  return cart.map((item, index) => (
    <CartItem
      key={index}
      item={item}
      onQuantityChange={(quantity) => setItemQuantity(index, quantity)}
      onRemove={() => removeItem(index)}
    />
  ));
}

export function PriceSummary() {
  const { t } = useLanguage();
  const total = cartTotal(useOrder().cart);
  return (
    <div className="sum">
      <h4>
        <span style={{ color: 'var(--ye)' }}><StarIcon width="20" height="20" /></span>{t('Price Summary')}
      </h4>
      {CHARGE_GST && (
        <>
          <div className="s"><span>{t('Items Total')}</span><b>{formatRupees(total)}</b></div>
          <div className="s"><span>GST ({GST_PERCENT}%)</span><b>{formatRupees(total * GST_RATE)}</b></div>
        </>
      )}
      <div className="s tot">
        <span>{t('Total Amount')}</span><span>{formatRupees(total * (1 + GST_RATE))}</span>
      </div>
    </div>
  );
}

export function PriceNote() {
  const { t } = useLanguage();
  const hasUnpriced = useOrder().cart.some((item) => !hasRate(item));
  return (
    <>
      <ConfirmNote />
      {hasUnpriced && <p className="smp">{t('Items marked “To be discussed” are not in the total.')}</p>}
    </>
  );
}
