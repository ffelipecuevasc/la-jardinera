/**
 * @file optimizar-imagenes.mjs
 * @description Épica 10 · Iteración 02: logotipos, favicon, recompresión y variantes de imágenes con sharp.
 *
 * Uso (argumentos sin guion inicial, por el hook de comandos):
 *   node scripts/optimizar-imagenes.mjs logos                      → logotipos WebP 88/132 y juego de favicon
 *   node scripts/optimizar-imagenes.mjs recomprimir                → recomprime con calidad 80 la lista del PLAN
 *   node scripts/optimizar-imagenes.mjs recomprimir <ruta> <calidad> → recomprime una sola imagen (por ejemplo, a 85)
 *   node scripts/optimizar-imagenes.mjs variantes                  → genera las variantes de ancho del PLAN
 *   node scripts/optimizar-imagenes.mjs posteres                   → pósteres WebP de los videos de la Galería (It. 04)
 *   node scripts/optimizar-imagenes.mjs variantes-it05             → variantes del mapa y del carrusel móvil del Inicio (It. 05)
 *   node scripts/optimizar-imagenes.mjs isotipo                    → isotipo (solo el ramo) recortado de los PNG originales (Épica 11 · It. 02)
 *   node scripts/optimizar-imagenes.mjs iconos-navegador           → favicon.ico, icono-192.png y apple-touch-icon.png desde el mismo recorte (DT-43)
 *   node scripts/optimizar-imagenes.mjs favicon                    → solo favicon.ico, con el recorte cerrado CAJA_FAVICON (D-07-I02)
 *   (isotipo e iconos-navegador también escriben en `referencia/e11-it02-originales/`, el «antes» de DT-43)
 *   node scripts/optimizar-imagenes.mjs hero-suscripcion [ancho]   → hero de Suscripción en vertical para móvil (Épica 11 · It. 05, DT-27)
 *   node scripts/optimizar-imagenes.mjs todo                      → logos + recomprimir + variantes
 *
 * Reglas:
 * - Lee solo del disco; sin red. Solo escribe dentro de `public/` y `referencia/it02-originales/`.
 * - Antes de reemplazar un archivo copia el original a `referencia/it02-originales/<ruta relativa a public>`
 *   (una sola vez: nunca sobrescribe esa copia).
 * - Recompresión y variantes parten siempre de la copia original, para no recomprimir dos veces.
 * - Nunca amplía: una variante solo se genera si su ancho es menor que el ancho real del original.
 * - Si la recompresión pesa más que el archivo original, se deja el original.
 */

import { copyFile, mkdir, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = join(RAIZ, 'public');
const ORIGINALES = join(RAIZ, 'referencia', 'it02-originales');
const CALIDAD = 80;
const FONDO_APPLE = '#F8F7F3'; // Token `background` claro (DESIGN.md §2.2).
const ORIGINALES_E11 = join(RAIZ, 'referencia', 'e11-it02-originales'); // «antes» de los íconos del navegador (Épica 11 · It. 02)
// Épica 11 · Iteración 02 (con D-01-I02 aprobada). Caja de recorte del isotipo sobre los PNG originales de 3446 × 3504 px:
// el ramo ocupa de y = 0 a 2378 y de x = 106 a 3381 (canal alfa > 16, medido); debajo quedan la línea, el texto y la leyenda.
// La Épica 12 (It. 03, Tarea 2) repite este mismo recorte.
const CAJA_ISOTIPO = { left: 106, top: 0, width: 3275, height: 2379 };
// D-07-I02: recorte cuadrado más cerrado SOLO para favicon.ico (a 16 px el ramo completo se empasta). icono-192.png,
// apple-touch-icon.png y el isotipo del header siguen con CAJA_ISOTIPO.
const CAJA_FAVICON = { left: 681, top: 0, width: 2379, height: 2379 };
const ISOTIPO_ANCHO = 160;
const ISOTIPO_TOPE = 15 * 1024; // 15 KiB (especificación de la It. 02)

const PLAN = {
    recomprimir: [
        'images/galeria-2.webp', 'images/servicio-novias.webp', 'images/servicio-magu.webp', 'images/galeria-3.webp',
        ...['sf1', 'sf2', 'sf5', 'sf7', 'gcf1', 'ddm1', 'ddm3', 'ddm4', 'ddm5', 'rdn1', 'rdn2', 'rdn3', 'rdn4', 'rdn5',
            'rdn6', 'flra1', 'flra2', 'flra3', 'flra4', 'flra5', 'flra6', 'nmg1', 'nmg6', 'nmg7']
            .map((n) => `images/galeria/${n}.webp`),
        ...['suscripcion', 'gift-cards', 'novias', 'ramos-de-autor', 'matrimonios', 'novios-rio', 'eventos', 'condolencias']
            .map((n) => `images/servicios/${n}.webp`),
        ...['plan-esencial', 'plan-premiere', 'plan-luxe'].map((n) => `images/suscripcion/${n}.webp`),
    ],
    variantes: {
        'images/servicio-novias.webp': [480, 720],
        'images/servicio-eventos.webp': [480, 720],
        'images/servicio-suscripcion.webp': [480, 720],
        'images/servicio-magu.webp': [480, 720],
        'images/suscripcion-taller.webp': [480, 720],
        'images/galeria-2.webp': [480, 720],
        'images/galeria-3.webp': [480, 720],
        'images/galeria-1.webp': [480, 800],
        'images/galeria-4.webp': [480, 800],
        ...Object.fromEntries(['suscripcion', 'gift-cards', 'novias', 'ramos-de-autor', 'matrimonios', 'novios-rio',
            'eventos', 'condolencias'].map((n) => [`images/servicios/${n}.webp`, [400, 720]])),
        ...Object.fromEntries(['plan-esencial', 'plan-premiere', 'plan-luxe']
            .map((n) => [`images/suscripcion/${n}.webp`, [400, 800]])),
        ...Object.fromEntries(['sf7', 'gcf1', 'ddm1', 'ddm3', 'ddm4', 'ddm5', 'nmg1', 'nmg6', 'nmg7']
            .map((n) => [`images/galeria/${n}.webp`, [800]])),
    },
    // Épica 10 · Iteración 05: mapa de Suscripción Floral (D-09) y fotos verticales del carrusel del Inicio (D-08).
    // Mismo recorte que el original; solo cambia el ancho.
    variantesIt05: {
        'images/suscripcion/mapa.webp': [400, 800],
        'images/inicio/hero-01-mobile.webp': [540, 828],
        'images/inicio/hero-02-mobile.webp': [540],
        'images/inicio/hero-03-mobile.webp': [540, 828],
        'images/inicio/hero-04-mobile.webp': [540],
    },
};

/** Ruta absoluta dentro de `public/` o `referencia/it02-originales/`; aborta si sale de ahí. */
function rutaSegura(base, rel) {
    const abs = resolve(base, rel);
    if (!abs.startsWith(base + sep)) throw new Error(`Ruta fuera de ${relative(RAIZ, base)}: ${rel}`);
    return abs;
}

/** Copia el original a referencia/ (una sola vez) y devuelve la ruta de esa copia. */
async function respaldar(rel) {
    const origen = rutaSegura(PUBLIC, rel);
    const copia = rutaSegura(ORIGINALES, rel);
    if (!existsSync(copia)) {
        await mkdir(dirname(copia), { recursive: true });
        await copyFile(origen, copia);
    }
    return copia;
}

/** Fuente para procesar: la copia original si existe; si no, el archivo de public/. */
function fuente(rel) {
    const copia = rutaSegura(ORIGINALES, rel);
    return existsSync(copia) ? copia : rutaSegura(PUBLIC, rel);
}

async function recomprimir(rel, calidad = CALIDAD) {
    const copia = await respaldar(rel);
    const destino = rutaSegura(PUBLIC, rel);
    const antes = (await stat(copia)).size;
    const { width, height } = await sharp(copia).metadata();
    const datos = await sharp(copia).webp({ quality: calidad, effort: 6 }).toBuffer();
    if (datos.length >= antes) {
        await copyFile(copia, destino);
        console.log(`${rel}\t${width}x${height}\t${antes}\t${antes}\tq${calidad}\tSE CONSERVA EL ORIGINAL (nueva: ${datos.length})`);
        return;
    }
    await writeFile(destino, datos);
    console.log(`${rel}\t${width}x${height}\t${antes}\t${datos.length}\tq${calidad}`);
}

async function variantes(rel, anchos) {
    const src = fuente(rel);
    const { width, height } = await sharp(src).metadata();
    for (const ancho of anchos) {
        const nombre = rel.replace(/\.webp$/, `-${ancho}.webp`);
        if (ancho >= width) {
            console.log(`${nombre}\tOMITIDA: el original mide ${width} px de ancho (no se amplía)`);
            continue;
        }
        const info = await sharp(src).resize({ width: ancho, withoutEnlargement: true })
            .webp({ quality: CALIDAD, effort: 6 }).toFile(rutaSegura(PUBLIC, nombre));
        console.log(`${nombre}\t${info.width}x${info.height}\t${info.size}\t(de ${width}x${height})`);
    }
}

/** Envuelve un PNG en un contenedor ICO de una sola imagen. */
function pngAIco(png, lado) {
    const cabecera = Buffer.alloc(22);
    cabecera.writeUInt16LE(0, 0); // reservado
    cabecera.writeUInt16LE(1, 2); // tipo: ícono
    cabecera.writeUInt16LE(1, 4); // cantidad de imágenes
    cabecera.writeUInt8(lado >= 256 ? 0 : lado, 6); // ancho
    cabecera.writeUInt8(lado >= 256 ? 0 : lado, 7); // alto
    cabecera.writeUInt8(0, 8); // paleta
    cabecera.writeUInt8(0, 9); // reservado
    cabecera.writeUInt16LE(1, 10); // planos
    cabecera.writeUInt16LE(32, 12); // bits por píxel
    cabecera.writeUInt32LE(png.length, 14); // tamaño de los datos
    cabecera.writeUInt32LE(22, 18); // desplazamiento de los datos
    return Buffer.concat([cabecera, png]);
}

async function logos() {
    for (const variante of ['la-jardinera-original', 'la-jardinera-blanco']) {
        const src = rutaSegura(PUBLIC, `logos/${variante}.png`);
        for (const ancho of [88, 132]) {
            const info = await sharp(src).resize({ width: ancho, withoutEnlargement: true })
                .webp({ quality: 90, alphaQuality: 100, effort: 6 }).toFile(rutaSegura(PUBLIC, `logos/${variante}-${ancho}.webp`));
            console.log(`logos/${variante}-${ancho}.webp\t${info.width}x${info.height}\t${info.size}`);
        }
    }

    const logo = rutaSegura(PUBLIC, 'logos/la-jardinera-original.png');
    const transparente = { r: 0, g: 0, b: 0, alpha: 0 };

    const png32 = await sharp(logo).resize(32, 32, { fit: 'contain', background: transparente }).png().toBuffer();
    // favicon.ico es nuevo en la It. 02 (antes el ícono era el PNG del logotipo): no hay original que respaldar.
    const ico = pngAIco(png32, 32);
    await writeFile(rutaSegura(PUBLIC, 'favicon.ico'), ico);
    console.log(`favicon.ico\t32x32\t${ico.length}`);

    const i192 = await sharp(logo).resize(192, 192, { fit: 'contain', background: transparente }).png()
        .toFile(rutaSegura(PUBLIC, 'logos/icono-192.png'));
    console.log(`logos/icono-192.png\t192x192\t${i192.size}`);

    // apple-touch-icon: fondo opaco (iOS rellena la transparencia con negro) y margen de 12 px.
    const interior = await sharp(logo).resize(156, 156, { fit: 'contain', background: FONDO_APPLE }).toBuffer();
    const apple = await sharp({ create: { width: 180, height: 180, channels: 3, background: FONDO_APPLE } })
        .composite([{ input: interior, left: 12, top: 12 }]).flatten({ background: FONDO_APPLE }).png()
        .toFile(rutaSegura(PUBLIC, 'logos/apple-touch-icon.png'));
    console.log(`logos/apple-touch-icon.png\t180x180\t${apple.size}`);
}

/**
 * Épica 10 · Iteración 04: pósteres de los 10 videos de la Galería.
 * Fuente: fotograma elegido por el desarrollador en `referencia/it04-videos/posters/` (PNG extraído con ffmpeg).
 * Destino: `public/images/galeria/posters/<video>.webp`, con el mismo ancho y alto que el video publicado.
 */
const POSTERES_ORIGEN = join(RAIZ, 'referencia', 'it04-videos', 'posters');
const POSTERES = {
    sf3: ['sf3-f0.png', 720, 1280],
    sf6: ['sf6-f0.png', 360, 640],
    sfv: ['sfv-f0.png', 960, 540],
    gcf2: ['gcf2-t0.33.png', 540, 960],
    ddm2: ['ddm2-f0.png', 540, 960],
    rdn7: ['rdn7-f0.png', 540, 962],
    nmg2: ['nmg2-f0.png', 540, 960],
    nmg3: ['nmg3-f0.png', 720, 1280],
    nmg4: ['nmg4-t0.66.png', 540, 960],
    nmg5: ['nmg5-f0.png', 540, 960],
};

async function posteres() {
    await mkdir(join(PUBLIC, 'images', 'galeria', 'posters'), { recursive: true });
    for (const [video, [archivo, ancho, alto]] of Object.entries(POSTERES)) {
        const src = rutaSegura(POSTERES_ORIGEN, archivo);
        const destino = rutaSegura(PUBLIC, `images/galeria/posters/${video}.webp`);
        const info = await sharp(src).resize(ancho, alto, { fit: 'cover' })
            .webp({ quality: CALIDAD, effort: 6 }).toFile(destino);
        console.log(`images/galeria/posters/${video}.webp\t${info.width}x${info.height}\t${info.size}\t(de ${archivo})`);
    }
}

/** Copia un archivo de public/ a referencia/e11-it02-originales/ (una sola vez): el «antes» de la Épica 11 · It. 02. */
async function respaldarE11(rel) {
    const origen = rutaSegura(PUBLIC, rel);
    const copia = rutaSegura(ORIGINALES_E11, rel);
    if (!existsSync(copia) && existsSync(origen)) {
        await mkdir(dirname(copia), { recursive: true });
        await copyFile(origen, copia);
    }
}

/** Isotipo: solo el ramo, recortado de los PNG originales con CAJA_ISOTIPO, en WebP con transparencia. */
async function isotipo() {
    for (const [variante, salida] of [['la-jardinera-original', 'la-jardinera-isotipo'], ['la-jardinera-blanco', 'la-jardinera-isotipo-blanco']]) {
        const info = await sharp(rutaSegura(PUBLIC, `logos/${variante}.png`)).extract(CAJA_ISOTIPO)
            .resize({ width: ISOTIPO_ANCHO, withoutEnlargement: true })
            .webp({ quality: 90, alphaQuality: 100, effort: 6 }).toFile(rutaSegura(PUBLIC, `logos/${salida}.webp`));
        console.log(`logos/${salida}.webp\t${info.width}x${info.height}\t${info.size}\t${info.size <= ISOTIPO_TOPE ? 'OK (≤ 15 KiB)' : 'SOBRE EL TOPE DE 15 KiB'}`);
    }
}

/** favicon.ico (32 px) con el recorte cerrado CAJA_FAVICON (D-07-I02); respalda el «antes» solo si aún no existe. */
async function favicon() {
    await respaldarE11('favicon.ico');
    const ramo = await sharp(rutaSegura(PUBLIC, 'logos/la-jardinera-original.png')).extract(CAJA_FAVICON).png().toBuffer();
    const png32 = await sharp(ramo).resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
    const ico = pngAIco(png32, 32);
    await writeFile(rutaSegura(PUBLIC, 'favicon.ico'), ico);
    console.log(`favicon.ico\t32x32\t${ico.length}`);
}

/** Íconos del navegador (DT-43, D-09); respalda los 3 archivos actuales antes de reemplazarlos. favicon.ico usa CAJA_FAVICON. */
async function iconosNavegador() {
    for (const rel of ['favicon.ico', 'logos/icono-192.png', 'logos/apple-touch-icon.png']) await respaldarE11(rel);
    const ramo = await sharp(rutaSegura(PUBLIC, 'logos/la-jardinera-original.png')).extract(CAJA_ISOTIPO).png().toBuffer();
    const transparente = { r: 0, g: 0, b: 0, alpha: 0 };

    await favicon();

    const i192 = await sharp(ramo).resize(192, 192, { fit: 'contain', background: transparente }).png()
        .toFile(rutaSegura(PUBLIC, 'logos/icono-192.png'));
    console.log(`logos/icono-192.png\t192x192\t${i192.size}`);

    // apple-touch-icon: fondo opaco (iOS rellena la transparencia con negro) y margen de 12 px, igual que en la Épica 10.
    const interior = await sharp(ramo).resize(156, 156, { fit: 'contain', background: FONDO_APPLE }).toBuffer();
    const apple = await sharp({ create: { width: 180, height: 180, channels: 3, background: FONDO_APPLE } })
        .composite([{ input: interior, left: 12, top: 12 }]).flatten({ background: FONDO_APPLE }).png()
        .toFile(rutaSegura(PUBLIC, 'logos/apple-touch-icon.png'));
    console.log(`logos/apple-touch-icon.png\t180x180\t${apple.size}`);
}

/**
 * Épica 11 · Iteración 05 (DT-27, D-02-I05 opción b): variantes móviles verticales de las 4 fotos del hero de Suscripción.
 * Recorte CENTRADO con la proporción de 828 × 1366 a todo el alto del original: es la misma zona central que `object-cover`
 * ya muestra en un hero vertical de móvil, así que no cambia el encuadre visible. Los originales no se tocan.
 * Salida: `images/suscripcion/hero-N-movil-<ancho>.webp` (ancho por argumento; por defecto 828).
 */
const HERO_SUSCRIPCION_PROPORCION = 828 / 1366;

async function heroSuscripcion(ancho = 828) {
    const alto = Math.round(ancho / HERO_SUSCRIPCION_PROPORCION);
    for (const n of [1, 2, 3, 4]) {
        const rel = `images/suscripcion/hero-${n}.webp`;
        const src = fuente(rel);
        const { width, height } = await sharp(src).metadata();
        const recorteAncho = Math.round(height * HERO_SUSCRIPCION_PROPORCION);
        const caja = { left: Math.round((width - recorteAncho) / 2), top: 0, width: recorteAncho, height };
        const nombre = `images/suscripcion/hero-${n}-movil-${ancho}.webp`;
        const info = await sharp(src).extract(caja).resize(ancho, alto)
            .webp({ quality: CALIDAD, effort: 6 }).toFile(rutaSegura(PUBLIC, nombre));
        console.log(`${nombre}\t${info.width}x${info.height}\t${info.size}\t(recorte ${caja.width}x${caja.height} en x=${caja.left} de ${width}x${height})`);
    }
}

const [accion, ruta, calidad] = process.argv.slice(2);
switch (accion) {
    case 'logos':
        await logos();
        break;
    case 'recomprimir':
        if (ruta) {
            await recomprimir(ruta, Number(calidad) || CALIDAD);
        } else {
            for (const rel of PLAN.recomprimir) await recomprimir(rel);
        }
        break;
    case 'variantes':
        for (const [rel, anchos] of Object.entries(PLAN.variantes)) await variantes(rel, anchos);
        break;
    case 'posteres':
        await posteres();
        break;
    case 'variantes-it05':
        for (const [rel, anchos] of Object.entries(PLAN.variantesIt05)) await variantes(rel, anchos);
        break;
    case 'isotipo':
        await isotipo();
        break;
    case 'iconos-navegador':
        await iconosNavegador();
        break;
    case 'favicon':
        await favicon();
        break;
    case 'hero-suscripcion':
        await heroSuscripcion(Number(ruta) || 828);
        break;
    case 'todo':
        await logos();
        for (const rel of PLAN.recomprimir) await recomprimir(rel);
        for (const [rel, anchos] of Object.entries(PLAN.variantes)) await variantes(rel, anchos);
        break;
    default:
        console.error('Uso: node scripts/optimizar-imagenes.mjs <logos|recomprimir [ruta calidad]|variantes|posteres|variantes-it05|isotipo|iconos-navegador|favicon|hero-suscripcion [ancho]|todo>');
        process.exitCode = 1;
}
