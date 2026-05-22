import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Login Page Object
 * Handles all interactions with the SauceDemo login page
 */
export class LoginPage extends BasePage {
  // Selectors
  private readonly usernameInput = 'input[placeholder="Username"]';
  private readonly passwordInput = 'input[placeholder="Password"]';
  private readonly loginButton = 'input[type="submit"]';
  private readonly errorMessage = '[data-test="error"]';
  private readonly acceptedUsersHeading = 'h4:has-text("Accepted usernames are:")';
  private readonly passwordHeading = 'h4:has-text("Password for all users:")';
  private readonly loginForm = '.login-box';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to the login page
   */
  async navigateToLoginPage(): Promise<void> {
    await this.navigate('');
    await this.waitForElementVisible(this.loginForm);
  }

  /**
   * Verify that the login page is displayed
   */
  async verifyLoginPageIsDisplayed(): Promise<void> {
    await expect(this.page.locator(this.usernameInput)).toBeVisible();
    await expect(this.page.locator(this.passwordInput)).toBeVisible();
    await expect(this.page.locator(this.loginButton)).toBeVisible();
  }

  /**
   * Enter username
   */
  async enterUsername(username: string): Promise<void> {
    await this.fill(this.usernameInput, username);
  }

  /**
   * Enter password
   */
  async enterPassword(password: string): Promise<void> {
    await this.fill(this.passwordInput, password);
  }

  /**
   * Click the login button
   */
  async clickLoginButton(): Promise<void> {
    await this.click(this.loginButton);
  }

  /**
   * Perform login with username and password
   */
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Verify error message is displayed
   */
  async verifyErrorMessageIsDisplayed(): Promise<void> {
    await expect(this.page.locator(this.errorMessage)).toBeVisible();
  }

  /**
   * Get error message text
   */
  async getErrorMessageText(): Promise<string> {
    return await this.getText(this.errorMessage);
  }

  /**
   * Verify specific error message
   */
  async verifyErrorMessage(expectedMessage: string): Promise<void> {
    await this.verifyTextContent(this.errorMessage, expectedMessage);
  }

  /**
   * Clear username field
   */
  async clearUsernameField(): Promise<void> {
    await this.page.locator(this.usernameInput).clear();
  }

  /**
   * Clear password field
   */
  async clearPasswordField(): Promise<void> {
    await this.page.locator(this.passwordInput).clear();
  }

  /**
   * Verify credentials information is visible
   */
  async verifyCredentialsInfoIsVisible(): Promise<void> {
    await expect(this.page.locator(this.acceptedUsersHeading)).toBeVisible();
    await expect(this.page.locator(this.passwordHeading)).toBeVisible();
  }

  /**
   * Check if username input has focus
   */
  async isUsernameFieldFocused(): Promise<boolean> {
    const focused = await this.page.evaluate(() => document.activeElement?.getAttribute('placeholder'));
    return focused === 'Username';
  }
}
