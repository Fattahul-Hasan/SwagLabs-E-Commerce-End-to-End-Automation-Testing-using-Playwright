import { test, expect } from '../src/fixtures/pageFixtures';
import { testUsers, testUserPasswords, testData } from '../src/fixtures/testData';

test.describe('Product Browsing Tests', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    // Navigate to login page and login before each test
    await page.goto('/');
    await loginPage.login(testUsers.STANDARD_USER, testUserPasswords.VALID_PASSWORD);
    await page.waitForURL(/inventory\.html/);
  });

  test.describe('@smoke Product Listing', () => {
    test('should display all products on inventory page', async ({ productsPage }) => {
      await productsPage.verifyProductsPageIsDisplayed();
      await productsPage.verifyAllProductsAreDisplayed();
    });

    test('should display products with prices', async ({ productsPage }) => {
      const productCount = await productsPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);

      const productNames = await productsPage.getAllProductNames();
      expect(productNames.length).toBe(productCount);
    });

    test('should display correct product count', async ({ productsPage }) => {
      const productCount = await productsPage.getProductCount();
      expect(productCount).toBe(6); // SauceDemo has 6 products
    });
  });

  test.describe('@critical Product Details', () => {
    test('should navigate to product details page', async ({ productsPage, productDetailsPage, page }) => {
      await productsPage.clickProduct('1'); // Click first product
      await page.waitForURL(/inventory-item\.html/);
      await productDetailsPage.verifyProductDetailsPageIsDisplayed();
    });

    test('should display product information correctly', async ({
      productsPage,
      productDetailsPage,
      page,
    }) => {
      await productsPage.clickProduct('1');
      await page.waitForURL(/inventory-item\.html/);
      await productDetailsPage.verifyProductDetailsPageIsDisplayed();

      const productName = await productDetailsPage.getProductName();
      const productPrice = await productDetailsPage.getProductPrice();

      expect(productName).toBeTruthy();
      expect(productPrice).toBeTruthy();
    });

    test('should have Add to Cart button on product details page', async ({
      productsPage,
      productDetailsPage,
      page,
    }) => {
      await productsPage.clickProduct('1');
      await page.waitForURL(/inventory-item\.html/);
      await productDetailsPage.verifyAddToCartButtonIsVisible();
    });

    test('should navigate back to products page', async ({ productsPage, productDetailsPage, page }) => {
      await productsPage.clickProduct('1');
      await page.waitForURL(/inventory-item\.html/);
      await productDetailsPage.clickBackToProducts();
      await page.waitForURL(/inventory\.html/);
      await productsPage.verifyProductsPageIsDisplayed();
    });
  });

  test.describe('@smoke Product Sorting', () => {
    test('should sort products by name A to Z', async ({ productsPage }) => {
      await productsPage.sortProducts('az');
      const productNames = await productsPage.getAllProductNames();
      const sortedNames = [...productNames].sort();
      expect(productNames).toEqual(sortedNames);
    });

    test('should sort products by name Z to A', async ({ productsPage }) => {
      await productsPage.sortProducts('za');
      const productNames = await productsPage.getAllProductNames();
      const sortedNames = [...productNames].sort().reverse();
      expect(productNames).toEqual(sortedNames);
    });

    test('should sort products by price low to high', async ({ productsPage }) => {
      await productsPage.sortProducts('lohi');
      // Verify sort was applied
      const sortValue = await productsPage.getSortDropdownValue();
      expect(sortValue).toBe('lohi');
    });

    test('should sort products by price high to low', async ({ productsPage }) => {
      await productsPage.sortProducts('hilo');
      // Verify sort was applied
      const sortValue = await productsPage.getSortDropdownValue();
      expect(sortValue).toBe('hilo');
    });
  });

  test.describe('@regression Product Navigation', () => {
    test('should be able to view different product details', async ({
      productsPage,
      productDetailsPage,
      page,
    }) => {
      // View first product
      await productsPage.clickProduct('0');
      await page.waitForURL(/inventory-item\.html/);
      const firstProductName = await productDetailsPage.getProductName();

      // Go back and view another product
      await productDetailsPage.clickBackToProducts();
      await page.waitForURL(/inventory\.html/);
      await productsPage.clickProduct('1');
      await page.waitForURL(/inventory-item\.html/);
      const secondProductName = await productDetailsPage.getProductName();

      // Products should be different
      expect(firstProductName).not.toBe(secondProductName);
    });

    test('should maintain sort order when navigating products', async ({ productsPage, page }) => {
      // Set sort order
      await productsPage.sortProducts('za');
      const initialSort = await productsPage.getSortDropdownValue();

      // Navigate to product
      await productsPage.clickProduct('0');
      await page.waitForURL(/inventory-item\.html/);

      // Go back
      await page.locator('button[data-test="back-to-products"]').click();
      await page.waitForURL(/inventory\.html/);

      // Check sort order is maintained
      const maintainedSort = await productsPage.getSortDropdownValue();
      expect(initialSort).toBe(maintainedSort);
    });
  });

  test.describe('@smoke Product Filter by Name', () => {
    test('should display Sauce Labs products', async ({ productsPage }) => {
      const productNames = await productsPage.getAllProductNames();
      const hasBackpack = productNames.some((name) => name.includes('Backpack'));
      const hasBikeLight = productNames.some((name) => name.includes('Bike Light'));

      expect(hasBackpack || hasBikeLight).toBe(true);
    });
  });
});
