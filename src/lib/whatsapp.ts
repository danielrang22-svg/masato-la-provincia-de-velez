import { SITE } from "@/data/site";
import type { CartItem } from "./cart";
import { formatCOP } from "./format";

export type CustomerInfo = {
  name?: string;
  address?: string;
  notes?: string;
};

/** Preset greetings used by the quick action buttons (same copy as the mockup). */
export const QUICK_MESSAGES = {
  hero: "Hola La Provincia de Vélez, quiero hacer un pedido de masato.",
  mantecadaQuote:
    "Hola La Provincia de Vélez, quisiera cotizar un encargo de Mantecadas.",
  footer: "Hola La Provincia de Vélez, quiero hacer un pedido.",
} as const;

export function buildWhatsAppUrl(
  text: string,
  phone: string = SITE.whatsappNumber,
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

/** Builds the order summary that opens pre-filled in WhatsApp. */
export function buildOrderMessage(
  cart: readonly CartItem[],
  customer: CustomerInfo = {},
): string {
  const lines: string[] = [
    "¡Hola *La Provincia de Vélez*! Quisiera hacer el siguiente pedido:",
    "",
  ];

  let subtotal = 0;
  let hasQuote = false;

  for (const item of cart) {
    if (item.price > 0) {
      const lineTotal = item.price * item.qty;
      subtotal += lineTotal;
      lines.push(
        `• ${item.qty}x ${item.name} (${item.flavor}) — ${formatCOP(lineTotal)}`,
      );
    } else {
      hasQuote = true;
      lines.push(`• ${item.qty}x ${item.name} (${item.flavor}) — Por cotizar`);
    }
  }

  if (subtotal > 0) {
    const quoteSuffix = hasQuote ? " + encargo de mantecada" : "";
    lines.push("", `*Subtotal estimado:* ${formatCOP(subtotal)}${quoteSuffix}`);
  }

  const customerLines: string[] = [];
  const name = customer.name?.trim();
  const address = customer.address?.trim();
  const notes = customer.notes?.trim();

  if (name) customerLines.push(`*Nombre:* ${name}`);
  if (address) customerLines.push(`*Dirección/Barrio:* ${address}`);
  if (notes) customerLines.push(`*Notas:* ${notes}`);

  if (customerLines.length > 0) lines.push("", ...customerLines);

  return lines.join("\n");
}
