// @ts-check
import { signInRequired } from './messages.js';

/**
 * TC-AUTH-03: every page behind the sign-in, and the message a signed-out visitor gets.
 * @type {{ title: string, path: string, message: string }[]}
 */
export const PROTECTED_PAGES = [
  { title: 'catalogue', path: '/inventory.html', message: signInRequired('/inventory.html') },
  {
    title: 'product page',
    path: '/inventory-item.html?id=4',
    message: signInRequired('/inventory-item.html'),
  },
  { title: 'cart', path: '/cart.html', message: signInRequired('/cart.html') },
  {
    title: 'checkout information',
    path: '/checkout-step-one.html',
    message: signInRequired('/checkout-step-one.html'),
  },
  {
    title: 'checkout overview',
    path: '/checkout-step-two.html',
    message: signInRequired('/checkout-step-two.html'),
  },
  {
    title: 'checkout complete',
    path: '/checkout-complete.html',
    message: signInRequired('/checkout-complete.html'),
  },
  {
    title: 'Dynamic Catalog Lazy Load',
    path: '/dynamic-catalog-lazy-load.html',
    message: signInRequired('/dynamic-catalog-lazy-load.html'),
  },
  {
    title: 'Dynamic Catalog Spinner',
    path: '/dynamic-catalog-spinner.html',
    message: signInRequired('/dynamic-catalog-spinner.html'),
  },
  {
    title: 'Dynamic Catalog Slider',
    path: '/dynamic-catalog-slider.html',
    message: signInRequired('/dynamic-catalog-slider.html'),
  },
];

/** Where the About entry of the menu points. */
export const ABOUT_URL = 'https://saucelabs.com/';

/** The entries of the side menu, top to bottom. */
export const MENU_ENTRIES = ['All Items', 'Dynamic Catalog', 'About', 'Logout', 'Reset App State'];

/** The entries after Dynamic Catalog has been opened. */
export const MENU_ENTRIES_EXPANDED = [
  'All Items',
  'Dynamic Catalog',
  'Lazy Load',
  'Spinner',
  'Slider',
  'About',
  'Logout',
  'Reset App State',
];

/**
 * TC-NAV-03: the social links in the footer.
 * @type {{ name: string, testId: string, href: string }[]}
 */
export const FOOTER_LINKS = [
  { name: 'X', testId: 'social-x', href: 'https://x.com/saucelabs' },
  { name: 'Facebook', testId: 'social-facebook', href: 'https://www.facebook.com/saucelabs' },
  {
    name: 'LinkedIn',
    testId: 'social-linkedin',
    href: 'https://www.linkedin.com/company/sauce-labs/',
  },
];

/**
 * The copyright line of the footer for a given year.
 * @param {number} year
 */
export const copyrightLine = (year) =>
  `© ${year} Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy`;
