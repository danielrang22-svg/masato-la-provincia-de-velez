import { MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";
import { QUICK_MESSAGES, buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer
      id="contacto"
      className="border-t border-outline-variant bg-inverse-surface py-gutter-xl text-inverse-on-surface"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-gutter-lg px-gutter-md sm:px-page-margin md:flex-row md:items-center">
        <div className="flex flex-col gap-gutter-xs">
          <p className="font-headline text-headline-md text-inverse-on-surface">
            {SITE.name}
          </p>
          <p className="font-body text-body-md text-inverse-on-surface/80">
            Masato de arroz casero, hecho con amor y tradición.
          </p>
          <p className="font-body text-body-sm text-inverse-on-surface/80">
            {SITE.locality}, Colombia · Pedidos por WhatsApp
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-md">
          <a
            href={buildWhatsAppUrl(QUICK_MESSAGES.footer)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-sm rounded-full bg-whatsapp px-gutter-lg py-3 font-label text-label-lg text-on-whatsapp transition-opacity duration-150 hover:opacity-90 focus-visible:outline-gold-accent"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            <span>Pedir al {SITE.whatsappDisplay}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
