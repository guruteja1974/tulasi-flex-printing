import { useLanguage } from '../../context/LanguageContext.jsx';
import { useOrder } from '../../context/OrderContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { customerName, isCustomerComplete } from '../../data/customer.js';

// Gives a function that says whether the customer's name and phone number are filled in. When they
// are not, it points them out and goes to the first one that is missing.
export function useCustomerCheck() {
  const { t } = useLanguage();
  const { customer, showCustomerErrors } = useOrder();
  const showToast = useToast();
  return () => {
    if (isCustomerComplete(customer)) return true;
    showCustomerErrors();
    showToast(t('Enter your name and phone number'));
    const key = customerName(customer.name) ? 'phone' : 'name';
    // The Get Quote page keeps its first step in the page, hidden.
    [...document.querySelectorAll(`[data-customer=${key}]`)].find((input) => input.offsetParent)?.focus();
    return false;
  };
}
