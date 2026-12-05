// @ts-check

/** Tax rate the shop applies to the item total. */
const TAX_PERCENT = 8;

/**
 * Dollars to whole cents. All money arithmetic in the suite is done in cents,
 * so the expected values never carry floating-point noise.
 * @param {number} dollars
 */
export const toCents = (dollars) => Math.round(dollars * 100);

/**
 * Whole cents to the way the shop prints money, for example 2999 to "$29.99".
 * @param {number} cents
 */
export const formatMoney = (cents) =>
  `$${Math.floor(cents / 100)}.${String(cents % 100).padStart(2, '0')}`;

/**
 * Expected item total, tax and total of a basket, in cents.
 * Tax is 8 % of the item total, rounded to the nearest cent.
 * @param {{ price: number }[]} products
 */
export function orderTotals(products) {
  const itemTotal = products.reduce((sum, product) => sum + toCents(product.price), 0);
  const tax = Math.round((itemTotal * TAX_PERCENT) / 100);
  return { itemTotal, tax, total: itemTotal + tax };
}

/**
 * Amount of a label such as "Item total: $57.980000000000004", in cents.
 * @param {string} label
 */
export function centsFromLabel(label) {
  const match = label.match(/\$(\d+(?:\.\d+)?)/);
  if (!match) throw new Error(`No amount in "${label}"`);
  return Math.round(Number(match[1]) * 100);
}

/** A money label with exactly two decimals, as a customer expects to read it. */
export const MONEY_LABEL = /^[A-Za-z ]+: \$\d+\.\d{2}$/;
