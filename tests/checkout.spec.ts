import { test, expect } from '../src/fixtures/pageFixtures';
import { testUsers, testUserPasswords, testData, errorMessages } from '../src/fixtures/testData';

test.describe('Checkout Tests', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    // Navigate to login page and login before each test
    await page.goto('/');
    await loginPage.login(testUsers.STANDARD_USER, testUserPasswords.VALID_PASSWORD);
    await page.waitForURL(/inventory\.html/);
  });

  test.describe('@smoke Checkout Page Navigation', () => {
    test('should navigate to checkout from cart', async ({ productsPage, cartPage, page }) => {
      await productsPage.addBackpackToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      await cartPage.clickCheckout();
      await page.waitForURL(/checkout-step-one\.html/);
    });

    test('should display checkout information step', async ({ productsPage, cartPage, checkoutPage, page }) => {
      await productsPage.addBackpackToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      await cartPage.clickCheckout();
      await page.waitForURL(/checkout-step-one\.html/);
      await checkoutPage.verifyCheckoutInformationStepIsDisplayed();
    });
  });

  test.describe('@critical Complete Checkout Information', () => {
    test('should successfully enter checkout information', async ({
      productsPage,
      cartPage,
      checkoutPage,
      page,
    }) => {
      await productsPage.addBackpackToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      await cartPage.clickCheckout();
      await page.waitForURL(/checkout-step-one\.html/);

      await checkoutPage.fillCheckoutInformation(
        testData.checkout.VALID_FIRST_NAME,
        testData.checkout.VALID_LAST_NAME,
        testData.checkout.VALID_POSTAL_CODE
      );

      await checkoutPage.clickContinue();
      await page.waitForURL(/checkout-step-two\.html/);
    });

    test('should display checkout overview after entering information', async ({
      productsPage,
      cartPage,
      checkoutPage,
      page,
    }) => {
      await productsPage.addBackpackToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      await cartPage.clickCheckout();
      await page.waitForURL(/checkout-step-one\.html/);

      await checkoutPage.completeCheckout(
        testData.checkout.VALID_FIRST_NAME,
        testData.checkout.VALID_LAST_NAME,
        testData.checkout.VALID_POSTAL_CODE
      );

      await checkoutPage.verifyCheckoutOverviewPageIsDisplayed();
    });
  });

  test.describe('@regression Checkout Validation', () => {
    test('should show error for missing first name', async ({ productsPage, cartPage, checkoutPage, page }) => {
      await productsPage.addBackpackToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      await cartPage.clickCheckout();
      await page.waitForURL(/checkout-step-one\.html/);

      // Leave first name empty and fill other fields
      await checkoutPage.enterLastName(testData.checkout.VALID_LAST_NAME);
      await checkoutPage.enterPostalCode(testData.checkout.VALID_POSTAL_CODE);

      await checkoutPage.clickContinue();
      await checkoutPage.verifyErrorMessageIsDisplayed();
    });

    test('should show error for missing last name', async ({ productsPage, cartPage, checkoutPage, page }) => {
      await productsPage.addBackpackToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      await cartPage.clickCheckout();
      await page.waitForURL(/checkout-step-one\.html/);

      // Leave last name empty and fill other fields
      await checkoutPage.enterFirstName(testData.checkout.VALID_FIRST_NAME);
      await checkoutPage.enterPostalCode(testData.checkout.VALID_POSTAL_CODE);

      await checkoutPage.clickContinue();
      await checkoutPage.verifyErrorMessageIsDisplayed();
    });

    test('should show error for missing postal code', async ({ productsPage, cartPage, checkoutPage, page }) => {
      await productsPage.addBackpackToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      await cartPage.clickCheckout();
      await page.waitForURL(/checkout-step-one\.html/);

      // Leave postal code empty and fill other fields
      await checkoutPage.enterFirstName(testData.checkout.VALID_FIRST_NAME);
      await checkoutPage.enterLastName(testData.checkout.VALID_LAST_NAME);

      await checkoutPage.clickContinue();
      await checkoutPage.verifyErrorMessageIsDisplayed();
    });

    test('should allow user to retry after validation error', async ({
      productsPage,
      cartPage,
      checkoutPage,
      page,
    }) => {
      await productsPage.addBackpackToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      await cartPage.clickCheckout();
      await page.waitForURL(/checkout-step-one\.html/);

      // First attempt - missing first name
      await checkoutPage.enterLastName(testData.checkout.VALID_LAST_NAME);
      await checkoutPage.enterPostalCode(testData.checkout.VALID_POSTAL_CODE);
      await checkoutPage.clickContinue();
      await checkoutPage.verifyErrorMessageIsDisplayed();

      // Retry with all fields
      await checkoutPage.enterFirstName(testData.checkout.VALID_FIRST_NAME);
      await checkoutPage.clickContinue();
      await checkoutPage.verifyCheckoutOverviewPageIsDisplayed();
    });
  });

  test.describe('@smoke Cancel Checkout', () => {
    test('should cancel checkout and return to cart', async ({
      productsPage,
      cartPage,
      checkoutPage,
      page,
    }) => {
      await productsPage.addBackpackToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      await cartPage.clickCheckout();
      await page.waitForURL(/checkout-step-one\.html/);

      await checkoutPage.clickCancel();
      await page.waitForURL(/cart\.html/);
      await cartPage.verifyCartPageIsDisplayed();
    });
  });

  test.describe('@critical Complete Purchase', () => {
    test('should complete entire checkout process', async ({
      productsPage,
      cartPage,
      checkoutPage,
      orderConfirmationPage,
      page,
    }) => {
      // Add items to cart
      await productsPage.addBackpackToCart();
      await productsPage.addBikeLightToCart();

      // Go to cart
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      // Start checkout
      await cartPage.clickCheckout();
      await page.waitForURL(/checkout-step-one\.html/);

      // Enter information
      await checkoutPage.completeCheckout(
        testData.checkout.VALID_FIRST_NAME,
        testData.checkout.VALID_LAST_NAME,
        testData.checkout.VALID_POSTAL_CODE
      );

      // Finish checkout
      await checkoutPage.clickFinish();
      await page.waitForURL(/checkout-complete\.html/);

      // Verify order confirmation
      await orderConfirmationPage.verifyCheckoutCompletion();
    });

    test('should display order confirmation message', async ({
      productsPage,
      cartPage,
      checkoutPage,
      orderConfirmationPage,
      page,
    }) => {
      await productsPage.addBackpackToCart();
      await productsPage.clickCartLink();
      await page.waitForURL(/cart\.html/);

      await cartPage.clickCheckout();
      await page.waitForURL(/checkout-step-one\.html/);

      await checkoutPage.completeCheckout(
        testData.checkout.VALID_FIRST_NAME,
        testData.checkout.VALID_LAST_NAME,
        testData.checkout.VALID_POSTAL_CODE
      );

      await checkoutPage.clickFinish();
      await page.waitForURL(/checkout-complete\.html/);

      await orderConfirmationPage.verifyThankYouMessage();
    });
  });
});
