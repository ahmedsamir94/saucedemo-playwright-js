// @ts-check
import { expect } from '@playwright/test';

/** @typedef {'lazy-load' | 'spinner' | 'slider'} DynamicCatalogKind */

/** The side menu, opened from the button at the top left. */
export class Menu {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.openButton = page.getByRole('button', { name: 'Open Menu' });
    this.closeButton = page.getByRole('button', { name: 'Close Menu' });
    this.panel = page.locator('.bm-menu-wrap');
    this.allItems = page.getByTestId('inventory-sidebar-link');
    this.dynamicCatalog = page.getByTestId('dynamic-catalog-sidebar-link');
    this.about = page.getByTestId('about-sidebar-link');
    this.logoutLink = page.getByTestId('logout-sidebar-link');
    this.resetLink = page.getByTestId('reset-sidebar-link');
    /** Every entry on show, top to bottom. */
    this.links = this.panel.locator('a');
  }

  /**
   * Entry of the Dynamic Catalog sub-menu.
   * @param {DynamicCatalogKind} kind
   */
  dynamicCatalogEntry(kind) {
    return this.page.getByTestId(`dynamic-catalog-${kind}-link`);
  }

  /**
   * Opens the menu and waits until it is open.
   * On a slow machine WebKit can lose a click that arrives while a page is still being
   * painted for the first time. So the click is repeated until the menu shows.
   */
  async open() {
    await expect(async () => {
      if (!(await this.closeButton.isVisible())) await this.openButton.click();
      await expect(this.closeButton).toBeVisible({ timeout: 2_000 });
    }).toPass({ timeout: 15_000 });
  }

  async close() {
    await this.closeButton.click();
  }

  async logout() {
    await this.open();
    await this.logoutLink.click();
  }

  async resetAppState() {
    await this.open();
    await this.resetLink.click();
  }

  /** @param {DynamicCatalogKind} kind */
  async openDynamicCatalog(kind) {
    await this.open();
    await this.dynamicCatalog.click();
    await this.dynamicCatalogEntry(kind).click();
  }
}
