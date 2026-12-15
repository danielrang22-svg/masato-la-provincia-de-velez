"use client";

import { GlassWater, ShoppingBag } from "lucide-react";
import { SITE } from "@/data/site";
import { useStore } from "./StoreProvider";

const NAV_LINKS = [
  { href: "#catalogo", label: "Catálogo" },
  { href: "#mantecadas", label: "Mantecadas" },
  { href: "#nutricion", label: "Nutrición" },
  { href: "#contacto", label: "WhatsApp" },
] as const;

export function Header() {
  const { count, openCart } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-gutter-md px-gutter-md sm:h-20 sm:px-page-margin">
        <a href="#inicio" className="flex items-center gap-gutter-sm">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-on-primary">
            <GlassWater aria-hidden="true" className="size-5" />
          </span>
          <span className="flex flex-col">
            <span className="font-headline text-title-lg leading-none text-on-surface">
              {SITE.brandName}
            </span>
            <span className="mt-0.5 font-label text-label-sm text-primary">
              {SITE.brandSubtitle}
            </span>
          </span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-gutter-lg md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-on-surface transition-colors duration-150 hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <button
            id="open-cart-btn"
            type="button"
            onClick={openCart}
            aria-label="Abrir carrito de pedido"
            className="inline-flex cursor-pointer items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-md py-2.5 text-on-primary transition-colors duration-150 hover:bg-primary-container sm:px-gutter-lg"
          >
            <ShoppingBag aria-hidden="true" className="size-4" />
            <span className="hidden font-label text-label-lg sm:inline">
              Carrito
            </span>
            <span
              id="header-cart-badge"
              role="status"
              aria-live="polite"
              className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-surface-container-lowest px-1.5 text-primary tabular-nums"
            >
              <span className="font-label text-label-sm">{count}</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
