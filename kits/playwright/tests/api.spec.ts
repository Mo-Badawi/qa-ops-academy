import { expect, test } from '../fixtures';

test('more than the stock is refused with 422', async ({ api }) => {
  const res = await api.post('/api/cart', { data: { productId: 1, quantity: 99999 } });
  expect(res.status()).toBe(422);
  expect(await res.json()).toMatchObject({ field: 'quantity' });
});

test('a customer cannot create products', async ({ api }) => {
  const res = await api.post('/api/products', { data: { title: 'Nope', price: 1, stock: 1, categoryId: 1 } });
  expect(res.status()).toBe(403);
});

test('the cart needs a token', async ({ playwright, baseURL }) => {
  const guest = await playwright.request.newContext({ baseURL });
  expect((await guest.get('/api/cart')).status()).toBe(401);
  await guest.dispose();
});
