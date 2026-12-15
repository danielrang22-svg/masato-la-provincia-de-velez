"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  addItem,
  cartCount,
  cartSubtotal,
  changeQty as changeQtyInCart,
  hasQuoteItem,
  type CartInput,
  type CartItem,
} from "@/lib/cart";
import {
  getServerSnapshot,
  getSnapshot,
  subscribe,
  updateCart,
} from "@/lib/cart-store";

export type Customer = {
  name: string;
  address: string;
  notes: string;
};

type StoreValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  hasQuote: boolean;
  addToCart: (input: CartInput) => void;
  changeQty: (key: string, delta: number) => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toast: string | null;
  customer: Customer;
  updateCustomer: (field: keyof Customer, value: string) => void;
};

const EMPTY_CUSTOMER: Customer = { name: "", address: "", notes: "" };
const TOAST_MS = 2200;

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [customer, setCustomer] = useState<Customer>(EMPTY_CUSTOMER);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), TOAST_MS);
  }, []);

  const addToCart = useCallback(
    (input: CartInput) => {
      updateCart((cart) => addItem(cart, input));
      showToast(`Agregado: ${input.name} (${input.flavor})`);
    },
    [showToast],
  );

  const changeQty = useCallback((key: string, delta: number) => {
    updateCart((cart) => changeQtyInCart(cart, key, delta));
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const updateCustomer = useCallback((field: keyof Customer, value: string) => {
    setCustomer((previous) => ({ ...previous, [field]: value }));
  }, []);

  const value = useMemo<StoreValue>(
    () => ({
      items,
      count: cartCount(items),
      subtotal: cartSubtotal(items),
      hasQuote: hasQuoteItem(items),
      addToCart,
      changeQty,
      isCartOpen,
      openCart,
      closeCart,
      toast,
      customer,
      updateCustomer,
    }),
    [
      items,
      addToCart,
      changeQty,
      isCartOpen,
      openCart,
      closeCart,
      toast,
      customer,
      updateCustomer,
    ],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreValue {
  const value = useContext(StoreContext);
  if (!value) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return value;
}
