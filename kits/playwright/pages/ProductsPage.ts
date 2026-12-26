import type { Locator, Page } from '@playwright/test';

export class ProductsPage {
  readonly cards: Locator;
  constructor(private page: Page) { this.cards = page.locator('.product-card'); }
  async open() { await this.page.goto('/shop/products.html'); }
  async search(text: string) {
    await this.page.getByRole('textbox', { name: 'Search products' }).fill(text);
    await this.page.getByRole('button', { name: 'Search' }).click();
  }
  card(title: string) { return this.cards.filter({ has: this.page.getByRole('heading', { name: title, exact: true }) }); }
  async addToCart(title: string) { await this.card(title).getByRole('button', { name: 'Add to Cart' }).click(); }
}
