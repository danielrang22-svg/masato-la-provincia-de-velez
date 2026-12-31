<!-- GENERADO desde AGENTS.md | Vibe Forge V1.32 | No editar a mano -->
# Reglas - masato-la-provincia-de-velez
> Gemini CLI / Antigravity. Lee este archivo como memoria del proyecto.
> Fuente: `AGENTS.md` en la raíz. Guía maestra V1.32 (OBLIGATORIA): `C:\Users\USUARIO\OneDrive\Documentos\PROYECTOS\Guia Programacion de Proyectos.md`.

---

# AGENTS.md — Masato La Provincia de Velez
# Make It Easy | Vibe Forge V1.32 | Tool-agnostic (OpenCode / Codex / ZCode / Kilo / Antigravity)
# GUIA MAESTRA OBLIGATORIA (leer antes de escribir codigo): C:\Users\USUARIO\OneDrive\Documentos\PROYECTOS\Guia Programacion de Proyectos.md (V1.32)
# Reglas globales: ~/.agents/reglas/GLOBAL.md
# ⚠️ Este archivo es la FUENTE de las reglas del proyecto. Los espejos por herramienta
#    (CLAUDE.md, GEMINI.md, .cursor/rules/, .windsurf/rules/, copilot-instructions.md)
#    se generan desde aquí con sync-reglas-proyecto.ps1. No se editan a mano.

## IDENTIDAD
- Proyecto: Masato La Provincia de Velez
- Objetivo: Landing web de pedidos por WhatsApp para Masato La Provincia de Velez: masato de arroz artesanal (Arroz Solo / Arroz con Pina) en 5 presentaciones y mantecadas por encargo.
- Agencia: Make It Easy
- Arquitecto: Daniel (Vibrand) | Equipo: Cristian y Luis
- Stack: Next.js 16 + TypeScript estricto + Tailwind CSS v4 + exportacion estatica (GitHub Pages)
- Perfil de la guía: A

## ORDEN DE LECTURA (antes de generar código)
1. Resumen `_CONTEXTO/GUIA_RESUMEN.md` + las secciones de la tarea (guía §0.21); guía completa solo en onboarding
2. `_SESIONES/00_ESTADO_ACTUAL.md` + última sesión de `_SESIONES/_INDICE.md`
3. `_BLUEPRINT/PLAN_DE_TRABAJO.md` (pendientes) y el blueprint que aplique
4. `_CONTEXTO/CONVENCIONES.md`
5. Declarar: **Contexto recuperado:** … · **Voy a:** … · **No tocaré:** …

## ARCHIVOS DE CONTEXTO
- `_BLUEPRINT/PRD.md` → qué hace el app, para quién, features
- `_BLUEPRINT/SCHEMA.md` → tablas, campos, relaciones (fuente de la verdad de datos)
- `_BLUEPRINT/STACK_DECISIONES.md` → stack aprobado y por qué
- `_BLUEPRINT/ROADMAP.md` → fases y prioridades
- `_BLUEPRINT/PLAN_DE_TRABAJO.md` → tareas con puntos y fechas (documento vivo)
- `_CONTEXTO/CONVENCIONES.md` → nombres, patrones, ejemplos
- `_CONTEXTO/PROMPT_INICIO.md` → bloque para modelos web (ChatGPT / Claude web)
- `_SESIONES/` → memoria del proyecto (estado + bitácora)

## ARQUITECTURA (OBLIGATORIA)
```
src/data/   → types.ts, db.ts, repositories/   (una función por entidad, CRUD completo)
src/logic/  → services/, validators/, errors/  (lógica de negocio, usa repositories)
src/ui/     → components/ (dumb), containers/ (smart), hooks/, pages/
src/utils/  → helpers compartidos
tests/      → unit/, integration/
_BLUEPRINT/ → PRD.md, SCHEMA.md, STACK_DECISIONES.md, ROADMAP.md, PLAN_DE_TRABAJO.md
_CONTEXTO/  → MANUAL_TECNICO.md, CONVENCIONES.md, PROMPT_INICIO.md
_SESIONES/  → 00_ESTADO_ACTUAL.md, _INDICE.md, _PLANTILLA.md, YYYY-MM-DD_HHmm_tema.md
```

## REGLAS DE CÓDIGO
- TypeScript estricto: sin `any`, tipos explícitos siempre (Interface + Schema Zod)
- Funciones: máximo 30 líneas, una responsabilidad, JSDoc en las importantes
- Componentes: máximo 200 líneas; componentes dumb solo reciben props, containers tienen estado
- Manejo de errores: try-catch en todo lo async; errores específicos (no solo Error genérico)
- Variables de entorno: nunca hardcodeadas; privadas sin prefijo NEXT_PUBLIC_
- Imports: externos → proyecto → tipos
- **Datos: Supabase JS Client (default) con RLS. Prisma SOLO si lo aprueba STACK_DECISIONES.md**
- **Auth: Supabase Auth (`supabase.auth.getUser()`). Clerk/NextAuth SOLO si lo aprueba STACK_DECISIONES.md**
- Comunicación: UI → LÓGICA → DATOS. Nunca UI llama a DB directo ni se salta services

## REGLAS DE DISEÑO (UI-SKILLS STANDARD) — solo si el perfil tiene UI (0.11)
- Sin estética genérica de IA (degradados morado/rosa, Inter sin jerarquía, cards cuadradas)
- Skeleton loaders para cada proceso asíncrono — sin excepción
- Animaciones con Framer Motion: staggered reveal, hover con scale, transiciones con propósito
- Layout: Bento Grid o composición asimétrica con espacios negativos generosos
- Tipografía: fuente display (Syne/Clash) + sans legible (DM Sans/Geist)
- Referencias: ui-skills.com, skills.sh, impeccable.style, motionsites.ai, v0.app/templates, ui.shadcn.com, hyperui.dev
- **Impeccable obligatorio** (guía §4.11): `PRODUCT.md` + `DESIGN.md` antes de maquetar; `/impeccable init|document|critique|polish|harden`
- **Gate de diseño:** `npx impeccable detect src/` en 0 findings (o excepción justificada con `hooks ignore-value`)

## FEEDBACK LOOP (OBLIGATORIO — guía §4.13)
- **Se ejecuta siempre:** en cada respuesta que escriba o modifique código, sin que el usuario lo pida.
- **Comando único:** `npm run check` = lint + typecheck + tests + build. Si no existe, créalo antes de entregar.
- Puertas: lint → typecheck → tests → build → detector (si hay UI) → SEO (si es web) → seguridad (si hay endpoints)
- Baseline antes del cambio; máximo 3 iteraciones; si sigue rojo se reporta el bloqueo
- Evidencia de cada gate pegada en el PR y en `_SESIONES`
- Prohibido: desactivar tests, borrar assertions, `--no-verify` o loop autónomo con push a main

## REVERSE ENGINEERING (condicional — guía §0.18)
- Solo software propio o con autorización escrita; registrar la autorización en `_SESIONES`
- REA (`npx rea-agents setup`) requiere Node >=24.22.1; evidencia local y cifrada, nunca en el repo
- Reimplementar desde cero en el stack del proyecto; sin copiar código propietario ni assets sin licencia

## AUTOAPRENDIZAJE (OBLIGATORIO — guía §0.20)
- Toda lección de un error, fricción o mejora se convierte en regla escrita ANTES de cerrar la sesión.
- Ciclo: detectar → causa raíz → regla en el destino correcto → test/verificación → distribuir → registrar.
- Destino: código → guía §9/§8 + test; stack → `STACK_DECISIONES.md`; agente → este `AGENTS.md`; diseño → §4.11; deploy → §0.9.
- Si un error se repite dos veces, es un fallo de la metodología: se corrige la guía, no solo el código.
- Prohibido: dejar la lección solo en el chat, parchear sin documentar o crear reglas contradictorias.

## SEGURIDAD (OBLIGATORIA)
- Inputs validados con Zod en cada endpoint antes de tocar la DB
- Auth verificada antes de cualquier operación (401 si no hay sesión)
- Autorización: verificar que el recurso pertenece al usuario (403 si no)
- SQL nunca concatenado (usar ORM/client siempre)
- Rate limiting en endpoints de auth y webhooks
- Webhooks n8n: verificar firma HMAC-SHA256
- Headers de seguridad en next.config.js; sanitizar HTML de usuario con DOMPurify
- .env nunca en el repositorio

## GITHUB
- Nunca commitear en main directamente
- Ramas: feature/, bugfix/, chore/, hotfix/, security/
- Commits: Conventional Commits (feat:, fix:, security:, test:, docs:)
- Al terminar módulo: generar PR con descripción y checklist completo

## ARRANQUE
- La estructura se crea con `~/.agents/bin/bootstrap-proyecto.ps1` (AGENTS, espejos, _SESIONES, PROMPT_INICIO).
- Los espejos (CLAUDE.md, GEMINI.md, .cursor/rules, .windsurf/rules, copilot-instructions.md) se generan desde este AGENTS.md con `sync-reglas-proyecto.ps1 -Opcionales`. Nunca se editan a mano.

## NULCLAW / NULLHUB (INTEGRACIÓN DE AGENTES)
- Si el proyecto integra agentes, bots, automatizaciones, NullHub, n8n o el CRM: ANTES de diseñar, leer `C:\Users\USUARIO\OneDrive\Documentos\nulclaw\README.md` y la guía que aplique.
- Guías: `NullHub_Setup_Guide.md` (instalación), `NullHub_Agency_Guide.md` (operación), `Guia_Agente_Web_Sitio.md` (agente web/personalidad), `Make_It_Easy_N8N_Guide.md` (n8n), `guia_integracion_vibrand_crm.md` (CRM), `NullHub_Monitoreo_Alertas.md` (monitoreo).
- Una carpeta/instancia por cliente. No mezclar credenciales ni `memory.db`.
- PROHIBIDO `pkill nullclaw` o borrar `memory.db`. Reiniciar con `nullhub api POST /api/instances/nullclaw/<instancia>/restart`.
- Credenciales solo en NullHub/.env o gestor de secretos; nunca en el repo ni en `_SESIONES`.

## SESIONES (OBLIGATORIO — guía §0.12)
- Al iniciar: leer `_SESIONES/00_ESTADO_ACTUAL.md` y la última entrada de `_INDICE.md`.
- Al cerrar o en cada cambio significativo: actualizar el archivo de sesión, el estado y el índice.
- Formato: objetivo, decisiones, cambios por archivo, aprendizajes (§0.20), pendientes, próximo paso, comandos.
- Sin secretos ni valores de `.env`. Historial append-only. Máximo ~150 líneas por archivo.
- Si el estado contradice al código/tests, gana el código y se corrige el estado.

## RENDIMIENTO WEB (OBLIGATORIO — guía §4.14)
- Aplica SIEMPRE al crear o modificar una página, landing o web app con UI pública. Procedimiento completo: guía §4.14 (protocolo de 7 pasos) y Feedback Loop (§4.13).
- Sin medición antes/después no hay entrega: baseline reproducible (bytes transferidos y peticiones por ruta/viewport + fases de conexión, ≥3 corridas) guardado en `_SESIONES`; reportar bytes antes/después por viewport.
- Orden de impacto: 1) baseline → 2) inventario de bytes (`public/`: PNG>40 KB, webp>90 KB, videos, fuentes) → 3) eliminar descargas duplicadas (dos `<img>` conmutadas por CSS; `currentSrc` por viewport) → 4) imágenes (PNG→WebP q80, og:image JPG q85 ≤1200 px, `loading="lazy"` solo bajo el doblez, preload + `fetchPriority="high"` en el LCP) → 5) transporte (`.gz`+`.br` estáticos en nginx, hash → `Cache-Control immutable 1y`, HTML con `stale-while-revalidate`/`stale-if-error`, cabeceras de seguridad, `open_file_cache`) → 6) dispositivo del visitante (Service Worker versionado por BUILD_ID con test offline, Speculation Rules, preload de fuentes) → 7) origen/CDN (TLS frío lento → CDN en el borde).
- Anti-patrones prohibidos: `loading="lazy"` en imagen LCP visible; dos `<img>` conmutadas por CSS; `add_header` a nivel server creyendo que hereda; PNG de MB como preview social; caché sin versionado; medir solo con Lighthouse/PSI anónimo.
- Gate adicional: entrega web solo pasa con bytes por viewport medidos en producción + métricas antes/después en `_SESIONES` y en el informe al cliente (mismos scripts, mismas rutas, mismos píxeles).

## GUÍA DE ESTILO WEB (OBLIGATORIO — guía §4.15)
- Antes de diseñar o modificar cualquier página, landing, componente o estado con UI: **crea o carga `STYLE_GUIDE.md`** en la raíz del proyecto (plantilla: `_TEMPLATES/STYLE_GUIDE.md`). Si no existe, créalo y complétalo con valores reales antes de maquetar.
- `STYLE_GUIDE.md` es la guía de estilo web / design system operativo (concepto rector, identidad de marca aplicada, paleta, tipografía y escala, estructura/navegación, componentes y estados, layout/responsive, fotos, voz, accesibilidad, do/don't, checklist y registro de cambios).
- **No confundir:** el manual de identidad visual es la marca en general; `STYLE_GUIDE.md` define cómo se aplica en pantalla y cómo se construye. Se complementa con `PRODUCT.md` y `DESIGN.md` (§4.11) y deben quedar alineados. Si el cliente ya tiene guía de estilo, se carga y se extraen sus valores a `STYLE_GUIDE.md` sin inventar paleta, tipografía ni componentes.
- Si cambia un token, patrón o componente, actualiza `STYLE_GUIDE.md` (y `DESIGN.md` si aplica) primero o en el mismo PR. Prohibido maquetar "a ojo", usar valores mágicos sin token o entregar datos/precios inventados sin marcar como placeholder.
- Gate adicional de UI: `STYLE_GUIDE.md` creado/cargado y actualizado + checklist §4.15 cumplido + `npx impeccable detect src/` en 0 findings + `seo-audit` aplicado + rendimiento §4.14 medido antes/después; evidencia en PR y `_SESIONES`.

## PLAN DE TRABAJO Y GITHUB (OBLIGATORIO — guía §0.7 / §0.12 / §4.10)
- `_BLUEPRINT/PLAN_DE_TRABAJO.md` es documento vivo obligatorio: actualízalo SIEMPRE en cada cambio, ajuste, tarea completada/bloqueada, tarea nueva o cierre de sesión (estado de tareas, alcance, fechas, esfuerzo y tareas nuevas). Nunca lo dejes como sugerencia para después.
- En cada actualización del plan: cabecera `Actualizado: YYYY-MM-DD HH:mm | Sesión: <archivo-sesion.md>` y una fila en `## Bitácora de cambios` (aunque la sesión no complete tareas). Plantilla: `_TEMPLATES/_BLUEPRINT/PLAN_DE_TRABAJO.md`. `cerrar-sesion.ps1` actualiza cabecera y bitácora; `verificar-reglas.ps1 -Proyectos` falla si el plan falta o está desactualizado respecto a `00_ESTADO_ACTUAL.md`.
- **GitHub siempre actualizado:** cada cambio, ajuste o cierre se commitea y sube a GitHub en la misma sesión: rama `feature/|bugfix/|chore/|hotfix/|security/` (nunca `main` directo), Conventional Commits, push y PR con checklist, incluyendo `_SESIONES/`, `PLAN_DE_TRABAJO.md` y `STYLE_GUIDE.md`/`DESIGN.md` si cambiaron. Verifica `git status` limpio y `git log origin/<rama>..HEAD` vacío; registra commit/PR en `_SESIONES`.
- **Plan de trabajo en GitHub del proyecto (SIEMPRE):** cada actualización de `_BLUEPRINT/PLAN_DE_TRABAJO.md` se commitea y pushea al repositorio GitHub del proyecto en la misma sesión (rama de trabajo/PR, nunca `main` directo). Verifica contra el remoto: `git status --short -- _BLUEPRINT/PLAN_DE_TRABAJO.md` vacío y `git log origin/<rama>..HEAD -- _BLUEPRINT/PLAN_DE_TRABAJO.md` vacío. Prohibido dejar el plan solo en local; `verificar-reglas.ps1 -Proyectos` falla con `plan sin commit` / `plan sin push`.
- Repo de la guía/reglas: tras cualquier cambio en guía, `GLOBAL.md`, plantillas o scripts, ejecuta `sync-guia-proyectos.ps1` y confirma `rev-list --count origin/main..HEAD` = `0`; actualiza `CHANGELOG.md`. La entrega no está cerrada si GitHub no está actualizado.

## PRUEBAS DE NAVEGADOR Y FEEDBACK LOOP COMPLETO (OBLIGATORIO — guía §4.13 / §4.16)
- **Pruebas de navegador en CADA feature con UI:** toda función nueva o modificada con UI debe incluir prueba real con Playwright del flujo del usuario (happy path + error/edge clave, estados carga/vacío/error, auth/redirects, móvil/escritorio cuando aplique). No basta con unit tests, typecheck ni build; no se limita a "antes de release".
- Configuración: `playwright.config.ts` con `webServer`/`baseURL` y trace/screenshot en fallo; specs en `tests/e2e/<feature>.spec.ts`; selectores estables (`getByRole`/`getByLabel`/`getByTestId`), sin `waitForTimeout`, datos de prueba aislados. Si el proyecto con UI no tiene config/specs, la primera feature que se toque los crea. Bug: reproduce primero en navegador con test que falle y deja el test de regresión.
- Comando/gate: `npm run test:e2e` (alias de `playwright test`) o `npx playwright test`; evidencia en `_SESIONES`/PR con comando, specs, `N passed` y trace/screenshot si falló. Si no aplica, declara `N/A: motivo`.
- **Feedback Loop COMPLETO siempre:** en cada entrega se ejecutan TODAS las puertas aplicables: `lint` → `typecheck` → `tests` → `build` → detector Impeccable (UI) → SEO (web) → seguridad (endpoints) → E2E navegador (cada feature con UI) → rendimiento §4.14 (web) → plan actualizado (§0.7) → GitHub actualizado (§4.10). Nunca se omite una puerta por "cambio pequeño" ni por prisa; lo no aplicable se justifica `N/A: motivo` en `_SESIONES`/PR.
- Evidencia completa obligatoria: estado de cada puerta, número de tests, findings, bytes antes/después (web), resultado de navegador e iteraciones; máximo 3 iteraciones y si sigue rojo se reporta el bloqueo. Prohibido declarar "listo" con una puerta omitida, roja o sin evidencia.

## GUÍA COMO RAG LOCAL (OBLIGATORIO — guía §0.21 / §0.23)
- La guía completa es la fuente única y no se reemplaza. En tarea normal: leer `GUIA_RESUMEN.md` + `C:\Users\USUARIO\.agents\guia\GUIA_MAPA.md` (~9 KB) y consultar solo las secciones necesarias; prohibido leer la guía completa.
- Sección exacta verbatim: `node ~/.agents/bin/guia-tool.mjs section <id>` (ej. `4.14`, `4.16`). Búsqueda temática: `node ~/.agents/bin/guia-tool.mjs search "<consulta>" --top 3`. Validación: `node ~/.agents/bin/guia-tool.mjs stats`. Wrapper: `~/.agents/bin/guia-search.ps1 -Query "..."` o `-Section 4.16`. Si hay context-mode, `ctx_search`; el CLI local es fallback universal sin red ni API.
- Citar siempre el `§` consultado; si la búsqueda es inconcluyente, hay duda o se edita la guía, abrir la sección completa o la guía entera. No resumir ni reformatear el contenido de una sección al aplicarlo como regla: se devuelve verbatim.
- Al cambiar la guía: `sync-guia-proyectos.ps1` regenera `_GUIA_INDEX/` (`GUIA_MAPA.md` + `guia-index.json`) y valida SHA; `verificar-reglas.ps1` falla si el índice está desactualizado.

## MANTENIMIENTO DE MCPs, SKILLS Y VERSIONES (OBLIGATORIO — guía §0.24)
- Cada sesión y al menos semanalmente (y antes de release) ejecuta `~/.agents/bin/verificar-versiones.ps1` (o `-Json`): revisa MCPs (`context-mode`, `engram`, `rea`, `linear` si aplica, `hostinger`), CLIs (Node ≥24.22.1, npm, git, gh, PowerShell, Python, Docker, Impeccable, REA), skills canónicas, guía/índice RAG, backup y GitHub.
- **Hostinger MCP global (todos):** `https://mcp.hostinger.com` (OAuth) registrado a nivel usuario en OpenCode/Codex/Claude Code/Cursor/VS Code/Copilot CLI; plugin/extensión oficial en Antigravity/Gemini CLI; otra herramienta: servidor remoto HTTP `hostinger` con esa URL. Autenticar y reiniciar; nunca guardar tokens en repo/`_SESIONES`.
- Actualizar parches/minor compatibles con backup previo y verificación posterior (`verificar-loop.ps1`, `verificar-reglas.ps1 -Opcionales -Proyectos`, `verificar-memoria.ps1`); mayores/breaking requieren aprobación. Registrar en `CHANGELOG.md` si cambia la guía/regla, en `_SESIONES` y en `PLAN_DE_TRABAJO.md`; push a GitHub en la misma sesión. Prohibido dejar MCPs caídos/desactualizados sin reportar.

## AGENTES EN VPS — LÍMITES Y AUTORIZACIÓN (OBLIGATORIO — guía §0.25)
- En el VPS solo existe lo instalado/clonado allí: no hay sesiones, repos/carpetas, MCPs, skills ni `AGENTS.md` del PC. Declarar en 3 líneas qué se ve y qué no; nunca asumir paridad PC↔VPS.
- **No clonar, copiar ni sincronizar proyectos/repos en el VPS sin autorización explícita del usuario.** Si se autoriza: carpeta/rama acordada, registrar en `_SESIONES`, actualizar `PLAN_DE_TRABAJO.md` y pushear a GitHub.
- Stack de la app desplegada en VPS: runtime/dependencias/artefacto/servicios necesarios sí; preferir build local/CI y desplegar artefacto. Stack del agente: solo la replicación mínima AUTORIZADA (guía §0.25.4 / GLOBAL §24): Node 24 aislado, context-mode, engram con DB propia, reglas, guía/RAG y MCP en OpenCode; sin REA, sin Linear, sin proyectos clonados.
- Recursos: el VPS comparte CPU/RAM con producción (Vibrand CRM, Atiende, n8n, PostgreSQL); no builds pesados ni procesos concurrentes sin medir/acordar ventana. Seguridad: prohibido pegar secretos/tokens/keys en chat, repo o `_SESIONES`; rotar credenciales filtradas (`oc_sk_...`), no tocar `.env`/DB prod sin autorización.

## MCP Y SINCRONIZACIÓN PC → VPS (OBLIGATORIO — guía §0.26 / GLOBAL §25)
- MCP activos: `context-mode`, `engram`, `hostinger` (OAuth por usuario). `rea` y `linear` están APAGADOS y OCULTOS; no los configures ni llames hasta orden explícita del Arquitecto.
- En el VPS solo se sincroniza lo portable (reglas, guía RAG, skills por hash, comandos/plugins de texto). Nunca copiar tokens, `.env`, `opencode.jsonc` completo, `engram.db` en caliente, proyectos sin autorización ni servicios de producción.

## PROHIBICIONES ABSOLUTAS
- NO usar librerías fuera del stack sin aprobación en STACK_DECISIONES.md
- NO hardcodear API keys, URLs o configuraciones
- NO generar código con TODOs sin resolver o console.log de depuración
- NO entregar módulos sin estados de carga en la UI
- NO hacer commits directamente en main
- NO saltar la validación Zod en endpoints
- NO cambiar el stack sin que el Arquitecto lo autorice

## FLUJO DE TRABAJO
1. Leer este AGENTS.md + STACK_DECISIONES.md (stack aprobado)
2. Leer `_SESIONES/00_ESTADO_ACTUAL.md` + `_BLUEPRINT/PRD.md` + `SCHEMA.md`
3. Construir en orden: data → logic → ui (según PLAN_DE_TRABAJO.md)
4. Limpiar: sin logs, sin código muerto, sin imports sin usar
5. Verificar con el checklist de la sección 8 de la guía maestra
6. Cerrar sesión: actualizar `_SESIONES` y el estado en PLAN_DE_TRABAJO.md

## SKILLS DISPONIBLES (usar cuando aplique)
- Frontend/UI: impeccable, ckw-design, frontend-design, web-design-guidelines, tailwind-patterns, react-best-practices, nextjs-best-practices
- Backend/API: api-patterns, nodejs-best-practices, api-security-best-practices, backend-dev-guidelines
- Datos: database-design, postgres-best-practices, prisma-expert, supabase (archivada)
- Python/Django: django-expert, python-design-patterns, django-access-review
- Automatización: ci-cd-and-automation, docker-expert, browser-automation
- Tests: test-driven-development, vitest, playwright-best-practices, e2e-testing-patterns
- Seguridad: security-audit, top-web-vulnerabilities
- Otras: systematic-debugging, prompt-engineering, code-review-checklist
- Copiar diseños web: clone-website
- SEO: seo-audit (obligatoria en páginas web)

## CONTEXT-MODE (obligatorio)
Si la herramienta no tiene `ctx_*`, aplicar **modo ahorro** (guía §0.15): no leer archivos gigantes, no pegar logs/HTML, resumir.
Usar las herramientas `ctx_*` (ctx_execute, ctx_execute_file, ctx_search, ctx_batch_execute, ctx_fetch_and_index, ctx_index) para no quemar tokens: procesar en sandbox y traer solo resúmenes. Reglas completas: `~/.agents/reglas/GLOBAL.md`.
