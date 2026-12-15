"use client";

import { useEffect, useRef } from "react";
import {
  GlassWater,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";
import { SITE } from "@/data/site";
import { formatCOP } from "@/lib/format";
import { buildOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { useStore } from "./StoreProvider";

const INPUT_CLASS =
  "w-full rounded-md border border-outline bg-surface-container-lowest py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

const TITLE_ID = "cart-drawer-title";

export function CartDrawer() {
  const {
    items,
    subtotal,
    hasQuote,
    isCartOpen,
    closeCart,
    changeQty,
    customer,
    updateCustomer,
  } = useStore();
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Keep the native <dialog> in sync with the store state.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isCartOpen && !dialog.open) dialog.showModal();
    if (!isCartOpen && dialog.open) dialog.close();
  }, [isCartOpen]);

  // Native close (Escape, form method=dialog) must also update the store.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => closeCart();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [closeCart]);

  // Prevent the page behind the modal from scrolling.
  useEffect(() => {
    if (!isCartOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isCartOpen]);

  const hasItems = items.length > 0;
  const subtotalLabel =
    subtotal > 0
      ? `${formatCOP(subtotal)}${hasQuote ? " + mantecada" : ""}`
      : "Por cotizar en WhatsApp";

  const handleSend = () => {
    if (!hasItems) return;
    const url = buildWhatsAppUrl(buildOrderMessage(items, customer));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const goToCatalog = () => {
    closeCart();
    window.setTimeout(() => {
      document
        .getElementById("catalogo")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  };

  return (
    <dialog
      ref={dialogRef}
      id="cart-drawer"
      aria-labelledby={TITLE_ID}
      onCancel={(event) => {
        event.preventDefault();
        closeCart();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) closeCart();
      }}
      className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-md border-l border-outline-variant bg-surface-container-lowest p-0 text-on-surface shadow-xl"
    >
      <div className="flex h-full min-h-0 flex-col">
        <header className="flex items-center justify-between border-b border-outline-variant bg-surface-container-low px-gutter-lg py-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <ShoppingBag aria-hidden="true" className="size-5 text-primary" />
            <h2
              id={TITLE_ID}
              className="font-headline text-title-lg text-on-surface"
            >
              Tu Pedido
            </h2>
          </div>
          <button
            id="close-cart-btn"
            type="button"
            onClick={closeCart}
            aria-label="Cerrar carrito"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface transition-colors duration-150 hover:bg-surface-container"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </header>

        <div className="flex min-h-0 flex-1 flex-col gap-gutter-lg overflow-y-auto p-gutter-lg">
          {!hasItems ? (
            <div className="flex flex-col items-center gap-gutter-md py-gutter-xl text-center">
              <GlassWater
                aria-hidden="true"
                className="size-12 text-on-surface-variant"
              />
              <p className="max-w-xs font-body text-body-md text-on-surface-variant">
                Tu carrito está vacío — elige tu masato o mantecada favorita
                para armar tu pedido.
              </p>
              <button
                id="empty-go-catalog"
                type="button"
                onClick={goToCatalog}
                className="cursor-pointer rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary transition-colors duration-150 hover:bg-primary-container"
              >
                Ir al catálogo
              </button>
            </div>
          ) : (
            <>
              <ul
                aria-label="Productos en tu pedido"
                className="flex flex-col gap-gutter-md"
              >
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="flex items-center justify-between gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-low p-gutter-md"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="font-title text-title-md text-on-surface">
                        {item.name}
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        {item.flavor} ·{" "}
                        {item.price > 0
                          ? `${formatCOP(item.price)} c/u`
                          : "Precio por encargo"}
                      </span>
                    </div>
                    <div className="flex items-center gap-gutter-xs">
                      <button
                        type="button"
                        onClick={() => changeQty(item.key, -1)}
                        aria-label={`Disminuir cantidad de ${item.name} (${item.flavor})`}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container"
                      >
                        <Minus aria-hidden="true" className="size-4" />
                      </button>
                      <span
                        aria-label={`Cantidad: ${item.qty}`}
                        className="w-7 text-center font-mono text-mono-md tabular-nums"
                      >
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => changeQty(item.key, 1)}
                        aria-label={`Aumentar cantidad de ${item.name} (${item.flavor})`}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container"
                      >
                        <Plus aria-hidden="true" className="size-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-gutter-md border-t border-outline-variant pt-gutter-md">
                <h3 className="font-title text-title-md text-on-surface">
                  Datos para tu pedido (opcional)
                </h3>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">
                    Tu nombre
                  </span>
                  <input
                    id="customer-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Ej. Camila Rodríguez"
                    value={customer.name}
                    onChange={(event) =>
                      updateCustomer("name", event.target.value)
                    }
                    className={`${INPUT_CLASS} px-gutter-md`}
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">
                    Barrio o dirección
                  </span>
                  <span className="relative flex items-center">
                    <MapPin
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 size-4 text-on-surface-variant"
                    />
                    <input
                      id="customer-address"
                      type="text"
                      autoComplete="street-address"
                      placeholder="Ej. Centro, Calle 10 # 4-25"
                      value={customer.address}
                      onChange={(event) =>
                        updateCustomer("address", event.target.value)
                      }
                      className={`${INPUT_CLASS} pl-10 pr-gutter-md`}
                    />
                  </span>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">
                    Notas adicionales
                  </span>
                  <input
                    id="customer-notes"
                    type="text"
                    placeholder="Ej. Para entregar el sábado en la tarde"
                    value={customer.notes}
                    onChange={(event) =>
                      updateCustomer("notes", event.target.value)
                    }
                    className={`${INPUT_CLASS} px-gutter-md`}
                  />
                </label>
              </div>
            </>
          )}
        </div>

        {hasItems ? (
          <footer className="flex flex-col gap-gutter-md border-t border-outline-variant bg-surface-container-low p-gutter-lg">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-on-surface">
                Subtotal estimado
              </span>
              <span
                id="cart-subtotal"
                className="text-right font-mono text-title-lg font-bold text-primary tabular-nums"
              >
                {subtotalLabel}
              </span>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">
              Al presionar el botón se abrirá WhatsApp con el resumen de tu
              pedido listo para enviar al {SITE.whatsappDisplay}.
            </p>
            <button
              id="send-whatsapp-btn"
              type="button"
              onClick={handleSend}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-gutter-sm rounded-full bg-whatsapp px-gutter-lg py-3.5 text-on-whatsapp shadow-sm transition-opacity duration-150 hover:opacity-90"
            >
              <MessageCircle aria-hidden="true" className="size-5" />
              <span className="font-label text-label-lg">
                Pedir por WhatsApp
              </span>
            </button>
          </footer>
        ) : null}
      </div>
    </dialog>
  );
}
