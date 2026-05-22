/**
 * Test Data and Fixtures
 * Contains all test data used across tests
 */

export const testUsers = {
  STANDARD_USER: 'standard_user',
  LOCKED_OUT_USER: 'locked_out_user',
  PROBLEM_USER: 'problem_user',
  PERFORMANCE_GLITCH_USER: 'performance_glitch_user',
  ERROR_USER: 'error_user',
  VISUAL_USER: 'visual_user',
};

export const testUserPasswords = {
  VALID_PASSWORD: 'secret_sauce',
};

export const testData = {
  products: {
    BACKPACK: {
      id: '1',
      name: 'Sauce Labs Backpack',
      price: '$29.99',
    },
    BIKE_LIGHT: {
      id: '0',
      name: 'Sauce Labs Bike Light',
      price: '$9.99',
    },
    BOLT_T_SHIRT: {
      id: '1',
      name: 'Sauce Labs Bolt T-Shirt',
      price: '$15.99',
    },
    FLEECE_JACKET: {
      id: '5',
      name: 'Sauce Labs Fleece Jacket',
      price: '$49.99',
    },
    ONESIE: {
      id: '6',
      name: 'Sauce Labs Onesie',
      price: '$7.99',
    },
    ALL_THINGS_T_SHIRT: {
      id: '2',
      name: 'Test.allTheThings() T-Shirt (Red)',
      price: '$15.99',
    },
  },
  checkout: {
    VALID_FIRST_NAME: 'John',
    VALID_LAST_NAME: 'Doe',
    VALID_POSTAL_CODE: '12345',
    INVALID_FIRST_NAME: '',
    INVALID_LAST_NAME: '',
    INVALID_POSTAL_CODE: '',
  },
};

export const errorMessages = {
  LOCKED_USER_ERROR: 'Sorry, this user has been locked out.',
  MISSING_USERNAME: 'Username is required',
  MISSING_PASSWORD: 'Password is required',
  INVALID_CREDENTIALS: 'Username and password do not match any user in this service',
  MISSING_FIRST_NAME: 'Error: First Name is required',
  MISSING_LAST_NAME: 'Error: Last Name is required',
  MISSING_POSTAL_CODE: 'Error: Postal Code is required',
};

export const urls = {
  LOGIN: '/',
  INVENTORY: '/inventory.html',
  PRODUCT_DETAILS: '/inventory-item.html',
  CART: '/cart.html',
  CHECKOUT: '/checkout-step-one.html',
  CHECKOUT_OVERVIEW: '/checkout-step-two.html',
  CONFIRMATION: '/checkout-complete.html',
};

export const sortOptions = {
  NAME_A_Z: 'az',
  NAME_Z_A: 'za',
  PRICE_LOW_HIGH: 'lohi',
  PRICE_HIGH_LOW: 'hilo',
};
