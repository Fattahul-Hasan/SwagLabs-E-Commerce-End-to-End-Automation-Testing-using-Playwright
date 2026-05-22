# Quick Start Guide

Get up and running with the SauceDemo Automation Framework in 5 minutes!

## Prerequisites

Make sure you have:
- Node.js 16+ ([download](https://nodejs.org/))
- npm 7+ (comes with Node.js)
- Git
- Code editor (VS Code recommended)

## Installation

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd saucedemo-automation
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Install Browsers
```bash
npx playwright install --with-deps
```

### Step 4: Setup Environment (Optional)
```bash
cp .env.example .env
```

## Running Tests

### Quick Start - Run All Tests
```bash
npm test
```

The test results will open in a browser automatically after completion.

### Run Smoke Tests Only (Fastest)
```bash
npm run test:smoke
```

### Run Tests with Browser Visible
```bash
npm run test:headed
```

### Run Tests with Interactive UI
```bash
npm run test:ui
```

### View Test Results
```bash
npm run report
```

## Project Structure

```
├── src/pages/          # Page Object Models
├── src/fixtures/       # Test data and fixtures
├── src/utils/          # Helper utilities
├── tests/              # Test specifications
├── playwright.config.ts # Playwright configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Dependencies
```

## First Test - Walk Through

1. **Open the test file:**
   ```
   tests/auth.spec.ts
   ```

2. **Find a simple test:**
   ```typescript
   test('should display login page with all elements', async ({ loginPage }) => {
     await loginPage.verifyLoginPageIsDisplayed();
     await loginPage.verifyCredentialsInfoIsVisible();
   });
   ```

3. **Run just this test:**
   ```bash
   npx playwright test auth.spec.ts
   ```

4. **View results in the report**

## Common Commands

```bash
# Run all tests
npm test

# Run tests in headed mode (see browser)
npm run test:headed

# Debug a specific test
npm run test:debug

# Run tests with UI
npm run test:ui

# Run only smoke tests
npm run test:smoke

# Run only critical path tests
npm run test:critical

# Check code quality
npm run lint

# Fix code formatting
npm run format

# View HTML test report
npm run report
```

## Key Concepts

### Page Object Model
Each page has a corresponding Page Object class:
- `LoginPage` - handles login interactions
- `ProductsPage` - handles product browsing
- `CartPage` - handles cart operations
- etc.

### Test Fixtures
Tests receive page objects automatically:
```typescript
test('example', async ({ loginPage, productsPage }) => {
  // Use page objects directly
  await loginPage.login(user, password);
});
```

### Test Tags
Tests are tagged for organization:
- `@smoke` - quick sanity tests
- `@critical` - important functionality
- `@regression` - edge cases

Filter tests by tag:
```bash
npm run test:smoke  # Run only smoke tests
```

## Making Your First Change

### Add a New Test

1. Open a test file like `tests/auth.spec.ts`
2. Add a new test in a `test.describe()` block:
   ```typescript
   test('should do something new', async ({ loginPage }) => {
     await loginPage.navigateToLoginPage();
     // Add your test steps
   });
   ```
3. Run the test:
   ```bash
   npm test
   ```

### Fix a Failing Test

1. Run the test in headed mode to see what's happening:
   ```bash
   npm run test:headed
   ```
2. Check the HTML report for screenshots/videos
3. Update selectors or page object methods as needed

## Debugging Tips

### Debug Mode
See the Playwright inspector:
```bash
npm run test:debug
```

### UI Mode
Run tests with interactive UI:
```bash
npm run test:ui
```

### View Failures
```bash
npm run report
```
Shows videos and screenshots of failed tests.

### Check Selectors
Use Playwright's codegen to generate selectors:
```bash
npm run codegen
```

## Test Users (Built-in)

SauceDemo provides test users:

| Username | Use Case |
|----------|----------|
| `standard_user` | Normal user (use this usually) |
| `locked_out_user` | Cannot login (test error handling) |
| `problem_user` | Has visual issues (test edge cases) |
| `performance_glitch_user` | Slow performance |

Password for all: `secret_sauce`

## Example Test Flow

```typescript
test('should complete purchase', async ({
  loginPage,      // Page object for login
  productsPage,   // Page object for products
  cartPage,       // Page object for cart
  checkoutPage,   // Page object for checkout
  page            // Playwright page
}) => {
  // 1. Login
  await page.goto('/');
  await loginPage.login('standard_user', 'secret_sauce');

  // 2. Browse products
  await productsPage.verifyProductsPageIsDisplayed();
  await productsPage.addBackpackToCart();

  // 3. Checkout
  await productsPage.clickCartLink();
  await cartPage.clickCheckout();
  await checkoutPage.completeCheckout('John', 'Doe', '12345');
});
```

## Folder Structure Explained

```
src/
  pages/           # One class per page
    BasePage.ts    # Shared functionality
    LoginPage.ts
    ProductsPage.ts
    etc.
  
  fixtures/
    testData.ts    # Test data constants
    pageFixtures.ts # Playwright fixtures
  
  utils/
    TestUtils.ts   # Helper functions

tests/             # Test files
  auth.spec.ts     # Authentication tests
  products.spec.ts # Product tests
  cart.spec.ts     # Cart tests
  checkout.spec.ts # Checkout tests
  e2e.spec.ts      # End-to-end tests
```

## Troubleshooting

### Tests fail with "element not found"
- Check if selectors in page objects are correct
- Verify the application is accessible at BASE_URL
- Try running in headed mode: `npm run test:headed`

### Tests are slow
- Run in parallel (already default)
- Check internet connection to SauceDemo site
- Reduce timeout values if needed

### Port already in use
- Playwright manages ports automatically
- Check if another test run is still active
- Kill process if needed

### Installation fails
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Ensure Node.js version is 16+

## Next Steps

1. ✅ Run tests successfully
2. 📖 Read the [README.md](README.md) for full documentation
3. 🏗️ Understand the Page Object Model pattern
4. 🧪 Write your first new test
5. 📤 Push to GitHub as a portfolio project

## Resources

- [Playwright Documentation](https://playwright.dev/)
- [SauceDemo App](https://www.saucedemo.com/)
- [Page Object Model Pattern](https://www.selenium.dev/documentation/en/guidelines_and_recommendations/page_object_models/)
- [TypeScript Guide](https://www.typescriptlang.org/docs/)

## Need Help?

1. Check the [README.md](README.md)
2. Review test examples in `tests/`
3. Check page objects in `src/pages/`
4. Enable debug mode: `npm run test:debug`
5. View test report: `npm run report`

## Welcome! 🎉

You're now ready to use the SauceDemo Automation Framework. Happy testing!

For more advanced topics, see the main [README.md](README.md) and [CONTRIBUTING.md](CONTRIBUTING.md)
