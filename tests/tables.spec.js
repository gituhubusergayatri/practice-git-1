import { test, expect } from '@playwright/test';

test('orangehrmloginout', async ({ page }) => {

    await page.goto("https://lkmdemoaut.accenture.com/AccenSportz/#/actions/onedayinternational");
    page.setDefaultTimeout(90000);
    const rowcount = await page.locator('tbody').locator('tr').count();
    console.log('rowcount');

    const colcount = await page.locator('tbody').locator('').nth.locator.('td').count();
});