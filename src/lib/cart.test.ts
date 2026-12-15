import { describe, expect, it } from "vitest";
import {
  CART_STORAGE_KEY,
  MAX_QTY,
  addItem,
  cartCount,
  cartSubtotal,
  changeQty,
  hasQuoteItem,
  itemKey,
  parseStoredCart,
  type CartItem,
} from "./cart";

const garrafa5 = {
  id: "garrafa-5l",
  name: "Garrafa 5 Litros",
  flavor: "Arroz Solo",
  price: 35000,
};
const botella1 = {
  id: "botella-1l",
  name: "Botella 1 Litro",
  flavor: "Arroz con Piña",
  price: 8000,
};
const mantecada = {
  id: "mantecada-encargo",
  name: "Mantecada Artesanal",
  flavor: "Por encargo",
  price: 0,
};

describe("cart operations", () => {
  it("adds a new item with qty 1 and a composite key", () => {
    expect(addItem([], garrafa5)).toEqual([
      { key: "garrafa-5l::Arroz Solo", ...garrafa5, qty: 1 },
    ]);
  });

  it("increments qty when adding the same product and flavor", () => {
    const cart = addItem(addItem([], garrafa5), garrafa5);
    expect(cart).toHaveLength(1);
    expect(cart[0]?.qty).toBe(2);
  });

  it("keeps separate lines for different flavors of the same product", () => {
    const cart = addItem(addItem([], garrafa5), {
      ...garrafa5,
      flavor: "Arroz con Piña",
    });
    expect(cart.map((item) => item.key)).toEqual([
      "garrafa-5l::Arroz Solo",
      "garrafa-5l::Arroz con Piña",
    ]);
  });

  it("does not mutate the previous cart", () => {
    const empty: CartItem[] = [];
    addItem(empty, garrafa5);
    expect(empty).toEqual([]);
  });

  it("changes quantity by delta and removes the line at zero", () => {
    const cart = addItem([], garrafa5);
    const key = itemKey(garrafa5.id, garrafa5.flavor);
    expect(changeQty(cart, key, 1)[0]?.qty).toBe(2);
    expect(changeQty(cart, key, -1)).toEqual([]);
  });

  it("ignores unknown keys and caps quantity at MAX_QTY", () => {
    const cart = addItem([], garrafa5);
    const key = itemKey(garrafa5.id, garrafa5.flavor);
    expect(changeQty(cart, "missing", 1)).toBe(cart);

    let big = cart;
    for (let i = 0; i < MAX_QTY + 20; i += 1) {
      big = changeQty(big, key, 1);
    }
    expect(big[0]?.qty).toBe(MAX_QTY);
  });

  it("summarises count, subtotal and quote items", () => {
    let cart = addItem(addItem(addItem([], garrafa5), garrafa5), botella1);
    expect(cartCount(cart)).toBe(3);
    expect(cartSubtotal(cart)).toBe(78000);
    expect(hasQuoteItem(cart)).toBe(false);

    cart = addItem(cart, mantecada);
    expect(cartCount(cart)).toBe(4);
    expect(cartSubtotal(cart)).toBe(78000);
    expect(hasQuoteItem(cart)).toBe(true);
  });

  it("uses the storage key the landing persisted before", () => {
    expect(CART_STORAGE_KEY).toBe("lpv_cart");
  });
});

describe("parseStoredCart", () => {
  it("returns an empty cart for missing or invalid data", () => {
    expect(parseStoredCart(null)).toEqual([]);
    expect(parseStoredCart("not json")).toEqual([]);
    expect(parseStoredCart('{"a":1}')).toEqual([]);
  });

  it("keeps valid items and drops malformed ones", () => {
    const raw = JSON.stringify([
      {
        key: "garrafa-5l::Arroz Solo",
        id: "garrafa-5l",
        name: "Garrafa 5 Litros",
        flavor: "Arroz Solo",
        price: 35000,
        qty: 2,
      },
      { key: "bad", id: "x", name: "X", flavor: "Y", price: "35000", qty: 1 },
      { key: "no-qty", id: "x", name: "X", flavor: "Y", price: 1000, qty: 0 },
      null,
    ]);
    const parsed = parseStoredCart(raw);
    expect(parsed).toHaveLength(1);
    expect(parsed[0]?.qty).toBe(2);
  });

  it("clamps stored quantities into 1..MAX_QTY and rebuilds the key", () => {
    const raw = JSON.stringify([
      { key: "tampered", id: "a", name: "A", flavor: "b", price: 10, qty: 500 },
      { key: "tampered", id: "c", name: "C", flavor: "d", price: 10, qty: 1.7 },
    ]);
    const parsed = parseStoredCart(raw);
    expect(parsed[0]?.qty).toBe(MAX_QTY);
    expect(parsed[0]?.key).toBe("a::b");
    expect(parsed[1]?.qty).toBe(1);
  });
});
