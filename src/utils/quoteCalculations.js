export const quoteUnitsToFeet = Object.freeze({
  ft: 1,
  in: 1 / 12,
  cm: 1 / 30.48,
  mm: 1 / 304.8,
});

export function calculateQuoteLinePrice(item, servicePricing) {
  if (
    !servicePricing
    || !Number.isFinite(servicePricing.unitRate)
    || servicePricing.unitRate <= 0
  ) {
    return null;
  }

  const materialMultiplier = servicePricing.materialMultipliers?.[item.material];
  const finishingCharge = item.finishing === 'None'
    ? 0
    : servicePricing.finishingCharges?.[item.finishing];
  if (
    !Number.isFinite(item.width)
    || item.width <= 0
    || !Number.isFinite(item.height)
    || item.height <= 0
    || !Number.isFinite(materialMultiplier)
    || materialMultiplier <= 0
    || !Number.isFinite(finishingCharge)
    || finishingCharge < 0
    || !Number.isInteger(item.quantity)
    || item.quantity <= 0
    || !['piece', 'square-foot'].includes(servicePricing.basis)
    || !Object.hasOwn(quoteUnitsToFeet, item.unit)
  ) {
    return null;
  }

  const sizeInSquareFeet = (
    item.width
    * quoteUnitsToFeet[item.unit]
    * item.height
    * quoteUnitsToFeet[item.unit]
  );
  const billableUnits = servicePricing.basis === 'piece' ? 1 : sizeInSquareFeet;
  return Math.round(
    (billableUnits * servicePricing.unitRate * materialMultiplier + finishingCharge)
    * item.quantity
    * 100,
  ) / 100;
}

export function calculateQuoteTotals(items, pricing) {
  if (!Array.isArray(items) || !pricing) {
    return {
      subtotal: null,
      tax: null,
      total: null,
      configured: false,
      ratesConfigured: false,
      taxConfigured: false,
    };
  }

  if (items.length === 0) {
    const taxConfigured = Number.isFinite(pricing.taxRate) && pricing.taxRate >= 0;
    return {
      subtotal: 0,
      tax: taxConfigured ? 0 : null,
      total: taxConfigured ? 0 : null,
      configured: taxConfigured,
      ratesConfigured: true,
      taxConfigured,
    };
  }

  const linePrices = items.map((item) => (
    calculateQuoteLinePrice(item, pricing.services?.[item.serviceId])
  ));
  if (linePrices.some((price) => price === null)) {
    return {
      subtotal: null,
      tax: null,
      total: null,
      configured: false,
      ratesConfigured: false,
      taxConfigured: Number.isFinite(pricing.taxRate) && pricing.taxRate >= 0,
    };
  }

  const subtotal = linePrices.reduce((sum, price) => sum + price, 0);
  if (!Number.isFinite(pricing.taxRate) || pricing.taxRate < 0) {
    return {
      subtotal,
      tax: null,
      total: null,
      configured: false,
      ratesConfigured: true,
      taxConfigured: false,
    };
  }

  const tax = Math.round(subtotal * pricing.taxRate * 100) / 100;
  return {
    subtotal,
    tax,
    total: subtotal + tax,
    configured: true,
    ratesConfigured: true,
    taxConfigured: true,
  };
}
