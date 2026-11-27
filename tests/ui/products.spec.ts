
import { test, expect } from '../../fixtures/base.fixture';

test.describe('Products Page Tests', () => {

    test.beforeEach(async ({ page, loginPage }) => {
       await loginPage.navigateToLoginPage();
        await loginPage.login('standard_user', 'secret_sauce');
    });

    test('TC006 - Verify Products page is displayed', async ({
        productsPage
    }) => {
        await productsPage.verifyProductsPage();
    });

    test('TC007 - Verify product count', async ({ productsPage }) => {

    // Wait until the Products page is fully displayed
    await productsPage.verifyProductsPage();

    // Count available products
    const count = await productsPage.getProductCount();

    console.log('Total products:', count);

    expect(count).toBe(6);
});

test('TC008 - Add Sauce Labs Backpack to cart', async ({
    productsPage
}) => {

    await productsPage.verifyProductsPage();

    await productsPage.addProductToCart('Sauce Labs Backpack');

    const cartCount = await productsPage.getCartCount();

    expect(cartCount).toBe(1);
});


});
