import { describe, expect, it } from "vitest";
import type { CartItem } from "./cart";
import { QUICK_MESSAGES, buildOrderMessage, buildWhatsAppUrl } from "./whatsapp";

const items: CartItem[] = [
  {
    key: "garrafa-5l::Arroz Solo",
    id: "garrafa-5l",
    name: "Garrafa 5 Litros",
    flavor: "Arroz Solo",
    price: 35000,
    qty: 2,
  },
  {
    key: "mantecada-encargo::Por encargo",
    id: "mantecada-encargo",
    name: "Mantecada Artesanal",
    flavor: "Por encargo",
    price: 0,
    qty: 1,
  },
];

describe("buildOrderMessage", () => {
  it("lists items with quantity, flavor and line total", () => {
    const message = buildOrderMessage(items, {});
    expect(message).toContain(
      "¡Hola *La Provincia de Vélez*! Quisiera hacer el siguiente pedido:",
    );
    expect(message).toContain("• 2x Garrafa 5 Litros (Arroz Solo) — $70.000");
    expect(message).toContain(
      "• 1x Mantecada Artesanal (Por encargo) — Por cotizar",
    );
  });

  it("adds the subtotal and flags the quote item", () => {
    const message = buildOrderMessage(items, {});
    expect(message).toContain(
      "*Subtotal estimado:* $70.000 + encargo de mantecada",
    );
  });

  it("omits the subtotal when everything is by quote", () => {
    const message = buildOrderMessage([items[1]!], {});
    expect(message).not.toContain("Subtotal");
  });

  it("includes only the customer fields that were filled", () => {
    const message = buildOrderMessage(items, {
      name: "  Camila Rodríguez ",
      address: "",
      notes: "Sábado en la tarde",
    });
    expect(message).toContain("*Nombre:* Camila Rodríguez");
    expect(message).not.toContain("*Dirección/Barrio:*");
    expect(message).toContain("*Notas:* Sábado en la tarde");
  });
});

describe("buildWhatsAppUrl", () => {
  it("points to wa.me with the business number and encoded text", () => {
    const text = "Hola *mundo* & compañía";
    const url = buildWhatsAppUrl(text);
    expect(url.startsWith("https://wa.me/573112473650?text=")).toBe(true);
    expect(url).toContain(encodeURIComponent(text));
    expect(url).not.toContain(" ");
  });
});

describe("QUICK_MESSAGES", () => {
  it("keeps the three preset greetings from the mockup", () => {
    expect(QUICK_MESSAGES.hero).toBe(
      "Hola La Provincia de Vélez, quiero hacer un pedido de masato.",
    );
    expect(QUICK_MESSAGES.mantecadaQuote).toBe(
      "Hola La Provincia de Vélez, quisiera cotizar un encargo de Mantecadas.",
    );
    expect(QUICK_MESSAGES.footer).toBe(
      "Hola La Provincia de Vélez, quiero hacer un pedido.",
    );
  });
});
