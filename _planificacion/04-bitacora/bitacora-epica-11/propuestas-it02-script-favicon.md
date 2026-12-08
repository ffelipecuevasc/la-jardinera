# Propuestas -/+ para `scripts/optimizar-imagenes.mjs`: caja del favicon (Épica 11 · Iteración 02, D-07-I02)

**Fecha:** 08-12-2026 · **Agente:** Claude Code · **Archivo:** `scripts/optimizar-imagenes.mjs` (CRLF, sin BOM). No se aplica nada: lo aplica el desarrollador.

**Bloques:** 5. Cada línea `-` y cada línea de contexto (con un espacio al inicio) es idéntica a la del repositorio en el número de línea del encabezado `@@ -L,n +L,m @@` (comprobado con un script que aplica los bloques sobre una copia, de abajo hacia arriba). Aplicar de abajo hacia arriba mantiene válidos los números de línea.

**Qué cambia:** `favicon.ico` usa una caja propia, `CAJA_FAVICON = { left: 681, top: 0, width: 2379, height: 2379 }` (D-07-I02). `icono-192.png`, `apple-touch-icon.png` y el isotipo del header siguen con `CAJA_ISOTIPO`. La generación del favicon pasa a una función `favicon()` que usa `iconosNavegador()` y que expone el modo nuevo `favicon`, para regenerar solo ese archivo. El respaldo del «antes» (`respaldarE11`) solo copia si la copia no existe, así que el respaldo de `referencia/e11-it02-originales/` queda intacto.

### Propuesta de edición — `scripts/optimizar-imagenes.mjs` (1 de 5)

**Sección:** Cabecera: uso

**Motivo:** Documenta el modo nuevo `favicon`.

```diff
@@ -13,1 +13,2 @@
  *   node scripts/optimizar-imagenes.mjs iconos-navegador           → favicon.ico, icono-192.png y apple-touch-icon.png desde el mismo recorte (DT-43)
+ *   node scripts/optimizar-imagenes.mjs favicon                    → solo favicon.ico, con el recorte cerrado CAJA_FAVICON (D-07-I02)
```

### Propuesta de edición — `scripts/optimizar-imagenes.mjs` (2 de 5)

**Sección:** Constantes (tras `CAJA_ISOTIPO`)

**Motivo:** Caja propia del favicon: el cuadrado de 2379 px con más tinta dentro del ramo (conserva el 85,8 % de la tinta; medido con el canal alfa > 16).

```diff
@@ -41,1 +41,4 @@
 const CAJA_ISOTIPO = { left: 106, top: 0, width: 3275, height: 2379 };
+// D-07-I02: recorte cuadrado más cerrado SOLO para favicon.ico (a 16 px el ramo completo se empasta). icono-192.png,
+// apple-touch-icon.png y el isotipo del header siguen con CAJA_ISOTIPO.
+const CAJA_FAVICON = { left: 681, top: 0, width: 2379, height: 2379 };
```

### Propuesta de edición — `scripts/optimizar-imagenes.mjs` (3 de 5)

**Sección:** Función nueva `favicon()` y su uso en `iconosNavegador()`

**Motivo:** El favicon sale de `CAJA_FAVICON`; los otros 2 íconos no cambian.

```diff
@@ -235,11 +235,18 @@
-/** Íconos del navegador (DT-43, D-09) desde el mismo recorte; respalda los 3 archivos actuales antes de reemplazarlos. */
+/** favicon.ico (32 px) con el recorte cerrado CAJA_FAVICON (D-07-I02); respalda el «antes» solo si aún no existe. */
+async function favicon() {
+    await respaldarE11('favicon.ico');
+    const ramo = await sharp(rutaSegura(PUBLIC, 'logos/la-jardinera-original.png')).extract(CAJA_FAVICON).png().toBuffer();
+    const png32 = await sharp(ramo).resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
+    const ico = pngAIco(png32, 32);
+    await writeFile(rutaSegura(PUBLIC, 'favicon.ico'), ico);
+    console.log(`favicon.ico\t32x32\t${ico.length}`);
+}
+
+/** Íconos del navegador (DT-43, D-09); respalda los 3 archivos actuales antes de reemplazarlos. favicon.ico usa CAJA_FAVICON. */
 async function iconosNavegador() {
     for (const rel of ['favicon.ico', 'logos/icono-192.png', 'logos/apple-touch-icon.png']) await respaldarE11(rel);
     const ramo = await sharp(rutaSegura(PUBLIC, 'logos/la-jardinera-original.png')).extract(CAJA_ISOTIPO).png().toBuffer();
     const transparente = { r: 0, g: 0, b: 0, alpha: 0 };
 
-    const png32 = await sharp(ramo).resize(32, 32, { fit: 'contain', background: transparente }).png().toBuffer();
-    const ico = pngAIco(png32, 32);
-    await writeFile(rutaSegura(PUBLIC, 'favicon.ico'), ico);
-    console.log(`favicon.ico\t32x32\t${ico.length}`);
+    await favicon();
 
```

### Propuesta de edición — `scripts/optimizar-imagenes.mjs` (4 de 5)

**Sección:** `switch (accion)`: caso nuevo

**Motivo:** Conecta el modo `favicon`.

```diff
@@ -282,3 +282,6 @@
     case 'iconos-navegador':
         await iconosNavegador();
         break;
+    case 'favicon':
+        await favicon();
+        break;
```

### Propuesta de edición — `scripts/optimizar-imagenes.mjs` (5 de 5)

**Sección:** Mensaje de uso (`default`)

**Motivo:** Agrega el modo nuevo al mensaje de uso.

```diff
@@ -291,1 +291,1 @@
-        console.error('Uso: node scripts/optimizar-imagenes.mjs <logos|recomprimir [ruta calidad]|variantes|posteres|variantes-it05|isotipo|iconos-navegador|todo>');
+        console.error('Uso: node scripts/optimizar-imagenes.mjs <logos|recomprimir [ruta calidad]|variantes|posteres|variantes-it05|isotipo|iconos-navegador|favicon|todo>');
```
