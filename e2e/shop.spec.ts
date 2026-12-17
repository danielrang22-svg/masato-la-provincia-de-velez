import { expect, test, type Page } from "@playwright/test";

declare global {
  interface Window {
    __opened?: Array<[string, string]>;
  }
}

type ProductId =
  | "garrafa-5l"
  | "garrafa-3l"
  | "botella-2l"
  | "botella-1l"
  | "personal-250ml";

const card = (page: Page, id: ProductId) =>
  page.locator(`article[data-product-id="${id}"]`);

async function addProduct(
  page: Page,
  id: ProductId,
  options: { flavor?: "Arroz Solo" | "Arroz con Piña"; times?: number } = {},
) {
  const target = card(page, id);
  if (options.flavor) {
    await target.getByRole("button", { name: options.flavor, exact: true }).click();
  }
  const button = target.getByRole("button", { name: "Agregar al carrito" });
  for (let i = 0; i < (options.times ?? 1); i += 1) {
    await button.click();
  }
}

const floatingBar = (page: Page) => page.locator("#floating-cart-btn");
const drawer = (page: Page) => page.getByRole("dialog", { name: "Tu Pedido" });

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.__opened = [];
    window.open = (url?: string | URL) => {
      window.__opened?.push([String(url), "_blank"]);
      return null;
    };
  });
});

test("la landing carga completa: secciones, 11 imágenes reales y sin errores de red", async ({
  page,
}) => {
  const failedRequests: string[] = [];
  const consoleErrors: string[] = [];
  page.on("requestfailed", (req) => failedRequests.push(req.url()));
  page.on("response", (res) => {
    if (res.status() >= 400) failedRequests.push(`${res.status()} ${res.url()}`);
  });
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });

  await page.goto("./");
  await expect(page).toHaveTitle(/^Masato de arroz y piña artesanal/);
  await expect(
    page.getByRole("heading", { level: 1, name: /Masato de arroz y piña casero/ }),
  ).toBeVisible();

  // Recorre la página para disparar la carga diferida (loading="lazy") y
  // espera a que todas las imágenes estén completas.
  await page.evaluate(async () => {
    const height = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight,
    );
    for (let y = 0; y <= height; y += window.innerHeight) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 160));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForFunction(
    () => Array.from(document.images).every((img) => img.complete),
    undefined,
    { timeout: 30_000 },
  );

  // Imágenes realmente cargadas (naturalWidth > 0) y con texto alternativo.
  const images = await page.locator("img").evaluateAll((nodes) =>
    nodes.map((node) => {
      const img = node as HTMLImageElement;
      return { src: img.currentSrc || img.src, ok: img.complete && img.naturalWidth > 0, alt: img.alt };
    }),
  );
  expect(images).toHaveLength(11);
  for (const image of images) {
    expect(image.ok, `imagen no cargada: ${image.src}`).toBe(true);
    expect(image.alt.length).toBeGreaterThan(15);
  }

  // Secciones y banner presentes.
  for (const text of [
    "Elige tu presentación",
    "Tradición que nos une, sabor que nos representa.",
    "También contamos con Mantecadas",
    "$22.000",
    "Rinde aproximadamente 8 porciones",
    "Información Nutricional",
  ]) {
    await expect(page.getByText(text).first()).toBeVisible();
  }

  // La barra flotante no se muestra con el carrito vacío.
  await expect(floatingBar(page)).toHaveCount(0);
  expect(failedRequests).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

test("elige varios productos, sabores y cantidades, calcula el total y envía el pedido completo a WhatsApp", async ({
  page,
}) => {
  await page.goto("./");

  await addProduct(page, "garrafa-5l", { flavor: "Arroz Solo" });
  await expect(page.locator("#cart-toast")).toContainText(
    "Agregado: Garrafa 5 Litros (Arroz Solo)",
  );
  await addProduct(page, "garrafa-3l", { flavor: "Arroz con Piña", times: 2 });
  await addProduct(page, "botella-2l", { flavor: "Arroz Solo" });
  await addProduct(page, "botella-1l", { flavor: "Arroz con Piña" });
  await addProduct(page, "personal-250ml", { flavor: "Arroz con Piña", times: 3 });
  await page.getByRole("button", { name: "Agregar encargo al carrito" }).click();

  // 1 + 2 + 1 + 1 + 3 + 1 = 9 unidades · 35.000 + 40.000 + 12.000 + 8.000 + 12.000 + 22.000
  await expect(page.locator("#header-cart-badge")).toHaveText("9");
  await expect(floatingBar(page)).toContainText("Ver pedido (9)");
  await expect(page.locator("#floating-cart-total")).toHaveText("$129.000");

  // Abrir el carrito y revisar líneas.
  await floatingBar(page).click();
  const cart = drawer(page);
  await expect(cart).toBeVisible();
  const lines = cart.getByRole("listitem");
  await expect(lines).toHaveCount(6);
  await expect(lines.nth(0)).toContainText("Garrafa 5 Litros");
  await expect(lines.nth(0)).toContainText("Arroz Solo · $35.000 c/u");
  await expect(lines.nth(1)).toContainText("Garrafa 3 Litros");
  await expect(lines.nth(1)).toContainText("Arroz con Piña · $20.000 c/u");
  await expect(lines.nth(1)).toContainText("2");
  await expect(lines.nth(4)).toContainText("Personal 250 ml");
  await expect(lines.nth(5)).toContainText("Mantecada Completa");
  await expect(lines.nth(5)).toContainText("Por encargo · $22.000 c/u");
  await expect(page.locator("#cart-subtotal")).toHaveText("$129.000");

  // Sumar 3 L con Piña: 2 → 3 (+$20.000) y quitar Botella 1 L (-$8.000).
  await cart
    .getByRole("button", { name: "Aumentar cantidad de Garrafa 3 Litros (Arroz con Piña)" })
    .click();
  await expect(page.locator("#cart-subtotal")).toHaveText("$149.000");
  await cart
    .getByRole("button", { name: "Disminuir cantidad de Botella 1 Litro (Arroz con Piña)" })
    .click();
  await expect(page.locator("#cart-subtotal")).toHaveText("$141.000");
  await expect(lines).toHaveCount(5);
  await expect(floatingBar(page)).toContainText("Ver pedido (9)");
  await expect(page.locator("#floating-cart-total")).toHaveText("$141.000");

  // Datos del cliente.
  await cart.getByLabel("Tu nombre").fill("Camila Rodríguez");
  await cart.getByLabel("Barrio o dirección").fill("Centro, Calle 10 # 4-25");
  await cart.getByLabel("Notas adicionales").fill("Para el sábado en la tarde");

  // Enviar: debe abrir WhatsApp con el resumen completo.
  await cart.getByRole("button", { name: "Pedir por WhatsApp" }).click();

  const opened = await page.evaluate(() => window.__opened ?? []);
  expect(opened).toHaveLength(1);
  const [url] = opened[0]!;
  expect(url.startsWith("https://wa.me/573112473650?text=")).toBe(true);
  const message = decodeURIComponent(url.split("text=")[1] ?? "");
  expect(message).toContain("• 1x Garrafa 5 Litros (Arroz Solo) — $35.000");
  expect(message).toContain("• 3x Garrafa 3 Litros (Arroz con Piña) — $60.000");
  expect(message).toContain("• 1x Botella 2 Litros (Arroz Solo) — $12.000");
  expect(message).toContain("• 3x Personal 250 ml (Arroz con Piña) — $12.000");
  expect(message).toContain("• 1x Mantecada Completa (Por encargo) — $22.000");
  expect(message).toContain("*Subtotal estimado:* $141.000");
  expect(message).toContain("*Nombre:* Camila Rodríguez");
  expect(message).toContain("*Dirección/Barrio:* Centro, Calle 10 # 4-25");
  expect(message).toContain("*Notas:* Para el sábado en la tarde");
  expect(message).not.toContain("Botella 1 Litro");
  expect(message.match(/^• /gm)).toHaveLength(5);

  // Recargar la página: el pedido persiste desde localStorage.
  await page.reload();
  await expect(floatingBar(page)).toContainText("Ver pedido (9)");
  await expect(page.locator("#floating-cart-total")).toHaveText("$141.000");
  await expect(page.locator("#header-cart-badge")).toHaveText("9");
  await floatingBar(page).click();
  const cartAfterReload = drawer(page);
  await expect(cartAfterReload.getByRole("listitem")).toHaveCount(5);
  await expect(page.locator("#cart-subtotal")).toHaveText("$141.000");

  // Vaciar por completo: estado vacío, sin barra flotante y localStorage en [].
  const minusButtons = cartAfterReload.getByRole("button", {
    name: /Disminuir cantidad de/,
  });
  while ((await minusButtons.count()) > 0) {
    await minusButtons.first().click();
  }
  await expect(cartAfterReload.getByText(/Tu carrito está vacío/)).toBeVisible();
  await expect(floatingBar(page)).toHaveCount(0);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("lpv_cart") ?? "null"))).toEqual([]);
});

test("el carrito vacío no permite enviar y se cierra con Escape, con la X y desde 'Ir al catálogo'", async ({
  page,
}) => {
  await page.goto("./");

  await page.getByRole("button", { name: "Abrir carrito de pedido" }).click();
  const cart = drawer(page);
  await expect(cart.getByText(/Tu carrito está vacío/)).toBeVisible();
  await expect(cart.getByRole("button", { name: "Pedir por WhatsApp" })).toHaveCount(0);

  // Cerrar con la X.
  await cart.getByRole("button", { name: "Cerrar carrito" }).click();
  await expect(cart).toBeHidden();

  // Cerrar con Escape.
  await page.getByRole("button", { name: "Abrir carrito de pedido" }).click();
  await expect(cart).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(cart).toBeHidden();

  // "Ir al catálogo" cierra el carrito y baja hasta el catálogo.
  await page.getByRole("button", { name: "Abrir carrito de pedido" }).click();
  await cart.getByRole("button", { name: "Ir al catálogo" }).click();
  await expect(cart).toBeHidden();
  await expect(page.locator("#catalogo")).toBeInViewport();
});

test("en móvil (390×844) el carrito ocupa la pantalla y se puede comprar y sumar cantidades", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");

  // Sin scroll horizontal.
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);

  await addProduct(page, "garrafa-3l", { flavor: "Arroz con Piña" });
  await expect(floatingBar(page)).toBeVisible();
  const barBox = await floatingBar(page).boundingBox();
  expect(barBox).not.toBeNull();
  expect((barBox?.x ?? 0) + (barBox?.width ?? 0)).toBeLessThanOrEqual(390);

  await floatingBar(page).click();
  const cart = drawer(page);
  await expect(cart).toBeVisible();
  const dialogBox = await cart.boundingBox();
  expect(dialogBox).not.toBeNull();
  expect(dialogBox?.width ?? 999).toBeLessThanOrEqual(390);

  await cart
    .getByRole("button", { name: "Aumentar cantidad de Garrafa 3 Litros (Arroz con Piña)" })
    .click();
  await expect(cart.getByLabel("Cantidad: 2")).toBeVisible();
  await expect(page.locator("#cart-subtotal")).toHaveText("$40.000");
  await cart.getByRole("button", { name: "Pedir por WhatsApp" }).click();

  const opened = await page.evaluate(() => window.__opened ?? []);
  expect(opened).toHaveLength(1);
  const message = decodeURIComponent(opened[0]![0].split("text=")[1] ?? "");
  expect(message).toContain("• 2x Garrafa 3 Litros (Arroz con Piña) — $40.000");
});

test("los CTA de WhatsApp del hero, banner, mantecadas y footer abren el chat con el saludo correcto", async ({
  page,
}) => {
  await page.goto("./");

  const links = [
    { name: /WhatsApp 311 247 3650/, expected: "quiero hacer un pedido de masato." },
    { name: "Cotizar por WhatsApp", expected: "cotizar un encargo de Mantecadas." },
    { name: "Pedir al 311 247 3650", expected: "quiero hacer un pedido." },
  ];
  for (const link of links) {
    const anchor = page.getByRole("link", { name: link.name }).first();
    const href = await anchor.getAttribute("href");
    expect(href?.startsWith("https://wa.me/573112473650?text=")).toBe(true);
    expect(decodeURIComponent(href ?? "")).toContain(link.expected);
    await expect(anchor).toHaveAttribute("target", "_blank");
  }

  // El botón del banner "Pedir por WhatsApp" es un enlace con el saludo de pedido de masato.
  const bannerCta = page
    .locator("section[aria-labelledby='banner-title']")
    .getByRole("link", { name: "Pedir por WhatsApp" });
  const bannerHref = await bannerCta.getAttribute("href");
  expect(decodeURIComponent(bannerHref ?? "")).toContain(
    "quiero hacer un pedido de masato.",
  );
});
