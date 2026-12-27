import { quoteMessage } from '../../data/quoteMessage.js';

// Whether the order could be copied: some browsers and pages do not allow it.
export async function copyOrder(cart, customer, t) {
  try {
    await navigator.clipboard.writeText(quoteMessage(cart, t, { customer, withGst: true }));
    return true;
  } catch {
    return false;
  }
}
