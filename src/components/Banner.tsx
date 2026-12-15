import Image from "next/image";
import { ArrowDown, MessageCircle } from "lucide-react";
import { BANNER } from "@/data/products";
import { asset } from "@/lib/asset";
import { QUICK_MESSAGES, buildWhatsAppUrl } from "@/lib/whatsapp";

export function Banner() {
  return (
    <section
      aria-labelledby="banner-title"
      className="bg-primary py-gutter-xl text-on-primary"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-gutter-xl px-gutter-md sm:px-page-margin lg:grid-cols-12">
        <div className="flex flex-col gap-gutter-md lg:col-span-6">
          <h2
            id="banner-title"
            className="text-balance font-headline text-headline-lg-mobile text-on-primary md:text-headline-lg"
          >
            {BANNER.title}
          </h2>
          <p className="max-w-prose text-pretty font-body text-body-lg text-on-primary/85">
            {BANNER.text}
          </p>
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#catalogo"
              className="inline-flex cursor-pointer items-center justify-center gap-gutter-sm rounded-full bg-surface px-gutter-lg py-3.5 text-primary shadow-sm transition-colors duration-150 hover:bg-surface-container focus-visible:outline-gold-accent"
            >
              <span className="font-label text-label-lg">
                Ver presentaciones
              </span>
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
            <a
              href={buildWhatsAppUrl(QUICK_MESSAGES.hero)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center justify-center gap-gutter-sm rounded-full bg-whatsapp px-gutter-lg py-3.5 text-on-whatsapp shadow-sm transition-opacity duration-150 hover:opacity-90 focus-visible:outline-gold-accent"
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              <span className="font-label text-label-lg">
                Pedir por WhatsApp
              </span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-gutter-md lg:col-span-6">
          {BANNER.images.map((image) => (
            <div
              key={image.src}
              className="overflow-hidden rounded-lg border border-gold-accent/40 bg-primary-container shadow-sm"
            >
              <Image
                src={asset(image.src)}
                alt={image.alt}
                width={900}
                height={900}
                sizes="(min-width: 1024px) 290px, 46vw"
                className="aspect-square w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
