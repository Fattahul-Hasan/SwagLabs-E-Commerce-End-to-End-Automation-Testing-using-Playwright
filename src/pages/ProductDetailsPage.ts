import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Product Details Page Object
 * Handles all interactions with the individual product detail page
 */
export class ProductDetailsPage extends BasePage {
  // Selectors
  private readonly productName = '[data-test="product-title"]';
  private readonly productPrice = '[data-test="inventory-item-price"]';
  private readonly productDescription = '.inventory_details_desc';
  private readonly productImage = '.inventory_details_img img';
  private readonly addToCartButton = 'button[data-test="add-to-cart"]';
  private readonly removeButton = 'button[data-test="remove"]';
  private readonly backButton = 'button[data-test="back-to-products"]';
  private readonly cartBadge = '.shopping_cart_badge';
  private readonly cartLink = '.shopping_cart_link';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify product details page is displayed
   */
  async verifyProductDetailsPageIsDisplayed(): Promise<void> {
    await this.waitForElementVisible(this.productName);
    await expect(this.page.locator(this.productName)).toBeVisible();
    await expect(this.page.locator(this.productPrice)).toBeVisible();
  }

  /**
   * Get product name
   */
  async getProductName(): Promise<string> {
    return await this.getText(this.productName);
  }

  /**
   * Get product price
   */
  async getProductPrice(): Promise<string> {
    return await this.getText(this.productPrice);
  }

  /**
   * Get product description
   */
  async getProductDescription(): Promise<string> {
    return await this.getText(this.productDescription);
  }

  /**
   * Verify product name
   */
  async verifyProductName(expectedName: string): Promise<void> {
    await this.verifyTextContent(this.productName, expectedName);
  }

  /**
   * Verify product price
   */
  async verifyProductPrice(expectedPrice: string): Promise<void> {
    await this.verifyTextContent(this.productPrice, expectedPrice);
  }

  /**
   * Add product to cart
   */
  async addToCart(): Promise<void> {
    await this.click(this.addToCartButton);
  }

  /**
   * Remove product from cart
   */
  async removeFromCart(): Promise<void> {
    await this.click(this.removeButton);
  }

  /**
   * Verify Add to Cart button is visible
   */
  async verifyAddToCartButtonIsVisible(): Promise<void> {
    await expect(this.page.locator(this.addToCartButton)).toBeVisible();
  }

  /**
   * Verify Remove button is visible
   */
  async verifyRemoveButtonIsVisible(): Promise<void> {
    await expect(this.page.locator(this.removeButton)).toBeVisible();
  }

  /**
   * Click back to products button
   */
  async clickBackToProducts(): Promise<void> {
    await this.click(this.backButton);
  }

  /**
   * Get cart item count
   */
  async getCartItemCount(): Promise<string> {
    return await this.getText(this.cartBadge);
  }

  /**
   * Click on cart link
   */
  async clickCartLink(): Promise<void> {
    await this.click(this.cartLink);
  }

  /**
   * Verify product image is loaded
   */
  async verifyProductImageIsLoaded(): Promise<void> {
    await expect(this.page.locator(this.productImage)).toBeVisible();
  }

  /**
   * Verify product details are complete
   */
  async verifyProductDetailsAreComplete(
    name: string,
    price: string,
    description: string
  ): Promise<void> {
    await this.verifyProductName(name);
    await this.verifyProductPrice(price);
    await this.verifyTextContent(this.productDescription, description);
  }
}
