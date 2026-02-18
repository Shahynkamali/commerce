import type { Money, Image } from 'lib/shopify/types';

const STORAGE_KEY = 'recently-viewed-products';
const MAX_ITEMS = 10;

export type RecentlyViewedProduct = {
  handle: string;
  title: string;
  price: Money;
  featuredImage: Image;
};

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

export function getRecentlyViewed(): RecentlyViewedProduct[] {
  if (typeof window === 'undefined' || !isLocalStorageAvailable()) return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? (JSON.parse(data) as RecentlyViewedProduct[]) : [];
  } catch {
    return [];
  }
}

export function addRecentlyViewed(product: RecentlyViewedProduct): void {
  if (!isLocalStorageAvailable()) return;
  try {
    const items = getRecentlyViewed().filter((p) => p.handle !== product.handle);
    items.unshift(product);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, MAX_ITEMS)));
  } catch {
    // Storage full or unavailable — silently fail
  }
}
