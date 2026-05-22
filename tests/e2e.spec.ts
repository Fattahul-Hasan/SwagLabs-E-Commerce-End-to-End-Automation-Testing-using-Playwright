import { test, expect } from '../src/fixtures/pageFixtures';
import { testUsers, testUserPasswords, testData } from '../src/fixtures/testData';

test.describe('End-to-End Shopping Workflow', () => {
  test('@critical should complete full shopping workflow', async ({
    loginPage,
    productsPage,
    cartPage,
    checkoutPage,
    orderConfirmationPage,
    page,
  }) => {
    // 1. Navigate to login page
    await page.goto('/');
    await loginPage.verifyLoginPageIsDisplayed();

    // 2. Login with valid credentials
    await loginPage.login(testUsers.STANDARD_USER, testUserPasswords.VALID_PASSWORD);
    await page.waitForURL(/inventory\.html/);
    await productsPage.verifyProductsPageIsDisplayed();

    // 3. Browse products
    const productCount = await productsPage.getProductCount();
    expect(productCount).toBe(6);

    // 4. Add multiple items to cart
    await productsPage.addBackpackToCart();
    await productsPage.addBikeLightToCart();
    await productsPage.addBoltTShirtToCart();

    let cartCount = await productsPage.getCartItemCount();
    expect(cartCount).toBe('3');

    // 5. Navigate to cart and verify items
    await productsPage.clickCartLink();
    await page.waitForURL(/cart\.html/);
    await cartPage.verifyCartPageIsDisplayed();
    await cartPage.verifyCartHasItems(3);

    // 6. Verify cart items
    const cartItems = await cartPage.getAllCartItems();
    expect(cartItems.length).toBe(3);

    // 7. Proceed to checkout
    await cartPage.clickCheckout();
    await page.waitForURL(/checkout-step-one\.html/);
    await checkoutPage.verifyCheckoutInformationStepIsDisplayed();

    // 8. Fill checkout information
    await checkoutPage.fillCheckoutInformation(
      testData.checkout.VALID_FIRST_NAME,
      testData.checkout.VALID_LAST_NAME,
      testData.checkout.VALID_POSTAL_CODE
    );

    // 9. Proceed to overview
    await checkoutPage.clickContinue();
    await page.waitForURL(/checkout-step-two\.html/);
    await checkoutPage.verifyCheckoutOverviewPageIsDisplayed();

    // 10. Complete purchase
    await checkoutPage.clickFinish();
    await page.waitForURL(/checkout-complete\.html/);

    // 11. Verify order confirmation
    await orderConfirmationPage.verifyCheckoutCompletion();
    await orderConfirmationPage.verifyThankYouMessage();

    // 12. Return home
    await orderConfirmationPage.clickBackHome();
    await page.waitForURL(/inventory\.html/);
    await productsPage.verifyProductsPageIsDisplayed();

    // 13. Verify cart is empty after purchase
    const emptyCartBadge = await page.locator('.shopping_cart_badge').count();
    expect(emptyCartBadge).toBe(0);
  });

  test('@critical should handle product browsing and purchase flow', async ({
    loginPage,
    productsPage,
    productDetailsPage,
    cartPage,
    checkoutPage,
    orderConfirmationPage,
    page,
  }) => {
    // Login
    await page.goto('/');
    await loginPage.login(testUsers.STANDARD_USER, testUserPasswords.VALID_PASSWORD);
    await page.waitForURL(/inventory\.html/);

    // Browse product details
    await productsPage.clickProduct('0');
    await page.waitForURL(/inventory-item\.html/);
    await productDetailsPage.verifyProductDetailsPageIsDisplayed();

    const productName = await productDetailsPage.getProductName();
    const productPrice = await productDetailsPage.getProductPrice();
    expect(productName).toBeTruthy();
    expect(productPrice).toBeTruthy();

    // Add to cart from details page
    await productDetailsPage.addToCart();

    // Go back to products
    await productDetailsPage.clickBackToProducts();
    await page.waitForURL(/inventory\.html/);

    // Add another product
    await productsPage.clickProduct('1');
    await page.waitForURL(/inventory-item\.html/);
    await productDetailsPage.addToCart();

    // Navigate to cart
    await page.goto('/cart.html');
    await cartPage.verifyCartPageIsDisplayed();
    await cartPage.verifyCartHasItems(2);

    // Checkout
    await cartPage.clickCheckout();
    await page.waitForURL(/checkout-step-one\.html/);

    await checkoutPage.completeCheckout(
      testData.checkout.VALID_FIRST_NAME,
      testData.checkout.VALID_LAST_NAME,
      testData.checkout.VALID_POSTAL_CODE
    );

    await checkoutPage.clickFinish();
    await page.waitForURL(/checkout-complete\.html/);
    await orderConfirmationPage.verifyCheckoutCompletion();
  });

  test('@smoke should allow product sorting during shopping', async ({
    loginPage,
    productsPage,
    page,
  }) => {
    // Login
    await page.goto('/');
    await loginPage.login(testUsers.STANDARD_USER, testUserPasswords.VALID_PASSWORD);
    await page.waitForURL(/inventory\.html/);

    // Get initial product list
    const initialProducts = await productsPage.getAllProductNames();
    expect(initialProducts.length).toBe(6);

    // Sort by name Z to A
    await productsPage.sortProducts('za');
    const sortedProducts = await productsPage.getAllProductNames();
    const expectedOrder = [...initialProducts].sort().reverse();
    expect(sortedProducts).toEqual(expectedOrder);

    // Add products in sorted order
    await productsPage.addBackpackToCart();
    let cartCount = await productsPage.getCartItemCount();
    expect(cartCount).toBe('1');

    await productsPage.addBikeLightToCart();
    cartCount = await productsPage.getCartItemCount();
    expect(cartCount).toBe('2');
  });

  test('@smoke should handle cart modifications during checkout', async ({
    loginPage,
    productsPage,
    cartPage,
    page,
  }) => {
    // Login
    await page.goto('/');
    await loginPage.login(testUsers.STANDARD_USER, testUserPasswords.VALID_PASSWORD);
    await page.waitForURL(/inventory\.html/);

    // Add items
    await productsPage.addBackpackToCart();
    await productsPage.addBikeLightToCart();
    await productsPage.addBoltTShirtToCart();

    let cartCount = await productsPage.getCartItemCount();
    expect(cartCount).toBe('3');

    // Go to cart
    await productsPage.clickCartLink();
    await page.waitForURL(/cart\.html/);
    await cartPage.verifyCartHasItems(3);

    // Remove one item
    await cartPage.removeItemFromCart(1);
    await cartPage.verifyCartHasItems(2);

    // Continue shopping
    await cartPage.clickContinueShopping();
    await page.waitForURL(/inventory\.html/);

    // Add another item
    await productsPage.addBoltTShirtToCart();
    cartCount = await productsPage.getCartItemCount();
    expect(cartCount).toBe('3');
  });

  test('@regression should handle invalid checkout attempt then retry', async ({
    loginPage,
    productsPage,
    cartPage,
    checkoutPage,
    page,
  }) => {
    // Login
    await page.goto('/');
    await loginPage.login(testUsers.STANDARD_USER, testUserPasswords.VALID_PASSWORD);
    await page.waitForURL(/inventory\.html/);

    // Add items and go to checkout
    await productsPage.addBackpackToCart();
    await productsPage.clickCartLink();
    await page.waitForURL(/cart\.html/);

    await cartPage.clickCheckout();
    await page.waitForURL(/checkout-step-one\.html/);

    // First attempt - missing postal code
    await checkoutPage.enterFirstName(testData.checkout.VALID_FIRST_NAME);
    await checkoutPage.enterLastName(testData.checkout.VALID_LAST_NAME);
    await checkoutPage.clickContinue();
    await checkoutPage.verifyErrorMessageIsDisplayed();

    // Retry with valid data
    await checkoutPage.enterPostalCode(testData.checkout.VALID_POSTAL_CODE);
    await checkoutPage.clickContinue();
    await checkoutPage.verifyCheckoutOverviewPageIsDisplayed();
  });
});
