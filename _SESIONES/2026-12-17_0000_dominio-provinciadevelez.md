# Sesión — dominio propio provinciadevelez.com — 2026-12-17

## Objetivo de la sesión
Conectar el dominio `provinciadevelez.com` (Hostinger) a la landing en GitHub Pages, dejar HTTPS activo y verificar producción.

## Estado final (verificado)
- DNS: `A @` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 y `CNAME www` → `danielrang22-svg.github.io` (configurado por el usuario en Hostinger; MX/TXT intactos).
- GitHub Pages: `cname: provinciadevelez.com`, `https_enforced: true`, `status: built`, certificado Let's Encrypt **approved** (`provinciadevelez.com` + `www.provinciadevelez.com`, vence 2027-03-16).
- `https://provinciadevelez.com/` → **200**, título `Masato de arroz y piña artesanal | La Provincia de Vélez`; `images/hero-plaza.webp` → 200 (199.590 B).
- `https://www.provinciadevelez.com/` → **301** → `https://provinciadevelez.com/`.
- `http://provinciadevelez.com/` → **301** → `https://provinciadevelez.com/`.
- TLS válido y autorizado (`cn=provinciadevelez.com`, SAN apex + www) en apex y www.
- Repo: `main` y `gh-pages` al día; homepage del repo = `https://provinciadevelez.com/`.

## Cambios realizados (PR #6, fusionado)
- `next.config.ts`: `basePath` desde `NEXT_PUBLIC_BASE_PATH` (vacío por defecto = raíz del dominio); rollback a subruta documentado.
- `src/lib/asset.ts`: `BASE_PATH` vacío por defecto.
- `src/data/site.ts`: `productionUrl: "https://provinciadevelez.com"`, `customDomain: "provinciadevelez.com"`.
- `public/CNAME`: `provinciadevelez.com`.
- `scripts/serve-out.mjs` + `playwright.config.ts`: servidor E2E en la raíz `http://localhost:4173/`.
- `src/lib/asset.test.ts` (assets en raíz + URL de producción) y `e2e/shop.spec.ts` (espera robusta de imágenes lazy, timeout 30 s).
- `DOMINIO.md` (runbook Hostinger) y `README.md` actualizados.
- Espejos Vibe Forge V1.23 sincronizados.

## Incidente y solución del certificado
- Tras configurar el DNS, GitHub servía HTTP 200 con su certificado comodín `*.github.io` y `https_certificate: null`.
- `PUT /pages` con `{cname, https_enforced: true, source}` o `{https_enforced:false}` respondía 404 "The certificate does not exist yet" mientras `https_enforced` estaba en `true`.
- Solución: `PUT /pages` con **solo** `{"cname":"provinciadevelez.com"}` → `https_enforced` pasó a `false` y el certificado pasó a `new` → `authorization_created` → `approved` (~30 s); luego `PUT {"https_enforced": true}` → OK.
- Efecto secundario: durante el toggle el dominio quedó unos minutos sin `cname` y GitHub respondió su 404 "There isn't a GitHub Pages site here"; el celular del usuario lo vio en ese instante. Al recargar ya carga correcto.
- Lección: para forzar reemisión del certificado en GitHub Pages usar `PUT {"cname": "<dominio>"}` sin otros campos (respeta `https_enforced: false` implícito), y avisar que hay una ventana breve de 404 mientras se re-emite.

## Evidencia del Feedback Loop
- `npm run check:full` (antes del deploy): lint ✅ · typecheck ✅ · **40/40 Vitest** (8 archivos) ✅ · build ✅ · **5/5 Playwright** ✅ (una corrida inicial falló en la espera de imágenes lazy → timeout 30 s + scroll robusto → verde).
- HTML construido: canonical/og:url/og:image/sitemap/robots con `https://provinciadevelez.com`, 0 referencias a `/masato-la-provincia-de-velez/`, assets en raíz (`/_next/...`, `/images/...`), `out/CNAME` = `provinciadevelez.com`.
- Rendimiento §16 — 3 corridas por viewport con Chrome headless (bytes transferidos / peticiones):

| Viewport | Antes (github.io) | Después (provinciadevelez.com) | Δ |
|---|---|---|---|
| Desktop 1440×900 | 1076 KB · 26 req (1.102.015 B) | **1076 KB · 26 req** (1.101.681 B) | −334 B (mismo contenido) |
| Móvil 390×844 | 600 KB · 19 req (614.369 B) | **600 KB · 19 req** (614.035 B) | −334 B (mismo contenido) |

- Fases (después, promedio): desktop DNS ~306 ms (incluye 1 corrida fría), TCP 61 ms, TLS 38 ms, TTFB 58 ms, load 830 ms; móvil DNS 26 ms, TCP 54 ms, TLS 32 ms, TTFB 27 ms, load 464 ms.
- Composición desktop: imágenes 643 KB · fuentes/CSS (`link`) 287 KB · JS 157 KB. Móvil: imágenes 155 KB (solo hero, el resto lazy).

## Próximo paso
Google Search Console: verificar `provinciadevelez.com` (registro TXT en Hostinger) y enviar `https://provinciadevelez.com/sitemap.xml`; luego Google Business Profile.
