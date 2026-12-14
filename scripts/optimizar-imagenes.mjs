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
 *   node scripts/optimizar-imagenes.mjs isotipo-vino-oro           → isotipo de la temporada «Vino y Oro» (variante B) recortado de su PNG, con CAJA_ISOTIPO (Épica 12 · It. 03)
 *   node scripts/optimizar-imagenes.mjs iconos-navegador           → favicon.ico, icono-192.png y apple-touch-icon.png desde el mismo recorte (DT-43)
 *   node scripts/optimizar-imagenes.mjs favicon                    → solo favicon.ico, con el recorte cerrado CAJA_FAVICON (D-07-I02)
 *   (isotipo e iconos-navegador también escriben en `referencia/e11-it02-originales/`, el «antes» de DT-43)
 *   node scripts/optimizar-imagenes.mjs hero-suscripcion [ancho]   → hero de Suscripción en vertical para móvil (Épica 11 · It. 05, DT-27)
 *   node scripts/optimizar-imagenes.mjs hero-inicio-it08           → fotos 2 a 4 del hero del Inicio desde los originales (Épica 11 · It. 08)
 *   node scripts/optimizar-imagenes.mjs hero-inicio-it08-prevuelo [actuales] → prevuelo de contraste calculado; no escribe nada
 *   node scripts/optimizar-imagenes.mjs todo                     → logos + recomprimir + variantes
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
        // Épica 11 · It. 08: las fotos 2 a 4 se generan con el modo `hero-inicio-it08` (variante única de 540 px, sin 828).
        // Quedan fuera de este mapa para que una corrida futura no regenere `-mobile-828` ni parta de copias antiguas.
        'images/inicio/hero-01-mobile.webp': [540, 828],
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

/**
 * Épica 12 · Iteración 03 (D-09, D-10): isotipo de la temporada «Vino y Oro», variante B «Crema y rubor».
 * Fuente: `_planificacion/.../epica-12-tema-vino-oro/recursos/la-jardinera-vino-oro.png` (3446 × 3504). Mismo recorte
 * (CAJA_ISOTIPO) y mismo ancho que el isotipo permanente: 160 × 116 px, ≤ 15 KiB. No se copia el
 * `la-jardinera-isotipo-vino-oro.webp` de `recursos/` (160 × 114, otro recorte). Una sola imagen sirve en claro y en oscuro.
 */
const ISOTIPO_TEMPORADA_ORIGEN = join(RAIZ, '_planificacion', '03-planificacion', 'epicas', 'epica-12-tema-vino-oro', 'recursos', 'la-jardinera-vino-oro.png');

async function isotipoVinoOro() {
    const { width, height } = await sharp(ISOTIPO_TEMPORADA_ORIGEN).metadata();
    const info = await sharp(ISOTIPO_TEMPORADA_ORIGEN).extract(CAJA_ISOTIPO)
        .resize({ width: ISOTIPO_ANCHO, withoutEnlargement: true })
        .webp({ quality: 90, alphaQuality: 100, effort: 6 }).toFile(rutaSegura(PUBLIC, 'logos/la-jardinera-isotipo-vino-oro.webp'));
    console.log(`logos/la-jardinera-isotipo-vino-oro.webp\t${info.width}x${info.height}\t${info.size}\t(de ${width}x${height})\t${info.size <= ISOTIPO_TOPE ? 'OK (≤ 15 KiB)' : 'SOBRE EL TOPE DE 15 KiB'}`);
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

/**
 * Épica 11 · Iteración 08: fotografías 2 a 4 del hero del Inicio (D-02-I08, D-03-I08).
 * Fuente: `_planificacion/.../recursos/hero-it08/foto-N-original.webp` (4096 × 2286, WebP sin metadatos). No se editan.
 * - `hero-0N-desktop.webp`    = el original reducido a 2752 × 1536.
 * - `hero-0N-mobile.webp`     = recorte 9:16 de altura completa, centrado (≈ 1286 × 2286), reducido a 1080 × 1920.
 * - `hero-0N-mobile-540.webp` = el mismo recorte reducido a 540 × 960.
 * Calidad 80, sin agrandar, sin filtros. Determinista: misma fuente y mismos parámetros, mismos bytes.
 */
const HERO_IT08_ORIGEN = join(RAIZ, '_planificacion', '03-planificacion', 'epicas', 'epica-11-refinamiento-visual', 'recursos', 'hero-it08');
// Calidad del archivo de escritorio por foto (decisión del desarrollador en la Fase 2, meta ≤ 300 KiB = 307.200 B):
// la más alta de la escala 80, 78, 75, 72, 70 que cumple la meta. Las versiones verticales siguen en CALIDAD (80).
const HERO_IT08_CALIDAD_DESKTOP = { 2: 70, 3: 80, 4: 75 };
const HERO_IT08_SALIDAS = [
    ['desktop', 2752, 1536, false],
    ['mobile', 1080, 1920, true],
    ['mobile-540', 540, 960, true],
];

/** Caja del recorte vertical 9:16 de altura completa, centrado. */
function cajaVertical(width, height) {
    const ancho = Math.round(height * 9 / 16);
    return { left: Math.round((width - ancho) / 2), top: 0, width: ancho, height };
}

async function heroInicioIt08() {
    for (const n of [2, 3, 4]) {
        const src = rutaSegura(HERO_IT08_ORIGEN, `foto-${n}-original.webp`);
        const { width, height } = await sharp(src).metadata();
        for (const [sufijo, ancho, alto, vertical] of HERO_IT08_SALIDAS) {
            const caja = vertical ? cajaVertical(width, height) : { left: 0, top: 0, width, height };
            if (ancho > caja.width || alto > caja.height) throw new Error(`foto ${n} ${sufijo}: se ampliaría (${caja.width}x${caja.height})`);
            const nombre = `images/inicio/hero-0${n}-${sufijo}.webp`;
            const calidad = vertical ? CALIDAD : HERO_IT08_CALIDAD_DESKTOP[n];
            const info = await sharp(src).extract(caja).resize(ancho, alto, { fit: 'cover', position: 'centre' })
                .webp({ quality: calidad, effort: 6 }).toFile(rutaSegura(PUBLIC, nombre));
            console.log(`${nombre}\t${info.width}x${info.height}\t${info.size}\tq${calidad}\t(recorte ${caja.width}x${caja.height} en x=${caja.left} de ${width}x${height})`);
        }
    }
}

/**
 * Prevuelo de contraste [calculado] de la It. 08 (Tarea 0.5). SOLO LECTURA: no escribe archivos.
 * Geometría medida con getBoundingClientRect en la vista previa local (09-12-2026, tema claro, HEAD d7ebe69):
 * sección `#titular` (W × H), párrafo de la tarjeta y tarjeta `.hero-glass` (x, y, ancho, alto), en px CSS.
 * Modelo: la foto cubre la sección (`object-cover`, centrada; en vertical, el recorte 9:16 centrado), desenfoque gaussiano
 * de 24 px (`backdrop-blur-xl`), `saturate(1.5)` con la matriz de CSS, tinte `dark-background` al 60 % y al 65 % mezclado en
 * sRGB. Se toma el percentil 95 de la luminancia del fondo tintado dentro del rectángulo y se compara con `neutral-50`.
 * Franja superior: los 80 px bajo el header, sin desenfoque ni tinte (dato informativo). Ignora el borde y la sombra.
 */
const PREVUELO_GEOMETRIA = [
    // [ancho, alto, vertical, sección [W, H], párrafo [x, y, w, h], tarjeta [x, y, w, h]]
    [320, 640, true, [320, 799], [45, 237, 230, 192], [20, 96, 280, 623]],
    [360, 740, true, [360, 735], [45, 237, 270, 144], [20, 96, 320, 559]],
    [412, 915, true, [412, 842], [45, 302, 322, 120], [20, 161, 372, 535]],
    [768, 1024, true, [768, 942], [85, 399, 598, 88], [20, 266, 728, 443]],
    [740, 360, false, [740, 551], [98, 197, 544, 72], [20, 96, 700, 375]],
    [1024, 768, false, [1024, 707], [206, 291, 612, 88], [72, 138, 880, 463]],
    [1280, 800, false, [1280, 736], [334, 306, 612, 88], [200, 153, 880, 463]],
];

async function prevueloIt08(fuentes) {
    const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const N50 = hex('#F8F7F3'); const DB = hex('#1F2421');
    const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
    const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    const razon = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    const LN50 = lum(N50);
    const s = 1.5; // matriz de saturate() (Filter Effects 1)
    const M = [
        [0.213 + 0.787 * s, 0.715 - 0.715 * s, 0.072 - 0.072 * s],
        [0.213 - 0.213 * s, 0.715 + 0.285 * s, 0.072 - 0.072 * s],
        [0.213 - 0.213 * s, 0.715 - 0.715 * s, 0.072 + 0.928 * s],
    ];
    const cl = (v) => Math.max(0, Math.min(255, v));
    const p95 = (arr) => { arr.sort((a, b) => a - b); return arr[Math.min(arr.length - 1, Math.ceil(0.95 * arr.length) - 1)]; };
    const r2 = (x) => x.toFixed(2).replace('.', ',');
    console.log('Foto\tViewport\tL95 párrafo (sin tinte)\tPárrafo /60\tPárrafo /65\tTarjeta /60\tTarjeta /65\tL95 franja superior\tFranja vs neutral-50');
    for (const [nombre, archivoH, archivoV] of fuentes) {
        for (const [vw, vh, vertical, [W, H], par, tar] of PREVUELO_GEOMETRIA) {
            const archivo = vertical ? archivoV : archivoH;
            const meta = await sharp(archivo).metadata();
            const base = vertical && meta.width > meta.height ? sharp(archivo).extract(cajaVertical(meta.width, meta.height)) : sharp(archivo);
            const cubierta = await base.resize(W, H, { fit: 'cover', position: 'centre' }).removeAlpha().raw().toBuffer();
            const borrosa = await sharp(cubierta, { raw: { width: W, height: H, channels: 3 } }).blur(24).raw().toBuffer();
            const medir = (img, [x, y, w, h], alfa, filtro) => {
                const L = [];
                for (let j = Math.max(0, y); j < Math.min(H, y + h); j++) for (let i = Math.max(0, x); i < Math.min(W, x + w); i++) {
                    const k = (j * W + i) * 3; let c = [img[k], img[k + 1], img[k + 2]];
                    if (filtro) c = M.map((f) => cl(f[0] * c[0] + f[1] * c[1] + f[2] * c[2]));
                    if (alfa) c = c.map((v, n) => alfa * DB[n] + (1 - alfa) * v);
                    L.push(lum(c));
                }
                return p95(L);
            };
            const L0 = medir(borrosa, par, 0, true);
            const p60 = razon(LN50, medir(borrosa, par, 0.6, true)); const p65 = razon(LN50, medir(borrosa, par, 0.65, true));
            const t60 = razon(LN50, medir(borrosa, tar, 0.6, true)); const t65 = razon(LN50, medir(borrosa, tar, 0.65, true));
            const Lf = medir(cubierta, [0, 0, W, 80], 0, false);
            const marca = (v) => (v < 4.5 ? `**${r2(v)}**` : r2(v));
            console.log(`${nombre}\t${vw}x${vh}\t${L0.toFixed(3)}\t${marca(p60)}\t${marca(p65)}\t${r2(t60)}\t${r2(t65)}\t${Lf.toFixed(3)}\t${r2(razon(LN50, Lf))}`);
        }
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
    case 'isotipo-vino-oro':
        await isotipoVinoOro();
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
    case 'hero-inicio-it08':
        await heroInicioIt08();
        break;
    case 'hero-inicio-it08-prevuelo':
        // `actuales` mide las fotos publicadas hoy (calibración del modelo frente a la medición oficial de la It. 07).
        await prevueloIt08(ruta === 'actuales'
            ? [1, 2, 3, 4].map((n) => [`actual ${n}`, rutaSegura(PUBLIC, `images/inicio/hero-0${n}-desktop.webp`), rutaSegura(PUBLIC, `images/inicio/hero-0${n}-mobile.webp`)])
            : [2, 3, 4].map((n) => { const f = rutaSegura(HERO_IT08_ORIGEN, `foto-${n}-original.webp`); return [`nueva ${n}`, f, f]; }));
        break;
    case 'todo':
        await logos();
        for (const rel of PLAN.recomprimir) await recomprimir(rel);
        for (const [rel, anchos] of Object.entries(PLAN.variantes)) await variantes(rel, anchos);
        break;
    default:
        console.error('Uso: node scripts/optimizar-imagenes.mjs <logos|recomprimir [ruta calidad]|variantes|posteres|variantes-it05|isotipo|isotipo-vino-oro|iconos-navegador|favicon|hero-suscripcion [ancho]|hero-inicio-it08|hero-inicio-it08-prevuelo [actuales]|todo>');
        process.exitCode = 1;
}
