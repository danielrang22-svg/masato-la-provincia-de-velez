"use client";

import Image from "next/image";
import { Cake, MessageCircle, ShoppingCart } from "lucide-react";
import {
  MANTECADA_IMAGE,
  MANTECADA_NOTE,
  MANTECADA_ORDER,
} from "@/data/products";
import { asset } from "@/lib/asset";
import { formatCOP } from "@/lib/format";
import { QUICK_MESSAGES, buildWhatsAppUrl } from "@/lib/whatsapp";
import { useStore } from "./StoreProvider";

export function Mantecadas() {
  const { addToCart } = useStore();

  return (
    <section
      id="mantecadas"
      className="border-y border-outline-variant bg-surface-container-low py-gutter-xl"
    >
      <div className="mx-auto max-w-[1200px] px-gutter-md sm:px-page-margin">
        <div className="grid grid-cols-1 items-center gap-gutter-xl rounded-xl border border-outline-variant bg-surface-container-lowest p-gutter-lg shadow-sm md:p-gutter-xl lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Image
              src={asset(MANTECADA_IMAGE.src)}
              alt={MANTECADA_IMAGE.alt}
              width={1000}
              height={1000}
              sizes="(min-width: 1024px) 440px, 100vw"
              className="aspect-square w-full rounded-lg object-cover"
            />
          </div>

          <div className="flex flex-col gap-gutter-md lg:col-span-7">
            <div className="flex items-center gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center gap-gutter-xs rounded-full bg-tertiary-container px-3 py-1 text-on-tertiary-container"
              >
                <Cake aria-hidden="true" className="size-3.5" />
                <span className="font-label text-label-sm">¡Por encargo!</span>
              </span>
            </div>

            <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              También contamos con Mantecadas
            </h2>

            <p className="flex flex-wrap items-baseline gap-x-gutter-sm gap-y-1">
              <span className="font-mono text-title-lg font-bold text-primary tabular-nums">
                {formatCOP(MANTECADA_ORDER.price)}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                {MANTECADA_ORDER.name} · {MANTECADA_NOTE}
              </span>
            </p>

            <p className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant">
              Horneadas bajo pedido con receta casera tradicional. Ideales para
              acompañar tu masato en las Navidades, festividades de diciembre,
              novenas y celebraciones en familia.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                id="add-mantecada-btn"
                type="button"
                onClick={() =>
                  addToCart({
                    id: MANTECADA_ORDER.id,
                    name: MANTECADA_ORDER.name,
                    flavor: MANTECADA_ORDER.flavor,
                    price: MANTECADA_ORDER.price,
                  })
                }
                className="inline-flex cursor-pointer items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-3 text-on-primary transition-colors duration-150 hover:bg-primary-container"
              >
                <ShoppingCart aria-hidden="true" className="size-4" />
                <span className="font-label text-label-lg">
                  Agregar encargo al carrito
                </span>
              </button>
              <a
                href={buildWhatsAppUrl(QUICK_MESSAGES.mantecadaQuote)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center justify-center gap-gutter-sm rounded-full border border-outline-variant bg-secondary-container px-gutter-lg py-3 text-on-secondary-container transition-colors duration-150 hover:bg-surface-container-highest"
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                <span className="font-label text-label-lg">
                  Cotizar por WhatsApp
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
