import { createContext, useContext, useEffect, useState } from 'react';
import { defaultSelection, isValidItem, toCartItem } from '../data/quoteData.js';

const STORAGE_KEY = 'tulasi-order';

// The approved design opens with these two sample items in the cart.
const initialOrder = {
  cart: [
    { service: 'flex', item: 0, size: 2, material: 0, finish: 0, quantity: 1 },
    { service: 'wedding', item: 0, size: 0, material: 0, finish: 0, quantity: 100 },
  ],
  selection: { service: 'flex', item: 0, size: 2, material: 0, finish: 0, quantity: 1 },
  step: 1,
};

function loadOrder() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved?.cart)) {
      return {
        cart: saved.cart.filter(isValidItem),
        selection: isValidItem(saved.selection) ? saved.selection : initialOrder.selection,
        step: [1, 2, 3].includes(saved.step) ? saved.step : 1,
      };
    }
  } catch {
    // Storage is unavailable or unreadable: start with the sample order.
  }
  return initialOrder;
}

const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [order, setOrder] = useState(loadOrder);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
    } catch {
      // The order still works for this visit when storage is unavailable.
    }
  }, [order]);

  const value = {
    ...order,
    selectService: (service, item) =>
      setOrder((current) => ({ ...current, selection: defaultSelection(service, item) })),
    updateSelection: (changes) =>
      setOrder((current) => ({ ...current, selection: { ...current.selection, ...changes } })),
    addItem: (item) =>
      setOrder((current) => ({ ...current, cart: [...current.cart, toCartItem(item)], step: 1 })),
    addToCart: () =>
      setOrder((current) => ({ ...current, cart: [...current.cart, toCartItem(current.selection)], step: 1 })),
    setItemQuantity: (index, quantity) =>
      setOrder((current) => ({
        ...current,
        cart: current.cart.map((item, i) => (i === index ? { ...item, quantity } : item)),
      })),
    removeItem: (index) =>
      setOrder((current) => ({ ...current, cart: current.cart.filter((_, i) => i !== index) })),
    clearCart: () => setOrder((current) => ({ ...current, cart: [] })),
    setStep: (step) => setOrder((current) => ({ ...current, step })),
  };

  return <OrderContext value={value}>{children}</OrderContext>;
}

export const useOrder = () => useContext(OrderContext);
