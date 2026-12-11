// @ts-check
const { test, expect } = require('@playwright/test');

for (const route of ['/pricing/', '/fr-fr/pricing/', '/de-de/pricing/']) {
  test(`pricing handles zero instances and restores unit prices: ${route}`, async ({ page }) => {
    await page.goto(`${process.env.PRICING_BASE_URL || "http://localhost:8080"}${route}`);
    await expect(page.locator('#bronze-btn')).toHaveAttribute('data-price', '39');
    const instances = page.locator('#slide-instance');
    const unit = page.locator('#pricing-unit');
    const total = page.locator('#pricing-value');
    for (const [plan, fixed, twoInstances] of [
      ['iron', '0.00', '0.00'],
      ['bronze', '39.00', '41.00'],
      ['silver', '79.00', '83.00'],
      ['gold', '119.00', '125.00'],
    ]) {
      await page.locator(`#${plan}-btn`).click();
      await instances.fill('0');
      await expect(total).toHaveText(fixed);
      await expect(unit).toBeHidden();
      await expect(unit).toHaveText('—');
      await instances.fill('2');
      await expect(total).toHaveText(twoInstances);
      await expect(unit).toBeVisible();
      await expect(unit).toHaveText((Number(twoInstances) / 2).toFixed(2));
    }
    await page.locator('#iron-btn').click();
    for (const [count, expected] of [['5', '0.00'], ['6', '5.00'], ['10', '25.00']]) {
      await instances.fill(count);
      await expect(total).toHaveText(expected);
    }
    await page.locator('#bronze-btn').click();
    await page.locator('#slide-memory').fill('1000');
    await instances.fill('0');
    await expect(total).toHaveText('39.00');
    await expect(unit).toBeHidden();
    await instances.fill('2');
    await expect(total).toHaveText('49.00');
    await expect(unit).toHaveText('24.50');
    await expect(unit).toBeVisible();
  });
}
