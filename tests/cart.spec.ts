import { test, expect } from '../fixtures/testFixtures';

test.describe('Shopping Cart', () => {
   test('should display added product, quantity, and total in cart', async ({
       homePage,
       productDetailPage,
       cartPage,
   }) => {
       await homePage.navigateTo('/');
       await homePage.openProduct('Combination Pliers');

       await productDetailPage.verifyPageLoaded();
       await productDetailPage.setQuantity(2);
       await productDetailPage.addToCart();

       await expect(productDetailPage.cartQuantity).toHaveText('2');

       await productDetailPage.openCart();
       await cartPage.verifyPageLoaded();

       await expect(cartPage.productTitle).toHaveText('Combination Pliers');
       await expect(cartPage.quantityInput).toHaveValue('2');
       await expect(cartPage.linePrice).toHaveText('$28.30');
       await expect(cartPage.cartTotal).toHaveText('$28.30');
   });
});