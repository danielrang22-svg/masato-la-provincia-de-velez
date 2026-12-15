"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { FLAVORS, PRODUCTS, type Flavor } from "@/data/products";
import { asset } from "@/lib/asset";
import { formatCOP } from "@/lib/format";
import { useStore } from "./StoreProvider";

function initialFlavors(): Record<string, Flavor> {
  const selected: Record<string, Flavor> = {};
  for (const product of PRODUCTS) selected[product.id] = FLAVORS[0];
  return selected;
}

export function Catalog() {
  const { addToCart } = useStore();
  const [flavors, setFlavors] = useState<Record<string, Flavor>>(initialFlavors);

  return (
    <section id="catalogo" className="py-gutter-xl md:py-section">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-gutter-xl px-gutter-md sm:px-page-margin">
        <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Elige tu presentación
            </h2>
            <p className="max-w-prose font-body text-body-md text-on-surface-variant">
              Selecciona el sabor en cada tarjeta y agrégalo al carrito para
              enviar tu pedido completo por WhatsApp.
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <span className="font-label text-label-sm text-on-surface-variant">
              Precios en pesos colombianos (COP)
            </span>
          </div>
        </div>

        <div
          id="catalog-grid"
          className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 lg:grid-cols-3"
        >
          {PRODUCTS.map((product) => {
            const activeFlavor = flavors[product.id] ?? FLAVORS[0];
            const labelId = `flavor-label-${product.id}`;

            return (
              <article
                key={product.id}
                data-product-id={product.id}
                className="flex h-full flex-col justify-between gap-gutter-md rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg shadow-sm"
              >
                <div className="flex flex-col gap-gutter-md">
                  <Image
                    src={asset(product.image.src)}
                    alt={product.image.alt}
                    width={800}
                    height={800}
                    sizes="(min-width: 1024px) 350px, (min-width: 640px) 45vw, 92vw"
                    className="aspect-square w-full rounded-md object-cover"
                  />
                  <header className="flex items-start justify-between gap-gutter-sm">
                    <div>
                      <h3 className="font-title text-title-lg text-on-surface">
                        {product.name}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {product.subtitle}
                      </p>
                    </div>
                    <span className="whitespace-nowrap font-mono text-title-lg font-bold text-primary tabular-nums">
                      {formatCOP(product.price)}
                    </span>
                  </header>

                  <div className="flex flex-col gap-gutter-xs">
                    <span
                      id={labelId}
                      className="font-label text-label-sm text-on-surface-variant"
                    >
                      Elige el sabor:
                    </span>
                    <div
                      role="group"
                      aria-labelledby={labelId}
                      className="grid grid-cols-2 gap-gutter-sm"
                    >
                      {FLAVORS.map((flavor) => {
                        const isSelected = activeFlavor === flavor;
                        return (
                          <button
                            key={flavor}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() =>
                              setFlavors((previous) => ({
                                ...previous,
                                [product.id]: flavor,
                              }))
                            }
                            className={`cursor-pointer rounded-full border px-gutter-sm py-2 font-label text-label-sm transition-colors duration-150 ${
                              isSelected
                                ? "border-primary-container bg-primary-container text-on-primary-container"
                                : "border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container"
                            }`}
                          >
                            {flavor}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <footer className="pt-gutter-sm">
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        id: product.id,
                        name: product.name,
                        flavor: activeFlavor,
                        price: product.price,
                      })
                    }
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-md py-3 text-on-primary transition-colors duration-150 hover:bg-primary-container"
                  >
                    <ShoppingCart aria-hidden="true" className="size-4" />
                    <span className="font-label text-label-lg">
                      Agregar al carrito
                    </span>
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
