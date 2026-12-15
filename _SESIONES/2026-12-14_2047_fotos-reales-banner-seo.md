# Sesión — fotos reales, banner y SEO — 2026-12-14 20:47

## Objetivo de la sesión
Reemplazar los placeholders por las 10 fotos reales del negocio (Gemini) en los productos y el resto de la landing, agregar un banner promocional con imágenes y hacer el SEO on-page con palabras clave investigadas.

## Decisiones tomadas
- 10 originales (2048×2048; plaza 2720×1530, duplicada) optimizados con `sharp` a 11 WebP (~1 MB total): `hero-plaza`, `sabor-arroz-solo`, `sabor-arroz-pina`, `banner-arroz-solo`, `banner-arroz-pina`, `mantecadas`, `productos/{garrafa-5l,garrafa-3l,botella-2l,botella-1l,personal-250ml}`.
- Recortes: sabores 4:3 desde los line-ups (vaso con canela/arroz y vaso con piña); hero en marco 16:11 para no cortar garrafas; el resto cuadrado sin recorte.
- Banner (`Banner.tsx`) entre Sabores y Catálogo: banda vino `#780009`, titular de marca, 2 fotos cuadradas y CTA "Ver presentaciones" + "Pedir por WhatsApp".
- Keywords (research con websearch + seo-audit): primary **"masato de arroz"**; secundarias "masato de arroz con piña", "masato de piña con arroz", "masato artesanal", "masato santandereano", "masato de Vélez Santander", "bebida típica de Santander", "bebida fermentada de arroz", "comprar masato de arroz", "masato a domicilio", "pedir masato por WhatsApp", "garrafa de masato de 5 litros", "masato para Navidad y novenas", "mantecadas por encargo", "mantecadas santandereanas", "mantecadas navideñas".
- Title (58 chars): "Masato de arroz La Provincia de Vélez | Casero y artesanal". Description (152 chars) con "Pide por WhatsApp".

## Cambios realizados
- `src/data/products.ts` (image por producto, BANNER, HERO/FLAVORS/MANTECADA nuevos + alts), `src/data/site.ts` (title, description, keywords, locality/region/country).
- `src/components/Banner.tsx` (nuevo), `Catalog.tsx` (foto cuadrada por tarjeta), `Hero.tsx` (marco 16:11), `Flavors.tsx`, `Mantecadas.tsx` (marco cuadrado), `page.tsx` (Banner).
- `src/app/layout.tsx` (keywords, authors, geo meta, OG alt), `src/lib/structured-data.ts` (Bakery con address Vélez/Santander + areaServed + 2 ofertas, WebSite).
- `public/images/**` nuevos WebP + `public/og-image.png` regenerado con line-up; eliminados los 4 placeholders JPG.
- Tests: `src/data/products.test.ts`, `src/components/banner.test.tsx`, `shop-flow.test.tsx` (foto con alt en tarjeta).
- Docs: `README.md`, `_BLUEPRINT/PLAN_DE_TRABAJO.md`.

## Evidencia del Feedback Loop
- `npm run check` → exit 0: lint ✅ · typecheck ✅ · **29/29 tests** (6 archivos) ✅ · build ✅ (7 rutas estáticas).
- Iteraciones: 2 (test de `src` de next/image en Vitest y keyword con mayúsculas).
- `impeccable detect --json src` → `[]` (0 findings).
- Capturas 1440×900 y 390×844 (`impeccable shot --full`): hero, sabores, banner, catálogo con fotos, mantecadas correctos.
- HTML generado: 11 `<img>` (0 sin alt), hero eager y 10 lazy, title 58 / desc 152, JSON-LD `Bakery` + `WebSite` con 2 ofertas, 18 keywords.

## Aprendizajes
- En Vitest `next/image` sin config del proyecto envuelve el src en `/_next/image?url=...`; decodificar con `decodeURIComponent` antes de comparar (en producción `unoptimized` usa la ruta directa).
- Fotos cuadradas de line-up: usar `object-cover` en contenedor cuadrado (0 recorte) o recortar detalles 4:3 con `sharp.extract` en vez de forzar 4:3 sobre la foto completa.

## Próximo paso
Publicar (merge + deploy) y verificar las nuevas imágenes en la URL de producción.

## Comandos
- `npm run check` · `npm run deploy`
