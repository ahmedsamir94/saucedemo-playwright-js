// @ts-check
import { PRODUCTS } from './products.js';

/**
 * @typedef {object} NamedBasket
 * @property {string} title
 * @property {import('./products.js').ProductKey[]} products
 * @property {string} itemTotal  expected, worked out by hand
 * @property {string} tax        8 % of the item total, rounded to the cent
 * @property {string} total
 */

/**
 * TC-CHK-02: baskets chosen for a reason, with totals worked out by hand.
 * Every price ends in .99, so the exact tax always lies 0.52 to 0.92 of a cent above a
 * whole cent and always rounds up. Six products (0.52) is the closest to the half cent.
 * @type {NamedBasket[]}
 */
export const NAMED_BASKETS = [
  {
    title: 'the cheapest product',
    products: ['onesie'],
    itemTotal: '$7.99',
    tax: '$0.64',
    total: '$8.63',
  },
  {
    title: 'the most expensive product',
    products: ['fleeceJacket'],
    itemTotal: '$49.99',
    tax: '$4.00',
    total: '$53.99',
  },
  {
    title: 'the Backpack',
    products: ['backpack'],
    itemTotal: '$29.99',
    tax: '$2.40',
    total: '$32.39',
  },
  {
    title: 'two products',
    products: ['backpack', 'bikeLight'],
    itemTotal: '$39.98',
    tax: '$3.20',
    total: '$43.18',
  },
  {
    title: 'two products with the same price',
    products: ['boltTShirt', 'redTShirt'],
    itemTotal: '$31.98',
    tax: '$2.56',
    total: '$34.54',
  },
  {
    title: 'a pair whose item total shows rounding noise',
    products: ['onesie', 'fleeceJacket'],
    itemTotal: '$57.98',
    tax: '$4.64',
    total: '$62.62',
  },
  {
    title: 'three products',
    products: ['bikeLight', 'boltTShirt', 'onesie'],
    itemTotal: '$33.97',
    tax: '$2.72',
    total: '$36.69',
  },
  {
    title: 'all six products, closest to the half cent',
    products: ['backpack', 'bikeLight', 'boltTShirt', 'fleeceJacket', 'onesie', 'redTShirt'],
    itemTotal: '$129.94',
    tax: '$10.40',
    total: '$140.34',
  },
];

/** Product keys in the order of the product numbers, 0 to 5. */
const PRODUCT_KEYS = /** @type {import('./products.js').ProductKey[]} */ (
  Object.keys(PRODUCTS)
).sort((a, b) => PRODUCTS[a].id - PRODUCTS[b].id);

/**
 * Every combination of one to six different products: 63 baskets.
 * The cart holds each product once, so these are all the baskets a customer can build.
 * Products go into each basket in the order of their numbers. The order matters for DEF-01:
 * the shop adds the prices as binary fractions, so another order gives other noisy totals.
 * @type {import('./products.js').ProductKey[][]}
 */
export const ALL_BASKETS = Array.from({ length: 2 ** PRODUCT_KEYS.length - 1 }, (_, index) =>
  PRODUCT_KEYS.filter((_, bit) => ((index + 1) >> bit) & 1),
);

/** TC-CART-02: the order in which every product is added. Not the catalogue order on purpose. */
export const ADDING_ORDER = /** @type {const} */ ([
  'onesie',
  'backpack',
  'fleeceJacket',
  'bikeLight',
  'redTShirt',
  'boltTShirt',
]);

/** TC-CHK-08: the receipt is checked for the basket whose item total shows rounding noise. */
export const RECEIPT_BASKET = /** @type {const} */ (['onesie', 'fleeceJacket']);
