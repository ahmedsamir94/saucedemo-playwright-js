// @ts-check
import { MESSAGES } from './messages.js';

/**
 * @typedef {object} Customer
 * @property {string} firstName
 * @property {string} lastName
 * @property {string} postalCode
 */

/** @type {Customer} A valid customer for every purchase. */
export const CUSTOMER = { firstName: 'Ahmed', lastName: 'Samir', postalCode: '12271' };

/**
 * TC-CHK-04: each incomplete form and the message it must show.
 * The shop checks the fields from top to bottom and names the first empty one.
 * @type {{ title: string, customer: Customer, message: string }[]}
 */
export const MISSING_FIELDS = [
  {
    title: 'all three fields empty',
    customer: { firstName: '', lastName: '', postalCode: '' },
    message: MESSAGES.firstNameRequired,
  },
  {
    title: 'only the first name',
    customer: { firstName: 'Ahmed', lastName: '', postalCode: '' },
    message: MESSAGES.lastNameRequired,
  },
  {
    title: 'postal code missing',
    customer: { firstName: 'Ahmed', lastName: 'Samir', postalCode: '' },
    message: MESSAGES.postalCodeRequired,
  },
  {
    title: 'first name missing',
    customer: { firstName: '', lastName: 'Samir', postalCode: '12271' },
    message: MESSAGES.firstNameRequired,
  },
  {
    title: 'last name missing',
    customer: { firstName: 'Ahmed', lastName: '', postalCode: '12271' },
    message: MESSAGES.lastNameRequired,
  },
];

/** @type {Customer} TC-CHK-05: one blank space in every field. */
export const BLANK_CUSTOMER = { firstName: ' ', lastName: ' ', postalCode: ' ' };

/**
 * TC-CHK-09 and TC-CHK-08: real names and postal codes from several countries.
 * A fix for blank input (DEF-04) must keep accepting them, and the receipt must print them.
 * @type {(Customer & { title: string, receiptDefect?: import('./defects.js').DefectId })[]}
 */
export const INTERNATIONAL_CUSTOMERS = [
  {
    title: 'Canada, accents and a hyphen, postal code with a space',
    firstName: 'Émilie',
    lastName: 'Côté-Tremblay',
    postalCode: 'K1A 0B1',
  },
  {
    title: 'United States, apostrophe, five-digit ZIP code',
    firstName: 'Mary-Jane',
    lastName: "O'Neil",
    postalCode: '10001',
  },
  {
    title: 'United Kingdom, letters and digits in the postcode',
    firstName: 'Zoë',
    lastName: 'Smith Jr.',
    postalCode: 'SW1A 1AA',
  },
  {
    title: 'Saudi Arabia, Arabic letters',
    firstName: 'أحمد',
    lastName: 'سمير',
    postalCode: '12271',
    receiptDefect: 'DEF-16',
  },
];
