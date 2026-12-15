# Sesión — pruebas completas de pedido y E2E — 2026-12-14 21:25

## Objetivo de la sesión
Blindar la página con pruebas de elegir varios productos, sabores, cantidades y totales, y verificar la landing completa en un navegador real.

## Decisiones tomadas
- Integración (Vitest + Testing Library): `src/components/full-order.test.tsx` monta la landing completa (Header, Hero, Flavors, Banner, Catalog, Mantecadas, Nutrition, Footer, barra flotante, toast y drawer) y prueba 8 escenarios.
- E2E real: `@playwright/test` con `channel: "chrome"` (Chrome del sistema, sin descargas) contra el export estático `out/` servido por `scripts/serve-out.mjs` en `/masato-la-provincia-de-velez/` (`playwright.config.ts`, `e2e/shop.spec.ts`, 5 tests).
- Scripts nuevos: `npm run test:e2e` y `npm run check:full` (check + e2e).

## Cobertura nueva
- Pedido con 5 productos distintos y sabores mezclados: 5 L Solo ×1, 3 L Piña ×2, 2 L Solo ×1, 1 L Piña ×1, 250 ml Piña ×3, Mantecada ×1 → 9 unidades, total $129.000; editar cantidades (+$20.000 / −$8.000) → $141.000; persistencia tras recargar; vaciar todo → `lpv_cart` = `[]`.
- Mismo producto en dos sabores = dos líneas separadas; toasts por producto; carrito vacío sin botón de WhatsApp; cierre con X, Escape e "Ir al catálogo" (scroll a #catalogo); E2E móvil 390×844 sin scroll horizontal y drawer a pantalla completa; 4 CTA de WhatsApp con su saludo correcto; 11 imágenes cargadas de verdad y sin errores de red/consola.

## Evidencia
- `npm run check:full` → exit 0: lint ✅ · typecheck ✅ · **38/38 Vitest** (7 archivos) ✅ · build ✅ · **5/5 Playwright** ✅.
- Detect Impeccable: sin cambios de UI (solo tests/config/docs).
- Iteraciones: 2 (3 asserts mal calculados en el test nuevo → corregidos; en E2E la imagen lazy de mantecadas no se había cargado → scroll previo + waitForFunction).

## Aprendizajes
- En E2E, con `loading="lazy"` no basta esperar a `img.complete` en el primer viewport: hay que recorrer la página y luego esperar a que todas las imágenes estén completas.
- Un test que expira o queda a medias contamina el siguiente en Vitest; y los totales esperados conviene calcularlos antes de escribirlos (35+40+12+12+22 = 121, no 141).

## Próximo paso
Confirmar nombre de la botella de $12.000 (1,75 L vs 2 L) y validar la tabla nutricional con la dueña.
