import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/v1/',{timeout:6000});

  // Define a locator

await expect(page.getByText("LOGIN")).toBeVisible();


});