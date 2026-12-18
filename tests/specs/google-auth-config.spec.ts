import { test, expect } from '../fixtures/test-fixtures';

test.describe('Member authentication pages', () => {
  test('login and signup pages use email/password only without Google Sign-In', async ({ page }) => {
    await page.goto('/login.html');
    await expect(page.locator('#login-form')).toBeVisible();
    await expect(page.locator('#login-method-google')).toHaveCount(0);
    await expect(page.locator('#login-google-container')).toHaveCount(0);

    await page.goto('/signup.html');
    await expect(page.locator('#signup-form')).toBeVisible();
    await expect(page.locator('#signup-method-google')).toHaveCount(0);
    await expect(page.locator('#signup-google-container')).toHaveCount(0);
  });
});
