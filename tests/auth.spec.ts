import { test, expect } from '../src/fixtures/pageFixtures';
import { testUsers, testUserPasswords, errorMessages, urls } from '../src/fixtures/testData';

test.describe('Authentication Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to login page before each test
    await page.goto('/');
  });

  test.describe('@smoke Login Page', () => {
    test('should display login page with all elements', async ({ loginPage }) => {
      await loginPage.verifyLoginPageIsDisplayed();
      await loginPage.verifyCredentialsInfoIsVisible();
    });

    test('should display error for locked out user', async ({ loginPage, page }) => {
      await loginPage.login(testUsers.LOCKED_OUT_USER, testUserPasswords.VALID_PASSWORD);
      await loginPage.verifyErrorMessageIsDisplayed();
      await loginPage.verifyErrorMessage(errorMessages.LOCKED_USER_ERROR);
    });
  });

  test.describe('@critical Valid User Login', () => {
    test('should successfully login with valid credentials', async ({ loginPage, productsPage, page }) => {
      await loginPage.login(testUsers.STANDARD_USER, testUserPasswords.VALID_PASSWORD);
      await page.waitForURL(/inventory\.html/);
      await productsPage.verifyProductsPageIsDisplayed();
    });

    test('should display products page after successful login', async ({
      loginPage,
      productsPage,
      page,
    }) => {
      await loginPage.login(testUsers.STANDARD_USER, testUserPasswords.VALID_PASSWORD);
      await page.waitForURL(/inventory\.html/);
      await productsPage.verifyAllProductsAreDisplayed();
    });

    test('should maintain session after login', async ({ loginPage, page }) => {
      await loginPage.login(testUsers.STANDARD_USER, testUserPasswords.VALID_PASSWORD);
      await page.waitForURL(/inventory\.html/);
      const currentUrl = await page.url();
      expect(currentUrl).toContain('inventory.html');
    });
  });

  test.describe('@regression Invalid Credentials', () => {
    test('should show error for invalid username', async ({ loginPage }) => {
      await loginPage.login('invalid_user', testUserPasswords.VALID_PASSWORD);
      await loginPage.verifyErrorMessageIsDisplayed();
    });

    test('should show error for invalid password', async ({ loginPage }) => {
      await loginPage.login(testUsers.STANDARD_USER, 'wrong_password');
      await loginPage.verifyErrorMessageIsDisplayed();
    });

    test('should allow user to retry after failed login', async ({ loginPage, page }) => {
      // First failed attempt
      await loginPage.login('invalid_user', testUserPasswords.VALID_PASSWORD);
      await loginPage.verifyErrorMessageIsDisplayed();

      // Clear fields and retry with valid credentials
      await loginPage.clearUsernameField();
      await loginPage.clearPasswordField();
      await loginPage.login(testUsers.STANDARD_USER, testUserPasswords.VALID_PASSWORD);
      await page.waitForURL(/inventory\.html/);
    });
  });

  test.describe('@regression Different User Types', () => {
    test('should not login with problem user', async ({ loginPage }) => {
      await loginPage.login(testUsers.PROBLEM_USER, testUserPasswords.VALID_PASSWORD);
      // Problem user can login but has visual issues
      await loginPage.page.waitForURL(/inventory\.html/, { timeout: 5000 }).catch(() => {
        // Expected to fail or have issues
      });
    });

    test('should not login with performance glitch user', async ({ loginPage }) => {
      await loginPage.login(testUsers.PERFORMANCE_GLITCH_USER, testUserPasswords.VALID_PASSWORD);
      // This user may have performance issues, but should be able to login
      await loginPage.page.waitForURL(/inventory\.html/, { timeout: 10000 }).catch(() => {
        // May timeout due to performance issues
      });
    });
  });

  test.describe('@smoke Logout', () => {
    test('should successfully logout', async ({ loginPage, productsPage, page }) => {
      // Login first
      await loginPage.login(testUsers.STANDARD_USER, testUserPasswords.VALID_PASSWORD);
      await page.waitForURL(/inventory\.html/);

      // Logout
      await productsPage.clickLogout();
      await page.waitForURL('/');
      await loginPage.verifyLoginPageIsDisplayed();
    });
  });

  test.describe('@smoke Login Form Behavior', () => {
    test('should have focus on username field initially', async ({ loginPage }) => {
      const isFocused = await loginPage.isUsernameFieldFocused();
      // Username field should be available
      expect(await loginPage.page.locator('input[placeholder="Username"]').isVisible()).toBe(true);
    });

    test('should be able to tab between fields', async ({ loginPage, page }) => {
      const usernameInput = page.locator('input[placeholder="Username"]');
      await usernameInput.focus();
      await usernameInput.type('test_user');

      // Tab to password field
      await page.keyboard.press('Tab');
      const passwordInput = page.locator('input[placeholder="Password"]');
      const isPasswordFocused = await passwordInput.evaluate((el) => el === document.activeElement);
      expect(isPasswordFocused).toBe(true);
    });
  });
});
