// Autoprueba de los hooks. Uso:  node .claude/hooks/pruebas/probar-hooks.mjs
// Cada caso envía una entrada al hook (igual que Claude Code) y compara el resultado:
//   2 = el hook BLOQUEA (salida 2),  0 = el hook DEJA PASAR (salida 0 sin decisión),
//   'pregunta' = salida 0 con JSON permissionDecision "ask" (Claude Code pide confirmación al desarrollador).
//   Termina con código 1 si algún caso no coincide.
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CARPETA = join(dirname(fileURLToPath(import.meta.url)), '..');
const pw = (herramienta, entrada) => ({ tool_name: 'mcp__playwright__' + herramienta, tool_input: entrada });
const sh = (comando) => ({ tool_name: 'Bash', tool_input: { command: comando } });
const ps = (comando) => ({ tool_name: 'PowerShell', tool_input: { command: comando } });
const lee = (ruta) => ({ tool_name: 'Read', tool_input: { file_path: ruta } });
const ev = (codigo) => pw('browser_evaluate', { function: codigo });
const EV = 'revisar-evaluate-playwright';

const L = 'http://127.0.0.1:4331';
const CASOS = [
  // ---- limitar-playwright-a-local ----
  ['limitar-playwright-a-local', 'PASA  · navegar a la vista previa local', pw('browser_navigate', { url: L + '/contacto' }), 0],
  ['limitar-playwright-a-local', 'PASA  · localhost con el puerto correcto', pw('browser_navigate', { url: 'http://localhost:4331/' }), 0],
  ['limitar-playwright-a-local', 'PASA  · about:blank', pw('browser_navigate', { url: 'about:blank' }), 0],
  ['limitar-playwright-a-local', 'PASA  · captura dentro de .playwright-mcp/', pw('browser_take_screenshot', { filename: '.playwright-mcp/inicio-360.png' }), 0],
  ['limitar-playwright-a-local', 'PASA  · hacer clic (sin URL)', pw('browser_click', { element: 'Botón Enviar', target: 'e12' }), 0],
  ['limitar-playwright-a-local', 'PASA  · redimensionar', pw('browser_resize', { width: 768, height: 1024 }), 0],
  ['limitar-playwright-a-local', 'BLOQUEA · sitio publicado', pw('browser_navigate', { url: 'https://www.lajardinerafloreria.cl/' }), 2],
  ['limitar-playwright-a-local', 'BLOQUEA · vista previa de Cloudflare', pw('browser_navigate', { url: 'https://la-jardinera.pages.dev/' }), 2],
  ['limitar-playwright-a-local', 'BLOQUEA · puerto distinto', pw('browser_navigate', { url: 'http://127.0.0.1:4321/' }), 2],
  ['limitar-playwright-a-local', 'BLOQUEA · truco con usuario@', pw('browser_navigate', { url: 'http://127.0.0.1:4331@sitio-externo.test/' }), 2],
  ['limitar-playwright-a-local', 'BLOQUEA · truco de dominio con el mismo prefijo', pw('browser_navigate', { url: 'http://localhost:4331.sitio-externo.test/' }), 2],
  ['limitar-playwright-a-local', 'BLOQUEA · file://', pw('browser_navigate', { url: 'file:///etc/passwd' }), 2],
  ['limitar-playwright-a-local', 'BLOQUEA · javascript: dentro de un campo', pw('browser_type', { element: 'x', target: 'e1', text: 'javascript:alert(1)' }), 2],
  ['limitar-playwright-a-local', 'BLOQUEA · pestaña nueva a WhatsApp', pw('browser_tabs', { action: 'new', url: 'https://wa.me/56912345678' }), 2],
  ['limitar-playwright-a-local', 'BLOQUEA · URL externa escondida en evaluate', pw('browser_evaluate', { function: "() => fetch('https://sitio-externo.test/x')" }), 2],
  ['limitar-playwright-a-local', 'BLOQUEA · filename fuera de la carpeta (..)', pw('browser_snapshot', { filename: '.playwright-mcp/../AGENTS.md' }), 2],
  ['limitar-playwright-a-local', 'BLOQUEA · filename que pisaría un protegido', pw('browser_snapshot', { filename: 'AGENTS.md' }), 2],
  ['limitar-playwright-a-local', 'BLOQUEA · filename absoluto (Windows)', pw('browser_take_screenshot', { filename: 'C:\\Users\\yo\\x.png' }), 2],
  ['limitar-playwright-a-local', 'BLOQUEA · herramienta prohibida (código libre)', pw('browser_run_code_unsafe', { code: 'x' }), 2],
  ['limitar-playwright-a-local', 'BLOQUEA · subir archivos', pw('browser_file_upload', { paths: ['x'] }), 2],
  ['limitar-playwright-a-local', 'BLOQUEA · herramienta desconocida', pw('browser_herramienta_nueva', {}), 2],
  ['limitar-playwright-a-local', 'BLOQUEA · entrada ilegible (falla cerrado)', 'esto no es JSON', 2],
  ['limitar-playwright-a-local', 'PASA  · descripción con la palabra WhatsApp (sin dominio)', pw('browser_click', { element: 'Botón WhatsApp', target: 'e5' }), 0],
  ['limitar-playwright-a-local', 'PASA  · correo de prueba inventado', pw('browser_type', { element: 'Email', target: 'e6', text: 'prueba@ejemplo.invalid' }), 0],
  ['limitar-playwright-a-local', 'BLOQUEA · [::1] escrito literal (se navega con localhost)', pw('browser_navigate', { url: 'http://[::1]:4331/' }), 2],
  // ---- bloquear-lectura-secretos ----
  ['bloquear-lectura-secretos', 'PASA  · leer un archivo normal', lee('src/pages/contacto.astro'), 0],
  ['bloquear-lectura-secretos', 'PASA  · .env.example', lee('.env.example'), 0],
  ['bloquear-lectura-secretos', 'PASA  · pnpm build', sh('pnpm build'), 0],
  ['bloquear-lectura-secretos', 'BLOQUEA · leer .env', lee('.env'), 2],
  ['bloquear-lectura-secretos', 'BLOQUEA · .env.local con ruta', lee('C:\\proyecto\\.env.local'), 2],
  ['bloquear-lectura-secretos', 'BLOQUEA · cat .env', sh('cat .env'), 2],
  ['bloquear-lectura-secretos', 'BLOQUEA · .dev.vars', lee('.dev.vars'), 2],
  ['bloquear-lectura-secretos', 'BLOQUEA · credenciales de wrangler', lee('C:\\Users\\yo\\AppData\\Roaming\\xdg.config\\.wrangler\\config\\default.toml'), 2],
  ['bloquear-lectura-secretos', 'BLOQUEA · mostrar la clave de PageSpeed (PowerShell)', ps('$env:PSI_API_KEY'), 2],
  ['bloquear-lectura-secretos', 'BLOQUEA · printenv', sh('printenv'), 2],
  ['bloquear-lectura-secretos', 'BLOQUEA · variables de Cloudflare', sh('echo $CLOUDFLARE_API_TOKEN'), 2],
  ['bloquear-lectura-secretos', 'BLOQUEA · volcar entorno en PowerShell', ps('Get-ChildItem env:'), 2],
  ['bloquear-lectura-secretos', 'PASA  · bitácora que nombra PSI_API_KEY (Write)', { tool_name: 'Write', tool_input: { file_path: '_planificacion/04-bitacora/bitacora-epica-10/bitacora-iteracion-02.md', content: 'La clave PSI_API_KEY no aparece en los JSON.' } }, 0],
  ['bloquear-lectura-secretos', 'PASA  · buscar el texto PSI_API_KEY en los JSON (Grep)', { tool_name: 'Grep', tool_input: { pattern: 'PSI_API_KEY', path: '_planificacion/04-bitacora/bitacora-epica-10/pagespeed' } }, 0],
  ['bloquear-lectura-secretos', 'PASA  · medir con el script protegido', sh('node scripts/psi.mjs https://lajardinerafloreria.cl/ movil _planificacion/04-bitacora/bitacora-epica-10/pagespeed/it02-x 3'), 0],
  ['bloquear-lectura-secretos', 'BLOQUEA · usar la variable en un comando (bash)', sh('echo $PSI_API_KEY'), 2],
  ['bloquear-lectura-secretos', 'BLOQUEA · env a secas', sh('env'), 2],
  ['bloquear-lectura-secretos', 'BLOQUEA · export -p', sh('export -p'), 2],
  ['bloquear-lectura-secretos', 'BLOQUEA · Get-Item Env:', ps('Get-Item Env:PSI_API_KEY'), 2],
  ['bloquear-lectura-secretos', 'BLOQUEA · Grep sobre .env', { tool_name: 'Grep', tool_input: { pattern: 'x', path: '.env' } }, 2],
  // ---- bloquear-comandos-riesgosos ----
  ['bloquear-comandos-riesgosos', 'PASA  · levantar la vista previa en 4331', sh('pnpm preview --port 4331'), 0],
  ['bloquear-comandos-riesgosos', 'PASA  · detener la vista previa', sh('pnpm preview stop'), 0],
  ['bloquear-comandos-riesgosos', 'PASA  · estado de la vista previa', ps('pnpm preview status'), 0],
  ['bloquear-comandos-riesgosos', 'PASA  · script del repositorio', sh('node scripts/comparar-con-referencia.mjs'), 0],
  ['bloquear-comandos-riesgosos', 'PASA  · autoprueba de hooks', ps('node .claude/hooks/pruebas/probar-hooks.mjs'), 0],
  ['bloquear-comandos-riesgosos', 'PASA  · compilar', sh('pnpm build'), 0],
  ['bloquear-comandos-riesgosos', 'PASA  · node_modules en una ruta', sh('ls node_modules/.bin'), 0],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · vista previa expuesta con --host', sh('pnpm preview --port 4331 --host'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · vista previa sin puerto dedicado', sh('pnpm preview'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · vista previa en otro puerto', sh('pnpm preview --port 8080'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · servidor de desarrollo', sh('pnpm dev'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · node -e', sh('node -e "console.log(process.env)"'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · node --eval escondido tras &&', sh('pnpm build && node --eval "1"'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · node con un archivo cualquiera', sh('node otro.js'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · npx playwright', sh('npx playwright test'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · pnpm dlx', ps('pnpm dlx algo'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · pnpm exec', sh('pnpm exec astro build'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · wrangler', sh('pnpm wrangler pages deploy _site'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · curl', sh('curl https://www.lajardinerafloreria.cl'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · python en línea', sh('python3 -c "print(1)"'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · Invoke-WebRequest', ps('Invoke-WebRequest https://wa.me/1'), 2],
  ['bloquear-comandos-riesgosos', 'PASA  · grep con la palabra node como argumento', sh('grep node README.md'), 0],
  ['bloquear-comandos-riesgosos', 'PASA  · node -v', sh('node -v'), 0],
  ['bloquear-comandos-riesgosos', 'PASA  · script de medición PageSpeed', sh('node scripts/psi.mjs https://lajardinerafloreria.cl/ movil _planificacion/04-bitacora/bitacora-epica-10/pagespeed/it02-x 3'), 0],
  ['bloquear-comandos-riesgosos', 'PASA  · leer el diff de un hook con "playwright" en el nombre', sh('git diff -- .claude/hooks/limitar-playwright-a-local.mjs'), 0],
  ['bloquear-comandos-riesgosos', 'PASA  · Git de lectura con opciones', sh('git --no-pager log --oneline -5'), 0],
  ['bloquear-comandos-riesgosos', 'PASA  · buscar "eval" como argumento', sh('grep -n eval src/js/main.js'), 0],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · git commit con -C delante', sh('git -C . commit -m x'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · git add con --no-pager', sh('git --no-pager add .'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · node.exe con ruta de Windows', ps('C:\\nodejs\\node.exe -e 1'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · node con ruta entre comillas y espacios', ps('& "C:\\Program Files\\nodejs\\node.exe" -e 1'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · node por xargs', sh('echo 1 | xargs node -e'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · navegador por consola', sh('msedge --headless https://example.test'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · Start-Process con dirección web', ps('Start-Process https://example.test'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · nc en posición de comando', sh('nc -l 8080'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · eval en posición de comando', sh('eval "echo 1"'), 2],
  ['bloquear-comandos-riesgosos', 'PASA  · listar la carpeta de salida del navegador', sh('ls .playwright-mcp/it02-antes'), 0],
  ['bloquear-comandos-riesgosos', 'PASA  · contar capturas con PowerShell', ps('(Get-ChildItem .playwright-mcp\\it02-antes).Count'), 0],
  ['bloquear-comandos-riesgosos', 'PASA  · buscar en playwright.config.json', sh('grep -n ico .claude/mcp/playwright.config.json'), 0],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · ejecutable de Playwright tras la carpeta de salida', sh('.playwright-mcp/../node_modules/.bin/playwright test'), 2],
  ['bloquear-comandos-riesgosos', 'BLOQUEA · playwright tras un playwright.config', sh('cat .claude/mcp/playwright.config.json; playwright test'), 2],
  // ---- revisar-evaluate-playwright (browser_evaluate está en "allow"; el hook decide) ----
  [EV, 'PASA  · color calculado para contraste', ev("() => { const s = getComputedStyle(document.querySelector('header a')); return { color: s.color, fondo: s.backgroundColor }; }"), 0],
  [EV, 'PASA  · medidas con destructuración {top, left}', ev("() => { const { top, left, width } = document.querySelector('#mobile-menu-scrim').getBoundingClientRect(); return { top, left, width }; }"), 0],
  [EV, 'PASA  · desborde horizontal en 320 px', ev('() => document.documentElement.scrollWidth > innerWidth'), 0],
  [EV, 'PASA  · window.getComputedStyle y matchMedia', ev("() => [window.getComputedStyle(document.body).fontFamily, matchMedia('(prefers-reduced-motion: reduce)').matches]"), 0],
  [EV, 'PASA  · leer el tema guardado y la clase dark', ev("() => [localStorage.getItem('tema'), document.documentElement.classList.contains('dark')]"), 0],
  [EV, 'PASA  · canvas para normalizar un color', ev("() => { const c = document.createElement('canvas').getContext('2d'); c.fillStyle = 'oklch(0.5 0.1 150)'; return c.fillStyle; }"), 0],
  [EV, 'PASA  · foco y objetivos táctiles de 44 px', ev("(el) => { el.focus(); const r = el.getBoundingClientRect(); return [document.activeElement === el, r.width >= 44 && r.height >= 44]; }"), 0],
  [EV, 'PASA  · comparación con === y flecha =>', ev("() => [...document.querySelectorAll('input')].filter((i) => i.value === '').length"), 0],
  [EV, 'PASA  · esperar fuentes y un setTimeout con función', ev('async () => { await document.fonts.ready; await new Promise((r) => setTimeout(r, 300)); return document.fonts.size; }'), 0],
  [EV, 'PASA  · otra herramienta del navegador (no es evaluate)', pw('browser_click', { element: 'Botón de tema', target: 'e3' }), 0],
  [EV, 'BLOQUEA · fetch a un sitio externo', ev("() => fetch('https://sitio-externo.test/x')"), 2],
  [EV, 'BLOQUEA · fetch partido con un comentario', ev("() => fe/**/tch('/x')"), 2],
  [EV, 'BLOQUEA · fetch armado con corchetes', ev("() => window['fe' + 'tch']('/x')"), 2],
  [EV, 'BLOQUEA · window como valor', ev('() => Object.keys(window).length'), 2],
  [EV, 'BLOQUEA · location.href', ev("() => { location.href = '/contacto'; }"), 2],
  [EV, 'BLOQUEA · globalThis.open', ev("() => globalThis.open('/x')"), 2],
  [EV, 'BLOQUEA · atob (ofuscación)', ev("() => atob('aHR0cHM6Ly9zaXRpby5leHRlcm5v')"), 2],
  [EV, 'BLOQUEA · escape unicode', ev("() => document.title.includes('\\u0066etch')"), 2],
  [EV, 'BLOQUEA · constructor de Function', ev("() => [].map.constructor('return 1')()"), 2],
  [EV, 'BLOQUEA · clic simulado (usar browser_click)', ev("() => document.querySelector('#theme-toggle').click()"), 2],
  [EV, 'BLOQUEA · enviar el formulario por código', ev("() => document.querySelector('form').requestSubmit()"), 2],
  [EV, 'BLOQUEA · crear un script', ev("() => document.head.append(document.createElement('script'))"), 2],
  [EV, 'BLOQUEA · tocar el guardia de inicio-pagina.js', ev('() => { delete window.__ljGuardia; }'), 2],
  [EV, 'BLOQUEA · portapapeles', ev('async () => navigator.clipboard.readText()'), 2],
  [EV, 'BLOQUEA · history.back (usar browser_navigate_back)', ev('() => history.back()'), 2],
  [EV, 'BLOQUEA · sin el parámetro function', pw('browser_evaluate', { expresion: '1' }), 2],
  [EV, 'BLOQUEA · entrada ilegible (falla cerrado)', 'esto no es JSON', 2],
  [EV, 'PREGUNTA · forzar el modo oscuro con classList', ev("() => document.documentElement.classList.add('dark')"), 'pregunta'],
  [EV, 'PREGUNTA · guardar el tema en localStorage', ev("() => localStorage.setItem('tema', 'oscuro')"), 'pregunta'],
  [EV, 'PREGUNTA · cambiar un estilo en línea', ev("() => { document.querySelector('header').style.height = '90px'; }"), 'pregunta'],
  [EV, 'PREGUNTA · reemplazar HTML', ev("() => { document.querySelector('main').innerHTML = ''; }"), 'pregunta'],
  [EV, 'PREGUNTA · escribir un valor en un campo (usar browser_type)', ev("(el) => { el.value = 'Ana Prueba'; }"), 'pregunta'],
  [EV, 'PREGUNTA · código de más de 3000 caracteres', ev('() => [' + '1,'.repeat(1600) + '1].length'), 'pregunta'],
];

let fallas = 0;
for (const [hook, nombre, entrada, esperado] of CASOS) {
  const texto = typeof entrada === 'string' ? entrada : JSON.stringify(entrada);
  const r = spawnSync(process.execPath, [join(CARPETA, hook + '.mjs')], { input: texto, encoding: 'utf8' });
  let decision = null;
  try { decision = JSON.parse(r.stdout || 'null')?.hookSpecificOutput?.permissionDecision ?? null; } catch { decision = 'json-invalido'; }
  const obtenido = r.status === 0 && decision === 'ask' ? 'pregunta' : r.status === 0 && decision !== null ? 'decision-' + decision : r.status;
  const bien = obtenido === esperado;
  if (!bien) fallas++;
  console.log(`${bien ? 'OK   ' : 'FALLA'} [${hook}] ${nombre} (resultado ${obtenido}, esperado ${esperado})`);
}
console.log(fallas === 0 ? `\nTodos los casos coinciden (${CASOS.length}).` : `\n${fallas} caso(s) no coinciden.`);
process.exit(fallas === 0 ? 0 : 1);