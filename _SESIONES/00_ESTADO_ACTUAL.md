# Estado actual — Masato La Provincia de Vélez
Actualizado: 2026-12-14 20:31 | Sesión: 2026-12-14_2024_landing-produccion.md

## Objetivo del proyecto
Landing web de pedidos por WhatsApp para Masato La Provincia de Vélez: masato de arroz artesanal (Arroz Solo / Arroz con Piña) en 5 presentaciones y mantecadas por encargo.

## Hecho (verificado)
- [x] Estructura Vibe Forge + blueprints (`PRD`, `SCHEMA`, `STACK_DECISIONES`, `PLAN_DE_TRABAJO`)
- [x] Landing Next.js 16 + TS estricto + Tailwind v4 fiel al mockup Stitch (6 secciones + carrito)
- [x] Carrito funcional: sabores, cantidades, `localStorage` (`lpv_cart`), mantecada "por cotizar", mensaje a WhatsApp 311 247 3650
- [x] SEO: metadata, OG/Twitter, canonical, sitemap, robots, manifest, JSON-LD, `og-image.png`, icono
- [x] `npm run check` en verde: lint ✅ · typecheck ✅ · 22 tests ✅ · build ✅
- [x] Detector Impeccable sobre `src` → 0 findings; capturas 1440×900 y 390×844 revisadas
- [x] Repo GitHub + rama `gh-pages` + GitHub Pages activo → https://danielrang22-svg.github.io/masato-la-provincia-de-velez/ (PR #1 fusionado)
- [x] Verificación HTTP post-deploy: HTML, 4 imágenes, og-image, icono, robots, sitemap, manifest, CSS y JS → todos 200
- [x] Lecciones registradas en bandeja: L-20261214-202912 … L-20261214-202915

## En curso
- Sin tareas técnicas abiertas.

## Decisiones vigentes
| Fecha | Decisión | Motivo |
|---|---|---|
| 2026-12-14 | Next.js 16 + TS + Tailwind v4 + export estático | Stack de la guía y landing sin backend |
| 2026-12-14 | Deploy en GitHub Pages (rama `gh-pages`) con `basePath` `/masato-la-provincia-de-velez` | URL pública inmediata sin login extra; Vercel tenía token inválido |
| 2026-12-14 | 4 fotos placeholder generadas en `public/images/` | Links del mockup caducados (login de Google) |

## Riesgos / pendientes de contenido
- Tabla nutricional del mockup con datos inconsistentes (grasa saturada 9 g vs grasa total 0 g) → validar con la dueña.
- Fotos placeholder → reemplazar por fotos reales del producto (mismo nombre, 4:3).
- Precio de mantecadas: "Por cotizar" hasta que lo definan.
- Dominio propio pendiente: al tenerlo, cambiar `REPO_BASE_PATH` (`next.config.ts`, `src/lib/asset.ts`) y `SITE.productionUrl` (`src/data/site.ts`).

## Entorno y comandos
- Levantar: `npm run dev` → http://localhost:3000
- Verificar: `npm run check` (lint + typecheck + tests + build)
- Deploy: `npm run build` y `npm run deploy` (gh-pages)
- Producción: https://danielrang22-svg.github.io/masato-la-provincia-de-velez/
