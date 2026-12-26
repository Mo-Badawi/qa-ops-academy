import { expect, test } from '../fixtures';

// The cart is filled through the API. These tests are about checkout, so checkout is all they click.
test.beforeEach(async ({ api }) => {
  expect((await api.post('/api/cart', { data: { productId: 1, quantity: 2 } })).status()).toBe(201);
});

test('checkout places the order and empties the cart', { tag: '@smoke' }, async ({ api, page, cartPage }) => {
  const { total } = await (await api.get('/api/cart')).json();
  await cartPage.open();
  await expect(cartPage.total).toHaveText(`Total: $${total.toFixed(2)}`);
  await cartPage.checkout();
  await expect(page.getByText(/Order #\d+ placed successfully/)).toBeVisible();
  await expect(page.getByText('Your cart is empty.')).toBeVisible();
  const orders = await (await api.get('/api/orders')).json();
  expect(orders.data[0].total).toBeCloseTo(total, 2);
});

test('a failing order service is explained and the cart is kept', async ({ page, cartPage }) => {
  await page.route('**/api/orders', (route) => route.fulfill({ status: 500, json: { message: 'Something went wrong on the server.' } }));
  await cartPage.open();
  await cartPage.checkout();
  await expect(page.getByText('Something went wrong on the server.')).toBeVisible();
  await expect(page.getByRole('row')).toHaveCount(2); // the header and one product
});
