// @ts-check

/** Exact texts the shop shows. Each one was read from the live shop. */
export const MESSAGES = {
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
  noMatch: 'Epic sadface: Username and password do not match any user in this service',
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  firstNameRequired: 'Error: First Name is required',
  lastNameRequired: 'Error: Last Name is required',
  postalCodeRequired: 'Error: Postal Code is required',
  orderComplete: 'Thank you for your order!',
  orderDispatched:
    'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
  payment: 'SauceCard #31337',
  shipping: 'Free Pony Express Delivery!',
};

/**
 * Message shown on the sign-in page when a signed-out visitor opens a shop page.
 * @param {string} path page address without the query, for example '/cart.html'
 */
export const signInRequired = (path) =>
  `Epic sadface: You can only access '${path}' when you are logged in.`;

/** Page titles, shown in the header of each page. */
export const TITLES = {
  browserTab: 'Swag Labs',
  inventory: 'Products',
  cart: 'Your Cart',
  information: 'Checkout: Your Information',
  overview: 'Checkout: Overview',
  complete: 'Checkout: Complete!',
  'lazy-load': 'Dynamic Catalog - Lazy Load',
  spinner: 'Dynamic Catalog - Spinner',
  slider: 'Dynamic Catalog - Slider',
};
