// Hook PreToolUse · Revisa el código de browser_evaluate (Playwright MCP) antes de ejecutarlo. FALLA CERRADO.
// browser_evaluate está en "allow" de settings.json: este hook decide cuándo NO dejarlo pasar solo. Tres salidas:
//   · BLOQUEA (salida 2): red, navegación, código dinámico u ofuscado, objeto global como valor, iframes, portapapeles,
//     acciones simuladas (.click(), dispatchEvent) y tocar el guardia [LJ-GUARDIA] de .claude/mcp/inicio-pagina.js.
//   · PREGUNTA (salida 0 + JSON "ask"): el código cambia la página (DOM, clases, estilos, atributos, valores,
//     almacenamiento, historial) o es muy largo. Cambiar la página antes de medir puede falsear la evidencia
//     de render real (AGENTS.md §8): esa decisión es del desarrollador.
//   · DEJA PASAR (salida 0, sin decisión): lecturas — getComputedStyle, getBoundingClientRect, querySelectorAll,
//     matchMedia, document.activeElement, scrollWidth, document.fonts, canvas para normalizar colores, scroll y focus.
// Las reglas son léxicas: frenan errores del agente e instrucciones inyectadas comunes, no a un atacante decidido. Las
// barreras de fondo siguen siendo allowedOrigins/blockedOrigins, el script de inicio y el perfil aislado (ADR-005).
// Prueba: node .claude/hooks/pruebas/probar-hooks.mjs
import { bloquear, cargar } from './_comun.mjs';

const HOOK = 'revisar-evaluate-playwright';
const HERRAMIENTA = 'mcp__playwright__browser_evaluate';
const LARGO_MAXIMO = 3000;

const { e, entrada } = await cargar(HOOK);
if (e.tool_name !== HERRAMIENTA) process.exit(0);

function preguntar(motivo) {
    process.stdout.write(JSON.stringify({
        hookSpecificOutput: {
            hookEventName: 'PreToolUse',
            permissionDecision: 'ask',
            permissionDecisionReason: `[${HOOK}] ${motivo}`,
        },
    }));
    process.exit(0);
}

const codigo = entrada.function;
if (typeof codigo !== 'string' || codigo.trim() === '')
    bloquear(HOOK, 'browser_evaluate sin el parámetro "function" (¿cambió la versión de @playwright/mcp? Revisa DT-37).');

// Se revisa el código tal cual y sin comentarios: "fe/**/tch" queda como "fetch" y se detecta. Los "..." de
// propagación se reemplazan por un espacio para que "[...window]" cuente como uso de window como valor.
const sinComentarios = codigo.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/[^\n]*/g, '$1');
const VERSIONES = [codigo, sinComentarios].map((t) => t.replace(/\.\.\./g, ' '));
const aparece = (patron) => VERSIONES.some((t) => patron.test(t));

// Asignación (=, +=, -=) que no sea comparación (==, ===) ni flecha (=>).
const ASIGNA = String.raw`\s*[+\-]?=(?![=>])`;

const PROHIBIDO = [
    [/\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|RTCPeerConnection|WebTransport|importScripts|serviceWorker)\b/,
        'red desde la página (fetch, XMLHttpRequest, WebSocket, sendBeacon…). Para ver peticiones usa browser_network_requests y browser_network_request'],
    [/\bimport\s*\(|\b(?:Shared)?Worker\s*\(|\bnew\s+Image\b/,
        'carga de módulos, workers o imágenes desde el código'],
    [/\bcreateElement(?:NS)?\s*\(\s*(?:[^,)]*,\s*)?['"`]\s*(?:script|iframe|frame|link|style|object|embed|img|picture|source|video|audio|form|base|meta|portal)\b/i,
        'crear elementos que cargan recursos o código (script, iframe, link, img, form…). Un <canvas> o <div> para medir sí está permitido'],
    [new RegExp(String.raw`\.\s*(?:src|srcset|href|action|formAction)\s*=(?![=>])`),
        'asignar una dirección (src, href, action) desde el código'],
    [/\blocation\b/,
        'location (lee o cambia la dirección). La URL actual aparece en la respuesta de cada herramienta; para navegar usa browser_navigate'],
    [/\bopen\s*\(|\bopen\s*\.\s*(?:call|apply|bind)\b|\b(?:window|globalThis|self|top|parent|frames|opener)\s*\.\s*open\b/,
        'window.open u open()'],
    [/\.\s*(?:submit|requestSubmit)\s*\(/,
        'enviar un formulario desde el código. Llena con browser_fill_form y envía con browser_click (con datos inventados)'],
    [/\.\s*click\s*\(|\bdispatchEvent\s*\(/,
        'acciones simuladas (.click(), dispatchEvent). Usa browser_click, browser_hover o browser_press_key para que la prueba sea real y quede registrada'],
    [/\bhistory\s*\.\s*(?:go|back|forward)\b/,
        'navegar por el historial. Usa browser_navigate_back'],
    [/\b(?:eval|Function|constructor|Reflect|TextDecoder|atob|btoa|unescape|decodeURI|decodeURIComponent|fromCharCode|fromCodePoint)\b|__proto__|\bwith\s*\(/,
        'código dinámico u ofuscado (eval, Function, constructor, atob, fromCharCode…)'],
    [/\b(?:setTimeout|setInterval)\s*\(\s*['"`]/,
        'setTimeout/setInterval con texto en vez de función'],
    [/\\x[0-9a-fA-F]{2}|\\u\{?[0-9a-fA-F]/,
        'secuencias de escape \\x o \\u en el código. Escribe los caracteres tal cual (á, ñ, ó…)'],
    [/['"`]\s*\+\s*['"`]/,
        'cadenas armadas por partes (\'a\' + \'b\'), típico de ofuscación. Usa plantillas `${a}b` o una sola cadena'],
    [/(?<![\w$.])(?:window|globalThis|this)\b(?=\s*(?:\?\.)?\s*\[|\s*[),;\]}]|\s*$)/,
        'el objeto global como valor o con acceso por corchetes (window[...], Object.keys(window)…). Usa las propiedades por nombre: innerWidth, scrollY, getComputedStyle(), matchMedia()'],
    [/(?<![\w$.])(?:self|top|parent|frames|opener)\s*(?:\?\.)?\s*\[|(?<![\w$.])(?:self|top|parent|frames|opener)\s*\)/,
        'self, top, parent, frames u opener como valor o con acceso por corchetes'],
    [/\b(?:defaultView|contentWindow|contentDocument|postMessage)\b/,
        'acceso a otras ventanas o iframes (defaultView, contentWindow, postMessage)'],
    [/\b(?:clipboard|credentials|geolocation|getUserMedia|getDisplayMedia|Notification|showOpenFilePicker|showSaveFilePicker)\b/,
        'APIs del sistema (portapapeles, credenciales, ubicación, cámara, archivos)'],
    [/__ljGuardia|LJ-GUARDIA/,
        'el guardia de .claude/mcp/inicio-pagina.js'],
];

for (const [patron, motivo] of PROHIBIDO) {
    if (aparece(patron)) bloquear(HOOK, `browser_evaluate no puede usar ${motivo}.`);
}

const CAMBIA_LA_PAGINA = [
    new RegExp(String.raw`\.\s*(?:innerHTML|outerHTML|innerText|outerText|textContent|nodeValue|className|value|checked|hidden|disabled|open|cssText|adoptedStyleSheets)` + ASIGNA),
    new RegExp(String.raw`\.\s*style\s*(?:\.\s*[\w$]+|\[[^\]]*\])?` + ASIGNA),
    new RegExp(String.raw`\.\s*dataset\s*(?:\.\s*[\w$]+|\[[^\]]*\])` + ASIGNA),
    /\.\s*classList\s*\.\s*(?:add|remove|toggle|replace)\s*\(/,
    /\.\s*(?:setAttribute|setAttributeNS|removeAttribute|toggleAttribute|setProperty|removeProperty|append|appendChild|prepend|insertBefore|insertAdjacentHTML|insertAdjacentElement|insertAdjacentText|replaceWith|replaceChildren|replaceChild|removeChild|remove|before|after|attachShadow|show|showModal|close|showPopover|hidePopover|togglePopover|requestFullscreen|reset|setSelectionRange|setRangeText|setCustomValidity|insertRule|deleteRule|replaceSync)\s*\(/,
    /\bdocument\s*\.\s*(?:write|writeln|execCommand|designMode)\b/,
    /\b(?:localStorage|sessionStorage)\s*\.\s*(?:setItem|removeItem|clear)\s*\(/,
    new RegExp(String.raw`\b(?:localStorage|sessionStorage)\s*(?:\.\s*[\w$]+|\[[^\]]*\])` + ASIGNA),
    new RegExp(String.raw`\bdocument\s*\.\s*cookie` + ASIGNA),
    /\b(?:indexedDB|caches)\b/,
    /\bhistory\s*\.\s*(?:pushState|replaceState)\b/,
    /\bObject\s*\.\s*(?:defineProperty|defineProperties|setPrototypeOf)\s*\(|\bObject\s*\.\s*assign\s*\(\s*(?!\{)/,
];

if (CAMBIA_LA_PAGINA.some(aparece))
    preguntar('el código CAMBIA la página (DOM, clases, estilos, atributos, valores, almacenamiento o historial). ' +
        'Medir sobre una página alterada puede falsear la evidencia de render real. ¿Lo autorizas?');

if (codigo.length > LARGO_MAXIMO)
    preguntar(`el código mide ${codigo.length} caracteres (máximo sin preguntar: ${LARGO_MAXIMO}). Revísalo antes de autorizarlo.`);

process.exit(0); // lectura: pasa sin preguntar (está en "allow")