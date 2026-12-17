# Estado actual — Masato La Provincia de Vélez
Actualizado: 2026-12-17 | Sesión: 2026-12-17_0000_dominio-provinciadevelez.md

## Objetivo del proyecto
Landing web de pedidos por WhatsApp para Masato La Provincia de Vélez: masato de arroz artesanal (Arroz Solo / Arroz con Piña) en 5 presentaciones y mantecadas por encargo.

## Hecho (verificado)
- [x] Landing Next.js 16 + TS estricto + Tailwind v4 fiel al mockup (6 secciones + banner + carrito)
- [x] 11 fotos reales WebP en hero, sabores, banner, mantecadas y tarjetas de producto
- [x] Carrito con sabores, cantidades, localStorage (`lpv_cart`), checkout a WhatsApp 311 247 3650
- [x] Mantecada Completa $22.000 (rinde ~8 porciones) en tarjeta, carrito, subtotal, JSON-LD y tests
- [x] SEO: title "Masato de arroz y piña artesanal | La Provincia de Vélez" (56), description 155, H1 con "y piña", 21 keywords del autocompletado de Google Colombia, JSON-LD Bakery + WebSite con 2 ofertas
- [x] Pruebas: 40/40 Vitest (8 archivos) + 5/5 E2E Playwright en Chrome real; `npm run check:full` verde
- [x] Dominio propio `provinciadevelez.com` (Hostinger): `public/CNAME`, basePath raíz, canonical/sitemap/OG/JSON-LD con el dominio, custom domain + HTTPS en GitHub Pages; `DOMINIO.md` con registros DNS y rollback

## En curso
- [ ] Propagación DNS de Hostinger: `A @` (4 IPs de GitHub Pages) y `CNAME www → danielrang22-svg.github.io` (hoy sigue el parqueo `2.57.91.91`)
- [ ] Medir producción en `https://provinciadevelez.com` (baseline §16 ya tomado: desktop 1076 KB / 26 req; móvil 600 KB / 19 req)

## Pendientes de contenido (para la prima)
- Tabla nutricional del mockup con datos inconsistentes (grasa saturada 9 g vs grasa total 0 g) → validar.
- Botella de $12.000: la lista oficial dice "Botella 1,75 L" y el catálogo dice "Botella 2 Litros" → confirmar.
- Etiquetas de las fotos con errores de texto de IA ("La Provicia de…") → regenerar si se quiere.
- Google Search Console + Google Business Profile con el dominio nuevo.

## Entorno y comandos
- Levantar: `npm run dev` · Verificar: `npm run check:full` · Publicar: `npm run build` y `npm run deploy`
- Producción: https://provinciadevelez.com (DNS en configuración) · Repo: https://github.com/danielrang22-svg/masato-la-provincia-de-velez
