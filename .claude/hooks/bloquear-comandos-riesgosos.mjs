// Hook PreToolUse · Comandos de consola (Bash y PowerShell). FALLA CERRADO.
// Cierra las rutas por las que el agente podría saltarse el aislamiento:
//   0) Git que escribe aunque lleve opciones antes del verbo, 1) ejecutar código suelto (node -e, python, pwsh -Command, eval…), 2) descargar o lanzar herramientas
//   (npx, pnpm dlx/exec, playwright), 3) tocar Cloudflare (wrangler), 4) salir a la red (curl, ssh…),
//   5) abrir navegadores o direcciones web, 6) levantar servidores fuera de 127.0.0.1:4331 o con --host.
import { bloquear, cadenas, cargar } from './_comun.mjs';

const HOOK = 'bloquear-comandos-riesgosos';
const PUERTO = '4331';

const { e, entrada } = await cargar(HOOK);
if (e.tool_name !== 'Bash' && e.tool_name !== 'PowerShell') process.exit(0);
const orden = typeof entrada.command === 'string' ? entrada.command : cadenas(entrada).map((c) => c.texto).join('\n');

// Posición de comando: inicio, o tras ; & | ( salto de línea, comilla invertida, $( o un envoltorio (xargs, env, exec…).
const EN_COMANDO = String.raw`(?:^|[;&|(\n`+"`"+String.raw`]|\$\(|\b(?:xargs|env|exec|nohup|sudo|time|call|command)\s+)\s*(?:["']?[^;&|\n"']*[\\/])?["']?`;

const PROHIBIDOS = [
  [new RegExp(String.raw`\bgit\b(?:\s+-{1,2}[\w-]+(?:[= ]\S+)?)*\s+(?:add|commit|push|pull|merge|rebase|reset|revert|checkout|switch|stash|tag|cherry-pick|clean|mv|rm|restore|apply|update-index)\b`, 'i'),
    'Git que modifica el repositorio (AGENTS.md §3), también con opciones antes del verbo (git -C . commit)'],
  [/\bwrangler\b/i, 'wrangler (Cloudflare): el despliegue y el panel son del desarrollador (AGENTS.md §3)'],
  [/\b(?:chrome|msedge|chromium|firefox)(?:\.exe)?\b/i, 'navegador por consola: se usa solo el servidor MCP configurado'],
  [/\b(?:Start-Process|start|xdg-open|explorer(?:\.exe)?)\b[^\n]*https?:\/\//i, 'abrir una dirección web desde la consola'],
  [/\b(?:npx|bunx|pnpx)\b/i, 'npx/bunx/pnpx descargan y ejecutan paquetes sin revisión'],
  [/\bpnpm\s+(?:dlx|exec)\b/i, 'pnpm dlx/exec ejecutan paquetes o binarios arbitrarios'],
  [/\b(?:curl|wget|Invoke-WebRequest|Invoke-RestMethod|iwr|irm)\b/i, 'descarga o petición de red desde la consola'],
  [/\b(?:ssh|scp|sftp|rsync|telnet)\b/i, 'acceso remoto o transferencia de archivos'],
  [new RegExp(EN_COMANDO + String.raw`(?:nc|ncat|ftp)(?:\.exe)?(?=\s|$)`, 'i'), 'acceso remoto o transferencia de archivos'],
  [/\b(?:python3?|py|pwsh|powershell(?:\.exe)?|cmd(?:\.exe)?|bash|sh|zsh)\b\s+(?:-c|-Command|-EncodedCommand|\/c)\b/i, 'intérprete con código en línea'],
  [new RegExp(EN_COMANDO + String.raw`(?:eval|Invoke-Expression|iex)(?=\s|$)`, 'i'), 'ejecución de texto como código'],
  [/\bastro\s+dev\b|\bpnpm\s+(?:run\s+)?dev\b/i, 'servidor de desarrollo: para probar se usa "pnpm preview --port ' + PUERTO + '"'],
];
// Playwright por consola: se bloquea el nombre "playwright" después de quitar tres textos inofensivos que lo contienen:
// la carpeta de salida del navegador (.playwright-mcp), los archivos playwright.config.* y el hook limitar-playwright-a-local.
// ".playwright-mcp/../node_modules/.bin/playwright" sigue bloqueado: al quitar la carpeta, el nombre queda.
const SIN_TEXTOS_INOFENSIVOS = orden
  .replace(/\.playwright-mcp\b/gi, ' ')
  .replace(/\bplaywright\.config(?:\.\w+)*/gi, ' ')
  .replace(/\blimitar-playwright-a-local(?:\.mjs)?/gi, ' ');
if (/\bplaywright\b/i.test(SIN_TEXTOS_INOFENSIVOS))
  bloquear(HOOK, 'comando no permitido en este proyecto: Playwright por consola: el navegador solo se usa por el servidor MCP configurado.');

for (const [patron, nombre] of PROHIBIDOS) {
  if (patron.test(orden)) bloquear(HOOK, 'comando no permitido en este proyecto: ' + nombre + '.');
}

// node: solo scripts del repositorio (scripts/*.mjs) y la autoprueba de hooks; también con ruta calificada
// (C:\\...\\node.exe). Nada de -e, -p, --eval, -r, --import… Se revisa solo node en posición de comando, así que
// "grep node README.md" pasa. node -v / --version también.
const NODE = new RegExp(EN_COMANDO + String.raw`node(?:\.exe)?["']?(?=\s|$)([^;&|\n]*)`, 'gi');
for (const m of orden.matchAll(NODE)) {
  const argumentos = m[1].trim();
  const permitido =
    /^(?:-v|--version)$/.test(argumentos) ||
    /^(?:\.\/)?(?:scripts\/[\w.-]+\.m?js|\.claude\/hooks\/pruebas\/probar-hooks\.mjs)(?:\s+[^\s-][^\s]*)*$/.test(argumentos);
  if (!permitido) bloquear(HOOK, 'node solo puede ejecutar scripts/*.mjs del repositorio (nada de -e, -p, --eval ni otros archivos).');
}

// Servidor de vista previa: solo "pnpm|astro preview" en el puerto 4331 y sin --host / --allowed-hosts.
if (/\bastro\s+preview\b|\bpnpm\s+(?:run\s+)?preview\b/i.test(orden)) {
  if (/(?:^|\s)(?:--host\b|-H\b|--allowed-hosts\b)/i.test(orden))
    bloquear(HOOK, 'la vista previa no puede exponerse en la red (sin --host ni --allowed-hosts).');
  const esControl = /\bpreview\s+(?:stop|status|logs)\b/i.test(orden);
  if (!esControl && !new RegExp(String.raw`--port(?:=|\s+)${PUERTO}(?!\d)`).test(orden))
    bloquear(HOOK, `la vista previa debe levantarse con --port ${PUERTO} (pnpm preview --port ${PUERTO}).`);
  if (/--port(?:=|\s+)(?!4331(?!\d))\d+/i.test(orden)) bloquear(HOOK, `solo se permite el puerto ${PUERTO}.`);
}
process.exit(0);
