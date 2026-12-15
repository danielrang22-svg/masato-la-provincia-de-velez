import Image from "next/image";
import { FLAVOR_CARDS } from "@/data/products";
import { asset } from "@/lib/asset";

export function Flavors() {
  return (
    <section
      aria-label="Nuestros sabores"
      className="border-b border-outline-variant bg-surface-container-low py-gutter-xl"
    >
      <div className="mx-auto max-w-[1200px] px-gutter-md sm:px-page-margin">
        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2">
          {FLAVOR_CARDS.map((card) => (
            <article
              key={card.id}
              className="grid h-full grid-cols-1 items-center gap-gutter-md rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg shadow-sm sm:grid-cols-12"
            >
              <Image
                src={asset(card.image.src)}
                alt={card.image.alt}
                width={1024}
                height={768}
                sizes="(min-width: 768px) 240px, 100vw"
                className="aspect-[4/3] w-full rounded-md object-cover sm:col-span-5"
              />
              <div className="flex flex-col gap-gutter-xs sm:col-span-7">
                <h2 className="font-headline text-title-lg text-on-surface">
                  {card.title}
                </h2>
                <p className="text-pretty font-body text-body-md text-on-surface-variant">
                  {card.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
