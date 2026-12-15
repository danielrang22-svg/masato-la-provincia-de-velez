# Estado actual — Masato La Provincia de Vélez
Actualizado: 2026-12-14 20:50 | Sesión: 2026-12-14_2047_fotos-reales-banner-seo.md

## Objetivo del proyecto
Landing web de pedidos por WhatsApp para Masato La Provincia de Vélez: masato de arroz artesanal (Arroz Solo / Arroz con Piña) en 5 presentaciones y mantecadas por encargo.

## Hecho (verificado)
- [x] Landing Next.js 16 + TS estricto + Tailwind v4 fiel al mockup (6 secciones + carrito)
- [x] Carrito funcional: sabores, cantidades, `localStorage` (`lpv_cart`), mantecada "por cotizar", mensaje a WhatsApp 311 247 3650
- [x] 11 fotos reales optimizadas a WebP (`public/images/`), tarjetas de producto con foto, hero plaza, sabores recortados, mantecadas y `og-image.png` renovado
- [x] Banner promocional en vino con 2 fotos + CTA entre Sabores y Catálogo (`Banner.tsx`)
- [x] SEO on-page: title 58 chars ("Masato de arroz La Provincia de Vélez | Casero y artesanal"), description 152, 18 keywords, JSON-LD `Bakery` + `WebSite` + ofertas, alt con palabras clave, geo meta
- [x] `npm run check` verde: lint ✅ · typecheck ✅ · **29/29 tests** ✅ · build ✅ · detector Impeccable `src` → 0 findings
- [x] Capturas 1440×900 y 390×844 revisadas; en producción tras deploy de esta sesión

## Decisiones vigentes
| Fecha | Decisión | Motivo |
|---|---|---|
| 2026-12-14 | GitHub Pages rama `gh-pages`, `basePath` `/masato-la-provincia-de-velez` | URL pública sin logins extra |
| 2026-12-14 | Fotos reales del negocio (Gemini) optimizadas a WebP con `sharp`; sin placeholders | Material entregado por el usuario |
| 2026-12-14 | Keyword principal "masato de arroz" + long-tail local y de temporada (Navidad/novenas) | Investigación websearch + `seo-audit` |

## Pendientes de contenido (para la prima)
- Tabla nutricional del mockup con datos inconsistentes (grasa saturada 9 g vs grasa total 0 g) → validar.
- Precio de mantecadas: "Por cotizar" hasta que lo definan.
- Etiquetas de las fotos con errores de texto de IA ("La Provicia de…") → regenerar si se quiere.
- Dominio propio + Google Search Console / Google Business Profile.

## Entorno y comandos
- Levantar: `npm run dev` → http://localhost:3000
- Verificar: `npm run check` · Publicar: `npm run build` y `npm run deploy`
- Producción: https://danielrang22-svg.github.io/masato-la-provincia-de-velez/
