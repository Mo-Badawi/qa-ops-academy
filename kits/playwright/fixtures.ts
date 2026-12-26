import { test as base, expect, request, type APIRequestContext } from '@playwright/test';
import { CartPage } from './pages/CartPage';
import { LoginPage } from './pages/LoginPage';
import { ProductsPage } from './pages/ProductsPage';

type Account = { email: string; password: string; token: string };
type TestFixtures = { api: APIRequestContext; loginPage: LoginPage; productsPage: ProductsPage; cartPage: CartPage };

export const test = base.extend<TestFixtures, { account: Account }>({
  // One new customer per worker, created through the API. Parallel workers never share a cart.
  account: [async ({}, use, info) => {
    const http = await request.newContext({ baseURL: info.project.use.baseURL });
    const email = `shopper-${info.workerIndex}-${Date.now()}@example.test`, password = 'Shopper!123';
    const created = await http.post('/api/auth/register', { data: { name: 'Test Shopper', email, password } });
    expect(created.status(), await created.text()).toBe(201);
    const login = await http.post('/api/auth/login', { data: { email, password } });
    expect(login.status()).toBe(200);
    await use({ email, password, token: (await login.json()).token });
    await http.dispose();
  }, { scope: 'worker' }],

  // Every page starts signed in. A test about signing in opts out with test.use({ storageState: signedOut }).
  storageState: async ({ account, baseURL }, use) => {
    await use({ cookies: [], origins: [{ origin: baseURL!, localStorage: [{ name: 'nimbuscart_token', value: account.token }] }] });
  },

  // The API as this customer, with an empty cart before each test that uses it.
  api: async ({ account, baseURL }, use) => {
    const api = await request.newContext({ baseURL, extraHTTPHeaders: { Authorization: `Bearer ${account.token}` } });
    const { items } = await (await api.get('/api/cart')).json();
    for (const item of items) await api.delete(`/api/cart/${item.id}`);
    await use(api);
    await api.dispose();
  },

  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  productsPage: async ({ page }, use) => { await use(new ProductsPage(page)); },
  cartPage: async ({ page }, use) => { await use(new CartPage(page)); },
});

export const signedOut = { cookies: [], origins: [] };
export { expect };
