import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { resetCartStore } from "@/lib/cart-store";
import { Banner } from "./Banner";
import { CartDrawer } from "./CartDrawer";
import { CartToast } from "./CartToast";
import { Catalog } from "./Catalog";
import { Flavors } from "./Flavors";
import { FloatingCartBar } from "./FloatingCartBar";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Mantecadas } from "./Mantecadas";
import { Nutrition } from "./Nutrition";
import { StoreProvider } from "./StoreProvider";

/** Renders every section of the landing exactly as app/page.tsx composes it. */
function renderLanding() {
  return render(
    <StoreProvider>
      <div>
        <Header />
        <main>
          <Hero />
          <Flavors />
          <Banner />
          <Catalog />
          <Mantecadas />
          <Nutrition />
        </main>
        <Footer />
        <FloatingCartBar />
        <CartToast />
        <CartDrawer />
      </div>
    </StoreProvider>,
  );
}

type ProductId =
  | "Garrafa 5 Litros"
  | "Garrafa 3 Litros"
  | "Botella 2 Litros"
  | "Botella 1 Litro"
  | "Personal 250 ml";

function productCard(name: ProductId): HTMLElement {
  const heading = screen.getByRole("heading", { level: 3, name });
  const card = heading.closest("article");
  if (!card) throw new Error(`Card not found for ${name}`);
  return card;
}

function floatingBar(): HTMLElement {
  return screen.getByRole("button", { name: /Ver pedido/ });
}

function dialog(): HTMLElement {
  return screen.getByRole("dialog", { name: "Tu Pedido" });
}

async function addProduct(
  user: ReturnType<typeof userEvent.setup>,
  name: ProductId,
  options: { flavor?: "Arroz Solo" | "Arroz con Piña"; times?: number } = {},
) {
  const card = productCard(name);
  if (options.flavor) {
    await user.click(within(card).getByRole("button", { name: options.flavor }));
  }
  const button = within(card).getByRole("button", { name: "Agregar al carrito" });
  for (let i = 0; i < (options.times ?? 1); i += 1) {
    await user.click(button);
  }
}

function storedCart(): { name: string; flavor: string; qty: number; price: number }[] {
  return JSON.parse(window.localStorage.getItem("lpv_cart") ?? "[]");
}

beforeEach(() => {
  resetCartStore();
  window.localStorage.clear();
});

describe("pedido completo con varios productos", () => {
  it("muestra la landing completa: secciones, banner y fotos con alt", () => {
    renderLanding();

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 2, name: /Elige tu presentación/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /Información Nutricional/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /Tradición que nos une/ }),
    ).toBeInTheDocument();

    // 4 fotos de secciones + 2 del banner + 5 de productos = 11 imágenes con alt.
    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(11);
    for (const image of images) {
      expect(image.getAttribute("alt")?.length ?? 0).toBeGreaterThan(15);
    }
  });

  it("arma un pedido con varios productos, sabores y cantidades y calcula el total", async () => {
    const user = userEvent.setup();
    renderLanding();

    await addProduct(user, "Garrafa 5 Litros", { flavor: "Arroz Solo" });
    await addProduct(user, "Garrafa 3 Litros", { flavor: "Arroz con Piña", times: 2 });
    await addProduct(user, "Botella 2 Litros", { flavor: "Arroz Solo" });
    await addProduct(user, "Personal 250 ml", { flavor: "Arroz con Piña", times: 3 });
    await user.click(screen.getByRole("button", { name: "Agregar encargo al carrito" }));

    // 1 + 2 + 1 + 3 + 1 = 8 unidades · $35.000 + $40.000 + $12.000 + $12.000 + $22.000
    expect(floatingBar()).toHaveTextContent("Ver pedido (8)");
    expect(floatingBar()).toHaveTextContent("$121.000");

    await user.click(floatingBar());
    const drawer = dialog();
    const lines = within(drawer).getAllByRole("listitem");
    expect(lines).toHaveLength(5);

    expect(within(lines[0]!).getByText("Garrafa 5 Litros")).toBeInTheDocument();
    expect(within(lines[0]!).getByText("Arroz Solo · $35.000 c/u")).toBeInTheDocument();
    expect(within(lines[1]!).getByText("Garrafa 3 Litros")).toBeInTheDocument();
    expect(within(lines[1]!).getByText("Arroz con Piña · $20.000 c/u")).toBeInTheDocument();
    expect(within(lines[1]!).getByLabelText("Cantidad: 2")).toBeInTheDocument();
    expect(within(lines[2]!).getByText("Botella 2 Litros")).toBeInTheDocument();
    expect(within(lines[3]!).getByText("Personal 250 ml")).toBeInTheDocument();
    expect(within(lines[3]!).getByLabelText("Cantidad: 3")).toBeInTheDocument();
    expect(within(lines[4]!).getByText("Mantecada Completa")).toBeInTheDocument();
    expect(within(lines[4]!).getByText("Por encargo · $22.000 c/u")).toBeInTheDocument();

    expect(document.getElementById("cart-subtotal")).toHaveTextContent("$121.000");
    expect(storedCart()).toHaveLength(5);
    expect(storedCart().reduce((total, item) => total + item.qty, 0)).toBe(8);
  });

  it("separa el mismo producto en dos líneas si cambia el sabor", async () => {
    const user = userEvent.setup();
    renderLanding();

    await addProduct(user, "Garrafa 3 Litros", { flavor: "Arroz Solo" });
    await addProduct(user, "Garrafa 3 Litros", { flavor: "Arroz con Piña" });
    await addProduct(user, "Garrafa 3 Litros", { flavor: "Arroz Solo" });

    expect(floatingBar()).toHaveTextContent("Ver pedido (3)");
    expect(floatingBar()).toHaveTextContent("$60.000");

    await user.click(floatingBar());
    const lines = within(dialog()).getAllByRole("listitem");
    expect(lines).toHaveLength(2);
    expect(within(lines[0]!).getByText("Arroz Solo · $20.000 c/u")).toBeInTheDocument();
    expect(within(lines[0]!).getByLabelText("Cantidad: 2")).toBeInTheDocument();
    expect(within(lines[1]!).getByText("Arroz con Piña · $20.000 c/u")).toBeInTheDocument();
    expect(within(lines[1]!).getByLabelText("Cantidad: 1")).toBeInTheDocument();
  });

  it("suma y resta cantidades desde el carrito, elimina líneas en cero y recalcula el subtotal", async () => {
    const user = userEvent.setup();
    renderLanding();

    await addProduct(user, "Garrafa 3 Litros", { flavor: "Arroz con Piña", times: 2 });
    await addProduct(user, "Botella 1 Litro", { flavor: "Arroz Solo" });
    await addProduct(user, "Botella 2 Litros", { flavor: "Arroz Solo" });
    expect(floatingBar()).toHaveTextContent("$60.000");

    await user.click(floatingBar());
    const drawer = dialog();

    // 3 L con Piña: 2 → 3 unidades (+$20.000)
    await user.click(
      within(drawer).getByRole("button", {
        name: "Aumentar cantidad de Garrafa 3 Litros (Arroz con Piña)",
      }),
    );
    expect(document.getElementById("cart-subtotal")).toHaveTextContent("$80.000");

    // Botella 1 L: 1 → 0, la línea desaparece (-$8.000)
    await user.click(
      within(drawer).getByRole("button", {
        name: "Disminuir cantidad de Botella 1 Litro (Arroz Solo)",
      }),
    );
    expect(document.getElementById("cart-subtotal")).toHaveTextContent("$72.000");
    expect(within(drawer).queryByText("Botella 1 Litro")).not.toBeInTheDocument();
    expect(within(drawer).getAllByRole("listitem")).toHaveLength(2);
    expect(floatingBar()).toHaveTextContent("Ver pedido (4)");
    expect(floatingBar()).toHaveTextContent("$72.000");
  });

  it("envía el resumen completo de todos los productos y datos del cliente a WhatsApp", async () => {
    const user = userEvent.setup();
    const openSpy = vi.spyOn(window, "open").mockReturnValue(null);
    renderLanding();

    await addProduct(user, "Garrafa 5 Litros", { times: 1 });
    await addProduct(user, "Garrafa 3 Litros", { flavor: "Arroz con Piña", times: 2 });
    await addProduct(user, "Botella 2 Litros", { flavor: "Arroz con Piña", times: 1 });
    await addProduct(user, "Personal 250 ml", { flavor: "Arroz con Piña", times: 3 });
    await user.click(screen.getByRole("button", { name: "Agregar encargo al carrito" }));

    await user.click(floatingBar());
    const drawer = dialog();
    // $35.000 + $40.000 + $12.000 + $12.000 + $22.000
    expect(document.getElementById("cart-subtotal")).toHaveTextContent("$121.000");

    await user.type(within(drawer).getByLabelText("Tu nombre"), "Camila Rodríguez");
    await user.type(
      within(drawer).getByLabelText("Barrio o dirección"),
      "Centro, Calle 10 # 4-25",
    );
    await user.type(
      within(drawer).getByLabelText("Notas adicionales"),
      "Para el sábado en la tarde",
    );

    await user.click(
      within(drawer).getByRole("button", { name: "Pedir por WhatsApp" }),
    );

    expect(openSpy).toHaveBeenCalledTimes(1);
    const [url, target] = openSpy.mock.calls[0] ?? [];
    expect(target).toBe("_blank");
    const whatsappUrl = String(url);
    expect(whatsappUrl.startsWith("https://wa.me/573112473650?text=")).toBe(true);

    const message = decodeURIComponent(whatsappUrl.split("text=")[1] ?? "");
    expect(message).toContain(
      "• 1x Garrafa 5 Litros (Arroz Solo) — $35.000",
    );
    expect(message).toContain(
      "• 2x Garrafa 3 Litros (Arroz con Piña) — $40.000",
    );
    expect(message).toContain(
      "• 1x Botella 2 Litros (Arroz con Piña) — $12.000",
    );
    expect(message).toContain(
      "• 3x Personal 250 ml (Arroz con Piña) — $12.000",
    );
    expect(message).toContain(
      "• 1x Mantecada Completa (Por encargo) — $22.000",
    );
    expect(message).toContain("*Subtotal estimado:* $121.000");
    expect(message).toContain("*Nombre:* Camila Rodríguez");
    expect(message).toContain("*Dirección/Barrio:* Centro, Calle 10 # 4-25");
    expect(message).toContain("*Notas:* Para el sábado en la tarde");
    // 8 unidades en total (1 + 2 + 1 + 3 + 1)
    expect(message.match(/^• /gm)).toHaveLength(5);
  });

  it("conserva el pedido al recargar, lo puede vaciar por completo y oculta la barra flotante", async () => {
    const user = userEvent.setup();
    const first = renderLanding();

    await addProduct(user, "Botella 2 Litros", { flavor: "Arroz Solo" });
    await addProduct(user, "Personal 250 ml", { flavor: "Arroz con Piña" });
    expect(floatingBar()).toHaveTextContent("Ver pedido (2)");
    expect(floatingBar()).toHaveTextContent("$16.000");
    first.unmount();

    // Simula recarga: el store en memoria se pierde y se lee localStorage.
    resetCartStore();
    renderLanding();
    expect(floatingBar()).toHaveTextContent("Ver pedido (2)");
    expect(floatingBar()).toHaveTextContent("$16.000");

    await user.click(floatingBar());
    const drawer = dialog();
    expect(within(drawer).getAllByRole("listitem")).toHaveLength(2);

    await user.click(
      within(drawer).getByRole("button", {
        name: "Disminuir cantidad de Botella 2 Litros (Arroz Solo)",
      }),
    );
    await user.click(
      within(drawer).getByRole("button", {
        name: "Disminuir cantidad de Personal 250 ml (Arroz con Piña)",
      }),
    );

    expect(within(drawer).getByText(/Tu carrito está vacío/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Ver pedido/ })).not.toBeInTheDocument();
    expect(storedCart()).toEqual([]);
    expect(
      screen.getByRole("button", { name: "Abrir carrito de pedido" }),
    ).toHaveTextContent("Carrito0");
  });

  it("con el carrito vacío no ofrece enviar a WhatsApp y 'Ir al catálogo' cierra el carrito", async () => {
    const user = userEvent.setup();
    const scrollSpy = vi.spyOn(Element.prototype, "scrollIntoView");
    renderLanding();

    expect(
      screen.queryByRole("button", { name: /Ver pedido/ }),
    ).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Abrir carrito de pedido" }),
    );
    const drawer = dialog();
    expect(within(drawer).getByText(/Tu carrito está vacío/)).toBeInTheDocument();
    expect(
      within(drawer).queryByRole("button", { name: "Pedir por WhatsApp" }),
    ).not.toBeInTheDocument();

    await user.click(within(drawer).getByRole("button", { name: "Ir al catálogo" }));
    await waitFor(() => {
      expect(scrollSpy).toHaveBeenCalled();
    });
    expect(document.getElementById("cart-drawer")).not.toHaveAttribute("open");
    expect(screen.queryByRole("dialog", { name: "Tu Pedido" })).toBeNull();
  });

  it("el toast confirma cada producto agregado con su sabor", async () => {
    const user = userEvent.setup();
    renderLanding();

    expect(
      screen.queryByText("Agregado: Garrafa 3 Litros (Arroz con Piña)"),
    ).not.toBeInTheDocument();

    await addProduct(user, "Garrafa 3 Litros", { flavor: "Arroz con Piña" });
    expect(
      screen.getByText("Agregado: Garrafa 3 Litros (Arroz con Piña)"),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Agregar encargo al carrito" }));
    expect(
      screen.getByText("Agregado: Mantecada Completa (Por encargo)"),
    ).toBeInTheDocument();
  });
});
