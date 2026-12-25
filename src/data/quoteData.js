// PLACEHOLDER RATES for the design preview only. The shop sets the real prices.
// sizes: [label, area multiplier]; materials: [label, rate]; finishes: [label, extra per piece]
export const quoteOptions = {
  flex: {
    title: 'Flex Printing',
    sizes: [['6 ft × 3 ft', 18], ['8 ft × 4 ft', 32], ['10 ft × 5 ft', 50], ['12 ft × 6 ft', 72], ['20 ft × 10 ft', 200]],
    materials: [['Flex (440 GSM)', 50], ['Star Flex', 60], ['Backlit Flex', 75]],
    finishes: [['Eyelets (Holes)', 0], ['Pipe Pocket', 100], ['No Finishing', 0]],
    preview: 'quote-preview',
    cartImage: 'cart-flex',
  },
  digital: {
    title: 'Digital Printing',
    sizes: [['A4', 1], ['A3', 1], ['12 × 18 in', 1]],
    materials: [['130 GSM Art Paper', 8], ['170 GSM Art Paper', 12], ['300 GSM Card', 20]],
    finishes: [['None', 0], ['Lamination', 5]],
    preview: 'svc-digital',
    cartImage: 'svc-digital',
  },
  banners: {
    title: 'Banners & Hoardings',
    sizes: [['6 ft × 3 ft', 18], ['8 ft × 4 ft', 32], ['10 ft × 5 ft', 50], ['12 ft × 6 ft', 72]],
    materials: [['Flex (Frontlit)', 50], ['Vinyl', 70], ['Mesh', 65], ['Fabric', 80], ['Sun Board', 90]],
    finishes: [['Eyelets (Holes)', 0], ['Wooden Frame', 400], ['No Finishing', 0]],
    preview: 'quote-preview',
    cartImage: 'cart-flex',
  },
  signs: {
    title: 'Sign Boards',
    sizes: [['4 ft × 2 ft', 8], ['6 ft × 3 ft', 18], ['8 ft × 4 ft', 32]],
    materials: [['ACP Board', 180], ['Acrylic Letters', 350], ['LED Box', 450]],
    finishes: [['Wall Fixing', 500], ['None', 0]],
    preview: 'svc-sign',
    cartImage: 'svc-sign',
  },
  wedding: {
    title: 'Wedding Printing',
    sizes: [['A5', 1], ['A6', 1], ['Square 6 × 6 in', 1]],
    materials: [['Premium Card (300 GSM)', 40], ['Textured Card', 50], ['Laser Cut Card', 80]],
    finishes: [['Matte', 0], ['Gold Foil', 15]],
    preview: 'svc-wedding',
    cartImage: 'cart-wedding',
  },
  other: {
    title: 'Other Prints',
    sizes: [['Sticker 1 sq ft', 1], ['Standee 6 ft × 2.5 ft', 15], ['Backdrop 10 ft × 8 ft', 80]],
    materials: [['Vinyl', 35], ['Sun Board', 60]],
    finishes: [['None', 0], ['Standee Stand', 900]],
    preview: 'svc-rolls',
    cartImage: 'svc-rolls',
  },
};

export const GST_RATE = 0.18;

export function defaultSelection(service) {
  return { service, size: 0, material: 0, finish: 0, quantity: service === 'wedding' ? 100 : 1 };
}

export function itemPrice({ service, size, material, finish, quantity }) {
  const { sizes, materials, finishes } = quoteOptions[service];
  return quantity * (sizes[size][1] * materials[material][1] + finishes[finish][1]);
}

export const cartTotal = (cart) => cart.reduce((total, item) => total + itemPrice(item), 0);

export const formatRupees = (amount) => `₹${Math.round(amount).toLocaleString('en-IN')}`;

export const parseQuantity = (text) => Math.max(1, parseInt(text, 10) || 1);

export function isValidItem(item) {
  const options = Object.hasOwn(quoteOptions, item?.service) && quoteOptions[item.service];
  return Boolean(
    options &&
      options.sizes[item.size] &&
      options.materials[item.material] &&
      options.finishes[item.finish] &&
      Number.isInteger(item.quantity) &&
      item.quantity >= 1,
  );
}

export function orderText(cart) {
  const lines = cart.map((item, index) => {
    const { title, sizes, materials, finishes } = quoteOptions[item.service];
    return `${index + 1}. ${title}: ${sizes[item.size][0]}, ${materials[item.material][0]}, ${finishes[item.finish][0]}, qty ${item.quantity}`;
  });
  return [
    'Order request for Tulasi Flex Printing & Arts',
    ...lines,
    `Sample total with GST: ${formatRupees(cartTotal(cart) * (1 + GST_RATE))}`,
  ].join('\n');
}
