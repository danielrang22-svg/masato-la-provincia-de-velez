import Image from "next/image";
import {
  ArrowDown,
  BadgeCheck,
  Croissant,
  Leaf,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";
import { HERO_IMAGE } from "@/data/products";
import { SITE } from "@/data/site";
import { asset } from "@/lib/asset";
import { QUICK_MESSAGES, buildWhatsAppUrl } from "@/lib/whatsapp";

const HERO_FACTS = [
  {
    icon: ShoppingBag,
    title: "Desde $4.000",
    detail: "5 tamaños disponibles",
  },
  { icon: Leaf, title: "2 Sabores", detail: "Arroz Solo o con Piña" },
  { icon: Croissant, title: "Mantecadas", detail: "Por encargo especial" },
] as const;

export function Hero() {
  return (
    <section
      id="inicio"
      className="border-b border-outline-variant bg-surface py-gutter-xl md:py-section"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-gutter-xl px-gutter-md sm:px-page-margin lg:grid-cols-12">
        <div className="flex flex-col gap-gutter-lg lg:col-span-7">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span
              role="status"
              className="inline-flex items-center gap-gutter-xs rounded-full bg-tertiary-container px-3 py-1 text-on-tertiary-container"
            >
              <BadgeCheck aria-hidden="true" className="size-3.5" />
              <span className="font-label text-label-sm">Receta 100% Casera</span>
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Tradición que nos une, sabor que nos representa
            </span>
          </div>

          <h1 className="text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg">
            Masato de arroz y piña casero, hecho con amor y tradición.
          </h1>

          <p className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant">
            Disfruta el auténtico sabor de{" "}
            <strong className="font-bold text-on-surface">
              {SITE.brandName}
            </strong>{" "}
            en dos variedades irresistibles:{" "}
            <strong className="font-bold text-on-surface">Arroz Solo</strong> o{" "}
            <strong className="font-bold text-on-surface">
              Arroz con Piña
            </strong>
            . Arma tu pedido aquí y envíalo directo a nuestro WhatsApp. Pedidos
            en Bogotá.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href="#catalogo"
              className="inline-flex cursor-pointer items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-3.5 text-on-primary transition-colors duration-150 hover:bg-primary-container"
            >
              <span className="font-label text-label-lg">
                Ver presentaciones y precios
              </span>
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
            <a
              href={buildWhatsAppUrl(QUICK_MESSAGES.hero)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center justify-center gap-gutter-sm rounded-full bg-whatsapp px-gutter-lg py-3.5 text-on-whatsapp shadow-sm transition-opacity duration-150 hover:opacity-90"
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              <span className="font-label text-label-lg">
                WhatsApp {SITE.whatsappDisplay}
              </span>
            </a>
          </div>

          <dl className="grid grid-cols-1 gap-gutter-md border-t border-outline-variant pt-gutter-md sm:grid-cols-3">
            {HERO_FACTS.map((fact) => (
              <div key={fact.title} className="flex items-center gap-gutter-sm">
                <fact.icon
                  aria-hidden="true"
                  className="size-5 shrink-0 text-primary"
                />
                <div>
                  <dt className="font-title text-title-md text-on-surface tabular-nums">
                    {fact.title}
                  </dt>
                  <dd className="font-body text-body-sm text-on-surface-variant">
                    {fact.detail}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-gutter-sm shadow-sm">
            <Image
              src={asset(HERO_IMAGE.src)}
              alt={HERO_IMAGE.alt}
              width={1600}
              height={1100}
              priority
              sizes="(min-width: 1024px) 460px, (min-width: 640px) 640px, 100vw"
              className="aspect-[16/11] w-full rounded-lg object-cover"
            />
            <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-md">
              <div>
                <p className="font-title text-title-md text-on-surface">
                  Masato Fresco del Día
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Fermentación natural artesanal
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container px-3 py-1 font-label text-label-sm text-on-secondary-container">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-whatsapp"
                />
                Disponible
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
