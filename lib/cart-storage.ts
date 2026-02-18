import type { Cart } from 'lib/shopify/types';

const CART_STORAGE_KEY = 'shopify-cart';

function isLocalStorageAvailable(): boolean {
  try {
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, '1');
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

export function saveCartToStorage(cart: Cart): void {
  if (!isLocalStorageAvailable()) return;
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Storage full or unavailable — silently fail
  }
}

export function getCartFromStorage(): Cart | null {
  if (typeof window === 'undefined' || !isLocalStorageAvailable()) return null;
  try {
    const data = localStorage.getItem(CART_STORAGE_KEY);
    return data ? (JSON.parse(data) as Cart) : null;
  } catch {
    return null;
  }
}

export function clearCartStorage(): void {
  if (!isLocalStorageAvailable()) return;
  try {
    localStorage.removeItem(CART_STORAGE_KEY);
  } catch {
    // Silently fail
  }
}
