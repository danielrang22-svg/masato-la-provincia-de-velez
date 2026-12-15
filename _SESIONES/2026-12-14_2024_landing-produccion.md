# Sesión — landing real + publicación — 2026-12-14 20:24

## Objetivo de la sesión
Convertir el mockup Stitch (`Downloads/stitch_la_provincia_de_v_lez_store/code.html`) en una landing real (Next.js) con pedidos por WhatsApp y publicarla en producción antes de tener dominio.

## Decisiones tomadas
- Stack: Next.js 16.5.1 + React 19 + TypeScript estricto + Tailwind v4 (tokens del mockup en `globals.css`) + `lucide-react` + `next/font`.
- Sin backend: carrito en `useSyncExternalStore` + `localStorage` (`lpv_cart`), checkout por `wa.me/573112473650` (número confirmado por el usuario).
- Export estático (`output: "export"`) con `basePath: "/masato-la-provincia-de-velez"` en producción → GitHub Pages (rama `gh-pages`) porque el CLI de Vercel tenía token inválido y `gh` ya estaba autenticado.
- Imágenes: los links `lh3.googleusercontent.com/aida/...` del mockup caducaron (302 a login de Google) y `generate_image` falló por credencial; se generaron 4 fotos placeholder con `image.pollinations.ai` (recorte de marca de agua con `sharp`) en `public/images/`, mismo nombre y 4:3 para reemplazo futuro.
- Datos del mockup replicados tal cual (precios, copys, nutrición); pendiente validar nutrición y fotos reales con la dueña.

## Cambios realizados (archivos)
- Config: `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `vitest.config.mts`, `package.json`, `README.md`, `PRODUCT.md`, `DESIGN.md`.
- Datos/lógica: `src/data/site.ts`, `src/data/products.ts`, `src/lib/cart.ts`, `src/lib/cart-store.ts`, `src/lib/format.ts`, `src/lib/whatsapp.ts`, `src/lib/asset.ts`, `src/lib/structured-data.ts`.
- UI: `src/components/{StoreProvider,Header,Hero,Flavors,Catalog,Mantecadas,Nutrition,Footer,FloatingCartBar,CartToast,CartDrawer}.tsx`.
- App: `src/app/{layout,page,globals.css,sitemap.ts,robots.ts,manifest.ts,icon.svg,not-found.tsx}`.
- Assets: `public/images/{hero-masato,sabor-arroz-solo,sabor-arroz-pina,mantecadas}.jpg`, `public/og-image.png`, `public/.nojekyll`.
- Tests: `src/test/setup.ts`, `src/lib/{format,cart,whatsapp}.test.ts`, `src/components/shop-flow.test.tsx`.
- Docs: `_BLUEPRINT/{PRD,SCHEMA,STACK_DECISIONES,PLAN_DE_TRABAJO}.md`.

## Evidencia del Feedback Loop (iteración 1 → verde)
- Baseline: sin proyecto → scaffold en `OneDrive\Documentos\PROYECTOS\masato-la-provincia-de-velez`.
- RED: tests de `format`, `cart`, `whatsapp` fallaron por módulos inexistentes (3 suites).
- GREEN libs: 19 tests en verde.
- UI: 22 tests en verde (3 de flujo de compra). En `npm run check` 2 tests fallaron por timeout de 5000 ms de jsdom en OneDrive → `testTimeout: 30000` → verde.
- `npm run check`: exit 0 — lint ✅ · typecheck ✅ · tests 22/22 ✅ · build ✅ (7 rutas estáticas).
- Detector Impeccable: `impeccable detect --json src` → `[]` (0 findings). `detect <url>` devolvió exit 2 sin salida en este entorno (no disponible).
- Revisión visual: `impeccable shot` 1440×900 y 390×844 full-page → fiel al mockup; contraste de placeholder corregido a `on-surface-variant` 100 %.
- SEO verificado en `out/`: title 54 chars, meta description 150, canonical, OG/Twitter con `og-image.png` 1200×630, JSON-LD `Bakery`+`Offer` ($4.000–$35.000), `robots.txt`, `sitemap.xml`, manifest, 1 solo `h1`, 4 `<img>` con alt, todas las URLs bajo `/masato-la-provincia-de-velez/`.

## Publicación
- Repo: `https://github.com/danielrang22-svg/masato-la-provincia-de-velez` (público) — rama `feature/landing-masato` + PR a `main`.
- Deploy: `npm run build` → `npm run deploy` (`gh-pages -d out --dotfiles`).
- URL: `https://danielrang22-svg.github.io/masato-la-provincia-de-velez/` (verificación HTTP 200 pendiente al cierre de esta nota).

## Aprendizajes
- En esta máquina `npx`/`node` desde git-bash fallan por el shim de npm; ejecutar npm siempre desde PowerShell/cmd.
- Vitest 5 + `@types/node@^20` del scaffold = ERESOLVE; subir `@types/node` a `^24`.
- jsdom en carpeta OneDrive puede tardar >5 s: subir `testTimeout` evita fallos intermitentes (y un test que expira contamina al siguiente).
- Assets de mockups Stitch no son permanentes: descargarlos al repo cuanto antes; si no, plan B de placeholders.
- `sharp` sirve para recortar/optimizar fotos y para componer la imagen Open Graph sin headless browser.

## Skills usadas
- `test-driven-development` (lógica pura con RED→GREEN)
- `lint-and-validate` (lint + typecheck tras cada cambio)
- `impeccable` (context, craft-floor, shot, detect)
- `seo-audit` (metadata, OG, sitemap, robots, JSON-LD)

## Pendientes
- [ ] Fotos reales del producto (reemplazar `public/images/*.jpg`).
- [ ] Validar tabla nutricional (datos inconsistentes en el mockup).
- [ ] Precio de mantecadas.
- [ ] Dominio propio + Search Console / Google Business Profile.

## Próximo paso
Verificar la URL publicada (HTTP 200 en HTML, imágenes, CSS y og-image) y compartir el link con la prima.

## Comandos
- `npm run dev` · `npm run check` · `npm run build` · `npm run deploy`
