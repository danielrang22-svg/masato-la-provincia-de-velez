# Estado actual — Masato La Provincia de Vélez
Actualizado: 2026-12-17 | Sesión: 2026-12-17_0130_seo-local-bogota.md

## Objetivo del proyecto
Landing web de pedidos por WhatsApp para Masato La Provincia de Vélez: masato de arroz artesanal (Arroz Solo / Arroz con Piña) en 5 presentaciones y mantecadas por encargo, con atención en **Bogotá**.

## Producción
- **URL oficial:** https://provinciadevelez.com (HTTPS activo, `https_enforced: true`, cert Let's Encrypt hasta 2027-03-16).
- `https://www.provinciadevelez.com` → 301 al apex; `http://` → 301 a `https://`.
- Repo: https://github.com/danielrang22-svg/masato-la-provincia-de-velez (GitHub Pages rama `gh-pages` con `CNAME`).
- DNS en Hostinger: `A @` a 185.199.108–111.153 + `CNAME www` → `danielrang22-svg.github.io` (runbook en `DOMINIO.md`).

## Hecho (verificado)
- [x] Landing Next.js 16 + TS estricto + Tailwind v4 fiel al mockup (6 secciones + banner + carrito)
- [x] 11 fotos reales WebP en hero, sabores, banner, mantecadas y tarjetas de producto
- [x] Carrito con sabores, cantidades, localStorage (`lpv_cart`), checkout a WhatsApp 311 247 3650
- [x] Mantecada Completa $22.000 (rinde ~8 porciones) en tarjeta, carrito, subtotal, JSON-LD y tests
- [x] SEO local Bogotá: title "Masato de arroz y piña en Bogotá | La Provincia de Vélez" (56), description 146, H1 con "y piña", 31 keywords (10 de Bogotá), JSON-LD Bakery con address/areaServed Bogotá, geo meta CO-DC, texto visible "Pedidos en Bogotá" en hero y footer
- [x] Pruebas: 41/41 Vitest (8 archivos) + 5/5 E2E Playwright; `npm run check:full` verde
- [x] Rendimiento §16: desktop 1076 KB · 26 req; móvil 600 KB · 19 req (delta +263/+395 B por el texto nuevo)

## Pendientes de contenido (para la prima)
- Tabla nutricional del mockup con datos inconsistentes (grasa saturada 9 g vs grasa total 0 g) → validar.
- Botella de $12.000: la lista oficial dice "Botella 1,75 L" y el catálogo dice "Botella 2 Litros" → confirmar.
- Etiquetas de las fotos con errores de texto de IA ("La Provicia de…") → regenerar si se quiere.
- Google Search Console (TXT de verificación + enviar sitemap.xml) y Google Business Profile en Bogotá.

## Entorno y comandos
- Levantar: `npm run dev` · Verificar: `npm run check:full` · Publicar: `npm run build` y `npm run deploy`
