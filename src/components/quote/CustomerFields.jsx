import { useLanguage } from '../../context/LanguageContext.jsx';
import { useOrder } from '../../context/OrderContext.jsx';
import { NAME_LIMIT, customerName, customerPhone } from '../../data/customer.js';

// The customer's name and phone number, which go on the quotation. Typed once, they are kept with
// the cart and shown filled in everywhere.
export default function CustomerFields({ id }) {
  const { t } = useLanguage();
  const { customer, customerErrors, updateCustomer } = useOrder();

  const field = (key, label, error, wrong, props) => (
    <div>
      <label htmlFor={`${id}-${key}`}>{t(label)}<i aria-hidden="true"> *</i></label>
      <input
        id={`${id}-${key}`}
        data-customer={key}
        value={customer[key]}
        aria-required="true"
        aria-invalid={wrong}
        aria-describedby={wrong ? `${id}-${key}-error` : undefined}
        onChange={(event) => updateCustomer({ [key]: event.target.value })}
        {...props}
      />
      {wrong && <p id={`${id}-${key}-error`} role="alert">{t(error)}</p>}
    </div>
  );

  return (
    <div className="who">
      {field('name', 'Your Name', 'Enter your name.', customerErrors && !customerName(customer.name), { type: 'text', autoComplete: 'name', maxLength: NAME_LIMIT })}
      {field('phone', 'Your Phone Number', 'Enter a 10-digit mobile number.', customerErrors && !customerPhone(customer.phone), { type: 'tel', autoComplete: 'tel', maxLength: 20 })}
    </div>
  );
}
