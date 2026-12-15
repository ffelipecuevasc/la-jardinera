/**
 * @file medir-contraste-it04-patron.mjs
 * @description Medición del contraste del texto sobre los patrones de fondo de la temporada (Épica 12 · It. 04).
 * Mismo protocolo que `medir-contraste-it04.mjs` (percentil 95 de la luminancia del fondo en el rectángulo de cada línea;
 * el valor de un elemento en una escena es el de su peor línea) y, además, el PEOR PÍXEL absoluto (percentil 100) de cada
 * rectángulo, que es el caso extremo: un punto o un corazón justo bajo una letra.
 *
 * Uso:  node scripts/medir-contraste-it04-patron.mjs <carpeta bajo .playwright-mcp/>
 *
 * Solo LEE `.playwright-mcp/<carpeta>/`: pares `<escena>.png` (captura de página completa con el texto transparente) +
 * `<escena>.json` (`vp`, `alto`, `dark`, `items[]` con `clave`, `nombre`, `umbral`, `fg`, `alfa`, `rects[]`; opcionalmente
 * `totalLineas`, `usadas`, `descartes` y `ejemplos` con las líneas que la recolección no midió y por qué). No usa red, no
 * escribe archivos y no agrega dependencias (usa `sharp`, ya instalado).
 */
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const sharp = require('sharp');

const raiz = process.cwd();
const carpeta = process.argv[2];
if (!carpeta) { console.error('Falta la carpeta de escenas (por ejemplo .playwright-mcp/it04-d/base).'); process.exit(2); }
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

// q = 0,95 → percentil 95 (texto claro) o 5 (texto oscuro); q = 1 → el píxel más desfavorable.
function elegir(pix, claro, q) {
    if (!pix.length) return null;
    pix.sort((a, b) => a.L - b.L);
    const n = pix.length;
    return claro ? pix[Math.min(n - 1, Math.ceil(q * n) - 1)] : pix[Math.max(0, Math.floor((1 - q) * n))];
}

const archivos = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
if (!archivos.length) { console.error('No hay escenas .json en ' + dir); process.exit(2); }

const claves = new Map();
const desc = { total: 0, usadas: 0, porMotivo: {}, ejemplos: {} };
let escenas = 0;
for (const f of archivos) {
    const base = f.slice(0, -5);
    const png = path.join(dir, base + '.png');
    if (!fs.existsSync(png)) { console.error('Falta el PNG de ' + base); continue; }
    const esc = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    const img = await cargar(png);
    if (Math.abs(img.w - esc.vp[0]) > 1 || Math.abs(img.h - Math.round(esc.alto)) > 2) {
        console.error(`Dimensiones distintas en ${base}: PNG ${img.w}×${img.h}, JSON ${esc.vp[0]}×${esc.alto}`); continue;
    }
    escenas++;
    desc.total += esc.totalLineas ?? 0;
    desc.usadas += esc.usadas ?? 0;
    for (const [m, n] of Object.entries(esc.descartes ?? {})) desc.porMotivo[m] = (desc.porMotivo[m] ?? 0) + n;
    for (const [m, l] of Object.entries(esc.ejemplos ?? {})) { desc.ejemplos[m] ??= new Set(); l.forEach((x) => desc.ejemplos[m].add(x)); }
    const escena = `${esc.vp.join('×')}·${esc.dark ? 'oscuro' : 'claro'}`;
    for (const it of esc.items) {
        const fg = hex(it.fg);
        const alfa = it.alfa ?? 1;
        const claro = lum(fg) > 0.4;
        let p95 = null, p100 = null, n = 0;
        for (const r of it.rects) {
            const px = pixelesRect(img, r);
            const a = elegir(px, claro, 0.95);
            const b = elegir(px, claro, 1);
            if (!a) continue;
            n++;
            const v95 = razon(lum(alfa < 1 ? mezcla(fg, alfa, a.rgb) : fg), a.L);
            const v100 = razon(lum(alfa < 1 ? mezcla(fg, alfa, b.rgb) : fg), b.L);
            if (p95 === null || v95 < p95) p95 = v95;
            if (p100 === null || v100 < p100) p100 = v100;
        }
        if (p95 === null) continue;
        let c = claves.get(it.clave);
        if (!c) { c = { nombre: it.nombre, umbral: it.umbral, lineas: 0, min95: Infinity, esc95: '', min100: Infinity, esc100: '', fallas95: 0, fallas100: 0 }; claves.set(it.clave, c); }
        c.lineas += n;
        if (p95 < c.min95) { c.min95 = p95; c.esc95 = `${base} (${escena})`; }
        if (p100 < c.min100) { c.min100 = p100; c.esc100 = `${base} (${escena})`; }
        if (p95 < it.umbral) c.fallas95++;
        if (p100 < it.umbral) c.fallas100++;
    }
}

const out = [];
out.push(`Carpeta ${carpeta}: ${escenas} escenas; líneas de texto dentro de los marcadores: ${desc.total}; medidas: ${desc.usadas}.`);
out.push('');
out.push('| Elemento | Umbral | Líneas | Mínimo (p95 del fondo) | Peor píxel (p100) | Peor escena (p95) | Fallas p95 | Fallas p100 |');
out.push('|:--|--:|--:|--:|--:|:--|--:|--:|');
let f95 = 0, f100 = 0;
for (const [, c] of [...claves].sort((a, b) => a[1].nombre.localeCompare(b[1].nombre))) {
    f95 += c.fallas95; f100 += c.fallas100;
    out.push(`| ${c.nombre} | ${String(c.umbral).replace('.', ',')} | ${c.lineas} | ${r2(c.min95)} | ${r2(c.min100)} | ${c.esc95} | ${c.fallas95} | ${c.fallas100} |`);
}
out.push('');
out.push('Líneas que la recolección no midió, por motivo: ' + JSON.stringify(desc.porMotivo));
for (const [m, s] of Object.entries(desc.ejemplos)) out.push(`  - ${m}: ${[...s].slice(0, 8).join(' || ')}`);
console.log(out.join('\n'));
process.exit(f95 ? 1 : 0);
