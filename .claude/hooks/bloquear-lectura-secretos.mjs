// Hook PreToolUse · Impide leer o mostrar secretos (.env, .dev.vars, credenciales de wrangler, claves SSH,
// variables con clave/token). Bloquea con salida 2; si el hook se cae, el "|| exit 2" de settings.json también bloquea.
import { bloquear, cadenas, cargar } from './_comun.mjs';

const HOOK = 'bloquear-lectura-secretos';
const SEP = String.raw`(?:^|[\\/\s"'=:(])`;
const PATRONES = [
  [new RegExp(SEP + String.raw`\.env(?!\.(?:example|sample)\b)(?:\.[\w.-]+)?(?![\w-])`, 'i'), 'archivo .env'],
  [new RegExp(SEP + String.raw`\.dev\.vars(?:\.[\w.-]+)?(?![\w-])`, 'i'), 'archivo .dev.vars'],
  [/\.wrangler(?:[\\/]|$|\s)/i, 'credenciales o estado de wrangler'],
  [/xdg\.config[\\/]\.wrangler/i, 'credenciales de wrangler (Windows)'],
  [/(?:^|[\\/\s"'=:(])\.(?:ssh|netrc|git-credentials|npmrc)(?![\w-])/i, 'credenciales personales (.ssh, .netrc, .npmrc…)'],
  [/\bid_(?:rsa|ed25519|ecdsa)\b/i, 'clave privada SSH'],
  [/\bprintenv\b/i, 'volcado de variables de entorno'],
  [/\b(?:Get-ChildItem|gci|dir|ls|Get-Content|gc|cat|type)\s+(?:-\w+\s+)*env:/i, 'volcado de variables de entorno (PowerShell)'],
  [/\$env:\w*(?:KEY|TOKEN|SECRET|PASS(?:WORD)?)\w*/i, 'variable de entorno con clave o token'],
  [/\$\{?\w*(?:API_?KEY|TOKEN|SECRET|PASSWORD)\w*\}?/i, 'variable de entorno con clave o token'],
  [/\b(?:CLOUDFLARE|CF)_(?:API_)?(?:TOKEN|KEY|ACCOUNT_ID)\b/i, 'variable de Cloudflare'],
  [/(?:^|[;&|(\n`]|\$\()\s*(?:env|printenv|export\s+-p|set)\s*(?:$|[;&|>\n)])/i, 'volcado de variables de entorno (env, set, export -p)'],
  [/Get-Item\s+(?:-\w+\s+)*env:/i, 'lectura de variables de entorno (PowerShell)'],
  [/\[Environment\]::GetEnvironmentVariable/i, 'lectura de variables de entorno (.NET)'],
];

// Qué texto se revisa según la herramienta: en Write/Edit/Grep/Glob/Read solo la RUTA o el patrón de archivos, no el
// contenido ni el texto buscado. Así una bitácora puede nombrar PSI_API_KEY o .env sin que se bloquee; lo que se impide
// es abrir esos archivos o usar la variable en un comando.
const CLAVES_DE_RUTA = new Set(['file_path', 'path', 'notebook_path', 'glob']);
const SOLO_RUTAS = new Set(['Read', 'Write', 'Edit', 'MultiEdit', 'NotebookEdit', 'Grep', 'Glob']);

const { e, entrada } = await cargar(HOOK);
const revisables = cadenas(entrada).filter((c) => !SOLO_RUTAS.has(e.tool_name) || CLAVES_DE_RUTA.has(c.clave));
for (const { texto } of revisables) {
  for (const [patron, nombre] of PATRONES) {
    if (patron.test(texto)) bloquear(HOOK, `la llamada toca ${nombre}. Los secretos nunca pasan por el agente.`);
  }
}
process.exit(0);
