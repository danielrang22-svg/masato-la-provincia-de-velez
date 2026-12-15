# Estado actual — Masato La Provincia de Vélez
Actualizado: 2026-12-14 21:25 | Sesión: 2026-12-14_2125_pruebas-completas-e2e.md

## Objetivo del proyecto
Landing web de pedidos por WhatsApp para Masato La Provincia de Vélez: masato de arroz artesanal (Arroz Solo / Arroz con Piña) en 5 presentaciones y mantecadas por encargo.

## Hecho (verificado)
- [x] Landing Next.js 16 + TS estricto + Tailwind v4 fiel al mockup (6 secciones + banner + carrito)
- [x] 11 fotos reales WebP en hero, sabores, banner, mantecadas y tarjetas de producto
- [x] Carrito con sabores, cantidades, localStorage (`lpv_cart`) y checkout a WhatsApp 311 247 3650
- [x] **Mantecada Completa $22.000** (rinde ~8 porciones) en tarjeta, carrito, subtotal, JSON-LD y tests
- [x] SEO: title "Masato de arroz y piña artesanal | La Provincia de Vélez" (56), description 155, H1 con "y piña", 21 keywords del autocompletado de Google Colombia, JSON-LD Bakery + WebSite con 2 ofertas (mantecada con price 22000)
- [x] **Pruebas completas**: 38/38 tests Vitest (7 archivos, incluye `full-order.test.tsx` con multi-producto y totales) + 5/5 E2E Playwright en Chrome real (`e2e/shop.spec.ts`); `npm run check:full` en verde; detector Impeccable src → 0 findings

## Pendientes de contenido (para la prima)
- Tabla nutricional del mockup con datos inconsistentes (grasa saturada 9 g vs grasa total 0 g) → validar.
- Botella de $12.000: la lista oficial dice "Botella 1,75 L" y el catálogo dice "Botella 2 Litros" → confirmar.
- Etiquetas de las fotos con errores de texto de IA ("La Provicia de…") → regenerar si se quiere.
- Dominio propio + Google Search Console / Google Business Profile.

## Entorno y comandos
- Levantar: `npm run dev` · Verificar: `npm run check` · Publicar: `npm run build` y `npm run deploy`
- Producción: https://danielrang22-svg.github.io/masato-la-provincia-de-velez/
