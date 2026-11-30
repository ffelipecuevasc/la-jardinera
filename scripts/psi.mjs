// Medición con la API oficial de PageSpeed Insights v5 (Épica 10, D-03). Solo lectura de la red pública de Google.
//
// Uso:  node scripts/psi.mjs <url> <movil|escritorio> <prefijo-de-salida> [corridas=3] [pausa-en-segundos=15]
// Ejemplo:
//   node scripts/psi.mjs https://lajardinerafloreria.cl/contacto movil _planificacion/04-bitacora/bitacora-epica-10/pagespeed/it02-produccion-contacto-movil 3
//   → escribe …-movil-c1.json, …-movil-c2.json y …-movil-c3.json
//
// Protegido (AGENTS.md §2, .claude/settings.json): el agente puede EJECUTARLO, no editarlo. Reglas del script:
//   - Lee la clave opcional de la variable PSI_API_KEY por dentro; nunca la imprime, no la guarda y aborta si
//     aparece en un archivo de salida. El agente no necesita nombrarla en ningún comando.
//   - Solo llama a https://www.googleapis.com/pagespeedonline/v5/runPagespeed.
//   - Solo mide URL https de lajardinerafloreria.cl (con o sin www) o de las vistas previas de Cloudflare Pages de este
//     proyecto (<rama>.la-jardinera.pages.dev). Cualquier otra dirección se rechaza.
//   - Solo escribe archivos .json bajo _planificacion/04-bitacora/ (sin "..", sin rutas absolutas).
//   - Las 4 categorías (performance, accessibility, best-practices, seo), igual que la Iteración 01.
// Sin dependencias. Códigos de salida: 0 todo bien · 1 uso incorrecto · 2 falló alguna corrida · 3 HTTP 429 (cuota).

import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';
const CARPETA_PERMITIDA = resolve(RAIZ, '_planificacion', '04-bitacora') + sep;
const HOSTS = [/^(?:www\.)?lajardinerafloreria\.cl$/, /^(?:[a-z0-9-]+\.)?la-jardinera\.pages\.dev$/];
const ESTRATEGIAS = { movil: 'mobile', escritorio: 'desktop' };
const CATEGORIAS = ['performance', 'accessibility', 'best-practices', 'seo'];

function salir(codigo, mensaje) {
  console.error(mensaje);
  process.exit(codigo);
}

const [, , urlTexto, estrategiaTexto, prefijo, corridasTexto = '3', pausaTexto = '15'] = process.argv;
if (!urlTexto || !estrategiaTexto || !prefijo) {
  salir(1, 'Uso: node scripts/psi.mjs <url> <movil|escritorio> <prefijo-de-salida> [corridas=3] [pausa-en-segundos=15]');
}

let url;
try { url = new URL(urlTexto); } catch { salir(1, 'La URL no es válida.'); }
if (url.protocol !== 'https:' || url.username || url.password || !HOSTS.some((r) => r.test(url.hostname))) {
  salir(1, 'Solo se miden páginas https de lajardinerafloreria.cl o de las vistas previas la-jardinera.pages.dev.');
}
const estrategia = ESTRATEGIAS[estrategiaTexto];
if (!estrategia) salir(1, 'La estrategia debe ser "movil" o "escritorio".');
const corridas = Number(corridasTexto);
const pausa = Number(pausaTexto);
if (!Number.isInteger(corridas) || corridas < 1 || corridas > 5) salir(1, 'Las corridas deben ser un entero entre 1 y 5.');
if (!Number.isFinite(pausa) || pausa < 0 || pausa > 120) salir(1, 'La pausa debe estar entre 0 y 120 segundos.');

const base = resolve(RAIZ, prefijo);
if (/\.json$/i.test(prefijo) || !(base + sep).startsWith(CARPETA_PERMITIDA) || prefijo.split(/[\\/]/).includes('..')) {
  salir(1, 'El prefijo de salida debe quedar bajo _planificacion/04-bitacora/ y no llevar extensión.');
}
mkdirSync(dirname(base), { recursive: true });

const clave = process.env.PSI_API_KEY || '';
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const numero = (v) => (typeof v === 'number' ? v : null);
let fallos = 0;

for (let i = 1; i <= corridas; i++) {
  const archivo = `${base}-c${i}.json`;
  const nombre = `${prefijo}-c${i}.json`;
  try {
    const consulta = new URLSearchParams({ url: url.href, strategy: estrategia });
    for (const c of CATEGORIAS) consulta.append('category', c);
    if (clave) consulta.set('key', clave);
    const respuesta = await fetch(`${API}?${consulta}`, { signal: AbortSignal.timeout(180000) });
    if (respuesta.status === 429) {
      console.error(`HTTP 429 (cuota agotada) en la corrida ${i}. ${clave ? 'Se usó la clave.' : 'No hay clave definida (PSI_API_KEY).'}`);
      process.exit(3);
    }
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    const texto = await respuesta.text();
    if (clave && texto.includes(clave)) throw new Error('la respuesta contiene la clave; no se guarda');
    writeFileSync(archivo, texto, 'utf8');
    if (clave && readFileSync(archivo, 'utf8').includes(clave)) {
      rmSync(archivo, { force: true });
      throw new Error('el archivo contiene la clave; se borró');
    }
    const lh = JSON.parse(texto).lighthouseResult;
    const nota = (id) => (numero(lh?.categories?.[id]?.score) === null ? '—' : Math.round(lh.categories[id].score * 100));
    const auditoria = (id) => lh?.audits?.[id]?.displayValue ?? '—';
    console.log(`${nombre}  Perf ${nota('performance')} · Acc ${nota('accessibility')} · BP ${nota('best-practices')} · SEO ${nota('seo')}` +
      ` · FCP ${auditoria('first-contentful-paint')} · LCP ${auditoria('largest-contentful-paint')}` +
      ` · TBT ${auditoria('total-blocking-time')} · CLS ${auditoria('cumulative-layout-shift')}`);
  } catch (error) {
    fallos++;
    // Nunca se imprime el objeto de error completo: podría incluir la dirección de la petición con la clave.
    console.error(`${nombre}: falló (${error && error.name === 'TimeoutError' ? 'tiempo agotado' : String(error?.message ?? 'error').replaceAll(clave || '\u0000', '***')}).`);
  }
  if (i < corridas) await espera(pausa * 1000);
}
process.exit(fallos ? 2 : 0);
