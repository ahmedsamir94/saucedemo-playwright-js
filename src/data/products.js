// @ts-check
import { formatMoney, toCents } from '../utils/money.js';

/**
 * @typedef {object} Product
 * @property {number} id          number in the product page address (?id=)
 * @property {string} name
 * @property {number} price       in dollars
 * @property {string} slug        used in the data-test names of its buttons
 * @property {string} image       start of the image file name
 * @property {string} description
 */

/** The six products of the catalogue, as the shop shows them. */
export const PRODUCTS = {
  backpack: {
    id: 4,
    name: 'Sauce Labs Backpack',
    price: 29.99,
    slug: 'sauce-labs-backpack',
    image: 'sauce-backpack-1200x1500',
    description:
      'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
  },
  bikeLight: {
    id: 0,
    name: 'Sauce Labs Bike Light',
    price: 9.99,
    slug: 'sauce-labs-bike-light',
    image: 'bike-light-1200x1500',
    description:
      "A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.",
  },
  boltTShirt: {
    id: 1,
    name: 'Sauce Labs Bolt T-Shirt',
    price: 15.99,
    slug: 'sauce-labs-bolt-t-shirt',
    image: 'bolt-shirt-1200x1500',
    description:
      'Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.',
  },
  fleeceJacket: {
    id: 5,
    name: 'Sauce Labs Fleece Jacket',
    price: 49.99,
    slug: 'sauce-labs-fleece-jacket',
    image: 'sauce-pullover-1200x1500',
    description:
      "It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.",
  },
  onesie: {
    id: 2,
    name: 'Sauce Labs Onesie',
    price: 7.99,
    slug: 'sauce-labs-onesie',
    image: 'red-onesie-1200x1500',
    description:
      "Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.",
  },
  redTShirt: {
    id: 3,
    name: 'Test.allTheThings() T-Shirt (Red)',
    price: 15.99,
    slug: 'test.allthethings()-t-shirt-(red)',
    image: 'red-tatt-1200x1500',
    description:
      'This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.',
  },
};

/** @typedef {keyof typeof PRODUCTS} ProductKey */

/** @type {Product[]} The products in the default order of the catalogue (name, A to Z). */
export const PRODUCT_LIST = Object.values(PRODUCTS).sort((a, b) => a.name.localeCompare(b.name));

/** @type {Product[]} The products in the order of their numbers, as the Dynamic Catalog shows them. */
export const PRODUCTS_BY_ID = Object.values(PRODUCTS).sort((a, b) => a.id - b.id);

/** A product number that does not exist (TC-CAT-07). */
export const UNKNOWN_PRODUCT_ID = 99;

/**
 * Price as the shop prints it, for example "$29.99".
 * @param {Product} product
 */
export const priceOf = (product) => formatMoney(toCents(product.price));

/**
 * @param {readonly ProductKey[]} keys
 * @returns {Product[]}
 */
export const productsFor = (keys) => keys.map((key) => PRODUCTS[key]);

/**
 * @typedef {object} SortOption
 * @property {string} value       value of the option in the sort list
 * @property {string} label       text the shop shows
 * @property {'name' | 'price'} field
 * @property {1 | -1} direction   1 for ascending, -1 for descending
 */

/** @type {SortOption[]} The four sort options. The first one is the default. */
export const SORT_OPTIONS = [
  { value: 'az', label: 'Name (A to Z)', field: 'name', direction: 1 },
  { value: 'za', label: 'Name (Z to A)', field: 'name', direction: -1 },
  { value: 'lohi', label: 'Price (low to high)', field: 'price', direction: 1 },
  { value: 'hilo', label: 'Price (high to low)', field: 'price', direction: -1 },
];

/**
 * The column a sort option orders, as it must read after sorting: names for a name sort,
 * prices for a price sort. Products with the same price may appear in any order.
 * @param {SortOption} option
 */
export function sortedColumn(option) {
  const sorted = [...PRODUCT_LIST].sort((a, b) =>
    option.field === 'name'
      ? option.direction * a.name.localeCompare(b.name)
      : option.direction * (a.price - b.price),
  );
  return option.field === 'name' ? sorted.map((p) => p.name) : sorted.map(priceOf);
}
