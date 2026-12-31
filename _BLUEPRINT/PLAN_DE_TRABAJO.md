# PLAN_DE_TRABAJO — Masato La Provincia de Vélez
Actualizado: 2026-12-31 08:31 | SesiÃ³n: sincronizacion-pc-vps-v1-32

## Hecho
| # | Tarea | Estado |
|---|---|---|
| 1 | Bootstrap Vibe Forge (`AGENTS.md`, espejos, `_SESIONES`, `PRODUCT.md`, `DESIGN.md`) | ✅ |
| 2 | Scaffold Next.js 16 + TS + Tailwind v4 + Vitest/Testing Library/gh-pages | ✅ |
| 3 | Capa de datos: `src/data/products.ts`, `src/data/site.ts` | ✅ |
| 4 | Lógica pura + tests (TDD): `cart.ts`, `format.ts`, `whatsapp.ts`, `cart-store.ts` | ✅ 19 tests |
| 5 | UI: Header, Hero, Flavors, Catalog, Mantecadas, Nutrition, Footer, FloatingCartBar, CartToast, CartDrawer | ✅ |
| 6 | Test de flujo de compra (agregar, sabores, cantidades, drawer, WhatsApp, recarga) | ✅ 3 tests |
| 7 | SEO: metadata, OG/Twitter, canonical, sitemap, robots, manifest, JSON-LD, `og-image.png`, icono | ✅ |
| 8 | Imágenes: 4 fotos placeholder 1024×768 en `public/images/` | ✅ |
| 9 | Verificación: `npm run check` verde, detector Impeccable (src) 0 findings, capturas 1440 y 390 | ✅ |
| 10 | Publicación: repo GitHub + rama `gh-pages` + Pages activo + verificación HTTP (todo 200) | ✅ https://danielrang22-svg.github.io/masato-la-provincia-de-velez/ |

| 11 | Fotos reales del producto (10 imágenes Gemini → 11 WebP optimizados en `public/images/`) en tarjetas, hero, sabores, mantecadas y OG | ✅ |
| 12 | Banner promocional (`Banner.tsx`) entre Sabores y Catálogo con las 2 fotos de line-up | ✅ |
| 13 | SEO on-page: title/description con palabra clave, 18 keywords, JSON-LD `Bakery` + `WebSite` + `PreOrder`, alt texts y geo meta | ✅ |
| 14 | Precio de mantecada ($22.000, Mantecada Completa, rinde ~8 porciones) en datos, UI, JSON-LD y tests | ✅ |
| 15 | Title/H1/description/keywords con "masato de arroz y piña" según autocompletado real de Google Colombia | ✅ |
| 16 | Pruebas completas: 8 tests de integración en `full-order.test.tsx` (38 Vitest en total) + 5 E2E Playwright en Chrome real (`e2e/shop.spec.ts`) + `npm run check:full` | ✅ |
| 17 | Dominio propio `provinciadevelez.com` (Hostinger): CNAME, basePath raíz, canonical/sitemap/OG con el dominio nuevo, Pages custom domain + HTTPS, `DOMINIO.md` | ✅ activo y verificado (HTTPS 200, cert Let's Encrypt, www/http → 301) |
| 18 | Rendimiento §16 antes/después en producción (3 corridas por viewport) | ✅ desktop 1076 KB · 26 req; móvil 600 KB · 19 req (sin delta) |
| 19 | SEO local Bogotá: title/description, 10 keywords locales, JSON-LD address/areaServed Bogotá, geo meta CO-DC y texto visible en hero/footer | ✅ |

## Pendientes (requieren material de la prima)
- [ ] Validar tabla nutricional del mockup (datos inconsistentes: grasa saturada 9 g vs grasa total 0 g).
- [ ] Confirmar nombre de la botella de $12.000: la lista oficial dice "Botella 1,75 L" y el catálogo dice "Botella 2 Litros".
- [ ] Regenerar fotos con etiquetas sin errores de texto de IA (opcional).
- [ ] Editar registros DNS en Hostinger (ver `DOMINIO.md` §1) y medir producción en el dominio nuevo.
- [ ] Google Search Console + Google Business Profile.

## Bitácora de cambios
| Fecha | Sesión | Cambio / ajuste | Tareas afectadas |
|---|---|---|---|
| 2026-12-17 12:48 | normalizacion-v1-25 | Normalización V1.25: plan alineado con regla global (actualización obligatoria por sesión) | — |
| 2026-12-18 12:04 | plan-trabajo-github-v1-27-28 | V1.27: pruebas de navegador por feature + Feedback Loop completo; V1.28: guía como RAG local (índice + mapa + búsqueda). Plan revisado y subido a GitHub. | — |
| 2026-12-31 07:21 | mantenimiento-mcps-versiones-v1-29 | V1.29: revision obligatoria de MCPs/skills/versiones (guia 0.24 + GLOBAL 23) y Hostinger MCP global; plan revisado y subido a GitHub. | — |
| 2026-12-31 07:59 | vps-limites-autorizacion-v1-30 | V1.30: regla de agentes en VPS (limites reales, paridad, seguridad); NO clonar proyectos en VPS sin autorizacion explicita. Plan revisado y subido a GitHub. | — |

## BitÃ¡cora de cambios
| Fecha | SesiÃ³n | Cambio / ajuste | Tareas afectadas |
|---|---|---|---|
| 2026-12-31 08:08 | replicacion-vps-v1-31 | V1.31: regla de agentes en VPS (limites reales, paridad, seguridad); NO clonar proyectos en VPS sin autorizacion explicita. Plan revisado y subido a GitHub. | â€” |
| 2026-12-31 08:31 | sincronizacion-pc-vps-v1-32 | V1.32: regla de agentes en VPS (limites reales, paridad, seguridad); NO clonar proyectos en VPS sin autorizacion explicita. Plan revisado y subido a GitHub. | â€” |
