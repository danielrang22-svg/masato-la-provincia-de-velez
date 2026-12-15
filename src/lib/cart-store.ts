import { CART_STORAGE_KEY, parseStoredCart, type CartItem } from "./cart";

/**
 * Tiny external store for the cart. It keeps the persisted cart outside React
 * so the first client render matches the prerendered HTML (empty cart) and
 * updates right after hydration through useSyncExternalStore.
 */
const EMPTY: CartItem[] = [];
let current: CartItem[] | null = null;
const listeners = new Set<() => void>();

function readStorage(): string | null {
  try {
    return window.localStorage.getItem(CART_STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStorage(items: CartItem[]): void {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Private mode or full storage: the cart still works for this visit.
  }
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getSnapshot(): CartItem[] {
  if (current === null) current = parseStoredCart(readStorage());
  return current;
}

export function getServerSnapshot(): CartItem[] {
  return EMPTY;
}

export function updateCart(updater: (items: CartItem[]) => CartItem[]): void {
  current = updater(getSnapshot());
  writeStorage(current);
  for (const listener of listeners) listener();
}

/** Test helper: forgets the in-memory cart so localStorage is read again. */
export function resetCartStore(): void {
  current = null;
  listeners.clear();
}
