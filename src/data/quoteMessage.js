import { customerName, customerPhone } from './customer.js';
import { GST_RATE, cartTotal, formatRupees, hasRate, itemName, itemPrice, piecePrice, quoteOptions, sizeText } from './quoteData.js';
import { CHARGE_GST, GST_PERCENT } from './rates.js';
import { serviceDetails } from './serviceDetails.js';
import { serviceByKey } from './services.js';

export const NOTES_LIMIT = 300;
export const CONFIRM_NOTE = 'Please confirm the final quotation with the shop once.';

// One line, and without half an emoji, which cannot be put in a link.
const clean = (text) =>
  String(text ?? '')
    .replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const perPiece = (item, t) => t('{price} per piece', { price: formatRupees(piecePrice(item)) });

// Says whether a price has GST in it; nothing while GST is switched off.
const gstWords = (t, included) =>
  CHARGE_GST && (included ? t('including {percent}% GST', { percent: GST_PERCENT }) : t('before GST'));

function itemRows(item, t) {
  const { materials, finishes } = quoteOptions[item.service];
  return [
    ['🏷️', 'Service', t(serviceByKey[item.service].title)],
    ['📌', item.service === 'vinyl' ? 'Sticker Type' : 'Sub Service', t(itemName(item))],
    ['📐', 'Size (W × H)', sizeText(item, t)],
    ['🔢', 'Quantity', String(item.quantity)],
    ['📦', 'Material', t(materials[item.material][0])],
    ['✨', 'Finishing', t(finishes[item.finish][0])],
    ['📎', 'Design File', clean(item.fileName) || t('Not uploaded')],
    ['📝', 'Additional Notes', clean(item.notes) || t('No notes')],
  ].map(([emoji, label, value]) => [emoji, t(label), value]);
}

function totalParts(items, t, withGst) {
  const priced = items.filter(hasRate);
  if (!priced.length) return { amount: t('To be discussed'), details: '', extra: [] };
  return {
    amount: `${formatRupees(cartTotal(priced) * (withGst ? 1 + GST_RATE : 1))}/-`,
    details: [items.length === 1 && perPiece(items[0], t), gstWords(t, withGst)]
      .filter(Boolean)
      .join(', '),
    extra: [
      ...(priced.length < items.length ? [t('The price of the other items is to be discussed.')] : []),
      t(CONFIRM_NOTE),
    ],
  };
}

// The quotation in the language of the page, for both the message and the picture.
// `withGst` gives the total with GST, as the cart shows it.
// `customer` has the customer's name and phone as typed.
export function quoteParts(items, t, { customer, withGst = false }) {
  const several = items.length > 1;
  return {
    title: t('Quotation Request'),
    greeting: `${t('Hi Sir/Madam')} 👋,`,
    intro: t('I would like a quotation for the printing work below.'),
    customerTitle: t('Customer'),
    customer: [
      ['👤', t('Name'), clean(customerName(customer.name))],
      ['📞', t('Phone'), customerPhone(customer.phone) ?? ''],
    ],
    detailsTitle: t('Quotation Details'),
    items: items.map((item) => {
      const price = hasRate(item)
        ? `${formatRupees(itemPrice(item))}/- (${[perPiece(item, t), gstWords(t, false)].filter(Boolean).join(', ')})`
        : t('To be discussed');
      return {
        picture: serviceDetails[item.service].photos[item.item ?? 0],
        rows: [...itemRows(item, t), ...(several ? [['💵', t('Price'), price]] : [])],
      };
    }),
    itemTitle: (index) => (several ? `${t('Item')} ${index + 1}` : ''),
    totalLabel: t('Total Amount'),
    total: totalParts(items, t, withGst),
    notesTitle: t('Notes'),
    notes: [
      t('Price includes printing + material + finishing.'),
      t('Final price may vary based on design, size and quantity.'),
      t('Delivery / Installation available (if required).'),
    ],
  };
}

// The WhatsApp message to the shop. *Stars* are bold and _lines_ are italic in WhatsApp.
export function quoteMessage(items, t, options) {
  const parts = quoteParts(items, t, options);
  const { amount, details, extra } = parts.total;
  const lists = parts.items.map(({ rows }, index) =>
    [
      ...(parts.itemTitle(index) ? [`*${parts.itemTitle(index)}*`] : []),
      ...rows.map(([emoji, label, value]) => `${emoji} ${label}: ${value}`),
    ].join('\n'),
  );
  return [
    `*TULASI FLEX PRINTING & ARTS*\n*${parts.title}*`,
    `${parts.greeting}\n${parts.intro}`,
    [`*${parts.customerTitle}*`, ...parts.customer.map(([emoji, label, value]) => `${emoji} ${label}: ${value}`)].join('\n'),
    `*${parts.detailsTitle}*\n${lists.join('\n\n')}`,
    [`💰 *${parts.totalLabel}: ${amount}*${details && ` (${details})`}`, ...extra.map((line) => `_${line}_`)].join('\n'),
    [`*${parts.notesTitle}*`, ...parts.notes.map((line) => `✅ ${line}`)].join('\n'),
  ].join('\n\n');
}
