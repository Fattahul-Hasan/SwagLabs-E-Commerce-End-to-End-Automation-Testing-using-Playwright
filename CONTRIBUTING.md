# Contributing to SauceDemo Automation Framework

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on code quality and testing best practices

## Getting Started

1. **Fork the repository** and clone it locally:
   ```bash
   git clone <your-fork-url>
   cd saucedemo-automation
   ```

2. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Install dependencies**:
   ```bash
   npm install
   npx playwright install --with-deps
   ```

## Development Workflow

### Before Making Changes

1. Ensure your branch is up to date with `main`
2. Check existing issues and pull requests to avoid duplication
3. Discuss major changes in an issue first

### Making Changes

1. Follow the existing code style and structure
2. Ensure all TypeScript files have proper types
3. Add meaningful comments for complex logic
4. Keep changes focused and related to the feature/fix

### Code Quality

- **Linting**: Run `npm run lint` before committing
- **Formatting**: Run `npm run format` for consistent formatting
- **Testing**: Ensure all tests pass with `npm test`

## Adding New Tests

### Test File Naming
- Follow the pattern: `<feature>.spec.ts`
- Place in the `tests/` directory

### Test Structure
```typescript
import { test, expect } from '../fixtures/pageFixtures';
import { testData, testUsers } from '../fixtures/testData';

test.describe('Feature Name Tests', () => {
  test.beforeEach(async ({ page, loginPage }) => {
    // Setup
  });

  test.describe('@smoke Smoke Tests', () => {
    test('should perform action', async ({ page, customPage }) => {
      // Test implementation
      expect(condition).toBe(expected);
    });
  });
});
```

### Test Guidelines
- Use descriptive test names
- Apply appropriate test tags (`@smoke`, `@critical`, `@regression`)
- Keep tests focused and independent
- Use fixtures for page objects
- Clean up after tests (logout, clear state)

## Adding New Page Objects

1. Create a new file in `src/pages/`:
   ```typescript
   import { Page, expect } from '@playwright/test';
   import { BasePage } from './BasePage';

   export class NewPage extends BasePage {
     private readonly selector = '.new-element';

     constructor(page: Page) {
       super(page);
     }

     async doSomething(): Promise<void> {
       await this.click(this.selector);
     }
   }
   ```

2. Add to `src/pages/index.ts`
3. Add fixture to `src/fixtures/pageFixtures.ts`

## Pull Request Process

1. **Before submitting**:
   ```bash
   npm run lint --fix
   npm run format
   npm test
   ```

2. **Create descriptive PR**:
   - Clear title explaining the changes
   - Description of what and why
   - Related issue numbers if applicable

3. **PR checklist**:
   - [ ] Code follows project style
   - [ ] All tests pass
   - [ ] No console errors/warnings
   - [ ] Documentation updated if needed
   - [ ] Commit messages are descriptive

## Commit Message Guidelines

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `test`: Adding or updating tests
- `docs`: Documentation changes
- `style`: Code formatting
- `refactor`: Code restructuring
- `chore`: Build/dependency updates

### Examples
```
feat(checkout): add email field to checkout form
fix(cart): resolve cart count not updating
test(products): add product filtering tests
docs(readme): update installation instructions
```

## Testing Your Changes

### Run All Tests
```bash
npm test
```

### Run Specific Test
```bash
npx playwright test tests/auth.spec.ts
```

### Run with UI
```bash
npm run test:ui
```

### Debug Specific Test
```bash
npx playwright test tests/auth.spec.ts --debug
```

## Reporting Issues

When reporting issues, include:
- Description of the problem
- Steps to reproduce
- Expected vs. actual behavior
- Environment details (OS, Node version, etc.)
- Screenshots/videos if applicable

## Performance Considerations

- Use efficient selectors
- Avoid unnecessary waits
- Leverage parallel execution
- Keep tests focused and minimal

## Documentation

- Update README.md for major changes
- Add JSDoc comments for public methods
- Include examples for complex features
- Keep CONTRIBUTING.md updated

## Review Process

1. Automated checks must pass
2. Code review by maintainers
3. Approval required before merging
4. Squash commits before merge

## Project Structure Maintenance

Keep the structure clean:
- Page objects in `src/pages/`
- Tests in `tests/`
- Utilities in `src/utils/`
- Test data in `src/fixtures/`

## Running Locally

For comprehensive testing before pushing:

```bash
# Install and setup
npm install
npx playwright install --with-deps

# Lint and format
npm run lint --fix
npm run format

# Run tests
npm test

# View report
npm run report
```

## Questions?

- Check existing documentation
- Review similar implementations
- Ask in pull request comments
- Create a discussion issue

## Thank You!

Your contributions help make this framework better for everyone. We appreciate your effort and time!

---

For more information, see the [README.md](README.md)
