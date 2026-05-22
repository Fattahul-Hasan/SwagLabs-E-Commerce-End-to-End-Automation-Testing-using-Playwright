import { Page } from '@playwright/test';

/**
 * Utility class with common helper methods
 */
export class TestUtils {
  /**
   * Wait for a specific amount of time
   */
  static async delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Generate random string
   */
  static generateRandomString(length: number = 10): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Generate random email
   */
  static generateRandomEmail(): string {
    return `test_${this.generateRandomString(8)}@example.com`;
  }

  /**
   * Format currency
   */
  static formatCurrency(amount: number): string {
    return `$${amount.toFixed(2)}`;
  }

  /**
   * Extract price from string
   */
  static extractPrice(priceString: string): number {
    const match = priceString.match(/\d+\.\d{2}/);
    return match ? parseFloat(match[0]) : 0;
  }

  /**
   * Calculate cart total
   */
  static calculateTotal(prices: string[]): number {
    return prices.reduce((sum, price) => sum + this.extractPrice(price), 0);
  }

  /**
   * Get current date in YYYY-MM-DD format
   */
  static getCurrentDate(): string {
    const date = new Date();
    return date.toISOString().split('T')[0];
  }

  /**
   * Get current timestamp
   */
  static getCurrentTimestamp(): string {
    return new Date().toISOString();
  }

  /**
   * Compare two strings (case-insensitive)
   */
  static compareStrings(str1: string, str2: string): boolean {
    return str1.toLowerCase().trim() === str2.toLowerCase().trim();
  }

  /**
   * Check if string contains substring (case-insensitive)
   */
  static stringContains(str: string, substring: string): boolean {
    return str.toLowerCase().includes(substring.toLowerCase());
  }

  /**
   * Retry a function multiple times
   */
  static async retry<T>(
    fn: () => Promise<T>,
    maxAttempts: number = 3,
    delayMs: number = 1000
  ): Promise<T> {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await fn();
      } catch (error) {
        if (attempt === maxAttempts) {
          throw error;
        }
        await this.delay(delayMs);
      }
    }
    throw new Error('Retry failed');
  }

  /**
   * Get all console messages
   */
  static async getConsoleMessages(page: Page): Promise<string[]> {
    const messages: string[] = [];
    page.on('console', (msg) => messages.push(msg.text()));
    return messages;
  }

  /**
   * Get page performance metrics
   */
  static async getPerformanceMetrics(page: Page): Promise<Record<string, any>> {
    return await page.evaluate(() => {
      const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      return {
        domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
        loadComplete: perfData.loadEventEnd - perfData.loadEventStart,
        totalTime: perfData.loadEventEnd - perfData.fetchStart,
      };
    });
  }

  /**
   * Compare two objects (deep comparison)
   */
  static deepEqual(obj1: any, obj2: any): boolean {
    return JSON.stringify(obj1) === JSON.stringify(obj2);
  }

  /**
   * Parse URL and get query parameters
   */
  static getUrlParams(url: string): Record<string, string> {
    const params = new URL(url).searchParams;
    const result: Record<string, string> = {};
    params.forEach((value, key) => {
      result[key] = value;
    });
    return result;
  }
}
