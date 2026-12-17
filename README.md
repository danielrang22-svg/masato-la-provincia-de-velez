# Masato La Provincia de Vélez — Landing

Landing de pedidos por WhatsApp para **Masato La Provincia de Vélez**: masato de arroz artesanal (Arroz Solo / Arroz con Piña) en 5 presentaciones y mantecadas por encargo.

- **Producción:** https://provinciadevelez.com (dominio propio en Hostinger; ver `DOMINIO.md`)
- **URL histórica de GitHub Pages:** https://danielrang22-svg.github.io/masato-la-provincia-de-velez/ (redirige al dominio propio)
- **Repositorio:** https://github.com/danielrang22-svg/masato-la-provincia-de-velez
- **Dominio:** provinciadevelez.com (Hostinger) → GitHub Pages rama `gh-pages` con `public/CNAME`.
- **Diseño base:** mockup Stitch `Downloads/stitch_la_provincia_de_v_lez_store/code.html` (tokens, copys y estructura replicados 1:1).

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript estricto
- Tailwind CSS v4 (tokens del mockup en `src/app/globals.css`)
- `lucide-react` (iconos), `next/font` (Fraunces, Lato, Source Code Pro)
- Vitest + Testing Library (22 tests)
- Exportación estática (`output: "export"`) publicada en GitHub Pages con `gh-pages`

## Comandos

```bash
npm install          # dependencias
npm run dev          # desarrollo en http://localhost:3000
npm run check        # lint + typecheck + tests (Vitest) + build (gate obligatorio)
npm run test:e2e     # pruebas E2E en Chrome real sobre out/ (Playwright)
npm run check:full   # check + test:e2e (gate completo)
npm run build        # exportación estática en out/ (con basePath de GitHub Pages)
npm run deploy       # publica out/ (incluye CNAME) en la rama gh-pages; el sitio queda en la raíz de https://provinciadevelez.com (rollback a subruta: ver DOMINIO.md §5)
```

## Pruebas

- **Vitest + Testing Library (38 tests, 7 archivos)**: lógica del carrito, formato COP, mensaje de WhatsApp, datos/SEO, banner y flujos de compra en `src/components/*.test.tsx` (incluye `full-order.test.tsx`: varios productos, sabores, cantidades, totales, persistencia y carrito vacío).
- **Playwright E2E (5 tests, `e2e/shop.spec.ts`)**: Chrome real contra el export estático servido con `scripts/serve-out.mjs` — carga completa sin errores de red (11 imágenes cargadas), pedido con 5 productos + sabores + cantidades + totales + WhatsApp + recarga + vaciado, carrito vacío (X, Escape, `Ir al catálogo`), móvil 390×844 y CTA de WhatsApp.
- Comando único: `npm run check:full`.

## Estructura

```
src/data/        productos, sabores, nutrición y datos del negocio (fuente de la verdad)
src/lib/         lógica pura: carrito, formato COP, mensaje de WhatsApp, JSON-LD
src/components/  UI (Header, Hero, Flavors, Catalog, Mantecadas, Nutrition, CartDrawer…)
e2e/             pruebas Playwright (shop.spec.ts)
scripts/         servidor estático para E2E (serve-out.mjs)
src/app/         layout (SEO + fuentes), page, sitemap, robots, manifest, icon, 404
public/images/   4 fotos del producto (placeholders ilustrativos, ver abajo)
public/og-image.png  tarjeta Open Graph 1200x630
```

## Qué hace

- Catálogo de 5 presentaciones, cada una con su foto real, selector de sabor y carrito persistente (`localStorage`, clave `lpv_cart`).
- Banner promocional en vino con las fotos de las presentaciones, titular de marca y CTA a catálogo/WhatsApp.
- Mantecadas "por encargo": **Mantecada Completa $22.000** (rinde aproximadamente 8 porciones), se agrega al carrito con su precio y suma al subtotal.
- El botón **Pedir por WhatsApp** arma el resumen (productos, cantidades, subtotal, nombre, barrio/dirección y notas) y abre `wa.me/573112473650`.
- SEO: title "Masato de arroz y piña artesanal | La Provincia de Vélez" y description orientados a la búsqueda principal + 21 palabras clave tomadas del autocompletado de Google Colombia, Open Graph/Twitter con `og-image.png` 1200×630, canonical, `sitemap.xml`, `robots.txt`, manifest y JSON-LD (`Bakery` con dirección Vélez, Santander + `WebSite` + ofertas de masato y mantecadas).
- Accesible: `<dialog>` nativo para el carrito, foco visible, etiquetas `aria`, `prefers-reduced-motion`; solo la foto del hero carga con prioridad, las demás con `loading="lazy"`.

## Cambiar precios, productos o el número de WhatsApp

Todo vive en `src/data/products.ts` y `src/data/site.ts`. Al cambiar el número, actualiza también `public/og-image.png` si dice el teléfono (es una imagen).

## Fotos

Las 11 fotos de `public/images/` son las imágenes reales del negocio generadas con Gemini (optimizadas a WebP con `sharp` desde los originales de 2048 px):

| Archivo | Uso |
|---|---|
| `hero-plaza.webp` | Hero (plaza de Vélez con todos los productos) |
| `sabor-arroz-solo.webp` / `sabor-arroz-pina.webp` | Tarjetas de los dos sabores (recortes 4:3) |
| `banner-arroz-solo.webp` / `banner-arroz-pina.webp` | Banner promocional (cuadradas) |
| `mantecadas.webp` | Sección de mantecadas |
| `productos/garrafa-5l.webp`, `garrafa-3l.webp`, `botella-2l.webp`, `botella-1l.webp`, `personal-250ml.webp` | Foto de cada tarjeta del catálogo |

Para cambiar una foto: reemplaza el archivo con el mismo nombre (cuadradas 800×800 para productos, 900×900 banner, 900×675 sabores, 1600×900 hero) o actualiza la ruta/alt en `src/data/products.ts`. Si cambias una foto cuadrada por otra proporción, ajusta la clase `aspect-[...]` del componente.

## Pendientes de contenido (para la prima)

- Validar la tabla nutricional del mockup (tiene datos inconsistentes: p. ej. grasa saturada 9 g con grasa total 0 g).
- Algunas etiquetas de las fotos traen pequeños errores de texto propios de IA ("La Provicia de…"): regenerar las fotos si se quiere corregir.
- Google Search Console + Google Business Profile con el dominio nuevo (ver `DOMINIO.md`).

## Deploy

```bash
npm run check        # debe quedar en verde
npm run build        # genera out/
npx gh-pages -d out --dotfiles   # publica en gh-pages (o npm run deploy)
```

GitHub Pages está configurado con origen en la rama `gh-pages` (carpeta raíz).
