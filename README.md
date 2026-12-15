# Masato La Provincia de Vélez — Landing

Landing de pedidos por WhatsApp para **Masato La Provincia de Vélez**: masato de arroz artesanal (Arroz Solo / Arroz con Piña) en 5 presentaciones y mantecadas por encargo.

- **Producción:** https://danielrang22-svg.github.io/masato-la-provincia-de-velez/
- **Repositorio:** https://github.com/danielrang22-svg/masato-la-provincia-de-velez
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
npm run check        # lint + typecheck + tests + build (gate obligatorio)
npm run build        # exportación estática en out/ (con basePath de GitHub Pages)
npm run deploy       # publica out/ en la rama gh-pages
```

## Estructura

```
src/data/        productos, sabores, nutrición y datos del negocio (fuente de la verdad)
src/lib/         lógica pura: carrito, formato COP, mensaje de WhatsApp, JSON-LD
src/components/  UI (Header, Hero, Flavors, Catalog, Mantecadas, Nutrition, CartDrawer…)
src/app/         layout (SEO + fuentes), page, sitemap, robots, manifest, icon, 404
public/images/   4 fotos del producto (placeholders ilustrativos, ver abajo)
public/og-image.png  tarjeta Open Graph 1200x630
```

## Qué hace

- Catálogo de 5 presentaciones con selector de sabor por producto y carrito persistente (`localStorage`, clave `lpv_cart`).
- Mantecadas "por encargo" se agregan al pedido como **Por cotizar**.
- El botón **Pedir por WhatsApp** arma el resumen (productos, cantidades, subtotal, nombre, barrio/dirección y notas) y abre `wa.me/573112473650`.
- SEO: metadata, Open Graph/Twitter, canonical, `sitemap.xml`, `robots.txt`, manifest, JSON-LD (`Bakery` + `Offer`) y `og-image.png`.
- Accesible: `<dialog>` nativo para el carrito, foco visible, etiquetas `aria`, `prefers-reduced-motion`.

## Cambiar precios, productos o el número de WhatsApp

Todo vive en `src/data/products.ts` y `src/data/site.ts`. Al cambiar el número, actualiza también `public/og-image.png` si dice el teléfono (es una imagen).

## Fotos

Los links de imágenes del mockup de Stitch (`lh3.googleusercontent.com/aida/...`) ya no son públicos (redirigen a inicio de sesión de Google), así que `public/images/` usa 4 fotos ilustrativas generadas como **placeholder**.

Para poner las fotos reales del producto: reemplaza los archivos manteniendo el mismo nombre y proporción 4:3 (1024×768 recomendado):

- `public/images/hero-masato.jpg`
- `public/images/sabor-arroz-solo.jpg`
- `public/images/sabor-arroz-pina.jpg`
- `public/images/mantecadas.jpg`

## Pendientes de contenido (para la prima)

- Validar la tabla nutricional del mockup (tiene datos inconsistentes: p. ej. grasa saturada 9 g con grasa total 0 g).
- Fotos reales del producto y, si aplica, precio de las mantecadas.
- Dominio propio: cuando exista, cambiar `REPO_BASE_PATH` en `next.config.ts` / `src/lib/asset.ts` y `SITE.productionUrl` en `src/data/site.ts`.

## Deploy

```bash
npm run check        # debe quedar en verde
npm run build        # genera out/
npx gh-pages -d out --dotfiles   # publica en gh-pages (o npm run deploy)
```

GitHub Pages está configurado con origen en la rama `gh-pages` (carpeta raíz).
