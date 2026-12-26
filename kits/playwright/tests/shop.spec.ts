import { expect, test } from '../fixtures';

test('search shows only matching products', { tag: '@smoke' }, async ({ api, productsPage }) => {
  const { data } = await (await api.get('/api/products?limit=20')).json();
  const wanted: string = data[0].title;
  await productsPage.open();
  await expect(productsPage.cards).toHaveCount(data.length);
  await productsPage.search(wanted);
  await expect(productsPage.cards).toHaveCount(data.filter((p: { title: string }) => p.title.includes(wanted)).length);
  await expect(productsPage.card(wanted)).toBeVisible();
});

test('an added product is in the cart', async ({ api, page, productsPage, cartPage }) => {
  const { data } = await (await api.get('/api/products?limit=1')).json();
  await productsPage.open();
  await productsPage.addToCart(data[0].title);
  await expect(page.getByText('Added to cart.')).toBeVisible();
  await cartPage.open();
  await expect(cartPage.row(data[0].title)).toHaveCount(1);
  await expect(cartPage.total).toHaveText(`Total: $${data[0].price.toFixed(2)}`);
});
