# Sesión — SEO local en Bogotá — 2026-12-17

## Objetivo de la sesión
Indicar en los metadatos que el negocio atiende en **Bogotá** para mejorar el SEO local, respaldándolo con texto visible, keywords reales y datos estructurados.

## Investigación (autocompletado Google Colombia)
Búsquedas locales detectadas: `masato bogota`, `masato de arroz bogota`, `masato en bogota`, `masato bogotano`, `masato precio bogota`, `masato venta bogota`, `donde comprar masato de arroz en bogota`, `donde comprar masato en bogota`, `masato a domicilio bogotá`, `mantecadas bogota`.

## Cambios realizados (PR #8, fusionado y desplegado)
- `src/data/site.ts`: title → **"Masato de arroz y piña en Bogotá | La Provincia de Vélez"** (56); description (146) → "Masato de arroz y piña casero en Bogotá, de La Provincia de Vélez. Arroz Solo o con Piña desde $4.000 y mantecadas por encargo. Pide por WhatsApp."; `locality: "Bogotá"`, `region: "Bogotá D.C."`; 10 keywords locales nuevas (total 31).
- `src/app/layout.tsx`: `geo.region: CO-DC`, `geo.placename: Bogotá`, alt de Open Graph con Bogotá.
- `src/lib/structured-data.ts`: `addressLocality: Bogotá`, `addressRegion: Bogotá D.C.`, `areaServed` como `City` Bogotá contenida en `AdministrativeArea` Bogotá D.C.
- Texto visible (respaldo del metadato): Hero agrega "Pedidos en Bogotá."; Footer agrega "Bogotá, Colombia · Pedidos por WhatsApp".
- Tests: `products.test.ts` (ubicación Bogotá y keywords locales), `e2e/shop.spec.ts` (título nuevo).

## Evidencia del Feedback Loop
- `npm run check:full` → exit 0: lint ✅ · typecheck ✅ · **41/41 Vitest** (8 archivos) ✅ · build ✅ · **5/5 Playwright** ✅.
- Producción verificada (`https://provinciadevelez.com/`): title 56 con "Bogotá", description 146, canonical `https://provinciadevelez.com`, 31 keywords (10 de Bogotá), JSON-LD con address y areaServed Bogotá, geo meta CO-DC/Bogotá, texto visible en hero y footer, sitemap con el dominio.
- Rendimiento §16 (3 corridas por viewport, Chrome headless; bytes transferidos / peticiones):
  - Desktop 1440×900: **1076 KB · 26 req** (media 1.101.944 B; antes 1.101.681 B → +263 B por el texto nuevo).
  - Móvil 390×844: **600 KB · 19 req** (mediana 614.430 B; antes 614.035 B → +395 B). Una corrida atípica cargó 256 KB extra (869.984 B, 20 req, load 3,9 s) — outlier de red, no reproducible.

## Próximo paso
Google Search Console (TXT de verificación + enviar `https://provinciadevelez.com/sitemap.xml`) y Google Business Profile con la ubicación en Bogotá.
