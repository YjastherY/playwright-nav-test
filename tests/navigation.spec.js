const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { test, expect } = require('@playwright/test');

const homeUrl = pathToFileURL(path.join(__dirname, '../pages/index.html')).href;

test.beforeEach(async ({ page }) => {
  await page.goto(homeUrl);
});

test('Home shows its heading and marks its navigation link as current', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Home');
  await expect(page.getByRole('link', { name: 'Home', exact: true }))
    .toHaveAttribute('aria-current', 'page');
});

test('About link opens the About page', async ({ page }) => {
  await page.getByRole('link', { name: 'About', exact: true }).click();

  await expect(page).toHaveURL(/\/about\.html$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('About');
});

test('Contact link opens the Contact page', async ({ page }) => {
  await page.getByRole('link', { name: 'Contact', exact: true }).click();

  await expect(page).toHaveURL(/\/contact\.html$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Contact');
});
