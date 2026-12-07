import { test, expect } from '../fixtures/testFixtures';

test.describe('Home Page - Product Catalog', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.navigateTo('/');
  });

  test('should load the home page with brand logo and catalog', async ({ homePage }) => {
    await expect(homePage.brandLogo).toBeVisible();
    await expect(homePage.productCards.first()).toBeVisible();
    await expect(homePage.searchInput).toBeVisible();
    await expect(homePage.productTitles.first()).toBeVisible();
  });

  test('should filter products when searching by keyword', async ({ homePage }) => {
    await homePage.search('Hammer');
    await expect(homePage.productTitles.first()).toContainText('Hammer');
  });
});
