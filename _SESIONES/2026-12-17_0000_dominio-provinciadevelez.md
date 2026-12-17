# Sesión — dominio propio provinciadevelez.com — 2026-12-17

## Objetivo de la sesión
Conectar el dominio `provinciadevelez.com` (comprado en Hostinger) a la landing en GitHub Pages y dejar el proyecto listo para producción en la raíz del dominio.

## Estado del dominio (verificado por DNS/RDAP)
- Registrador: HOSTINGER operations, UAB · registro 2026-12-17 · expira 2027-12-17.
- Nameservers: `aurora.dns-parking.com`, `nebula.dns-parking.com` (Hostinger).
- Antes: `A @ → 2.57.91.91` (parqueo) y `CNAME www → provinciadevelez.com`.
- Debe quedar: `A @ → 185.199.108.153 / 109.153 / 110.153 / 111.153` y `CNAME www → danielrang22-svg.github.io` (pasos exactos en `DOMINIO.md`).

## Cambios realizados
- `next.config.ts`: `basePath` desde `NEXT_PUBLIC_BASE_PATH` (vacío por defecto = raíz del dominio); rollback a subruta documentado.
- `src/lib/asset.ts`: `BASE_PATH` vacío por defecto.
- `src/data/site.ts`: `productionUrl: "https://provinciadevelez.com"`, `customDomain: "provinciadevelez.com"`.
- `public/CNAME`: `provinciadevelez.com`.
- `scripts/serve-out.mjs` + `playwright.config.ts`: servidor E2E en la raíz `http://localhost:4173/` (igual que producción).
- `src/lib/asset.test.ts`: test de assets en raíz y URL de producción (`https://provinciadevelez.com`).
- `e2e/shop.spec.ts`: espera robusta de imágenes lazy (scroll con `documentElement.scrollHeight`, timeout 30 s).
- `DOMINIO.md` (runbook Hostinger: registros, verificación, rollback) y `README.md` actualizado.
- Reglas Vibe Forge V1.23 sincronizadas en espejos (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursor`, `.windsurf`, `.github`, `_CONTEXTO/GUIA_RESUMEN.md`).

## Evidencia
- `npm run check:full` → lint ✅ · typecheck ✅ · **40/40 Vitest** (8 archivos) ✅ · build ✅ · **5/5 Playwright** ✅ (una corrida inicial falló en la espera de imágenes lazy por carga del disco → timeout 30 s + scroll robusto → verde).
- HTML construido: canonical/og:url/og:image/sitemap/robots con `https://provinciadevelez.com`, 0 referencias a `/masato-la-provincia-de-velez/`, assets en raíz (`/_next/...`, `/images/...`), `out/CNAME` = `provinciadevelez.com`.
- Rendimiento §16 — baseline en producción (github.io, 3 corridas por viewport, Chrome headless):
  - desktop 1440×900: **1076 KB** transferidos, **26** peticiones (imágenes 643 KB, fuentes/link 287 KB, JS 157 KB); DNS 0 ms, TCP 44 ms, TLS 29 ms, TTFB 71 ms, load 668 ms.
  - móvil 390×844: **600 KB**, **19** peticiones (imágenes 155 KB); TCP 37 ms, TLS 27 ms, TTFB 26 ms, load 437 ms.
  - "después": misma build (solo cambia basePath y dominio); se medirá sobre `https://provinciadevelez.com` cuando propague el DNS de Hostinger.

## Aprendizajes
- Al pasar de subruta (`/repo/`) a dominio raíz hay que alinear 4 piezas a la vez: `basePath`/assets, `SITE_URL`/canonical, servidor E2E y `CNAME`; comprobar en `out/index.html` que no queden referencias a la subruta.
- `public/CNAME` solo debe existir cuando el dominio ya está configurado; si se compila con subruta hay que quitarlo.
- GitHub Projects (gh project) requiere scopes `project` y `read:project`; el token actual solo tiene `gist`, `read:org`, `repo` → hay que ejecutar `gh auth refresh -s project,read:project` (interactivo).

## Próximo paso
El usuario edita los registros DNS en Hostinger (tabla en `DOMINIO.md` §1); al resolver, verificar HTTPS, medir producción en el dominio nuevo y registrarlo en Search Console.
