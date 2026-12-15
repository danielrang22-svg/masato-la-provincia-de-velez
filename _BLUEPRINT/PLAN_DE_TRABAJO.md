# PLAN_DE_TRABAJO — Masato La Provincia de Vélez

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

## Pendientes (requieren material de la prima)
- [ ] Fotos reales del producto (reemplazar `public/images/*.jpg` con la misma proporción 4:3).
- [ ] Validar tabla nutricional del mockup (datos inconsistentes: grasa saturada 9 g vs grasa total 0 g).
- [ ] Precio de mantecadas (hoy "Por cotizar").
- [ ] Dominio propio + Google Search Console / Google Business Profile.
