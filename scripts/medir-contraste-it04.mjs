/**
 * @file medir-contraste-it04.mjs
 * @description Medición de contraste de las secciones del Inicio (Épica 11 · It. 04): banner, leyendas de la Galería y
 * etiquetas de las tarjetas de Servicios. Mismo protocolo que `medir-contraste-hero.mjs` (DESIGN.md §2.10 y §14.7), pero con
 * una lista de elementos genérica: cada escena declara en su `.json` los rectángulos de cada línea, el color del primer plano
 * (token), su opacidad y el umbral.
 *
 * Uso:  node scripts/medir-contraste-it04.mjs <carpeta bajo .playwright-mcp/>
 *
 * Solo LEE `.playwright-mcp/<carpeta>/`: pares `<escena>.png` (captura de página completa con el primer plano oculto, es decir,
 * el texto en transparente) + `<escena>.json`. No usa red, no escribe archivos y no agrega dependencias (usa `sharp`).
 *
 * PROTOCOLO
 * 1. Por cada elemento y por cada línea (rectángulo) se toma el PERCENTIL de la luminancia relativa del fondo en ese rectángulo
 *    que más perjudica al texto: el 95 (5 % más claro descartado) si el texto es claro y el 5 (5 % más oscuro descartado) si es
 *    oscuro. El valor de un elemento en una escena es el de su PEOR línea.
 * 2. Si el primer plano tiene opacidad (por ejemplo `neutral-50/85`), se mezcla con el píxel del percentil antes de medir.
 * 3. Umbrales WCAG 2.1 AA: texto grande 3:1, texto normal 4,5:1 y no textual (1.4.11) 3:1; cada elemento trae el suyo.
 */
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const sharp = require('sharp');

const raiz = process.cwd();
const carpeta = process.argv[2];
if (!carpeta) { console.error('Falta la carpeta de escenas (por ejemplo .playwright-mcp/it04-contraste).'); process.exit(2); }
const dir = path.resolve(raiz, carpeta);
if (!dir.startsWith(path.resolve(raiz, '.playwright-mcp') + path.sep)) {
    console.error('Solo se leen carpetas bajo .playwright-mcp/.'); process.exit(2);
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const razon = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const mezcla = (fg, alfa, bg) => fg.map((c, i) => c * alfa + bg[i] * (1 - alfa));
const r2 = (x) => x.toFixed(2).replace('.', ',');

async function cargar(png) {
    const { data, info } = await sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    return { data, w: info.width, h: info.height, c: info.channels };
}

function pixelesRect(img, [x, y, w, h]) {
    const x0 = Math.max(0, Math.floor(x)), y0 = Math.max(0, Math.floor(y));
    const x1 = Math.min(img.w, Math.ceil(x + w)), y1 = Math.min(img.h, Math.ceil(y + h));
    const out = [];
    for (let j = y0; j < y1; j++) {
        for (let i = x0; i < x1; i++) {
            const k = (j * img.w + i) * img.c;
            const rgb = [img.data[k], img.data[k + 1], img.data[k + 2]];
            out.push({ L: lum(rgb), rgb });
        }
    }
    return out;
}

// Percentil 95 (texto claro) o 5 (texto oscuro) del fondo; devuelve el píxel que lo representa.
function percentil(pix, claro) {
    if (!pix.length) return null;
    pix.sort((a, b) => a.L - b.L);
    const n = pix.length;
    return claro ? pix[Math.min(n - 1, Math.ceil(0.95 * n) - 1)] : pix[Math.max(0, Math.floor(0.05 * n))];
}

const archivos = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
if (!archivos.length) { console.error('No hay escenas .json en ' + dir); process.exit(2); }

const claves = new Map(); // clave -> { nombre, umbral, n, lineas, min, peor, fallas, lista }
const filas = [];
let avisos = 0;
for (const f of archivos) {
    const base = f.slice(0, -5);
    const png = path.join(dir, base + '.png');
    if (!fs.existsSync(png)) { console.error('Falta el PNG de ' + base); avisos++; continue; }
    const esc = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    const img = await cargar(png);
    if (Math.abs(img.w - esc.vp[0]) > 1 || Math.abs(img.h - Math.round(esc.alto)) > 2) {
        console.error(`Dimensiones distintas en ${base}: PNG ${img.w}×${img.h}, JSON ${esc.vp[0]}×${esc.alto}`); avisos++; continue;
    }
    const tema = esc.dark ? 'oscuro' : 'claro';
    const vp = esc.vp.join('×');
    const fila = { vp, tema, v: {} };
    for (const it of esc.items) {
        if (!it.rects.length) continue;
        const fg = hex(it.fg);
        const alfa = it.alfa ?? 1;
        const claro = lum(fg) > 0.4;
        let peor = null; let lineas = 0;
        for (const r of it.rects) {
            const b = percentil(pixelesRect(img, r), claro);
            if (!b) continue;
            lineas++;
            const v = razon(lum(alfa < 1 ? mezcla(fg, alfa, b.rgb) : fg), b.L);
            if (peor === null || v < peor) peor = v;
        }
        if (peor === null) continue;
        let c = claves.get(it.clave);
        if (!c) { c = { nombre: it.nombre, umbral: it.umbral, n: 0, lineas: 0, min: Infinity, peor: '', fallas: 0, lista: [] }; claves.set(it.clave, c); }
        c.n++; c.lineas += lineas;
        if (peor < c.min) { c.min = peor; c.peor = `${vp} · ${tema}`; }
        if (peor < it.umbral) { c.fallas++; c.lista.push(`${it.nombre}: ${r2(peor)} (mín. ${it.umbral}) en ${vp} · ${tema}`); }
        fila.v[it.clave] = peor;
    }
    filas.push(fila);
}

const out = [];
out.push(`Escenas medidas: ${filas.length} de ${archivos.length} archivos; avisos: ${avisos}.`);
out.push('');
out.push('| Elemento | Umbral | Mediciones | Líneas | Mínimo | Peor caso (viewport · tema) | Fallas |');
out.push('|:--|--:|--:|--:|--:|:--|--:|');
let totalMed = 0, totalLineas = 0, totalFallas = 0;
for (const [, c] of claves) {
    totalMed += c.n; totalLineas += c.lineas; totalFallas += c.fallas;
    out.push(`| ${c.nombre} | ${String(c.umbral).replace('.', ',')} | ${c.n} | ${c.lineas} | ${r2(c.min)} | ${c.peor} | ${c.fallas} |`);
}
out.push(`| **Total** | | **${totalMed}** | **${totalLineas}** | | | **${totalFallas}** |`);
out.push('');
out.push('## Fallas');
out.push('');
const todas = [...claves.values()].flatMap((c) => c.lista);
out.push(todas.length ? todas.map((x) => '* ' + x).join('\n') : 'Ninguna.');
console.log(out.join('\n'));
process.exit(totalFallas ? 1 : 0);
