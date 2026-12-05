// @ts-check

/** The shop keeps the signed-in user in this cookie. It expires after ten minutes. */
const SESSION_COOKIE = 'session-username';

/** The shop keeps the cart in browser storage under this key, as a list of product numbers. */
export const CART_STORAGE_KEY = 'cart-contents';

/**
 * Session cookie for a user, ready for context.addCookies().
 * Setting it is what a successful sign-in does, without typing in the form.
 * @param {string} username
 * @param {string} baseURL
 */
export function sessionCookie(username, baseURL) {
  return { name: SESSION_COOKIE, value: username, domain: new URL(baseURL).hostname, path: '/' };
}
