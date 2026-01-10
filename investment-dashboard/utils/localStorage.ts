/**
 * LocalStorage utility functions with error handling
 */

/**
 * Get item from localStorage with error handling
 */
export function getLocalStorageItem(key: string): string | null {
  if (typeof window === 'undefined') return null;
  
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.error(`Error reading from localStorage key "${key}":`, error);
    return null;
  }
}

/**
 * Set item in localStorage with error handling
 */
export function setLocalStorageItem(key: string, value: string): boolean {
  if (typeof window === 'undefined') return false;
  
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (error) {
    console.error(`Error writing to localStorage key "${key}":`, error);
    return false;
  }
}

/**
 * Remove item from localStorage with error handling
 */
export function removeLocalStorageItem(key: string): boolean {
  if (typeof window === 'undefined') return false;
  
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing from localStorage key "${key}":`, error);
    return false;
  }
}

/**
 * Watchlist storage utilities
 */
const WATCHLIST_KEY = 'investment-dashboard-watchlist';

export function getWatchlist(): string[] {
  const stored = getLocalStorageItem(WATCHLIST_KEY);
  if (!stored) return [];
  
  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addToWatchlist(symbol: string): void {
  const watchlist = getWatchlist();
  const upperSymbol = symbol.toUpperCase();
  
  if (!watchlist.includes(upperSymbol)) {
    watchlist.push(upperSymbol);
    setLocalStorageItem(WATCHLIST_KEY, JSON.stringify(watchlist));
  }
}

export function removeFromWatchlist(symbol: string): void {
  const watchlist = getWatchlist();
  const upperSymbol = symbol.toUpperCase();
  const filtered = watchlist.filter((s) => s !== upperSymbol);
  setLocalStorageItem(WATCHLIST_KEY, JSON.stringify(filtered));
}

export function isInWatchlist(symbol: string): boolean {
  const watchlist = getWatchlist();
  return watchlist.includes(symbol.toUpperCase());
}

