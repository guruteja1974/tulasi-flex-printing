import { orderText } from '../../data/quoteData.js';

// Whether the order could be copied: some browsers and pages do not allow it.
export async function copyOrder(cart) {
  try {
    await navigator.clipboard.writeText(orderText(cart));
    return true;
  } catch {
    return false;
  }
}
