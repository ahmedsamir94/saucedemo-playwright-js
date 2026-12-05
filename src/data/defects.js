// @ts-check

/**
 * Defects found in the shop, under the same titles as docs/DEFECT_REPORT.md.
 * A test that proves one calls expectDefect() right before the assertion the defect breaks.
 */
const DEFECTS = {
  'DEF-01': 'The item total shows rounding noise',
  'DEF-02': 'The cart is kept after logout and shown to the next user',
  'DEF-03': 'An empty cart can be checked out',
  'DEF-04': 'A blank space is accepted as name and postal code',
  'DEF-05': 'Reset App State leaves Remove buttons on the page',
  'DEF-06': 'A product that does not exist can be added to the cart',
  'DEF-07': 'problem_user: images, sorting, cart buttons and last name broken',
  'DEF-08': 'error_user: sorting error and Finish does nothing',
  'DEF-09': 'visual_user: wrong prices and images',
  'DEF-10': 'performance_glitch_user: sign-in takes about five seconds',
  'DEF-11': 'The checkout overview opens without the customer details',
  'DEF-12': 'Pressing Enter in the checkout form cancels the checkout',
  'DEF-13': 'The cart icon cannot be reached with the keyboard',
  'DEF-14': 'Lazy Load: the Loading text fails colour contrast',
  'DEF-15': 'Slider: the dots are smaller than the minimum target size',
  'DEF-16': 'The PDF receipt prints an Arabic name as unreadable characters',
};

/** @typedef {keyof typeof DEFECTS} DefectId */

/**
 * Number and title of a defect, as shown in the test report.
 * @param {DefectId} id
 */
export const defectLabel = (id) => `${id}: ${DEFECTS[id]}`;
