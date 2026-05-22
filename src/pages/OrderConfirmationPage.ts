import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Order Confirmation Page Object
 * Handles all interactions with the order confirmation/thank you page
 */
export class OrderConfirmationPage extends BasePage {
  // Selectors
  private readonly pageTitle = '.title';
  private readonly completeHeader = '.complete-header';
  private readonly completeText = '.complete-text';
  private readonly backHomeButton = 'button[data-test="back-to-products"]';
  private readonly successMessage = 'h2:has-text("Thank you for your order!")';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify order confirmation page is displayed
   */
  async verifyOrderConfirmationPageIsDisplayed(): Promise<void> {
    await this.waitForElementVisible(this.successMessage);
    await expect(this.page.locator(this.successMessage)).toBeVisible();
  }

  /**
   * Verify thank you message
   */
  async verifyThankYouMessage(): Promise<void> {
    await expect(this.page.locator(this.completeHeader)).toContainText('Thank you');
  }

  /**
   * Get confirmation message text
   */
  async getConfirmationMessageText(): Promise<string> {
    return await this.getText(this.completeText);
  }

  /**
   * Verify confirmation message
   */
  async verifyConfirmationMessage(expectedMessage: string): Promise<void> {
    await this.verifyTextContent(this.completeText, expectedMessage);
  }

  /**
   * Click back home button
   */
  async clickBackHome(): Promise<void> {
    await this.click(this.backHomeButton);
  }

  /**
   * Verify back home button is visible
   */
  async verifyBackHomeButtonIsVisible(): Promise<void> {
    await expect(this.page.locator(this.backHomeButton)).toBeVisible();
  }

  /**
   * Verify checkout completion
   */
  async verifyCheckoutCompletion(): Promise<void> {
    await this.verifyOrderConfirmationPageIsDisplayed();
    await this.verifyThankYouMessage();
    await this.verifyBackHomeButtonIsVisible();
  }
}
