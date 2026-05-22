import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Checkout Page Object
 * Handles all interactions with the checkout page
 */
export class CheckoutPage extends BasePage {
  // Selectors
  private readonly pageTitle = '.title';
  private readonly firstNameInput = 'input[placeholder="First Name"]';
  private readonly lastNameInput = 'input[placeholder="Last Name"]';
  private readonly postalCodeInput = 'input[placeholder="Zip/Postal Code"]';
  private readonly continueButton = 'input[value="Continue"]';
  private readonly cancelButton = 'a[data-test="cancel"]';
  private readonly errorMessage = '[data-test="error"]';
  private readonly summaryTitle = '.summary_info';
  private readonly finishButton = 'button[data-test="finish"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify checkout page is displayed
   */
  async verifyCheckoutPageIsDisplayed(): Promise<void> {
    await expect(this.page.locator(this.pageTitle)).toContainText('Checkout');
  }

  /**
   * Verify information step is displayed
   */
  async verifyCheckoutInformationStepIsDisplayed(): Promise<void> {
    await this.waitForElementVisible(this.firstNameInput);
    await expect(this.page.locator(this.firstNameInput)).toBeVisible();
    await expect(this.page.locator(this.lastNameInput)).toBeVisible();
    await expect(this.page.locator(this.postalCodeInput)).toBeVisible();
  }

  /**
   * Enter first name
   */
  async enterFirstName(firstName: string): Promise<void> {
    await this.fill(this.firstNameInput, firstName);
  }

  /**
   * Enter last name
   */
  async enterLastName(lastName: string): Promise<void> {
    await this.fill(this.lastNameInput, lastName);
  }

  /**
   * Enter postal code
   */
  async enterPostalCode(postalCode: string): Promise<void> {
    await this.fill(this.postalCodeInput, postalCode);
  }

  /**
   * Fill checkout information
   */
  async fillCheckoutInformation(
    firstName: string,
    lastName: string,
    postalCode: string
  ): Promise<void> {
    await this.enterFirstName(firstName);
    await this.enterLastName(lastName);
    await this.enterPostalCode(postalCode);
  }

  /**
   * Click continue button
   */
  async clickContinue(): Promise<void> {
    await this.click(this.continueButton);
  }

  /**
   * Click cancel button
   */
  async clickCancel(): Promise<void> {
    await this.click(this.cancelButton);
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
   * Verify checkout overview page is displayed
   */
  async verifyCheckoutOverviewPageIsDisplayed(): Promise<void> {
    await expect(this.page.locator(this.finishButton)).toBeVisible();
  }

  /**
   * Click finish button
   */
  async clickFinish(): Promise<void> {
    await this.click(this.finishButton);
  }

  /**
   * Complete checkout with user information
   */
  async completeCheckout(
    firstName: string,
    lastName: string,
    postalCode: string
  ): Promise<void> {
    await this.fillCheckoutInformation(firstName, lastName, postalCode);
    await this.clickContinue();
  }
}
