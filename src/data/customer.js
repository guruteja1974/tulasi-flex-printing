export const NAME_LIMIT = 60;

export const customerName = (text) => String(text ?? '').replace(/\s+/g, ' ').trim();

// An Indian mobile number as "+91 98765 43210", or null when it is not one.
export function customerPhone(text) {
  const typed = String(text ?? '').trim();
  if (!/^[+\d\s().-]*$/.test(typed)) return null;
  const digits = typed.replace(/\D/g, '').replace(/^(?:91|0)(?=\d{10}$)/, '');
  return /^[6-9]\d{9}$/.test(digits) ? `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` : null;
}

export const isCustomerComplete = ({ name, phone }) => Boolean(customerName(name) && customerPhone(phone));
