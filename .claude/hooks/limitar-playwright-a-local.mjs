// Hook PreToolUse · Playwright MCP solo puede ver el sitio LOCAL de La Jardinera.
// Salida 2 = bloquea; 0 = deja pasar. Si el hook se cae, el "|| exit 2" de settings.json bloquea. Ver .claude/README.md y ADR-005.
import { bloquear, cadenas, cargar } from './_comun.mjs';

const HOOK = 'limitar-playwright-a-local';
const PUERTO = '4331';
const HOSTS_LOCALES = new Set(['127.0.0.1', 'localhost']); // la vista previa de Astro solo escucha en IPv4
const CARPETA_SALIDA = '.playwright-mcp/';

// Herramientas conocidas de @playwright/mcp 0.0.86. Una herramienta que no esté acá se bloquea
// (así una actualización que agregue una herramienta nueva no queda abierta por descuido).
const PERMITIDAS = new Set([
  'browser_navigate', 'browser_navigate_back', 'browser_snapshot', 'browser_take_screenshot',
  'browser_resize', 'browser_click', 'browser_hover', 'browser_type', 'browser_fill_form',
  'browser_select_option', 'browser_press_key', 'browser_wait_for', 'browser_find', 'browser_tabs',
  'browser_close', 'browser_console_messages', 'browser_network_requests', 'browser_handle_dialog',
  'browser_emulate_media', 'browser_evaluate', 'browser_network_request', 'browser_drag',
]);
const PROHIBIDAS = new Set(['browser_run_code_unsafe', 'browser_file_upload', 'browser_drop']);

const ESQUEMAS_PELIGROSOS =
  /\b(file|javascript|data|blob|view-source|chrome|edge|chrome-extension|mailto|tel|ftp|ws|wss):(?=\S)/i;
// Solo dominios (no palabras sueltas): "Botón WhatsApp" o "Instagram" en una descripción de elemento no bloquea.
const MENCIONES =
  /(lajardinerafloreria|pages\.dev|workers\.dev|wa\.me|whatsapp\.com|instagram\.com|facebook\.com|maps\.app\.goo|felipecuevas\.dev|cloudflare\.com|google\.com)/i;

function urlLocalValida(texto) {
  if (texto === 'about:blank') return true;
  let u;
  try { u = new URL(texto); } catch { return false; }
  return (
    u.protocol === 'http:' && HOSTS_LOCALES.has(u.hostname) && u.port === PUERTO &&
    u.username === '' && u.password === ''
  );
}

function nombreArchivoValido(texto) {
  const t = texto.replaceAll('\\', '/');
  if (t.startsWith('/') || /^[a-zA-Z]:/.test(t) || t.includes(':') || t.startsWith('~')) return false;
  if (t.split('/').includes('..') || t.split('/').includes('.')) return false;
  return t.startsWith(CARPETA_SALIDA) && t.length > CARPETA_SALIDA.length;
}

const { e, entrada } = await cargar(HOOK);
const herramienta = e.tool_name;
if (!herramienta.startsWith('mcp__playwright__')) process.exit(0); // otro hook se ocupa del resto
const corto = herramienta.slice('mcp__playwright__'.length);

if (PROHIBIDAS.has(corto)) bloquear(HOOK, `la herramienta ${corto} está prohibida en este proyecto.`);
if (!PERMITIDAS.has(corto)) bloquear(HOOK, `herramienta desconocida (${corto}); no está en la lista revisada de la versión fijada.`);

for (const { clave, texto } of cadenas(entrada)) {
  if (clave === 'filename') {
    if (!nombreArchivoValido(texto))
      bloquear(HOOK, `"filename" solo puede apuntar dentro de ${CARPETA_SALIDA} (sin "..", sin rutas absolutas): ${texto}`);
    continue;
  }
  if (clave === 'url') {
    if (!urlLocalValida(texto))
      bloquear(HOOK, `la navegación solo se permite a http://127.0.0.1:${PUERTO} (o localhost / [::1]) o about:blank: ${texto}`);
    continue;
  }
  if (ESQUEMAS_PELIGROSOS.test(texto)) bloquear(HOOK, 'esquema no web (file, javascript, data, mailto, tel, chrome…).');
  if (MENCIONES.test(texto)) bloquear(HOOK, 'menciona producción, vistas previas, mensajería o cuentas externas.');
  for (const m of texto.matchAll(/https?:\/\/[^\s"'<>)\]]+|(?:^|[\s"'(=])\/\/[a-z0-9.-]+/gi)) {
    const candidato = m[0].trim().replace(/^["'(=]/, '');
    if (candidato.startsWith('//') || !urlLocalValida(candidato))
      bloquear(HOOK, `URL fuera del servidor local: ${candidato}`);
  }
}
process.exit(0);
