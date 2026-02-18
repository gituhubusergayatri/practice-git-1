import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.jennair.com/');
  await page.getByRole('button', { name: 'OK', exact: true }).click();
  await page.getByRole('link', { name: 'Log In' }).click();
  await page.locator('#field-24').click();
  await page.locator('#field-24').fill('gaya');
});