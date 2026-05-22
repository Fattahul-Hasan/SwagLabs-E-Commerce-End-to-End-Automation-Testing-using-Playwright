import { Page, expect, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Products/Inventory Page Object
 * Handles all interactions with the SauceDemo products listing page
 */
export class ProductsPage extends BasePage {
  // Selectors
  private readonly pageTitle = '.title';
  private readonly productList = '.inventory_list';
  private readonly productItem = '.inventory_item';
  private readonly productName = (id: string) => `a[data-test="item-${id}-title-link"]`;
  private readonly productPrice = (id: string) => `[data-test="inventory-item-price"]`;
  private readonly addToCartButton = (id: string) => `button[data-test="add-to-cart-sauce-labs-backpack"]`;
  private readonly removeButton = (id: string) => `button[data-test="remove-sauce-labs-backpack"]`;
  private readonly sortDropdown = '[data-test="product-sort-container"]';
  private readonly cartBadge = '.shopping_cart_badge';
  private readonly cartLink = '.shopping_cart_link';
  private readonly menuButton = 'button[id="react-burger-menu-btn"]';
  private readonly logoutLink = 'a[data-test="logout-sidebar-link"]';
  private readonly allItemsLink = 'a[data-test="inventory-sidebar-link"]';
  private readonly aboutLink = 'a[data-test="about-sidebar-link"]';
  private readonly backpackAddToCart = 'button[data-test="add-to-cart-sauce-labs-backpack"]';
  private readonly bikeLightAddToCart = 'button[data-test="add-to-cart-sauce-labs-bike-light"]';
  private readonly boltTShirtAddToCart = 'button[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify that the products page is displayed
   */
  async verifyProductsPageIsDisplayed(): Promise<void> {
    await this.waitForElementVisible(this.productList);
    await expect(this.page.locator(this.pageTitle)).toContainText('Products');
  }

  /**
   * Get all product items
   */
  async getAllProducts(): Promise<Locator> {
    return this.page.locator(this.productItem);
  }

  /**
   * Get product count
   */
  async getProductCount(): Promise<number> {
    return await this.getElementCount(this.productItem);
  }

  /**
   * Get product price by ID
   */
  async getProductPrice(productId: string): Promise<string> {
    const priceText = await this.getText(
      `.inventory_item:has(a[data-test="item-${productId}-title-link"]) .inventory_item_price`
    );
    return priceText;
  }

  /**
   * Click on product by ID
   */
  async clickProduct(productId: string): Promise<void> {
    await this.click(`a[data-test="item-${productId}-title-link"]`);
  }

  /**
   * Click on product by name
   */
  async clickProductByName(productName: string): Promise<void> {
    await this.click(`a:has-text("${productName}")`);
  }

  /**
   * Add product to cart by button selector
   */
  async addProductToCart(buttonSelector: string): Promise<void> {
    await this.click(buttonSelector);
  }

  /**
   * Add Backpack to cart
   */
  async addBackpackToCart(): Promise<void> {
    await this.addProductToCart(this.backpackAddToCart);
  }

  /**
   * Add Bike Light to cart
   */
  async addBikeLightToCart(): Promise<void> {
    await this.addProductToCart(this.bikeLightAddToCart);
  }

  /**
   * Add Bolt T-Shirt to cart
   */
  async addBoltTShirtToCart(): Promise<void> {
    await this.addProductToCart(this.boltTShirtAddToCart);
  }

  /**
   * Remove product from cart
   */
  async removeProductFromCart(buttonSelector: string): Promise<void> {
    await this.click(buttonSelector);
  }

  /**
   * Get cart item count
   */
  async getCartItemCount(): Promise<string> {
    return await this.getText(this.cartBadge);
  }

  /**
   * Verify cart badge is displayed
   */
  async verifyCartBadgeIsDisplayed(): Promise<void> {
    await expect(this.page.locator(this.cartBadge)).toBeVisible();
  }

  /**
   * Click on cart link
   */
  async clickCartLink(): Promise<void> {
    await this.click(this.cartLink);
  }

  /**
   * Sort products
   */
  async sortProducts(sortOption: string): Promise<void> {
    await this.page.selectOption(this.sortDropdown, sortOption);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get sort dropdown value
   */
  async getSortDropdownValue(): Promise<string> {
    return await this.page.inputValue(this.sortDropdown);
  }

  /**
   * Verify product is in cart (by checking Remove button presence)
   */
  async verifyProductIsInCart(buttonSelector: string): Promise<void> {
    await expect(this.page.locator(buttonSelector)).toContainText('Remove');
  }

  /**
   * Open menu
   */
  async openMenu(): Promise<void> {
    await this.click(this.menuButton);
  }

  /**
   * Click logout
   */
  async clickLogout(): Promise<void> {
    await this.openMenu();
    await this.click(this.logoutLink);
  }

  /**
   * Click About
   */
  async clickAbout(): Promise<void> {
    await this.openMenu();
    await this.click(this.aboutLink);
  }

  /**
   * Get first product name
   */
  async getFirstProductName(): Promise<string> {
    return await this.getText('.inventory_item:first-child .inventory_item_name');
  }

  /**
   * Get all product names
   */
  async getAllProductNames(): Promise<string[]> {
    const count = await this.getProductCount();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      const name = await this.getText(`.inventory_item:nth-child(${i + 1}) .inventory_item_name`);
      names.push(name);
    }
    return names;
  }

  /**
   * Verify all products are displayed
   */
  async verifyAllProductsAreDisplayed(): Promise<void> {
    const productCount = await this.getProductCount();
    expect(productCount).toBeGreaterThan(0);
  }
}
