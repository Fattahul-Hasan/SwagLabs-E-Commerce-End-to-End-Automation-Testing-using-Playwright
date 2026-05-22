import { test, expect } from '../src/fixtures/pageFixtures';
import { testUsers, testUserPasswords } from '../src/fixtures/testData';

test.describe('Shopping Cart Tests', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    // Navigate to login page and login before each test
    await page.goto('/');
    await loginPage.login(testUsers.STANDARD_USER, testUserPasswords.VALID_PASSWORD);
    await page.waitForURL(/inventory\.html/);
  });

  test.describe('@smoke Add to Cart', () => {
    test('should add single product to cart', async ({ productsPage, page }) => {
      await productsPage.addBackpackToCart();
      const cartCount = await productsPage.getCartItemCount();
      expect(cartCount).toBe('1');
    });

    test('should display cart badge after adding item', async ({ productsPage }) => {
      await productsPage.addBackpackToCart();
      await productsPage.verifyCartBadgeIsDisplayed();
    });

    test('should add multiple products to cart', async ({ productsPage }) => {
      await productsPage.addBackpackToCart();
      await productsPage.addBikeLightToCart();
      await productsPage.addBoltTShirtToCart();

      const cartCount = await productsPage.getCartItemCount();
      expect(cartCount).toBe('3');
    });

    test('should update cart count when adding items', async ({ productsPage }) => {
      await productsPage.addBackpackToCart();
      let cartCount = await productsPage.getCartItemCount();
      expect(cartCount).toBe('1');

      await productsPage.addBikeLightToCart();
      cartCount = await productsPage.getCartItemCount();
      expect(cartCount).toBe('2');
    });
  });

  test.describe('@critical View Cart', () => {
    test('should navigate to cart page', async ({ productsPage, cartPage, page }) => {
      await productsPage.addBackpackToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);
      await cartPage.verifyCartPageIsDisplayed();
    });

    test('should display added items in cart', async ({ productsPage, cartPage, page }) => {
      await productsPage.addBackpackToCart();
      await productsPage.addBikeLightToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      await cartPage.verifyItemIsInCart('Sauce Labs Backpack');
      await cartPage.verifyItemIsInCart('Sauce Labs Bike Light');
    });

    test('should display correct cart item count', async ({ productsPage, cartPage, page }) => {
      await productsPage.addBackpackToCart();
      await productsPage.addBikeLightToCart();
      await productsPage.addBoltTShirtToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      await cartPage.verifyCartHasItems(3);
    });

    test('should display product prices in cart', async ({ productsPage, cartPage, page }) => {
      await productsPage.addBackpackToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      const price = await cartPage.getCartItemPrice(1);
      expect(price).toBeTruthy();
      expect(price).toContain('$');
    });
  });

  test.describe('@smoke Remove from Cart', () => {
    test('should remove item from cart', async ({ productsPage, cartPage, page }) => {
      await productsPage.addBackpackToCart();
      await productsPage.addBikeLightToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      const initialCount = await cartPage.getCartItemCount();
      expect(initialCount).toBe(2);

      await cartPage.removeItemFromCart(1);
      const updatedCount = await cartPage.getCartItemCount();
      expect(updatedCount).toBe(1);
    });

    test('should empty cart when removing all items', async ({ productsPage, cartPage, page }) => {
      await productsPage.addBackpackToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      await cartPage.removeItemFromCart(1);
      await cartPage.verifyCartIsEmpty();
    });

    test('should update cart count after removing items', async ({ productsPage, page }) => {
      await productsPage.addBackpackToCart();
      await productsPage.addBikeLightToCart();
      let cartCount = await productsPage.getCartItemCount();
      expect(cartCount).toBe('2');

      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);
      await page.locator('button[data-test="remove"]').first().click();

      // Navigate back to products to verify count
      await page.locator('button[data-test="continue-shopping"]').click();
      cartCount = await productsPage.getCartItemCount();
      expect(cartCount).toBe('1');
    });
  });

  test.describe('@regression Continue Shopping', () => {
    test('should navigate back to products from cart', async ({ productsPage, cartPage, page }) => {
      await productsPage.addBackpackToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      await cartPage.clickContinueShopping();
      await page.waitForURL(/inventory\.html/);
      await productsPage.verifyProductsPageIsDisplayed();
    });

    test('should maintain cart items when returning to shopping', async ({ productsPage, cartPage, page }) => {
      await productsPage.addBackpackToCart();
      await productsPage.addBikeLightToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      const itemsInCart = await cartPage.getAllCartItems();
      expect(itemsInCart.length).toBe(2);

      await cartPage.clickContinueShopping();
      const cartBadge = await productsPage.getCartItemCount();
      expect(cartBadge).toBe('2');
    });
  });

  test.describe('@smoke Empty Cart', () => {
    test('should have empty cart when not adding any items', async ({ cartPage, page }) => {
      await page.goto('/cart.html');
      await cartPage.verifyCartPageIsDisplayed();
      await cartPage.verifyCartIsEmpty();
    });
  });
});
