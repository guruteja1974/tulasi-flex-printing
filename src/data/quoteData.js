import { serviceByKey } from './services.js';

// PLACEHOLDER RATES for the design preview only. The shop sets the real prices.
// Keyed by service. Without `preview` and `cartImage`, the service's own picture is shown. Services without a sample rate are priced "On request".
// `rated` lists the sub-services (by position) that the sample rates fit, when not all of them.
// sizes: [label, area multiplier]; materials: [label, rate]; finishes: [label, extra per piece]
const onRequest = (image) => ({
  rated: [],
  sizes: [['To be discussed', 0]],
  materials: [['To be discussed', 0]],
  finishes: [['To be discussed', 0]],
  preview: image,
  cartImage: image,
});

export const quoteOptions = {
  flex: {
    sizes: [['6 ft × 3 ft', 18], ['8 ft × 4 ft', 32], ['10 ft × 5 ft', 50], ['12 ft × 6 ft', 72], ['20 ft × 10 ft', 200]],
    materials: [['Flex (440 GSM)', 50], ['Star Flex', 60], ['Backlit Flex', 75], ['Mesh', 65], ['Fabric', 80]],
    finishes: [['Eyelets (Holes)', 0], ['Pipe Pocket', 100], ['No Finishing', 0], ['Wooden Frame', 400]],
    preview: 'quote-preview',
    cartImage: 'cart-flex',
  },
  digital: {
    rated: [1, 2, 3, 4],
    sizes: [['A4', 1], ['A3', 1], ['12 × 18 in', 1]],
    materials: [['130 GSM Art Paper', 8], ['170 GSM Art Paper', 12], ['300 GSM Card', 20]],
    finishes: [['None', 0], ['Lamination', 5]],
    preview: 'svc-digital',
    cartImage: 'svc-digital',
  },
  signs: {
    sizes: [['4 ft × 2 ft', 8], ['6 ft × 3 ft', 18], ['8 ft × 4 ft', 32]],
    materials: [['ACP Board', 180], ['Acrylic Letters', 350], ['LED Box', 450]],
    finishes: [['Wall Fixing', 500], ['None', 0]],
    preview: 'svc-sign',
    cartImage: 'svc-sign',
  },
  wedding: {
    rated: [0],
    sizes: [['A5', 1], ['A6', 1], ['Square 6 × 6 in', 1]],
    materials: [['Premium Card (300 GSM)', 40], ['Textured Card', 50], ['Laser Cut Card', 80]],
    finishes: [['Matte', 0], ['Gold Foil', 15]],
    preview: 'svc-wedding',
    cartImage: 'cart-wedding',
  },
  vinyl: {
    rated: [0, 1, 2, 3, 4, 5],
    sizes: [['1 sq ft', 1]],
    materials: [['Vinyl', 35]],
    finishes: [['None', 0]],
    preview: 'pf-stickers',
    cartImage: 'pf-stickers',
  },
  display: {
    rated: [0, 1],
    sizes: [['Standee 6 ft × 2.5 ft', 15]],
    materials: [['Vinyl', 35], ['Sun Board', 60]],
    finishes: [['None', 0], ['Standee Stand', 900]],
    preview: 'pf-standees',
    cartImage: 'pf-standees',
  },
  vehicle: onRequest('pf-vehicle'),
  boards: onRequest(),
  design: onRequest(),
  gifts: onRequest(),
  fabrication: onRequest(),
};

export const GST_RATE = 0.18;

export function defaultSelection(service, item = 0) {
  return {
    service,
    item,
    size: 0,
    // Star Flex and Backlit Flex are also materials.
    material: service === 'flex' && (item === 1 || item === 2) ? item : 0,
    finish: 0,
    quantity: service === 'wedding' && item === 0 ? 100 : 1,
  };
}

// The sub-service name. Orders saved before sub-services existed have no `item`.
export const itemName = ({ service, item = 0 }) => serviceByKey[service].items[item];

export const hasRate = ({ service, item = 0 }) => {
  const { rated } = quoteOptions[service];
  return !rated || rated.includes(item);
};

export function itemPrice(selection) {
  if (!hasRate(selection)) return 0;
  const { service, size, material, finish, quantity } = selection;
  const { sizes, materials, finishes } = quoteOptions[service];
  return quantity * (sizes[size][1] * materials[material][1] + finishes[finish][1]);
}

export const cartTotal = (cart) => cart.reduce((total, item) => total + itemPrice(item), 0);

export const formatRupees = (amount) => `₹${Math.round(amount).toLocaleString('en-IN')}`;

export const priceLabel = (item) =>
  hasRate(item) ? formatRupees(itemPrice(item)) : 'On request';

export const parseQuantity = (text) => Math.max(1, parseInt(text, 10) || 1);

export function isValidItem(item) {
  const options = Object.hasOwn(quoteOptions, item?.service) && quoteOptions[item.service];
  return Boolean(
    options &&
      serviceByKey[item.service].items[item.item ?? 0] &&
      options.sizes[item.size] &&
      options.materials[item.material] &&
      options.finishes[item.finish] &&
      Number.isInteger(item.quantity) &&
      item.quantity >= 1,
  );
}

export function orderText(cart) {
  const lines = cart.map((item, index) => {
    const { sizes, materials, finishes } = quoteOptions[item.service];
    const details = hasRate(item)
      ? [sizes[item.size][0], materials[item.material][0], finishes[item.finish][0]]
      : ['price on request'];
    return `${index + 1}. ${serviceByKey[item.service].title} - ${itemName(item)}: ${details.join(', ')}, qty ${item.quantity}`;
  });
  return [
    'Order request for Tulasi Flex Printing & Arts',
    ...lines,
    `Sample total with GST: ${formatRupees(cartTotal(cart) * (1 + GST_RATE))}`,
  ].join('\n');
}
