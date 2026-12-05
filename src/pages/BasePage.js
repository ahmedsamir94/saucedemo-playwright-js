// @ts-check
import { Footer } from './components/Footer.js';
import { Header } from './components/Header.js';
import { Menu } from './components/Menu.js';

/** What every signed-in page shares: the header, the menu, the footer and the page title. */
export class BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.header = new Header(page);
    this.menu = new Menu(page);
    this.footer = new Footer(page);
    this.title = page.getByTestId('title');
  }
}
