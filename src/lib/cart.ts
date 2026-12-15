export const CART_STORAGE_KEY = "lpv_cart";
export const MAX_QTY = 99;

export type CartItem = {
  key: string;
  id: string;
  name: string;
  flavor: string;
  price: number;
  qty: number;
};

export type CartInput = Pick<CartItem, "id" | "name" | "flavor" | "price">;

export function itemKey(id: string, flavor: string): string {
  return `${id}::${flavor}`;
}

function clampQty(qty: number): number {
  return Math.min(MAX_QTY, Math.max(1, Math.trunc(qty)));
}

/** Returns a new cart with the line added, or its quantity increased. */
export function addItem(
  cart: CartItem[],
  input: CartInput,
  qty = 1,
): CartItem[] {
  const key = itemKey(input.id, input.flavor);
  const amount = Math.max(1, Math.trunc(qty));
  const exists = cart.some((item) => item.key === key);

  if (!exists) {
    return [
      ...cart,
      {
        key,
        id: input.id,
        name: input.name,
        flavor: input.flavor,
        price: input.price,
        qty: clampQty(amount),
      },
    ];
  }

  return cart.map((item) =>
    item.key === key
      ? { ...item, qty: Math.min(MAX_QTY, item.qty + amount) }
      : item,
  );
}

/** Adds delta to a line. Lines that reach zero are removed. */
export function changeQty(
  cart: CartItem[],
  key: string,
  delta: number,
): CartItem[] {
  const index = cart.findIndex((item) => item.key === key);
  if (index === -1) return cart;

  const target = cart[index];
  if (!target) return cart;

  const nextQty = target.qty + Math.trunc(delta);
  if (nextQty <= 0) return cart.filter((_, i) => i !== index);

  const clamped = Math.min(MAX_QTY, nextQty);
  if (clamped === target.qty) return cart;

  return cart.map((item, i) => (i === index ? { ...item, qty: clamped } : item));
}

export function cartCount(cart: readonly CartItem[]): number {
  return cart.reduce((total, item) => total + item.qty, 0);
}

export function cartSubtotal(cart: readonly CartItem[]): number {
  return cart.reduce((total, item) => total + item.price * item.qty, 0);
}

/** True when the cart contains an item quoted over WhatsApp (price 0). */
export function hasQuoteItem(cart: readonly CartItem[]): boolean {
  return cart.some((item) => item.price <= 0);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** Validates untrusted data coming from localStorage. Invalid lines are dropped. */
export function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return [];

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(data)) return [];

  const items: CartItem[] = [];

  for (const entry of data) {
    if (!isRecord(entry)) continue;
    const { id, name, flavor, price, qty } = entry;

    if (
      typeof id !== "string" ||
      id.length === 0 ||
      typeof name !== "string" ||
      name.length === 0 ||
      typeof flavor !== "string" ||
      flavor.length === 0
    ) {
      continue;
    }
    if (typeof price !== "number" || !Number.isFinite(price) || price < 0) {
      continue;
    }
    if (typeof qty !== "number" || !Number.isFinite(qty) || qty < 1) {
      continue;
    }

    const key = itemKey(id, flavor);
    const existing = items.find((item) => item.key === key);
    if (existing) {
      existing.qty = Math.min(MAX_QTY, existing.qty + Math.trunc(qty));
      continue;
    }

    items.push({ key, id, name, flavor, price, qty: clampQty(qty) });
  }

  return items;
}
