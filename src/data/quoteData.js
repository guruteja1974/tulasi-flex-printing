import { CAR_POSTER_RATE, CHARGE_GST, GST_PERCENT, SIZE_RATES, printRate } from './rates.js';
import { serviceByKey } from './services.js';

// The choices in the quote forms. The prices themselves are in rates.js.
// Keyed by service. Without `preview` and `cartImage`, the service's own picture is shown.
// sizes: [label, [width, height] in feet, or the price of one print]
// materials: [label, its name in rates.js]; finishes: [label, extra per piece]
// An option whose second value is null has no rate, so the price becomes "To be discussed".
// `customUnit` is the unit first offered for a custom size (feet if not given).
// Saved carts refer to options by position: add new options at the end of a list.
// `defaults` holds the options first chosen for a sub-service, when they are not the first ones.
const ask = (...labels) => labels.map((label) => [label, null]);
const feet = (...labels) => labels.map((label) => [label, label.match(/[\d.]+(?= ft)/g).map(Number)]);
const CUSTOM_SIZE = 'Custom Size';
const TO_DISCUSS = 'To be discussed';

const onRequest = ({ sizes, materials, finishes, image, customUnit }) => ({
  customUnit,
  sizes: ask(TO_DISCUSS, ...sizes, CUSTOM_SIZE),
  materials: ask(TO_DISCUSS, ...materials),
  finishes: ask(TO_DISCUSS, ...finishes),
  preview: image,
  cartImage: image,
});

const flexSizes = ['6 ft × 3 ft', '8 ft × 4 ft', '10 ft × 5 ft', '12 ft × 6 ft', '20 ft × 10 ft', '3 ft × 2 ft'];
// The other sizes that have a price of their own.
const moreFlexSizes = Object.keys(SIZE_RATES)
  .map((size) => size.split('x').map(Number))
  .filter(([a, b]) => ![`${a} ft × ${b} ft`, `${b} ft × ${a} ft`].some((label) => flexSizes.includes(label)))
  .map(([a, b]) => `${a} ft × ${b} ft`);

export const quoteOptions = {
  flex: {
    sizes: [...feet(...flexSizes), ...ask(CUSTOM_SIZE), ...feet(...moreFlexSizes)],
    materials: [['Flex (440 GSM)', 'flex'], ['Star Flex', 'star'], ['Backlit Flex', 'backlit'], ...ask('Mesh', 'Fabric')],
    finishes: [['Eyelets (Holes)', 0], ...ask('Pipe Pocket'), ['No Finishing', 0], ...ask('Wooden Frame', 'Rope Edging', 'Metal Frame Fitting')],
    preview: 'quote-flex',
    cartImage: 'quote-flex',
  },
  digital: {
    customUnit: 'in',
    sizes: ask('A4', 'A3', '12 × 18 in', '3.5 × 2 in (Card)', 'A5', 'A6', CUSTOM_SIZE),
    materials: ask('130 GSM Art Paper', '170 GSM Art Paper', '300 GSM Card', 'Bill Book Paper', 'PVC Card', 'Kraft Paper'),
    finishes: [['None', 0], ...ask('Lamination', 'Folding', 'Binding & Numbering', 'Round Corners')],
    defaults: { 0: { size: 3, material: 2 }, 5: { size: 4, material: 3, finish: 3 }, 6: { size: 3, material: 4 }, 8: { size: 6, material: 5 } },
    preview: 'quote-digital',
    cartImage: 'quote-digital',
  },
  signs: {
    sizes: [...feet('4 ft × 2 ft', '6 ft × 3 ft', '8 ft × 4 ft', '3 ft × 2 ft', '10 ft × 4 ft', '12 ft × 4 ft'), ...ask(CUSTOM_SIZE)],
    materials: [...ask('ACP Board', 'Acrylic Letters', 'LED Box', 'Glow Sign Flex Face', 'Steel Letters'), ['Backlit Board', 'backlitBoard']],
    finishes: [...ask('Wall Fixing'), ['None', 0], ...ask('Pole / Stand Mounting', 'Roof Frame Mounting')],
    defaults: { 1: { material: 2 }, 2: { material: 5, finish: 1 }, 3: { material: 1 }, 4: { size: 3 } },
    preview: 'quote-signs',
    cartImage: 'quote-signs',
  },
  wedding: {
    customUnit: 'in',
    sizes: [...ask('A5', 'A6', 'Square 6 × 6 in'), ...feet('3 ft × 2 ft', '6 ft × 4 ft', '10 ft × 8 ft', '20 ft × 10 ft'), ...ask(CUSTOM_SIZE)],
    materials: [...ask('Premium Card (300 GSM)', 'Textured Card', 'Laser Cut Card'), ['Star Flex', 'star'], ...ask('Fabric', 'Sun Board')],
    finishes: [...ask('Matte', 'Gold Foil'), ['Eyelets (Holes)', 0], ...ask('Metal Frame Fitting'), ['None', 0]],
    defaults: {
      1: { size: 3, material: 5, finish: 4 },
      2: { size: 6, material: 3, finish: 3 },
      3: { size: 4, material: 3, finish: 2 },
      4: { size: 4, material: 3, finish: 2 },
      5: { size: 5, material: 3, finish: 3 },
      6: { size: 3, material: 5, finish: 4 },
    },
    preview: 'quote-wedding',
    cartImage: 'quote-wedding',
  },
  vinyl: {
    sizes: [['1 sq ft', [1, 1]], ...feet('2 ft × 1 ft', '3 ft × 2 ft', '4 ft × 3 ft', '8 ft × 4 ft', '10 ft × 8 ft'), ...ask('3 × 3 in', CUSTOM_SIZE)],
    materials: [['Vinyl', 'vinyl'], ...ask('Transparent Vinyl', 'Frosted Film', 'Reflective Vinyl', 'Wallpaper Media'), ['One-way Vision Film', 'oneWayVision']],
    finishes: [['None', 0], ...ask('Gloss Lamination', 'Matte Lamination', 'Die Cutting')],
    defaults: { 1: { material: 1 }, 5: { material: 2 }, 6: { size: 5, material: 4 } },
    preview: 'srv-vinyl',
    cartImage: 'srv-vinyl',
  },
  display: {
    sizes: [...feet('Standee 6 ft × 2.5 ft', '5 ft × 2 ft', '6 ft × 3 ft', '3 ft × 2 ft', '8 ft × 4 ft', '10 ft × 8 ft'), ...ask(CUSTOM_SIZE)],
    materials: [['Vinyl', 'vinyl'], ...ask('Sun Board'), ['Star Flex', 'star'], ...ask('Fabric', 'Foam Board')],
    finishes: [['None', 0], ...ask('Standee Stand', 'Lamination', 'Metal Frame Fitting')],
    defaults: { 3: { size: 5 }, 4: { size: 3, material: 1 }, 5: { size: 3, material: 3 } },
    preview: 'quote-display',
    cartImage: 'quote-display',
  },
  vehicle: {
    sizes: [...ask(TO_DISCUSS, 'Full Body', 'Half Body', 'Doors Only', 'Back Glass / Panel', 'Bonnet', CUSTOM_SIZE), ['Car Poster (one print)', CAR_POSTER_RATE]],
    materials: [...ask(TO_DISCUSS), ['Vinyl', 'vinyl'], ...ask('Reflective Vinyl'), ['One-way Vision Film', 'oneWayVision'], ...ask('Cast Vinyl')],
    finishes: [...ask(TO_DISCUSS, 'Gloss Lamination', 'Matte Lamination', 'Cut Letters Only'), ['None', 0]],
    defaults: { 0: { finish: 4 }, 1: { finish: 4 }, 2: { finish: 4 }, 3: { finish: 4 } },
    preview: 'pf-vehicle',
    cartImage: 'pf-vehicle',
  },
  boards: onRequest({
    sizes: ['A3', '2 ft × 1 ft', '3 ft × 2 ft', '4 ft × 3 ft', '6 ft × 4 ft', '8 ft × 4 ft'],
    materials: ['3 mm Board', '5 mm Board', '8 mm Board', '12 mm Board'],
    finishes: ['Gloss Lamination', 'Matte Lamination', 'Shape Cutting', 'Holes & Screws', 'Double-sided Tape', 'Stand at Back'],
  }),
  design: onRequest({
    customUnit: 'in',
    sizes: ['Visiting Card', 'A4 / A5', 'Square Post (1080 × 1080)', 'Story (1080 × 1920)', 'Banner / Hoarding', 'Logo'],
    materials: ['Print-ready PDF', 'JPG / PNG Image', 'Editable CDR / AI File'],
    finishes: ['English', 'Telugu', 'English & Telugu'],
  }),
  gifts: onRequest({
    customUnit: 'in',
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

// Nothing while GST is switched off in rates.js.
export const GST_RATE = CHARGE_GST ? GST_PERCENT / 100 : 0;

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

// Custom sizes: `width` and `height` as typed, in `unit`. A side may be up to 100 feet.
export const SIZE_LIMITS = { ft: { min: 0.1, max: 100 }, in: { min: 1, max: 1200 } };

export const isCustomSize = ({ service, size }) => quoteOptions[service].sizes[size][0] === CUSTOM_SIZE;

export const customUnit = ({ service, unit }) =>
  Object.hasOwn(SIZE_LIMITS, unit ?? '') ? unit : quoteOptions[service].customUnit ?? 'ft';

// The side as a number with at most two decimals, or null when it is not a sensible size.
export function parseSide(text, unit) {
  const typed = String(text ?? '').trim();
  if (!/^(\d+\.?\d*|\.\d+)$/.test(typed)) return null;
  const side = Math.round(Number(typed) * 100) / 100;
  const { min, max } = SIZE_LIMITS[unit];
  return side >= min && side <= max ? side : null;
}

const customSides = (selection) => {
  const unit = customUnit(selection);
  const sides = [parseSide(selection.width, unit), parseSide(selection.height, unit)];
  return sides.includes(null) ? null : sides;
};

// Square feet of a custom size, or null while its sides are missing or wrong.
export function customArea(selection) {
  const sides = customSides(selection);
  if (!sides) return null;
  const perFoot = customUnit(selection) === 'in' ? 12 : 1;
  return (sides[0] / perFoot) * (sides[1] / perFoot);
}

export const isSizeMissing = (selection) => isCustomSize(selection) && !customSides(selection);

// The sizes in the order they are offered: [position, label], with Custom Size last.
export function sizeChoices(service) {
  const choices = quoteOptions[service].sizes.map(([label], index) => [index, label]);
  return [...choices.filter(([, label]) => label !== CUSTOM_SIZE), ...choices.filter(([, label]) => label === CUSTOM_SIZE)];
}

// Everything except the size has a rate, so a custom size can have a price.
export function isPricedByArea({ service, material, finish }) {
  const { materials, finishes } = quoteOptions[service];
  return materials[material][1] !== null && finishes[finish][1] !== null;
}

// The price of one piece in whole rupees, or null when the shop has to quote it.
export function piecePrice(selection) {
  const { service, size, material, finish } = selection;
  const { sizes, materials, finishes } = quoteOptions[service];
  const extra = finishes[finish][1];
  if (extra === null) return null;
  let price;
  if (typeof sizes[size][1] === 'number') [, price] = sizes[size];
  else {
    const perFoot = customUnit(selection) === 'in' ? 12 : 1;
    const sides = isCustomSize(selection) ? customSides(selection)?.map((side) => side / perFoot) : sizes[size][1];
    price = sides && materials[material][1] ? printRate(materials[material][1], ...sides) : null;
  }
  // Never free.
  return price === null ? null : Math.max(1, Math.round(price + extra));
}

// The size in words, e.g. "6.5 ft × 3 ft (Custom Size)". `t` translates it.
export function sizeText(selection, t = (text) => text) {
  const label = t(quoteOptions[selection.service].sizes[selection.size][0]);
  const sides = isCustomSize(selection) && customSides(selection);
  return sides ? `${sides.map((side) => `${side} ${customUnit(selection)}`).join(' × ')} (${label})` : label;
}

// The selection as it is kept in the cart: a custom size is stored only when it is used.
export function toCartItem({ width, height, unit, ...item }) {
  if (!isCustomSize(item)) return item;
  const chosen = customUnit({ ...item, unit });
  return { ...item, width: parseSide(width, chosen), height: parseSide(height, chosen), unit: chosen };
}

export const hasRate = (selection) => piecePrice(selection) !== null;

export const itemPrice = (selection) => (piecePrice(selection) ?? 0) * selection.quantity;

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
