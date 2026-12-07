// @ts-check
import { MESSAGES } from './messages.js';

/** Public demo password, the same for every user. It can be replaced from the environment. */
export const PASSWORD = process.env.SAUCE_PASSWORD ?? 'secret_sauce';

/** @typedef {{ username: string }} User */

/** The six users the shop offers on its sign-in page. */
export const USERS = {
  /** Healthy. The reference user of the suite. */
  standard: { username: 'standard_user' },
  /** Cannot sign in. */
  lockedOut: { username: 'locked_out_user' },
  /** Broken images, sorting, cart buttons and checkout form. */
  problem: { username: 'problem_user' },
  /** Healthy but slow on sign-in and sorting. */
  performanceGlitch: { username: 'performance_glitch_user' },
  /** Errors in sorting, cart and checkout. */
  error: { username: 'error_user' },
  /** Wrong prices, images and layout. */
  visual: { username: 'visual_user' },
};

/**
 * TC-AUTH-02: each wrong sign-in and the message it must show.
 * @type {{ title: string, username: string, password: string, message: string }[]}
 */
export const WRONG_SIGN_INS = [
  { title: 'both fields empty', username: '', password: '', message: MESSAGES.usernameRequired },
  {
    title: 'user name empty',
    username: '',
    password: PASSWORD,
    message: MESSAGES.usernameRequired,
  },
  {
    title: 'password empty',
    username: USERS.standard.username,
    password: '',
    message: MESSAGES.passwordRequired,
  },
  {
    title: 'wrong password',
    username: USERS.standard.username,
    password: 'wrong_password',
    message: MESSAGES.noMatch,
  },
  {
    title: 'unknown user',
    username: 'unknown_user',
    password: PASSWORD,
    message: MESSAGES.noMatch,
  },
  {
    title: 'locked-out user',
    username: USERS.lockedOut.username,
    password: PASSWORD,
    message: MESSAGES.lockedOut,
  },
  {
    title: 'user name in capitals',
    username: USERS.standard.username.toUpperCase(),
    password: PASSWORD,
    message: MESSAGES.noMatch,
  },
  {
    title: 'password in capitals',
    username: USERS.standard.username,
    password: PASSWORD.toUpperCase(),
    message: MESSAGES.noMatch,
  },
  {
    title: 'user name with a space in front',
    username: ` ${USERS.standard.username}`,
    password: PASSWORD,
    message: MESSAGES.noMatch,
  },
];
