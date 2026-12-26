import { expect, signedOut, test } from '../fixtures';

test.use({ storageState: signedOut });

test('a customer can sign in', { tag: '@smoke' }, async ({ page, loginPage, account }) => {
  await loginPage.open();
  await loginPage.signIn(account.email, account.password);
  await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
});

test('an unknown account is refused and stays on the sign-in page', async ({ page, loginPage }) => {
  await loginPage.open();
  await loginPage.signIn(`nobody-${Date.now()}@example.test`, 'wrong-password');
  await expect(loginPage.error).toHaveText('Invalid email or password.');
  await expect(page).toHaveURL(/login/);
});

test('the cart sends a signed-out visitor to sign in', async ({ page, cartPage }) => {
  await cartPage.open();
  await expect(page).toHaveURL(/login/);
});
