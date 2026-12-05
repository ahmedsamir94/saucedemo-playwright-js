// @ts-check

/**
 * Presses Tab until the target element has the keyboard focus, as a keyboard-only user would.
 * @param {import('@playwright/test').Page} page
 * @param {import('@playwright/test').Locator} target
 * @param {number} [maxPresses] gives up after this many presses
 * @returns {Promise<boolean>} true when the target got the focus
 */
export async function tabTo(page, target, maxPresses = 40) {
  for (let press = 0; press < maxPresses; press++) {
    await page.keyboard.press('Tab');
    if (await target.evaluate((element) => element === document.activeElement)) return true;
  }
  return false;
}
