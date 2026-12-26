import { serviceByKey } from './services.js';

// PLACEHOLDER RATES for the design preview only. The shop sets the real prices.
// Keyed by service. Without `preview` and `cartImage`, the service's own picture is shown.
// `rated` lists the sub-services (by position) that the sample rates fit, when not all of them.
// sizes: [label, area multiplier]; materials: [label, rate]; finishes: [label, extra per piece]
// An option whose number is null has no sample rate, so the price becomes "On request".
// Saved carts refer to options by position: add new options at the end of a list.
// `defaults` holds the options first chosen for a sub-service, when they are not the first ones.
const ask = (...labels) => labels.map((label) => [label, null]);
const CUSTOM_SIZE = 'Custom Size';
const TO_DISCUSS = 'To be discussed';

const onRequest = ({ sizes, materials, finishes, image }) => ({
  rated: [],
  sizes: ask(TO_DISCUSS, ...sizes, CUSTOM_SIZE),
  materials: ask(TO_DISCUSS, ...materials),
  finishes: ask(TO_DISCUSS, ...finishes),
  preview: image,
  cartImage: image,
});

export const quoteOptions = {
  flex: {
    sizes: [['6 ft × 3 ft', 18], ['8 ft × 4 ft', 32], ['10 ft × 5 ft', 50], ['12 ft × 6 ft', 72], ['20 ft × 10 ft', 200], ['3 ft × 2 ft', 6], ...ask(CUSTOM_SIZE)],
    materials: [['Flex (440 GSM)', 50], ['Star Flex', 60], ['Backlit Flex', 75], ['Mesh', 65], ['Fabric', 80]],
    finishes: [['Eyelets (Holes)', 0], ['Pipe Pocket', 100], ['No Finishing', 0], ['Wooden Frame', 400], ...ask('Rope Edging', 'Metal Frame Fitting')],
    preview: 'quote-preview',
    cartImage: 'cart-flex',
  },
  digital: {
    rated: [1, 2, 3, 4],
    sizes: [['A4', 1], ['A3', 1], ['12 × 18 in', 1], ...ask('3.5 × 2 in (Card)', 'A5', 'A6', CUSTOM_SIZE)],
    materials: [['130 GSM Art Paper', 8], ['170 GSM Art Paper', 12], ['300 GSM Card', 20], ...ask('Bill Book Paper', 'PVC Card', 'Kraft Paper')],
    finishes: [['None', 0], ['Lamination', 5], ...ask('Folding', 'Binding & Numbering', 'Round Corners')],
    defaults: { 0: { size: 3, material: 2 }, 5: { size: 4, material: 3, finish: 3 }, 6: { size: 3, material: 4 }, 8: { size: 6, material: 5 } },
    preview: 'svc-digital',
    cartImage: 'svc-digital',
  },
  signs: {
    sizes: [['4 ft × 2 ft', 8], ['6 ft × 3 ft', 18], ['8 ft × 4 ft', 32], ['3 ft × 2 ft', 6], ['10 ft × 4 ft', 40], ['12 ft × 4 ft', 48], ...ask(CUSTOM_SIZE)],
    materials: [['ACP Board', 180], ['Acrylic Letters', 350], ['LED Box', 450], ...ask('Glow Sign Flex Face', 'Steel Letters')],
    finishes: [['Wall Fixing', 500], ['None', 0], ...ask('Pole / Stand Mounting', 'Roof Frame Mounting')],
    defaults: { 1: { material: 2 }, 2: { material: 3 }, 3: { material: 1 }, 4: { size: 3 } },
    preview: 'svc-sign',
    cartImage: 'svc-sign',
  },
  wedding: {
    rated: [0],
    sizes: [['A5', 1], ['A6', 1], ['Square 6 × 6 in', 1], ...ask('3 ft × 2 ft', '6 ft × 4 ft', '10 ft × 8 ft', '20 ft × 10 ft', CUSTOM_SIZE)],
    materials: [['Premium Card (300 GSM)', 40], ['Textured Card', 50], ['Laser Cut Card', 80], ...ask('Star Flex', 'Fabric', 'Sun Board')],
    finishes: [['Matte', 0], ['Gold Foil', 15], ...ask('Eyelets (Holes)', 'Metal Frame Fitting', 'None')],
    defaults: {
      1: { size: 3, material: 5, finish: 4 },
      2: { size: 6, material: 3, finish: 3 },
      3: { size: 4, material: 3, finish: 2 },
      4: { size: 4, material: 3, finish: 2 },
      5: { size: 5, material: 3, finish: 3 },
      6: { size: 3, material: 5, finish: 4 },
    },
    preview: 'svc-wedding',
    cartImage: 'cart-wedding',
  },
  vinyl: {
    rated: [0, 1, 2, 3, 4, 5],
    sizes: [['1 sq ft', 1], ['2 ft × 1 ft', 2], ['3 ft × 2 ft', 6], ['4 ft × 3 ft', 12], ['8 ft × 4 ft', 32], ['10 ft × 8 ft', 80], ...ask('3 × 3 in', CUSTOM_SIZE)],
    materials: [['Vinyl', 35], ...ask('Transparent Vinyl', 'Frosted Film', 'Reflective Vinyl', 'Wallpaper Media')],
    finishes: [['None', 0], ...ask('Gloss Lamination', 'Matte Lamination', 'Die Cutting')],
    defaults: { 1: { material: 1 }, 5: { material: 2 }, 6: { size: 5, material: 4 } },
    preview: 'pf-stickers',
    cartImage: 'pf-stickers',
  },
  display: {
    rated: [0, 1],
    sizes: [['Standee 6 ft × 2.5 ft', 15], ['5 ft × 2 ft', 10], ['6 ft × 3 ft', 18], ['3 ft × 2 ft', 6], ['8 ft × 4 ft', 32], ...ask('10 ft × 8 ft', CUSTOM_SIZE)],
    materials: [['Vinyl', 35], ['Sun Board', 60], ...ask('Star Flex', 'Fabric', 'Foam Board')],
    finishes: [['None', 0], ['Standee Stand', 900], ...ask('Lamination', 'Metal Frame Fitting')],
    defaults: { 3: { size: 5 }, 4: { size: 3, material: 1 }, 5: { size: 3, material: 3 } },
    preview: 'pf-standees',
    cartImage: 'pf-standees',
  },
  vehicle: onRequest({
    sizes: ['Full Body', 'Half Body', 'Doors Only', 'Back Glass / Panel', 'Bonnet'],
    materials: ['Vinyl', 'Reflective Vinyl', 'One-way Vision Film', 'Cast Vinyl'],
    finishes: ['Gloss Lamination', 'Matte Lamination', 'Cut Letters Only'],
    image: 'pf-vehicle',
  }),
  boards: onRequest({
    sizes: ['A3', '2 ft × 1 ft', '3 ft × 2 ft', '4 ft × 3 ft', '6 ft × 4 ft', '8 ft × 4 ft'],
    materials: ['3 mm Board', '5 mm Board', '8 mm Board', '12 mm Board'],
    finishes: ['Gloss Lamination', 'Matte Lamination', 'Shape Cutting', 'Holes & Screws', 'Double-sided Tape', 'Stand at Back'],
  }),
  design: onRequest({
    sizes: ['Visiting Card', 'A4 / A5', 'Square Post (1080 × 1080)', 'Story (1080 × 1920)', 'Banner / Hoarding', 'Logo'],
    materials: ['Print-ready PDF', 'JPG / PNG Image', 'Editable CDR / AI File'],
    finishes: ['English', 'Telugu', 'English & Telugu'],
  }),
  gifts: onRequest({
    sizes: ['T-shirt S / M', 'T-shirt L / XL / XXL', 'Mug 11 oz', 'Frame 8 × 12 in', 'Frame 12 × 18 in', 'Album 12 × 18 in'],
    materials: ['Cotton', 'Polyester', 'Ceramic', 'Wooden Frame', 'Jute / Canvas', 'Photo Paper'],
    finishes: ['Heat Transfer Print', 'Screen Print', 'Embroidery', 'Gift Packing'],
  }),
  fabrication: onRequest({
    sizes: ['4 ft × 2 ft', '6 ft × 3 ft', '8 ft × 4 ft', '10 ft × 5 ft', '12 ft × 6 ft', '20 ft × 10 ft'],
    materials: ['Iron (MS) Pipe', 'Stainless Steel', 'Aluminium', 'Acrylic Sheet', 'ACP Sheet', 'MDF / Wood'],
    finishes: ['Primer & Paint', 'Powder Coating', 'LED Fitting', 'Fixing at Site'],
  }),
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
    ...quoteOptions[service].defaults?.[item],
    quantity: service === 'wedding' && item === 0 ? 100 : 1,
  };
}

// The sub-service name. Orders saved before sub-services existed have no `item`.
export const itemName = ({ service, item = 0 }) => serviceByKey[service].items[item];

export const hasRate = ({ service, item = 0, size, material, finish }) => {
  const { rated, sizes, materials, finishes } = quoteOptions[service];
  return (
    (!rated || rated.includes(item)) &&
    sizes[size][1] !== null &&
    materials[material][1] !== null &&
    finishes[finish][1] !== null
  );
};

export function itemPrice(selection) {
  if (!hasRate(selection)) return 0;
  const { service, size, material, finish, quantity } = selection;
  const { sizes, materials, finishes } = quoteOptions[service];
  return quantity * (sizes[size][1] * materials[material][1] + finishes[finish][1]);
}

export const cartTotal = (cart) => cart.reduce((total, item) => total + itemPrice(item), 0);

export const formatRupees = (amount) => `₹${Math.round(amount).toLocaleString('en-IN')}`;

// The price, or undefined when the shop has to quote it.
export const priceOf = (item) => (hasRate(item) ? formatRupees(itemPrice(item)) : undefined);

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

// Messages to the shop are always in English.
export function itemText(item) {
  const { sizes, materials, finishes } = quoteOptions[item.service];
  return [
    `${serviceByKey[item.service].title} - ${itemName(item)}`,
    `Size: ${sizes[item.size][0]}`,
    `Material: ${materials[item.material][0]}`,
    `Finishing: ${finishes[item.finish][0]}`,
    `Qty: ${item.quantity}`,
    `Sample price: ${priceOf(item) ?? 'on request'}`,
  ].join(', ');
}

export function orderText(cart) {
  return [
    'Order request for Tulasi Flex Printing & Arts',
    ...cart.map((item, index) => `${index + 1}. ${itemText(item)}`),
    `Sample total with GST: ${formatRupees(cartTotal(cart) * (1 + GST_RATE))}`,
  ].join('\n');
}
