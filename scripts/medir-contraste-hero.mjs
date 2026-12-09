/**
 * @file medir-contraste-hero.mjs
 * @description Medición de contraste del hero del Inicio (Épica 11 · It. 03, Tarea 5; protocolo de DESIGN.md §2.10 y §14.7).
 *
 * Uso:  node scripts/medir-contraste-hero.mjs <carpeta bajo .playwright-mcp/>
 *
 * Solo LEE `.playwright-mcp/<carpeta>/`: pares `<escena>.png` + `<escena>.json`. No usa red, no escribe archivos y no agrega
 * dependencias (usa `sharp`, que ya es del proyecto). El resultado sale por la salida estándar.
 *
 * PROTOCOLO (el de la Épica 01 · It. 08 y la Épica 09 · It. 02, extendido en la Épica 11 · It. 03)
 * 1. Cada escena es una foto (1 a 4) × un viewport × un tema. El navegador fija la foto, oculta el primer plano (texto, íconos,
 *    segmentos, borde del botón de contorno; todo en transparente) y deja visibles la tarjeta de vidrio, los rellenos de los
 *    botones y la píldora del control. Captura `#titular` y guarda en el `.json` el rectángulo de cada línea de texto.
 * 2. Por cada elemento y por cada línea (rectángulo) se toma el PERCENTIL 95 de la luminancia relativa del fondo en ese
 *    rectángulo (el 5 % más claro se descarta: criterio conservador y a la vez robusto al ruido). La razón de contraste se
 *    calcula contra el color del primer plano del token (el titular, por línea y por color: «Florería» y «La Jardinera»).
 *    El valor de un elemento en una escena es el de su PEOR línea.
 * 3. Umbrales (WCAG 2.1 AA): texto grande 3:1 («Florería», «La Jardinera»); texto normal 4,5:1; no textual (WCAG 1.4.11) 3:1.
 * 4. Elementos de la Iteración 03 frente a la Épica 09: borde del botón de contorno, contador, segmentos del control y anillo
 *    de foco del botón de pausa (DT-49): ver `ELEMENTOS`.
 *
 * ANILLO DE FOCO. En las escenas normales no se captura enfocado: su color (neutral-50) es un token y se mide el fondo contra el
 * que se dibuja: (a) el círculo del botón, (b) el ENTORNO, una corona de 22 a 27 px alrededor del centro del círculo (el anillo
 * llega a 22 px), (c) una BANDA de 2 px justo fuera del anillo (22 a 24 px; dato adicional, no cuenta en el total) y (d) la
 * separación opaca `ring-offset-dark-background` (constante). En las escenas con `"foco": true` el botón se enfocó con el
 * teclado (Tab, `:focus-visible`) y se mide el anillo REAL: su color promedio en la corona de 20,5 a 21,5 px contra el círculo
 * (corona de 15 a 17,5 px, fuera del ícono), la separación (18,5 a 19,5 px), la banda y el entorno. Esas escenas no cuentan en el
 * total de la Tarea 5.
 *
 * EXCEPCIÓN JUSTIFICADA: los segmentos inactivos (`neutral-50/40`) son decorativos (`aria-hidden`); el estado lo da el contador.
 * WCAG 1.4.11 (Contraste de elementos no textuales) exige 3:1 solo para componentes de interfaz y objetos gráficos necesarios para
 * entender el contenido: aquí no lo son. Se miden y se informan, pero no cuentan como falla.
 */
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const sharp = require('sharp');

const raiz = process.cwd();
const carpeta = process.argv[2];
if (!carpeta) { console.error('Falta la carpeta de escenas (por ejemplo .playwright-mcp/it03-t5b).'); process.exit(2); }
const dir = path.resolve(raiz, carpeta);
if (!dir.startsWith(path.resolve(raiz, '.playwright-mcp') + path.sep)) {
    console.error('Solo se leen carpetas bajo .playwright-mcp/.'); process.exit(2);
}

// Colores de los tokens (DESIGN.md §2, tailwind.config.js).
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const NEUTRAL_50 = hex('#F8F7F3');
const DARK_BACKGROUND = hex('#1F2421');
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const razon = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const mezcla = (fg, alfa, bg) => fg.map((c, i) => c * alfa + bg[i] * (1 - alfa));
const r2 = (x) => x.toFixed(2).replace('.', ',');

// [clave, nombre, umbral, excepción]
const ELEMENTOS = [
    ['florería', 'Florería', 3],
    ['jardinera', 'La Jardinera', 3],
    ['parrafo', 'Párrafo', 4.5],
    ['explorar', 'Explorar Servicios', 4.5],
    ['suscripcion', 'Suscripción Floral', 4.5],
    ['borde', 'Borde contorno', 3],
    ['meta', 'Ubicación', 4.5],
    ['descubrir', 'Descubrir más', 4.5],
    ['contador', 'Contador', 4.5],
    ['iconoPausa', 'Ícono pausa', 3],
    ['segActivo', 'Segmento activo', 3],
    ['segInactivo', 'Segmentos inactivos (excepción)', 3, true],
    ['anilloBoton', 'Anillo vs botón', 3],
    ['anilloEntorno', 'Anillo vs entorno', 3],
    ['anilloSeparacion', 'Anillo vs separación', 3],
];
const EXTRA = [['anilloBanda', 'Anillo vs banda 2 px (dato adicional)', 3]];

// Percentil 95 más claro de una lista de píxeles {L, rgb}: índice ceil(0,95·n) − 1 del orden ascendente.
function p95(pix) {
    if (!pix.length) return null;
    pix.sort((a, b) => a.L - b.L);
    return pix[Math.min(pix.length - 1, Math.ceil(0.95 * pix.length) - 1)];
}

async function cargar(png) {
    const { data, info } = await sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    return { data, w: info.width, h: info.height, c: info.channels };
}

const pix = (img, i, j) => { const k = (j * img.w + i) * img.c; const rgb = [img.data[k], img.data[k + 1], img.data[k + 2]]; return { L: lum(rgb), rgb }; };

function pixelesRect(img, [x, y, w, h]) {
    const x0 = Math.max(0, Math.floor(x)), y0 = Math.max(0, Math.floor(y));
    const x1 = Math.min(img.w, Math.ceil(x + w)), y1 = Math.min(img.h, Math.ceil(y + h));
    const out = [];
    for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) out.push(pix(img, i, j));
    return out;
}

function pixelesCorona(img, cx, cy, r0, r1) {
    const out = [];
    const x0 = Math.max(0, Math.floor(cx - r1)), x1 = Math.min(img.w, Math.ceil(cx + r1));
    const y0 = Math.max(0, Math.floor(cy - r1)), y1 = Math.min(img.h, Math.ceil(cy + r1));
    for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) {
        const d = Math.hypot(i + 0.5 - cx, j + 0.5 - cy);
        if (d >= r0 && d <= r1) out.push(pix(img, i, j));
    }
    return out;
}

// Mide un elemento de texto o un objeto con color fijo `fg` sobre el fondo de cada rectángulo; devuelve el peor caso.
function medirRects(img, rects, fg) {
    let peor = null; let lineas = 0;
    for (const r of rects) {
        const b = p95(pixelesRect(img, r)); if (!b) continue;
        lineas++;
        const v = razon(lum(fg), b.L);
        if (peor === null || v < peor) peor = v;
    }
    return peor === null ? null : { valor: peor, lineas };
}

const archivos = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
if (!archivos.length) { console.error('No hay escenas .json en ' + dir); process.exit(2); }

const filas = []; const focos = []; const holguras = new Map();
let avisos = 0;
for (const f of archivos) {
    const base = f.slice(0, -5);
    const png = path.join(dir, base + '.png');
    if (!fs.existsSync(png)) { console.error('Falta el PNG de ' + base); avisos++; continue; }
    const esc = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    const img = await cargar(png);
    if (Math.abs(img.w - Math.round(esc.titular[0])) > 1 || Math.abs(img.h - Math.round(esc.titular[1])) > 1) {
        console.error(`Dimensiones distintas en ${base}: PNG ${img.w}×${img.h}, JSON ${esc.titular.join('×')}`); avisos++; continue;
    }
    const vp = esc.vp.join('×'); const tema = esc.dark ? 'oscuro' : 'claro';

    if (esc.foco) {
        // Anillo REAL con el botón enfocado con el teclado.
        const { cx, cy } = esc.anillo;
        const anillo = pixelesCorona(img, cx, cy, 20.5, 21.5);
        const media = [0, 1, 2].map((n) => anillo.reduce((s, p) => s + p.rgb[n], 0) / anillo.length);
        const Lanillo = lum(media);
        const circ = p95(pixelesCorona(img, cx, cy, 15, 17.5));
        const sep = p95(pixelesCorona(img, cx, cy, 18.5, 19.5));
        const banda = p95(pixelesCorona(img, cx, cy, 22, 24));
        const bandaLimpia = p95(pixelesCorona(img, cx, cy, 23, 25)); // diagnóstico: 1 px más afuera, sin el borde suavizado del anillo
        const ent = p95(pixelesCorona(img, cx, cy, 22, 27));
        focos.push({ base, vp, foto: esc.foto, tema, visible: razon(Lanillo, lum(NEUTRAL_50)) < 1.15, enfocado: !!esc.focoVisible,
            boton: razon(Lanillo, circ.L), sep: razon(Lanillo, sep.L), banda: razon(Lanillo, banda.L), bandaLimpia: razon(Lanillo, bandaLimpia.L), entorno: razon(Lanillo, ent.L) });
        continue;
    }

    const fila = { base, vp, foto: esc.foto, tema, v: {}, lineas: {} };
    const E = esc.elementos;
    const fgDe = (e) => hex(e.color);
    for (const clave of ['florería', 'jardinera', 'parrafo', 'explorar', 'suscripcion', 'meta', 'descubrir', 'contador', 'iconoPausa']) {
        const e = E[clave];
        if (!e || !e.rects.length) { fila.v[clave] = null; continue; }
        const m = medirRects(img, e.rects, fgDe(e));
        fila.v[clave] = m ? m.valor : null; fila.lineas[clave] = m ? m.lineas : 0;
    }
    // Borde del botón de contorno: color del token con su opacidad (E.borde.alfa) mezclado con el píxel del percentil 95.
    {
        const alfa = E.borde.alfa ?? 0.5;
        const b = p95(pixelesRect(img, E.borde.rects[0]));
        fila.v.borde = razon(lum(mezcla(NEUTRAL_50, alfa, b.rgb)), b.L); fila.lineas.borde = 1;
    }
    // Segmento activo (color del token) y segmentos inactivos (neutral-50 al 40 % sobre el fondo local).
    {
        const act = E.segActivo; const m = medirRects(img, act.rects, fgDe(act));
        fila.v.segActivo = m.valor; fila.lineas.segActivo = m.lineas;
        let peor = null;
        for (const r of E.segInactivo.rects) {
            const b = p95(pixelesRect(img, r)); const v = razon(lum(mezcla(NEUTRAL_50, 0.4, b.rgb)), b.L);
            if (peor === null || v < peor) peor = v;
        }
        fila.v.segInactivo = peor; fila.lineas.segInactivo = E.segInactivo.rects.length;
    }
    // Anillo de foco (color del token) contra el círculo, el entorno (22 a 27 px), la banda (22 a 24 px) y la separación.
    {
        const c = E.anillo;
        const bC = p95(pixelesRect(img, c.circulo));
        fila.v.anilloBoton = razon(lum(NEUTRAL_50), bC.L); fila.lineas.anilloBoton = 1;
        const bE = p95(pixelesCorona(img, c.cx, c.cy, 22, 27));
        fila.v.anilloEntorno = razon(lum(NEUTRAL_50), bE.L); fila.lineas.anilloEntorno = 1;
        fila.v.anilloSeparacion = razon(lum(NEUTRAL_50), lum(DARK_BACKGROUND)); fila.lineas.anilloSeparacion = 1;
        const bB = p95(pixelesCorona(img, c.cx, c.cy, 22, 24));
        fila.v.anilloBanda = razon(lum(NEUTRAL_50), bB.L);
    }
    if (typeof esc.holgura === 'number') {
        const h = holguras.get(vp) ?? { min: Infinity, max: -Infinity, ctl: null };
        h.min = Math.min(h.min, esc.holgura); h.max = Math.max(h.max, esc.holgura); h.ctl = esc.pildora;
        holguras.set(vp, h);
    }
    filas.push(fila);
}

// ---------- Informe ----------
const out = [];
out.push(`Escenas medidas: ${filas.length} (más ${focos.length} de anillo enfocado) de ${archivos.length} archivos; avisos: ${avisos}.`);
out.push('');
out.push('## Resumen por elemento');
out.push('');
out.push('| Elemento | Umbral | Mediciones | Líneas | Mínimo | Peor caso (viewport · foto · tema) | Fallas |');
out.push('|:--|--:|--:|--:|--:|:--|--:|');
let totalMed = 0, totalFallas = 0, totalLineas = 0, fallasExcepcion = 0;
const fallasLista = []; const excepcionLista = [];
for (const [k, nombre, umbral, excepcion] of ELEMENTOS) {
    let n = 0, lineas = 0, min = Infinity, peor = '', fallas = 0;
    for (const f of filas) {
        const v = f.v[k]; if (v === null || v === undefined) continue;
        n++; lineas += f.lineas[k] || 0;
        if (v < min) { min = v; peor = `${f.vp} · foto ${f.foto} · ${f.tema}`; }
        if (v < umbral) {
            fallas++;
            (excepcion ? excepcionLista : fallasLista).push(`${nombre}: ${r2(v)} (mín. ${umbral}) en ${f.vp} · foto ${f.foto} · ${f.tema}`);
        }
    }
    totalMed += n; totalLineas += lineas;
    if (excepcion) fallasExcepcion += fallas; else totalFallas += fallas;
    out.push(`| ${nombre} | ${String(umbral).replace('.', ',')} | ${n} | ${lineas} | ${n ? r2(min) : '—'} | ${peor || 'n/a (oculto)'} | ${excepcion ? fallas + ' (excepción)' : fallas} |`);
}
out.push(`| **Total** | | **${totalMed}** | **${totalLineas}** | | | **${totalFallas}** (+ ${fallasExcepcion} de la excepción) |`);
out.push('');
out.push('### Datos adicionales (no cuentan en el total)');
out.push('');
out.push('| Elemento | Umbral | Escenas | Mínimo | Peor caso | Bajo el umbral |');
out.push('|:--|--:|--:|--:|:--|--:|');
for (const [k, nombre, umbral] of EXTRA) {
    let n = 0, min = Infinity, peor = '', bajo = 0;
    for (const f of filas) { const v = f.v[k]; if (v === undefined) continue; n++; if (v < min) { min = v; peor = `${f.vp} · foto ${f.foto} · ${f.tema}`; } if (v < umbral) bajo++; }
    out.push(`| ${nombre} | ${umbral} | ${n} | ${n ? r2(min) : '—'} | ${peor} | ${bajo} |`);
}
out.push('');
out.push('## Fallas (sin la excepción)');
out.push('');
out.push(fallasLista.length ? fallasLista.map((x) => '* ' + x).join('\n') : 'Ninguna.');
out.push('');
out.push('## Excepción justificada: segmentos inactivos (decorativos, `aria-hidden`; el estado lo da el contador; WCAG 1.4.11)');
out.push('');
out.push(excepcionLista.length ? excepcionLista.map((x) => '* ' + x).join('\n') : 'Sin valores bajo 3:1.');
out.push('');
if (holguras.size) {
    out.push('## Holgura control–tarjeta (px; negativa = solape)');
    out.push('');
    out.push('| Viewport | Mínima | Máxima | Control (x, y, ancho, alto) |');
    out.push('|:--|--:|--:|:--|');
    for (const [vp, h] of [...holguras.entries()].sort((a, b) => parseInt(a[0], 10) - parseInt(b[0], 10))) {
        out.push(`| ${vp} | ${Math.round(h.min)} | ${Math.round(h.max)} | ${h.ctl ? h.ctl.map(Math.round).join(', ') : '—'} |`);
    }
    out.push('');
}
if (focos.length) {
    out.push('## Anillo de foco REAL (botón enfocado con Tab, `:focus-visible`)');
    out.push('');
    out.push('| Viewport | Foto | Tema | Enfocado | Anillo visible | vs botón | vs separación | vs banda 2 px (22–24) | vs banda 2 px (23–25, diagnóstico) | vs entorno (22–27 px) |');
    out.push('|:--|:--|:--|:--|:--|--:|--:|--:|--:|--:|');
    focos.sort((a, b) => parseInt(a.vp, 10) - parseInt(b.vp, 10) || a.tema.localeCompare(b.tema) || a.foto - b.foto);
    const marca = (v) => (v < 3 ? '**' + r2(v) + '**' : r2(v));
    for (const f of focos) out.push(`| ${f.vp} | ${f.foto} | ${f.tema} | ${f.enfocado ? 'sí' : '**no**'} | ${f.visible ? 'sí' : '**no**'} | ${marca(f.boton)} | ${marca(f.sep)} | ${marca(f.banda)} | ${marca(f.bandaLimpia)} | ${marca(f.entorno)} |`);
    const mins = ['boton', 'sep', 'banda', 'bandaLimpia', 'entorno'].map((k) => `${k}=${r2(Math.min(...focos.map((f) => f[k])))}`).join(' · ');
    out.push('');
    out.push(`Mínimos: ${mins}. Escenas con el anillo bajo 3:1 en alguna medida: ${focos.filter((f) => f.boton < 3 || f.sep < 3 || f.entorno < 3).length} de ${focos.length}.`);
    out.push('');
}
out.push('## Tabla completa (peor línea de cada elemento)');
out.push('');
out.push('| Viewport | Foto | Tema | ' + ELEMENTOS.map((e) => e[1]).join(' | ') + ' | Banda 2 px |');
out.push('|:--|:--|:--|' + ELEMENTOS.map(() => '--:').join('|') + '|--:|');
filas.sort((a, b) => parseInt(a.vp, 10) - parseInt(b.vp, 10) || a.vp.localeCompare(b.vp) || a.foto - b.foto || a.tema.localeCompare(b.tema));
for (const f of filas) {
    const celdas = ELEMENTOS.map(([k, , u, exc]) => {
        const v = f.v[k]; if (v === null || v === undefined) return 'oculta';
        return (v < u ? (exc ? '*' + r2(v) + '*' : '**' + r2(v) + '**') : r2(v));
    });
    out.push(`| ${f.vp} | ${f.foto} | ${f.tema} | ${celdas.join(' | ')} | ${r2(f.v.anilloBanda)} |`);
}
console.log(out.join('\n'));
process.exit(totalFallas ? 1 : 0);
