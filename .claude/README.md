# `.claude/` — Reglas del agente en La Jardinera Florería

Carpeta **protegida** (`AGENTS.md` §2): solo el desarrollador la edita. Acá viven los permisos, los *hooks* y la
configuración del navegador automatizado (Playwright MCP). La decisión completa está en el **ADR-005**
(`_planificacion/04-bitacora/decisiones-tecnicas.md`).

## Qué hay

| Ruta | Para qué sirve |
|:-----|:---------------|
| `settings.json` | Permisos (`deny` → `ask` → `allow`), servidor MCP habilitado y *hooks*. |
| `../.mcp.json` | Declara el servidor `playwright` (versión fijada en `devDependencies`). Protegido. |
| `mcp/playwright.config.json` | Navegador Edge sin cabeza, aislado, sin sesión guardada, 360×800, `es-CL`, orígenes permitidos. |
| `mcp/inicio-pagina.js` | Script que corre en cada página: evita que formularios y enlaces abran WhatsApp, correo o teléfono; deja la URL como `console.warn` con el prefijo `[LJ-GUARDIA]`. |
| `hooks/limitar-playwright-a-local.mjs` | El navegador solo puede ir a `http://localhost:4331`, y `filename` solo dentro de `.playwright-mcp/`. Bloquea con salida 2. |
| `hooks/bloquear-lectura-secretos.mjs` | Impide leer o mostrar `.env`, `.dev.vars`, credenciales de wrangler, claves SSH y variables con claves. En herramientas de archivos solo revisa la ruta, no el contenido: una bitácora puede nombrar `PSI_API_KEY`. |
| `hooks/bloquear-comandos-riesgosos.mjs` | Consola: sin `node -e`, `npx`, `pnpm dlx/exec`, `wrangler`, `curl`, `ssh`; vista previa solo con `--port 4331` y sin `--host`; Git que escribe aunque lleve opciones antes del verbo; navegadores por consola. |
| `hooks/pruebas/probar-hooks.mjs` | Autoprueba: 86 casos que deben bloquear (salida 2) o pasar (salida 0). |
| `../scripts/psi.mjs` | Medición con la API de PageSpeed Insights (Épica 10). Protegido: el agente lo ejecuta, no lo edita. Lee `PSI_API_KEY` por dentro. |

## Cómo se prueba un cambio en los hooks

```
node .claude/hooks/pruebas/probar-hooks.mjs
```

Debe terminar con «Todos los casos coinciden». Si agregas una regla, agrega un caso que bloquee y otro que pase.
Una prueba manual suelta (Git Bash): `echo '{"tool_name":"Bash","tool_input":{"command":"node -e 1"}}' | node .claude/hooks/bloquear-comandos-riesgosos.mjs; echo $?` (debe imprimir `2`).

## Cómo probar el sitio con el navegador del agente

0. Una sola vez, por el desarrollador: `pnpm install` (instala `@playwright/mcp`) y tener Microsoft Edge instalado. Sin eso el servidor MCP no arranca (`CONNECTION_CLOSED`).
1. `pnpm build` (genera `_site/`).
2. `pnpm preview --port 4331` (queda en segundo plano, solo en el equipo local; en Windows escucha en `[::1]`).
3. El agente navega a `http://localhost:4331/…` con las herramientas `browser_*` (tamaños con `browser_resize`; claro/oscuro con el botón de tema del sitio o `browser_emulate_media`).
4. Al terminar: `pnpm preview stop`.

Formularios: se llenan con **datos inventados** (nunca de clientas reales). Al enviar, no se abre WhatsApp: la URL que se
habría abierto aparece en `browser_console_messages` como `[LJ-GUARDIA] window.open -> https://wa.me/…`.

## Medir PageSpeed sin exponer la clave

`node scripts/psi.mjs <url> <movil|escritorio> <prefijo-de-salida> [corridas=3] [pausa=15]` escribe `<prefijo>-c1.json`,
`-c2.json`… bajo `_planificacion/04-bitacora/`. Solo acepta `https://lajardinerafloreria.cl` y las vistas previas
`*.la-jardinera.pages.dev`; las 4 categorías; sale con código 3 si la cuota da HTTP 429. El agente nunca nombra la
variable `PSI_API_KEY` en un comando (el hook lo impide): la lee el script por dentro y aborta si la ve en una salida.

## Cómo fallan los hooks

Claude Code solo bloquea una llamada cuando el hook termina con **código 2**; cualquier otro código distinto de 0 se
trata como error que no bloquea. Por eso cada comando de hook en `settings.json` termina en `|| exit 2`: si el hook se
cae o `node` no está en el `PATH`, la llamada se bloquea. Consecuencia: si `node` deja de funcionar, el agente no podrá
usar herramientas de archivos ni de consola hasta que lo arregles.

## Límites que conviene recordar

* Los hooks son una barrera **del agente de Claude Code**. Otros agentes (Antigravity, Codex) no los leen: para ellos
  rigen las reglas escritas en `AGENTS.md`.
* `allowedOrigins` de Playwright MCP **no es una barrera de seguridad** y no cubre redirecciones; por eso hay hook.
* El agente puede crear con `Write` un script en `scripts/` y ejecutarlo con `node`; hoy eso exige tu confirmación
  (no está en `allow`). Con el modo `bypassPermissions` esa confirmación desaparece: no lo uses en este proyecto.
* `WebFetch` y `WebSearch` no pasan por el hook del navegador: leen páginas públicas sin ser el navegador del agente.
* Las capturas, instantáneas y registros de consola quedan en `.playwright-mcp/` (ignorada por Git). Pueden contener
  texto del sitio; nunca se suben.
* Actualizar `@playwright/mcp` es una decisión del desarrollador: se revisa la lista de herramientas del hook y se
  repite la autoprueba.
