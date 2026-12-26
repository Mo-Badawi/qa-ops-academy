import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly total: Locator;
  readonly checkoutButton: Locator;
  constructor(private page: Page) {
    this.total = page.getByText(/^Total:/);
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }
  async open() { await this.page.goto('/shop/cart.html'); }
  row(title: string) { return this.page.getByRole('row').filter({ hasText: title }); }
  async checkout() { await this.checkoutButton.click(); }
}
