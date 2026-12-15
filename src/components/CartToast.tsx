"use client";

import { CircleCheck } from "lucide-react";
import { useStore } from "./StoreProvider";

export function CartToast() {
  const { toast } = useStore();

  if (!toast) return null;

  return (
    <div
      id="cart-toast"
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-gutter-sm rounded-full bg-inverse-surface px-gutter-lg py-3 text-inverse-on-surface shadow-lg"
    >
      <CircleCheck
        aria-hidden="true"
        className="size-4 shrink-0 text-gold-accent"
      />
      <span className="font-label text-label-lg">{toast}</span>
    </div>
  );
}
