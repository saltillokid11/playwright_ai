import { test, expect } from '../fixtures/testFixtures';

test.describe('Product Detail Page', () => {
    test.beforeEach(async ({ homePage }) => {
        await homePage.navigateTo('/');
    });

    test('should open product detail page', async ({ homePage, productDetailPage }) => {
        await homePage.openProduct('Combination Pliers');
        await productDetailPage.verifyPageLoaded();
        await expect(productDetailPage.productName).toHaveText('Combination Pliers');
    });

    test('should update quantity and add to cart', async ({ homePage, productDetailPage }) => {
        await homePage.openProduct('Combination Pliers');
        await productDetailPage.verifyPageLoaded();
        await productDetailPage.setQuantity(2);
        await productDetailPage.addToCart();
        await expect(productDetailPage.toastAlert).toBeVisible();
        await expect(productDetailPage.toastAlert).toContainText('Product added to shopping cart.');
    });

});



