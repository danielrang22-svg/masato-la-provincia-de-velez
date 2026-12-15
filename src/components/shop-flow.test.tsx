import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { resetCartStore } from "@/lib/cart-store";
import { CartDrawer } from "./CartDrawer";
import { CartToast } from "./CartToast";
import { Catalog } from "./Catalog";
import { FloatingCartBar } from "./FloatingCartBar";
import { Header } from "./Header";
import { Mantecadas } from "./Mantecadas";
import { StoreProvider } from "./StoreProvider";

function renderShop() {
  return render(
    <StoreProvider>
      <Header />
      <Catalog />
      <Mantecadas />
      <FloatingCartBar />
      <CartToast />
      <CartDrawer />
    </StoreProvider>,
  );
}

function productCard(name: string): HTMLElement {
  const heading = screen.getByRole("heading", { level: 3, name });
  const card = heading.closest("article");
  if (!card) throw new Error(`Card not found for ${name}`);
  return card;
}

function floatingBar(): HTMLElement {
  return screen.getByRole("button", { name: /Ver pedido/ });
}

beforeEach(() => {
  resetCartStore();
  window.localStorage.clear();
});

describe("shop flow", () => {
  it("adds products with the chosen flavor and updates count, total and toast", async () => {
    const user = userEvent.setup();
    renderShop();

    expect(
      screen.getByRole("button", { name: "Abrir carrito de pedido" }),
    ).toHaveTextContent("Carrito0");
    expect(
      screen.queryByRole("button", { name: /Ver pedido/ }),
    ).not.toBeInTheDocument();

    const card5l = productCard("Garrafa 5 Litros");
    const photo = within(card5l).getByRole("img", {
      name: "Garrafa de masato de arroz La Provincia de Vélez de 5 litros",
    });
    // next/image may wrap the path in /_next/image?url=... under Vitest.
    expect(
      decodeURIComponent(photo.getAttribute("src") ?? ""),
    ).toContain("/images/productos/garrafa-5l.webp");

    await user.click(
      within(card5l).getByRole("button", {
        name: "Agregar al carrito",
      }),
    );
    expect(
      screen.getByText("Agregado: Garrafa 5 Litros (Arroz Solo)"),
    ).toBeInTheDocument();
    expect(floatingBar()).toHaveTextContent("Ver pedido (1)");
    expect(floatingBar()).toHaveTextContent("$35.000");

    const card3l = productCard("Garrafa 3 Litros");
    const pina = within(card3l).getByRole("button", { name: "Arroz con Piña" });
    expect(pina).toHaveAttribute("aria-pressed", "false");
    await user.click(pina);
    expect(pina).toHaveAttribute("aria-pressed", "true");
    await user.click(
      within(card3l).getByRole("button", { name: "Agregar al carrito" }),
    );

    expect(floatingBar()).toHaveTextContent("Ver pedido (2)");
    expect(floatingBar()).toHaveTextContent("$55.000");
    expect(
      JSON.parse(window.localStorage.getItem("lpv_cart") ?? "[]"),
    ).toHaveLength(2);
  });

  it("opens the drawer, changes quantities and sends the order to WhatsApp", async () => {
    const user = userEvent.setup();
    const openSpy = vi.spyOn(window, "open").mockReturnValue(null);
    renderShop();

    // Empty state first.
    await user.click(
      screen.getByRole("button", { name: "Abrir carrito de pedido" }),
    );
    const dialog = screen.getByRole("dialog", { name: "Tu Pedido" });
    expect(
      within(dialog).getByText(/Tu carrito está vacío/),
    ).toBeInTheDocument();
    await user.click(
      within(dialog).getByRole("button", { name: "Cerrar carrito" }),
    );

    // Build an order: 1 garrafa + 1 mantecada por encargo.
    await user.click(
      within(productCard("Garrafa 5 Litros")).getByRole("button", {
        name: "Agregar al carrito",
      }),
    );
    await user.click(
      screen.getByRole("button", { name: "Agregar encargo al carrito" }),
    );

    await user.click(floatingBar());
    expect(within(dialog).getByText("Garrafa 5 Litros")).toBeInTheDocument();
    expect(
      within(dialog).getByText("Arroz Solo · $35.000 c/u"),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText("Por encargo · Precio por encargo"),
    ).toBeInTheDocument();

    await user.click(
      within(dialog).getByRole("button", {
        name: "Aumentar cantidad de Garrafa 5 Litros (Arroz Solo)",
      }),
    );
    expect(within(dialog).getByLabelText("Cantidad: 2")).toBeInTheDocument();
    expect(document.getElementById("cart-subtotal")).toHaveTextContent(
      "$70.000 + mantecada",
    );

    await user.type(within(dialog).getByLabelText("Tu nombre"), "Camila Rodríguez");
    await user.type(
      within(dialog).getByLabelText("Barrio o dirección"),
      "Centro, Calle 10 # 4-25",
    );
    await user.type(
      within(dialog).getByLabelText("Notas adicionales"),
      "Para el sábado",
    );

    await user.click(
      within(dialog).getByRole("button", { name: "Pedir por WhatsApp" }),
    );

    expect(openSpy).toHaveBeenCalledTimes(1);
    const [url, target] = openSpy.mock.calls[0] ?? [];
    expect(target).toBe("_blank");
    expect(String(url).startsWith("https://wa.me/573112473650?text=")).toBe(
      true,
    );

    const message = decodeURIComponent(String(url).split("text=")[1] ?? "");
    expect(message).toContain(
      "• 2x Garrafa 5 Litros (Arroz Solo) — $70.000",
    );
    expect(message).toContain(
      "• 1x Mantecada Artesanal (Por encargo) — Por cotizar",
    );
    expect(message).toContain(
      "*Subtotal estimado:* $70.000 + encargo de mantecada",
    );
    expect(message).toContain("*Nombre:* Camila Rodríguez");
    expect(message).toContain("*Dirección/Barrio:* Centro, Calle 10 # 4-25");
    expect(message).toContain("*Notas:* Para el sábado");
  });

  it("restores the cart after a reload and removes lines at zero", async () => {
    const user = userEvent.setup();
    const first = renderShop();

    await user.click(
      screen.getByRole("button", { name: "Agregar encargo al carrito" }),
    );
    expect(
      screen.getByText("Agregado: Mantecada Artesanal (Por encargo)"),
    ).toBeInTheDocument();
    expect(floatingBar()).toHaveTextContent("Por cotizar");
    first.unmount();

    resetCartStore(); // simulate a fresh page load
    renderShop();

    expect(floatingBar()).toHaveTextContent("Ver pedido (1)");
    expect(floatingBar()).toHaveTextContent("Por cotizar");

    await user.click(floatingBar());
    const dialog = screen.getByRole("dialog", { name: "Tu Pedido" });
    expect(document.getElementById("cart-subtotal")).toHaveTextContent(
      "Por cotizar en WhatsApp",
    );

    await user.click(
      within(dialog).getByRole("button", {
        name: "Disminuir cantidad de Mantecada Artesanal (Por encargo)",
      }),
    );
    expect(
      within(dialog).getByText(/Tu carrito está vacío/),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Ver pedido/ }),
    ).not.toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem("lpv_cart") ?? "[]")).toEqual(
      [],
    );
  });
});
