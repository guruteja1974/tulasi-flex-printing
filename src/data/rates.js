// THE SHOP'S RATES. Change the numbers here and every price on the site follows.
// Jaggayyapeta Flex Printers Association rates, from 01-03-2025. All amounts are in rupees.

// GST: write true to add it to the totals and show it everywhere, or false to leave it out.
export const CHARGE_GST = false;
export const GST_PERCENT = 18;

// Price of one print by its size in feet: 'width x height': [Normal Flex, Star Flex].
// A size also counts the other way round: 2 x 3 costs the same as 3 x 2.
export const SIZE_RATES = {
  '3x2': [250, 350],
  '3x3': [350, 600],
  '3x7': [500, 850],
  '3x12': [900, 1500],
  '3x15': [1100, 1800],
  '3x20': [1250, 2000],
  '4x2': [350, 450],
  '4x3': [450, 700],
  '4x4': [500, 850],
  '4x7': [600, 1200],
  '4x12': [1150, 2000],
  '4x15': [1350, 3000],
  '4x20': [1650, 3800],
  '5x2': [450, 700],
  '5x3': [550, 900],
  '5x4': [650, 1000],
  '5x5': [750, 1200],
  '5x7': [850, 1500],
  '5x15': [1150, 1800],
  '6x2': [450, 700],
  '6x3': [550, 900],
  '6x4': [650, 1200],
  '6x5': [850, 1600],
  '6x6': [950, 1800],
  '6x9': [1350, 2200],
  '6x10': [1400, 2400],
  '6x12': [1550, 2900],
  '6x15': [1700, 3600],
  '6x20': [2200, 4000],
  '8x2': [550, 900],
  '8x3': [750, 1200],
  '8x4': [850, 1400],
  '8x5': [1050, 1600],
  '8x6': [1200, 2000],
  '8x8': [1500, 2600],
  '8x12': [2200, 3900],
  '8x15': [2400, 4800],
  '8x16': [2700, 5000],
  '8x20': [3000, 6400],
  '10x2': [600, 900],
  '10x3': [850, 1300],
  '10x4': [1050, 1600],
  '10x5': [1200, 2000],
  '10x6': [1400, 2400],
  '10x7': [1600, 2800],
  '10x8': [1800, 3200],
  '10x10': [2000, 4000],
  '10x12': [2450, 4800],
  '10x15': [3000, 6200],
  '10x18': [3500, 7200],
  '10x20': [4000, 8000],
  '10x25': [4750, 9500],
  '10x30': [5600, 11000],
};

// Price of one square foot, for sizes that are not in the list above and for the other materials.
// null means there is no rate, and the price is shown as "To be discussed".
export const SQ_FT_RATES = {
  flex: null, // Normal Flex: not in the association's list. Put a number here to price other sizes too.
  star: 40,
  vinyl: 50,
  backlit: 70,
  oneWayVision: 80,
  backlitBoard: 400,
};

// Price of one car poster.
export const CAR_POSTER_RATE = 120;

// Designing is charged extra, at least this much for each design.
export const DESIGN_MINIMUM = 250;

const column = { flex: 0, star: 1 };

// The price of one print of `width` × `height` feet, or null when there is no rate for it.
export function printRate(material, width, height) {
  const listed = SIZE_RATES[`${width}x${height}`] ?? SIZE_RATES[`${height}x${width}`];
  if (listed && material in column) return listed[column[material]];
  const perSqFt = SQ_FT_RATES[material] ?? null;
  return perSqFt === null ? null : width * height * perSqFt;
}
