# Dominio propio — provinciadevelez.com

Producción oficial: **https://provinciadevelez.com** (GitHub Pages sirve la rama `gh-pages` con `public/CNAME`).

- Registrador: **Hostinger** (comprado el 2026-12-17, expira 2027-12-17).
- DNS: nameservers de Hostinger (`aurora.dns-parking.com` / `nebula.dns-parking.com`). Los registros se editan en hPanel, no hay que cambiar nameservers.
- Correo (MX/TXT) de Hostinger: **no tocar**.

## 1. Registros DNS que debes dejar en Hostinger

hPanel → **Dominios** → `provinciadevelez.com` → **DNS / Nameservers** → **Administrar registros DNS**.

| Acción | Tipo | Nombre | Valor | TTL |
|---|---|---|---|---|
| **Eliminar** (parqueo de Hostinger) | A | `@` | `2.57.91.91` | — |
| **Crear** | A | `@` | `185.199.108.153` | 3600 |
| **Crear** | A | `@` | `185.199.109.153` | 3600 |
| **Crear** | A | `@` | `185.199.110.153` | 3600 |
| **Crear** | A | `@` | `185.199.111.153` | 3600 |
| **Editar** (hoy apunta a `provinciadevelez.com`) | CNAME | `www` | `danielrang22-svg.github.io` | 3600 |

Notas:

- El CNAME de `www` va **sin** `https://` ni `/`.
- Si `@` aparece como un registro tipo `ALIAS`/`CNAME` en vez de `A`, elimínalo y crea los 4 `A`.
- No cambies los nameservers ni los registros MX/TXT (correo).
- Si la zona trae `AAAA` para `@` apuntando a Hostinger (`2a02:...`), elimínalos.

### Estado aplicado (2026-12-17)

- El usuario configuró los **4 registros A** en `@` + `CNAME www` → `danielrang22-svg.github.io` (Hostinger también soporta `ALIAS @` como alternativa de una sola fila).
- Certificado Let's Encrypt **emitido** (`provinciadevelez.com` + `www.provinciadevelez.com`, vence 2027-03-16) y `https_enforced: true`.
- Verificado: `https://provinciadevelez.com/` 200, `https://www.…` 301 al apex, `http://…` 301 a `https://`.
- **Si el certificado tarda:** `PUT /repos/{owner}/{repo}/pages` con **solo** `{"cname":"provinciadevelez.com"}` fuerza la reemisión (el toggle deja ~1–3 min de 404 "There isn't a GitHub Pages site here", avisar antes). No enviar `https_enforced` ni `source` en ese PUT: responde 404 "certificate does not exist yet". Cuando el certificado esté `approved`, hacer `PUT {"https_enforced": true}`.

## 2. Qué ya quedó configurado del lado del sitio

- `public/CNAME` con `provinciadevelez.com` (se copia a `out/CNAME` en cada build y viaja a la rama `gh-pages`).
- `next.config.ts`: `basePath` vacío por defecto → el sitio se sirve en la raíz del dominio (`/images/...`, `/_next/...`).
- `src/data/site.ts`: `SITE.productionUrl = "https://provinciadevelez.com"` → canonical, `og:url`, `og:image`, `sitemap.xml`, `robots.txt` y JSON-LD usan el dominio nuevo.
- GitHub Pages: custom domain `provinciadevelez.com` y `https_enforced: true` vía API; el certificado HTTPS lo emite GitHub automáticamente cuando el DNS resuelve (normalmente 1–15 min tras propagar).
- E2E (`npm run check:full`) sirve `out/` en `http://localhost:4173/` igual que producción.

## 3. Verificar

```powershell
# DNS autoritativo y público (deben salir las 4 IPs de GitHub Pages y el CNAME a github.io)
nslookup -type=A provinciadevelez.com 1.1.1.1
nslookup -type=CNAME www.provinciadevelez.com 1.1.1.1

# Respuesta HTTP (200 + título) y redirección de www
curl.exe -sI https://provinciadevelez.com
curl.exe -sI https://www.provinciadevelez.com

# Estado de Pages en GitHub
gh api repos/danielrang22-svg/masato-la-provincia-de-velez/pages --jq "{cname,https_enforced,https_certificate,status}"
```

Cuando DNS propaga puede tardar por el TTL cacheado del registro de parqueo; si en tu red aún sale `2.57.91.91`, espera unos minutos o prueba con datos móviles.

## 4. Pendientes después de que el dominio resuelva

1. ~~Medir bytes/peticiones en producción sobre `https://provinciadevelez.com`~~ ✅ Hecho (2026-12-17): desktop 1440×900 **1076 KB · 26 req**; móvil 390×844 **600 KB · 19 req**; igual al baseline, registrado en `_SESIONES/2026-12-17_0000_dominio-provinciadevelez.md`.
2. Google Search Console: verificar propiedad por registro TXT/DNS y enviar `sitemap.xml`.
3. Google Business Profile de la prima con el sitio nuevo.

## 5. Rollback (volver al URL de GitHub Pages)

1. Quitar `public/CNAME` y compilar con subruta:

   ```powershell
   $env:NEXT_PUBLIC_BASE_PATH = "/masato-la-provincia-de-velez"
   $env:NEXT_PUBLIC_SITE_URL = "https://danielrang22-svg.github.io/masato-la-provincia-de-velez"
   npm run build
   npm run deploy
   ```

2. Limpiar el custom domain en Pages:
   `gh api --method PUT repos/danielrang22-svg/masato-la-provincia-de-velez/pages -f cname=""`
3. Quitar las variables de entorno de la sesión (`Remove-Item Env:NEXT_PUBLIC_BASE_PATH, Env:NEXT_PUBLIC_SITE_URL`).
