"use client";

import { ShoppingCart } from "lucide-react";
import { formatCOP } from "@/lib/format";
import { useStore } from "./StoreProvider";

export function FloatingCartBar() {
  const { count, subtotal, openCart } = useStore();

  if (count === 0) return null;

  return (
    <div id="floating-cart-bar" className="fixed bottom-4 right-4 z-40">
      <button
        id="floating-cart-btn"
        type="button"
        onClick={openCart}
        className="inline-flex cursor-pointer items-center gap-gutter-sm rounded-full bg-whatsapp px-gutter-lg py-3.5 text-on-whatsapp shadow-lg transition-opacity duration-150 hover:opacity-95"
      >
        <ShoppingCart aria-hidden="true" className="size-5" />
        <span className="font-label text-label-lg">
          Ver pedido (<span className="tabular-nums">{count}</span>)
        </span>
        <span
          id="floating-cart-total"
          className="border-l border-on-whatsapp/30 pl-gutter-xs font-mono text-mono-md tabular-nums"
        >
          {subtotal > 0 ? formatCOP(subtotal) : "Por cotizar"}
        </span>
      </button>
    </div>
  );
}
