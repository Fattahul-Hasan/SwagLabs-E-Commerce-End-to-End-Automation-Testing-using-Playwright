import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Cart Page Object
 * Handles all interactions with the shopping cart page
 */
export class CartPage extends BasePage {
  // Selectors
  private readonly pageTitle = '.title';
  private readonly cartItem = '.cart_item';
  private readonly cartItemName = (index: number) => `${this.cartItem}:nth-child(${index}) .inventory_item_name`;
  private readonly cartItemPrice = (index: number) => `${this.cartItem}:nth-child(${index}) .inventory_item_price`;
  private readonly cartItemQuantity = (index: number) => `${this.cartItem}:nth-child(${index}) .cart_quantity`;
  private readonly removeButton = (index: number) => `${this.cartItem}:nth-child(${index}) button`;
  private readonly continueShoppingButton = 'button[data-test="continue-shopping"]';
  private readonly checkoutButton = 'button[data-test="checkout"]';
  private readonly cartBadge = '.shopping_cart_badge';
  private readonly emptyCartMessage = '.cart_empty_cont';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify cart page is displayed
   */
  async verifyCartPageIsDisplayed(): Promise<void> {
    await expect(this.page.locator(this.pageTitle)).toContainText('Your Cart');
  }

  /**
   * Get number of items in cart
   */
  async getCartItemCount(): Promise<number> {
    return await this.getElementCount(this.cartItem);
  }

  /**
   * Get cart item name at index
   */
  async getCartItemName(index: number = 1): Promise<string> {
    return await this.getText(this.cartItemName(index));
  }

  /**
   * Get cart item price at index
   */
  async getCartItemPrice(index: number = 1): Promise<string> {
    return await this.getText(this.cartItemPrice(index));
  }

  /**
   * Get cart item quantity at index
   */
  async getCartItemQuantity(index: number = 1): Promise<string> {
    return await this.getText(this.cartItemQuantity(index));
  }

  /**
   * Remove item from cart by index
   */
  async removeItemFromCart(index: number = 1): Promise<void> {
    await this.click(this.removeButton(index));
  }

  /**
   * Verify item is in cart
   */
  async verifyItemIsInCart(itemName: string): Promise<void> {
    await expect(this.page.locator(`text=${itemName}`)).toBeVisible();
  }

  /**
   * Verify item is not in cart
   */
  async verifyItemIsNotInCart(itemName: string): Promise<boolean> {
    const items = await this.getCartItemCount();
    return items === 0;
  }

  /**
   * Click continue shopping button
   */
  async clickContinueShopping(): Promise<void> {
    await this.click(this.continueShoppingButton);
  }

  /**
   * Click checkout button
   */
  async clickCheckout(): Promise<void> {
    await this.click(this.checkoutButton);
  }

  /**
   * Verify cart is empty
   */
  async verifyCartIsEmpty(): Promise<void> {
    const itemCount = await this.getCartItemCount();
    expect(itemCount).toBe(0);
  }

  /**
   * Verify all items in cart
   */
  async verifyAllItemsInCart(itemNames: string[]): Promise<void> {
    for (const itemName of itemNames) {
      await this.verifyItemIsInCart(itemName);
    }
  }

  /**
   * Get all cart items
   */
  async getAllCartItems(): Promise<string[]> {
    const count = await this.getCartItemCount();
    const items: string[] = [];
    for (let i = 1; i <= count; i++) {
      const name = await this.getCartItemName(i);
      items.push(name);
    }
    return items;
  }

  /**
   * Verify cart has specific number of items
   */
  async verifyCartHasItems(expectedCount: number): Promise<void> {
    const actualCount = await this.getCartItemCount();
    expect(actualCount).toBe(expectedCount);
  }
}
