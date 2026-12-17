# STACK_DECISIONES — Masato La Provincia de Vélez

## Stack aprobado
| Capa | Decisión | Motivo |
|---|---|---|
| Framework | Next.js 16.5.1 (App Router) + React 19.3.1 | Stack default de la guía; el mockup ya es React-friendly y se puede prerenderizar |
| Lenguaje | TypeScript estricto | Obligatorio en la guía; sin `any` |
| Estilos | Tailwind CSS v4 (tokens en `globals.css`) | Reemplaza el CDN de Tailwind del mockup; tokens 1:1 |
| Iconos | `lucide-react` | Sustituye Google Material Symbols (sin requests a Google) |
| Fuentes | `next/font/google` (Fraunces, Lato, Source Code Pro) | Auto-hospedadas, sin layout shift |
| Estado | React + `useSyncExternalStore` sobre store propio + `localStorage` (`lpv_cart`) | Sin backend; carrito persistente e hidratación segura |
| Tests | Vitest + Testing Library + jsdom | Gate de tests del proyecto |
| Imágenes | `sharp` (procesado puntual) + `next/image` sin optimizador | Export estático; imágenes locales 1024×768 |
| Deploy | Export estático (`output: "export"`) + GitHub Pages (rama `gh-pages`, paquete `gh-pages`) con dominio propio `provinciadevelez.com` (Hostinger DNS) | `public/CNAME`, `basePath` vacío y `SITE.productionUrl` = https://provinciadevelez.com; rollback a subruta con `NEXT_PUBLIC_BASE_PATH` (ver `DOMINIO.md`) |

## Descartado
- **Supabase / Prisma**: no hay datos que persistir en servidor; el pedido viaja por WhatsApp.
- **Tailwind por CDN**: el mockup lo usaba; en producción se compila Tailwind v4.
- **Framer Motion**: la guía lo sugiere, pero este proyecto replica un mockup con transiciones CSS; se omite para no meter JS extra.
- **Vercel**: requiere `vercel login` manual (token guardado inválido). GitHub Pages cumple "ver a la prima antes del dominio".

## Registro de aprendizaje técnico
| Fecha | Lección | Decisión |
|---|---|---|
| 2026-12-14 | En git-bash de esta máquina `npx`/`node` fallan por el shim npm (`.../node/bin/node: This: command not found`); usar PowerShell/cmd para npm | Ejecutar npm desde PowerShell |
| 2026-12-14 | Vitest 5 exige `@types/node` ≥22; el scaffold trae `^20` y rompe `npm install` con ERESOLVE | Subir `@types/node` a `^24` |
| 2026-12-14 | En rutas sincronizadas con OneDrive, jsdom tarda >5 s en montar; el timeout por defecto de Vitest (5000 ms) genera fallos intermitentes | `testTimeout: 30000` en `vitest.config.mts` |
| 2026-12-14 | Los links de imágenes del mockup Stitch (`lh3.googleusercontent.com/aida/...`) caducan y redirigen a login de Google | Descargar assets al repo siempre; para este proyecto se generaron 4 placeholders ilustrativos |
| 2026-12-14 | `generate_image` del harness falló ("Invalid credential") | Fallback: `image.pollinations.ai` (modelo gratuito, límite 1 img/45 s, marca de agua abajo → recortar) + `sharp` |
| 2026-12-14 | Para elegir keywords con datos reales sin Ahrefs/SEMrush: `https://suggestqueries.google.com/complete/search?client=firefox&hl=es&gl=co&q=<prefijo>` (autocompletado de Google Colombia, gratis y sin key) | "masato de arroz y piña" salió #4 en "masato"; se usa en title, H1, description y keywords |

| 2026-12-14 | Pruebas E2E sin descargar navegador: `@playwright/test` con `channel: "chrome"` (Chrome del sistema) contra `out/` servido por `scripts/serve-out.mjs` | Cobertura real de multi-producto, totales, localStorage, WhatsApp y móvil; las imágenes `loading="lazy"` exigen hacer scroll antes de verificar `naturalWidth` |
