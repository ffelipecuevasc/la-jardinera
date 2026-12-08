# Propuestas -/+ para `scripts/optimizar-imagenes.mjs` (Épica 11 · Iteración 02)

**Fecha:** 07-12-2026 · **Agente:** Claude Code · **Archivo:** `scripts/optimizar-imagenes.mjs` (CRLF, sin BOM). No se aplica nada: la especificación de la It. 02 exige que el desarrollador apruebe antes un cambio al script.

**Bloques:** 5. Cada línea `-` y cada línea de contexto (con un espacio al inicio) es idéntica a la del repositorio en el número de línea del encabezado `@@ -L,n +L,m @@` (comprobado con un script). Aplicar de abajo hacia arriba mantiene válidos los números de línea.

**Qué falta hoy:** el script no tiene modo de recorte. El modo `logos` solo reduce el logotipo completo (`resize` con `fit: contain`) y reescribe `favicon.ico`, `icono-192.png` y `apple-touch-icon.png` desde el logotipo con texto. Los modos nuevos (`isotipo` e `iconos-navegador`) no se ejecutan hasta que D-01-I02 esté aprobada y el desarrollador apruebe la caja de recorte. Detalle de la medición de la caja: bitácora de la It. 02.

### Propuesta de edición — `scripts/optimizar-imagenes.mjs` (1 de 5)

**Sección:** Cabecera: uso (líneas nuevas tras `variantes-it05`)

**Motivo:** Documenta los dos modos nuevos y la carpeta de respaldo nueva (la regla de escritura de la línea 15 se amplía a ella).

```diff
@@ -11,1 +11,4 @@
  *   node scripts/optimizar-imagenes.mjs variantes-it05             → variantes del mapa y del carrusel móvil del Inicio (It. 05)
+ *   node scripts/optimizar-imagenes.mjs isotipo                    → isotipo (solo el ramo) recortado de los PNG originales (Épica 11 · It. 02)
+ *   node scripts/optimizar-imagenes.mjs iconos-navegador           → favicon.ico, icono-192.png y apple-touch-icon.png desde el mismo recorte (DT-43)
+ *   (isotipo e iconos-navegador también escriben en `referencia/e11-it02-originales/`, el «antes» de DT-43)
```

### Propuesta de edición — `scripts/optimizar-imagenes.mjs` (2 de 5)

**Sección:** Constantes (líneas nuevas tras `FONDO_APPLE`)

**Motivo:** Caja de recorte del isotipo, medida con el canal alfa de los PNG originales (alfa > 16), y topes de la especificación. El desarrollador aprueba la caja antes de generar.

```diff
@@ -33,1 +33,8 @@
 const FONDO_APPLE = '#F8F7F3'; // Token `background` claro (DESIGN.md §2.2).
+const ORIGINALES_E11 = join(RAIZ, 'referencia', 'e11-it02-originales'); // «antes» de los íconos del navegador (Épica 11 · It. 02)
+// Épica 11 · Iteración 02 (con D-01-I02 aprobada). Caja de recorte del isotipo sobre los PNG originales de 3446 × 3504 px:
+// el ramo ocupa de y = 0 a 2378 y de x = 106 a 3381 (canal alfa > 16, medido); debajo quedan la línea, el texto y la leyenda.
+// La Épica 12 (It. 03, Tarea 2) repite este mismo recorte.
+const CAJA_ISOTIPO = { left: 106, top: 0, width: 3275, height: 2379 };
+const ISOTIPO_ANCHO = 160;
+const ISOTIPO_TOPE = 15 * 1024; // 15 KiB (especificación de la It. 02)
```

### Propuesta de edición — `scripts/optimizar-imagenes.mjs` (3 de 5)

**Sección:** Funciones nuevas `respaldarE11`, `isotipo` e `iconosNavegador` (antes de `const [accion, ruta, calidad]`)

**Motivo:** Modo de recorte que falta: `extract` con la caja de recorte y los dos modos nuevos. `logos()` no se toca (genera el logotipo completo).

```diff
@@ -201,4 +201,47 @@
         console.log(`images/galeria/posters/${video}.webp\t${info.width}x${info.height}\t${info.size}\t(de ${archivo})`);
     }
 }
 
+/** Copia un archivo de public/ a referencia/e11-it02-originales/ (una sola vez): el «antes» de la Épica 11 · It. 02. */
+async function respaldarE11(rel) {
+    const origen = rutaSegura(PUBLIC, rel);
+    const copia = rutaSegura(ORIGINALES_E11, rel);
+    if (!existsSync(copia) && existsSync(origen)) {
+        await mkdir(dirname(copia), { recursive: true });
+        await copyFile(origen, copia);
+    }
+}
+
+/** Isotipo: solo el ramo, recortado de los PNG originales con CAJA_ISOTIPO, en WebP con transparencia. */
+async function isotipo() {
+    for (const [variante, salida] of [['la-jardinera-original', 'la-jardinera-isotipo'], ['la-jardinera-blanco', 'la-jardinera-isotipo-blanco']]) {
+        const info = await sharp(rutaSegura(PUBLIC, `logos/${variante}.png`)).extract(CAJA_ISOTIPO)
+            .resize({ width: ISOTIPO_ANCHO, withoutEnlargement: true })
+            .webp({ quality: 90, alphaQuality: 100, effort: 6 }).toFile(rutaSegura(PUBLIC, `logos/${salida}.webp`));
+        console.log(`logos/${salida}.webp\t${info.width}x${info.height}\t${info.size}\t${info.size <= ISOTIPO_TOPE ? 'OK (≤ 15 KiB)' : 'SOBRE EL TOPE DE 15 KiB'}`);
+    }
+}
+
+/** Íconos del navegador (DT-43, D-09) desde el mismo recorte; respalda los 3 archivos actuales antes de reemplazarlos. */
+async function iconosNavegador() {
+    for (const rel of ['favicon.ico', 'logos/icono-192.png', 'logos/apple-touch-icon.png']) await respaldarE11(rel);
+    const ramo = await sharp(rutaSegura(PUBLIC, 'logos/la-jardinera-original.png')).extract(CAJA_ISOTIPO).png().toBuffer();
+    const transparente = { r: 0, g: 0, b: 0, alpha: 0 };
+
+    const png32 = await sharp(ramo).resize(32, 32, { fit: 'contain', background: transparente }).png().toBuffer();
+    const ico = pngAIco(png32, 32);
+    await writeFile(rutaSegura(PUBLIC, 'favicon.ico'), ico);
+    console.log(`favicon.ico\t32x32\t${ico.length}`);
+
+    const i192 = await sharp(ramo).resize(192, 192, { fit: 'contain', background: transparente }).png()
+        .toFile(rutaSegura(PUBLIC, 'logos/icono-192.png'));
+    console.log(`logos/icono-192.png\t192x192\t${i192.size}`);
+
+    // apple-touch-icon: fondo opaco (iOS rellena la transparencia con negro) y margen de 12 px, igual que en la Épica 10.
+    const interior = await sharp(ramo).resize(156, 156, { fit: 'contain', background: FONDO_APPLE }).toBuffer();
+    const apple = await sharp({ create: { width: 180, height: 180, channels: 3, background: FONDO_APPLE } })
+        .composite([{ input: interior, left: 12, top: 12 }]).flatten({ background: FONDO_APPLE }).png()
+        .toFile(rutaSegura(PUBLIC, 'logos/apple-touch-icon.png'));
+    console.log(`logos/apple-touch-icon.png\t180x180\t${apple.size}`);
+}
+
```

### Propuesta de edición — `scripts/optimizar-imagenes.mjs` (4 de 5)

**Sección:** `switch (accion)`: casos nuevos (tras `variantes-it05`)

**Motivo:** Conecta los dos modos nuevos.

```diff
@@ -223,3 +223,9 @@
     case 'variantes-it05':
         for (const [rel, anchos] of Object.entries(PLAN.variantesIt05)) await variantes(rel, anchos);
         break;
+    case 'isotipo':
+        await isotipo();
+        break;
+    case 'iconos-navegador':
+        await iconosNavegador();
+        break;
```

### Propuesta de edición — `scripts/optimizar-imagenes.mjs` (5 de 5)

**Sección:** Mensaje de uso (`default`)

**Motivo:** Agrega los modos nuevos al mensaje de uso.

```diff
@@ -231,2 +231,2 @@
     default:
-        console.error('Uso: node scripts/optimizar-imagenes.mjs <logos|recomprimir [ruta calidad]|variantes|posteres|variantes-it05|todo>');
+        console.error('Uso: node scripts/optimizar-imagenes.mjs <logos|recomprimir [ruta calidad]|variantes|posteres|variantes-it05|isotipo|iconos-navegador|todo>');
```
