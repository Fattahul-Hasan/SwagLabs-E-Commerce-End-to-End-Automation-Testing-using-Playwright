# 🛒 SauceDemo E-Commerce Automation Testing Framework

Professional end-to-end automation testing framework for SauceDemo using **Playwright**, **TypeScript**, and **Page Object Model** architecture. **65+ tests** across 5 test suites with multi-browser support.

---

## ✨ Features

- 🔐 **Authentication** - Login flows, error handling, multiple user types
- 🛍️ **Product Browsing** - Listing, sorting, filtering, details
- 🛒 **Shopping Cart** - Add/remove, quantities, persistence
- 💳 **Checkout** - Shipping, payment, confirmation
- 🔄 **End-to-End** - Complete purchase workflows
- 📊 **65+ Test Cases** organized by functionality
- 🏛️ **Page Object Model** design pattern
- 🌐 **Multi-browser** support (Chrome, Firefox, WebKit)
- 🧩 **Custom Fixtures** for code reusability
- 📈 **TypeScript** with strict mode.

---

## 🚀 Quick Start

### Prerequisites

- Node.js 16+
- npm 7+
- Git

### Installation

```bash
# Clone repository
git clone <repository-url>
cd saucedemo-automation

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install --with-deps

# Run tests
npm test
```

---

## 📁 Project Structure

```
src/
├── pages/                    # Page Objects
│   ├── BasePage.ts, LoginPage.ts, ProductsPage.ts, etc.
├── fixtures/
│   ├── pageFixtures.ts, testData.ts
└── utils/
    └── TestUtils.ts

tests/
├── auth.spec.ts            # 18 authentication tests
├── products.spec.ts        # 15 product tests
├── cart.spec.ts           # 14 cart tests
├── checkout.spec.ts       # 13 checkout tests
└── e2e.spec.ts            # 5 end-to-end tests
```

---

## 🧪 Running Tests

```bash
# All tests
npm test

# Headed mode (see browser)
npm run test:headed

# UI mode (interactive)
npm run test:ui

# Debug mode
npm run test:debug

# Specific test suites
npm run test:smoke          # Smoke tests
npm run test:regression     # Regression tests
npm run test:critical       # Critical tests

# Specific browsers
npm run test:chrome
npm run test:firefox
npm run test:webkit

# View reports
npm run report
```

---

## 🏗️ Architecture

### Page Object Model Pattern

- **BasePage.ts** - Common methods and utilities
- **LoginPage, ProductsPage, CartPage**, etc. - Page-specific interactions
- **Type-safe** with full TypeScript support
- **Custom fixtures** for test setup

### Example Page Object

```typescript
export class LoginPage extends BasePage {
  async login(username: string, password: string) {
    await this.fillInput('input[name="user-name"]', username);
    await this.fillInput('input[name="password"]', password);
    await this.click('input#login-button');
  }
}
```

---

## 📊 Test Coverage

| Category       | Tests   | Details                         |
| -------------- | ------- | ------------------------------- |
| Authentication | 18      | Login flows, errors, user types |
| Products       | 15      | Listing, sorting, filtering     |
| Shopping Cart  | 14      | Add/remove, quantities          |
| Checkout       | 13      | Shipping, payment, confirmation |
| End-to-End     | 5       | Complete workflows              |
| **Total**      | **65+** | **Comprehensive coverage**      |

---

## 🛠️ Development

```bash
# Code quality
npm run lint                # Check linting
npm run lint:fix            # Fix issues
npm run format              # Format code

# Record tests
npm run codegen             # Interactive Playwright codegen
```

---

## 📚 Documentation

- [QUICK_START.md](QUICK_START.md) - 5-minute setup guide
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Complete overview
- [CONTRIBUTING.md](CONTRIBUTING.md) - How to contribute

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/feature-name`)
3. Commit changes (`git commit -m 'Add feature'`)
4. Push to branch (`git push origin feature/feature-name`)
5. Open a Pull Request

---

## 📝 License

MIT License - see [LICENSE](LICENSE) file

---

## 📦 Tech Stack

- **Playwright** 1.60+ - Browser automation
- **TypeScript** 5.3 - Type-safe JavaScript
- **Node.js** - JavaScript runtime
- **ESLint** - Code linting
- **Prettier** - Code formatting

---

## 💡 Key Metrics

- **Total Tests**: 65+
- **Test Suites**: 5
- **Lines of Code**: 2000+
- **Execution Time**: ~2-3 minutes (single browser)
- **Supported Browsers**: 3

---
