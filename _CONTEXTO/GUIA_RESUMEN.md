<!-- GENERADO desde la guia maestra Vibe Forge V1.23 | No editar a mano | Regenerar: sync-reglas-proyecto.ps1 -->
# GUÍA RESUMEN — Vibe Forge V1.23

> Versión completa y fuente de verdad: `Guia Programacion de Proyectos.md` (V1.23).
> Este resumen es para trabajar sin quemar contexto (§0.21). Ante duda o conflicto, manda la guía.

## Identidad y stack
- Agencia **Make It Easy**. Arquitecto: Daniel (Vibrand). Equipo: Cristian y Luis.
- Stack base: **Next.js 14+ (App Router) + TypeScript estricto + Tailwind + Supabase JS Client + Framer Motion + Zod**.
- Runtime: **Node ≥ 24.22.1** (o LTS `^22.23.4`). Otros perfiles (Django, workers, n8n): guía §0.11 (A–H).
- Arquitectura por capas: `src/data` → `src/logic` → `src/ui`. **La UI nunca toca la DB.**

## Reglas que no se negocian
1. **Contexto antes de código:** `AGENTS.md` + `_SESIONES/00_ESTADO_ACTUAL.md` + blueprint. Declarar: *Contexto recuperado / Voy a / No tocaré*.
2. **Código limpio:** sin `any`, sin `console.log`, sin TODOs sin resolver, sin secretos hardcodeados.
3. **Seguridad:** Zod en todo input externo; auth 401; autorización 403; rate limiting; webhooks con HMAC-SHA256; RLS si es Supabase.
4. **Feedback Loop (§4.13):** se ejecuta **siempre** en cada cambio. `npm run check` (lint + typecheck + tests + build) + detector si hay UI + SEO si es web + E2E antes de release + rendimiento §4.14 (si es página/web app: bytes antes/después). Máximo 3 iteraciones; evidencia en PR y `_SESIONES`.
5. **Autoaprendizaje (§0.20):** todo error o mejora deja regla + test/verificación antes de cerrar. Si se repite dos veces, el fallo es de la guía.
6. **Sesiones (§0.12):** al cerrar, archivo de sesión + `00_ESTADO_ACTUAL` + `_INDICE`, con `## Aprendizajes`.
7. **Diseño (solo perfiles con UI):** Impeccable obligatorio; `PRODUCT.md` + `DESIGN.md`; `npx impeccable detect src/` en 0 findings.
8. **GitHub:** ramas `feature/`, `bugfix/`, `chore/`, `hotfix/`; Conventional Commits; nunca a `main` sin PR.

- **Rendimiento web (§4.14):** obligatorio con UI pública. Protocolo de 7 pasos (baseline → inventario de bytes → descargas duplicadas → imágenes → transporte → dispositivo del visitante → origen/CDN); sin medición antes/después (bytes por viewport en ≥3 corridas, mismos scripts y rutas) no hay entrega. Detalle en guía §4.14.

## Lectura eficiente (guía §0.21)
- **N0** reglas globales (auto) · **N1** `AGENTS.md` del proyecto (auto) · **N2** este resumen · **N3** solo las secciones de la tarea · **N4** guía completa solo en onboarding o cambio MAJOR.
- **Prohibido** releer lo que ya está en contexto o recargar la guía completa tras una compactación.
- Matriz tarea → secciones: UI §4.11/§4.13 · datos §6.1 · lógica §6.2 · deploy §0.9 · agentes §0.14 · memoria §0.15 · REA §0.18 · sesiones §0.12 · autoaprendizaje §0.20 · stack §0.11 · rendimiento web §4.14.
- Réplicas que comparten Redis/DB consumen las mismas colas: retirar de inmediato o aislar. Auditar variables de comportamiento (OUTBOUND_MODE…) en cada deploy.

## Dónde está cada cosa
- `_BLUEPRINT/`: PRD, SCHEMA, STACK_DECISIONES (incluye *Registro de aprendizaje técnico*), ROADMAP, PLAN_DE_TRABAJO.
- `_CONTEXTO/`: CONVENCIONES, PROMPT_INICIO, este resumen.
- `_SESIONES/`: estado + bitácora. Memoria indexada: Engram (`mem_save` / `mem_search`) y `ctx_search`.
- Reglas por herramienta: `AGENTS.md` (fuente) y espejos generados (`CLAUDE.md`, `GEMINI.md`, `.cursor/`, `.windsurf/`, `copilot-instructions.md`).

## Comandos
- Gates: `npm run check` (o `make check` en Python).
- Verificar reglas: `~/.agents/bin/verificar-reglas.ps1 -Opcionales -Proyectos`
- Verificar loop: `~/.agents/bin/verificar-loop.ps1 -ProjectPath <ruta>`
- Reparar proyecto: `~/.agents/bin/sync-reglas-proyecto.ps1 -ProjectPath <ruta> -Repair -Opcionales`
- Backup guía: `~/.agents/bin/backup-guia.ps1` · Sync + push: `~/.agents/bin/sync-guia-proyectos.ps1`
