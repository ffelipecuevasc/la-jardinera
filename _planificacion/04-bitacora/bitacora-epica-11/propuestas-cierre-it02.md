# Propuestas -/+ de cierre de la Épica 11 · Iteración 02

**Fecha:** 08-12-2026 · **Agente:** Claude Code. Archivos protegidos: **no se aplica nada**; los aplica el desarrollador.

**Bloques:** 6 para `DESIGN.md` (CRLF) y 3 para `_planificacion/README.md` (CRLF); los dos terminan **sin** salto de línea final y así deben quedar. Cada línea `-`
y cada línea de contexto (con un espacio al inicio) es idéntica a la del repositorio en el número de línea del encabezado
`@@ -L,n +L,m @@`, comprobado con un script que aplica los bloques sobre una copia, de abajo hacia arriba. Aplicar de abajo hacia
arriba mantiene válidos los números de línea.

**Textos cambiados por la Épica 11:** el único commit de la Épica 11 que toca `DESIGN.md` es `35f0425` (12 tramos, de §1 a §12.5);
ninguna de las líneas `-` de estos bloques está en esos tramos. En `_planificacion/README.md`, la fila DT-35 (bloque 1) la
escribió la Épica 11 · It. 01 y es la que hoy está en el repositorio. Observación: el §15 «Registro de cambios» de `DESIGN.md` no tiene todavía una entrada
de la Épica 11 · It. 01; el bloque 6 agrega solo la de la It. 02.

---

## `DESIGN.md`

### Propuesta de edición — `DESIGN.md` (1 de 6)

**Sección:** §2.8 Activos gráficos dependientes del tema

**Motivo:** El header usa el isotipo (Épica 11 · It. 02, D-01-I02) y no el PNG del logotipo completo.

```diff
@@ -189,5 +189,6 @@
-| `public/logos/la-jardinera-original.png`  | Visible (`block dark:hidden`) | Oculto |
-| `public/logos/la-jardinera-blanco.png`    | Oculto     | Visible (`hidden dark:block`) |
+| `public/logos/la-jardinera-isotipo.webp` (160 × 116, solo el ramo) | Visible (`block dark:hidden`) | Oculto |
+| `public/logos/la-jardinera-isotipo-blanco.webp` (160 × 116)        | Oculto     | Visible (`hidden dark:block`) |
 
-Ambas etiquetas `<img>` llevan el mismo `alt` y los mismos `width`/`height`. Prohibido resolverlo con `<picture>` y
-`prefers-color-scheme`: el tema del sitio depende de la clase `.dark`, no del sistema operativo.
+Ambas etiquetas `<img>` llevan el mismo `alt` («Logotipo La Jardinera»), `width="160" height="116"` y `h-[38px] w-auto`, sin
+`srcset` (Épica 11 · It. 02). Prohibido resolverlo con `<picture>` y `prefers-color-scheme`: el tema del sitio depende de la
+clase `.dark`, no del sistema operativo. Los íconos del navegador no dependen del tema (§13).
```

### Propuesta de edición — `DESIGN.md` (2 de 6)

**Sección:** §5 Notas de auditoría, punto 8

**Motivo:** Limitación conocida del favicon con el isotipo (Épica 11 · It. 02); candidato de deuda, sin resolver.

```diff
@@ -333,2 +333,4 @@
-8. **Favicon** de trazo negro poco legible en pestañas oscuras: se puede añadir un segundo `<link rel="icon"
-   media="(prefers-color-scheme: dark)">` (aquí la media query sí es correcta).
+8. **Favicon poco legible en pestañas oscuras (limitación conocida, Épica 11 · It. 02):** `favicon.ico` usa el recorte cerrado
+   del isotipo (D-07-I02); a 16 px las flores se distinguen, pero los tallos, de la tinta oscura del logotipo original, se ven
+   poco en una pestaña oscura. Candidato de deuda, sin resolver: se puede añadir un segundo `<link rel="icon"
+   media="(prefers-color-scheme: dark)">` con la variante blanca (aquí la media query sí es correcta).
```

### Propuesta de edición — `DESIGN.md` (3 de 6)

**Sección:** §11.1 Encabezado de sección

**Motivo:** `EncabezadoSeccion` y `Ramita` reemplazan al rombo `✦` (Épica 11 · It. 02); se adoptan en las It. 04 y 05.

````diff
@@ -502,9 +502,18 @@
-### 11.1 Encabezado de sección con rombo
+### 11.1 Encabezado de sección (`EncabezadoSeccion` y `Ramita`)
 
-```html
-<div class="flex items-center justify-center gap-2 mb-2" aria-hidden="true">
-    <span class="w-8 h-[1px] bg-primary/40"></span>
-    <span class="font-headline-sm text-headline-sm italic text-secondary">✦</span>
-    <span class="w-8 h-[1px] bg-primary/40"></span>
-</div>
-```
+Componente `src/components/secciones/EncabezadoSeccion.astro` (Épica 11 · It. 02): `Ramita` + título + párrafo de entrada,
+sin sobretítulo (§1.3). Propiedades: `alineacion` (`centro` | `izquierda`), `nivel` (`h1` | `h2`), `id` opcional y `class`
+para el margen exterior (por defecto `mb-space-8`). Ranuras: la por defecto es el título y `entrada` es el párrafo
+(opcional). Clases literales por variante. Los niveles de encabezado de la Épica 10 (DT-25) no cambian al adoptarlo.
+
+```astro
+<EncabezadoSeccion nivel="h2" alineacion="centro">
+    Nuestros Servicios
+    <Fragment slot="entrada">Cada diseño responde a una búsqueda formal…</Fragment>
+</EncabezadoSeccion>
+```
+
+`Ramita` (`src/components/marca/Ramita.astro`) es la marca de sección que reemplaza al rombo `✦`: SVG en línea de
+`viewBox="0 0 96 28"`, siempre `aria-hidden="true"`, por defecto `w-[116px] h-auto text-primary`. Trazo `currentColor`;
+hojas `fill-primary-container/45` y pétalos `fill-secondary-container/60 dark:fill-secondary-container/80`. Hasta que las
+It. 04 y 05 adopten el componente, el rombo `✦` sigue en las páginas.
````

### Propuesta de edición — `DESIGN.md` (4 de 6)

**Sección:** §13 Iconografía: íconos y componentes de marca

**Motivo:** Familia única de íconos de trazo Lucide (Épica 11 · It. 02) y componentes de marca.

```diff
@@ -631,3 +631,9 @@
-- **Íconos:** SVG en línea con `fill="currentColor"` (o `stroke="currentColor"`), dimensionados con `w-*`/`h-*`.
-  Decorativos con `aria-hidden="true"`; los botones solo-ícono llevan `aria-label`. Fuentes: Material Design Icons,
-  MDI (Pictogrammers), Lucide Lab y SVG Logos, con su comentario de licencia cuando corresponde.
+- **Íconos (Épica 11 · It. 02):** familia única de trazo **Lucide** (ISC), copiada exacta de `lucide-static` 1.88.0, con
+  `viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"`
+  y el comentario `<!-- Lucide (ISC) -->`; 3 íconos de Lucide Lab con el mismo grosor de 1,6. Estrellas de calificación
+  llenas (`star` con `fill="currentColor"`, dentro de `text-warning`). Solo los logotipos de marca (Instagram, WhatsApp,
+  Facebook) conservan su forma. Tamaño con `width`/`height` o `w-*`/`h-*`, nunca con `text-[Npx]`. Decorativos con
+  `aria-hidden="true"`; los botones solo-ícono llevan `aria-label`.
+- **Componentes de marca:** `src/components/marca/Ramita.astro` (§11.1) e `IlustracionTallos.astro` (adorno de línea de
+  `viewBox="0 0 200 300"` para bloques de marca, por defecto `text-neutral-50/25`, en posición absoluta; la base de los tallos
+  se corta 0,8 unidades a propósito y el contenedor lleva `overflow-hidden`, D-06-I02). Ambos con `aria-hidden="true"`.
```

### Propuesta de edición — `DESIGN.md` (5 de 6)

**Sección:** §13 Logotipo y favicon

**Motivo:** Isotipo del header e íconos del navegador rehechos con el isotipo (DT-43, D-09, D-07-I02).

```diff
@@ -641,2 +641,6 @@
-- **Logotipo y favicon:** header con `la-jardinera-{original,blanco}-88.webp` y `-132.webp` (`srcset`, `sizes="44px"`);
-  favicon `favicon.ico` (32 px), `logos/icono-192.png` y `logos/apple-touch-icon.png` (180 px, fondo `#F8F7F3`).
+- **Isotipo y favicon (Épica 11 · It. 02):** header con `la-jardinera-isotipo.webp` y `la-jardinera-isotipo-blanco.webp`
+  (160 × 116, ≤ 15 KiB, recorte `{ left: 106, top: 0, width: 3275, height: 2379 }` de los PNG originales; §2.8). Íconos del
+  navegador con los mismos nombres y rutas: `logos/icono-192.png` y `logos/apple-touch-icon.png` (180 px, fondo `#F8F7F3`) con
+  esa misma caja, y `favicon.ico` (32 px) con el recorte cerrado `{ left: 681, top: 0, width: 2379, height: 2379 }` (D-07-I02).
+  Se generan con `node scripts/optimizar-imagenes.mjs isotipo`, `iconos-navegador` y `favicon`. Los WebP del logotipo
+  completo (`-88`/`-132`) quedan sin uso.
```

### Propuesta de edición — `DESIGN.md` (6 de 6)

**Sección:** §15 Registro de cambios (al final; el archivo sigue terminando sin salto de línea)

**Motivo:** Entrada de la Épica 11 · It. 02.

```diff
@@ -694,1 +694,3 @@
   Se retira la regla `.accordion-grid`, sin uso (§12.2).
+- **Épica 11 · Iteración 02:** isotipo en el header (§2.8), favicon poco legible en pestaña oscura (§5.8), `EncabezadoSeccion`
+  y `Ramita` (§11.1), íconos de trazo Lucide, componentes de marca e íconos del navegador con el isotipo (§13).
```

---

## `_planificacion/README.md`

### Propuesta de edición — `_planificacion/README.md` (1 de 3)

**Sección:** §12, fila DT-35

**Motivo:** La It. 02 midió PageSpeed en la vista previa (CLS 0 en 6 de 6 móviles y 3 de 3 de escritorio), pero DT-35 sigue abierta: falta la red limitada y la certificación de la It. 07.

```diff
@@ -256,1 +256,1 @@
-| DT-35 | **Corregida en código, pendiente de confirmar con PageSpeed (Épica 11 · It. 02) y con red limitada** (07-12-2026, Épica 11 · It. 01, commit `35f0425`). CLS móvil intermitente del Inicio: 0,06253 en 1 de cada 3 a 6 corridas (It. 04 c3 y cierre de la It. 06 c3, `1298842a`), elemento `section#titular > div.relative`, causa medida «Web font loaded» de `noto-serif-italic-v33-latin.woff2` (`font-display: swap`). Queda bajo el umbral de D-01 (≤ 0,1) y bajo el 0,074 de D-04 de la Épica 10 · It. 03, por eso no se corrige en la Épica 10 (decisión del desarrollador, 02-12-2026). Corrección aplicada: respaldo métrico `Noto Serif Display Fallback` (`size-adjust` de 118 % en 400, 121,5 % en 500 y 111,9 % en la cursiva) entre Noto Serif Display y `serif`, y `preload` de la cursiva de Display solo en el Inicio. Verificación determinista [render]: con el respaldo ajustado el titular y la tarjeta del Inicio miden igual que en el estado final en 320, 360, 412, 768, 1024 y 1280 px y en 740×360; sin ajuste, el titular salta de 2 a 1 línea en 412 px (el viewport de PageSpeed móvil). **No se da por resuelta:** falta confirmarla con PageSpeed (Tarea 0 de la It. 02 y It. 07) y con la red limitada (lección 8 de la Épica 10). El peso de las fotos 2 a 4 del carrusel quedó resuelto (It. 02 y 05). | Media | Épica 11 · It. 02 (confirmación con PageSpeed) e It. 07 |
+| DT-35 | **Corregida en código, sigue abierta: falta la prueba con red limitada y la certificación de la It. 07** (07-12-2026, Épica 11 · It. 01, commit `35f0425`; PageSpeed de la It. 02 el 07-12-2026). CLS móvil intermitente del Inicio: 0,06253 en 1 de cada 3 a 6 corridas (It. 04 c3 y cierre de la It. 06 c3, `1298842a`), elemento `section#titular > div.relative`, causa medida «Web font loaded» de `noto-serif-italic-v33-latin.woff2` (`font-display: swap`). Queda bajo el umbral de D-01 (≤ 0,1) y bajo el 0,074 de D-04 de la Épica 10 · It. 03, por eso no se corrige en la Épica 10 (decisión del desarrollador, 02-12-2026). Corrección aplicada: respaldo métrico `Noto Serif Display Fallback` (`size-adjust` de 118 % en 400, 121,5 % en 500 y 111,9 % en la cursiva) entre Noto Serif Display y `serif`, y `preload` de la cursiva de Display solo en el Inicio. Verificación determinista [render]: con el respaldo ajustado el titular y la tarjeta del Inicio miden igual que en el estado final en 320, 360, 412, 768, 1024 y 1280 px y en 740×360; sin ajuste, el titular salta de 2 a 1 línea en 412 px (el viewport de PageSpeed móvil). PageSpeed en la vista previa de la It. 01 (Épica 11 · It. 02, Lighthouse 13.7.0): CLS 0 en 6 de 6 corridas móviles y 3 de 3 de escritorio, con 4 y 2 mediciones independientes (las demás, en caché) [medido]; seis corridas en 0 no prueban que el defecto desapareció. **No se da por resuelta:** falta la red limitada (lección 8 de la Épica 10) y la certificación de la It. 07. El peso de las fotos 2 a 4 del carrusel quedó resuelto (It. 02 y 05). | Media | Épica 11 · It. 07 (red limitada y certificación) |
```

### Propuesta de edición — `_planificacion/README.md` (2 de 3)

**Sección:** §12, fila DT-43

**Motivo:** DT-43 corregida en la Épica 11 · It. 02, con el peso de cada archivo por separado.

```diff
@@ -264,1 +264,1 @@
-| DT-43 | `public/logos/icono-192.png` pesa 38.723 B y Chromium lo descarga en cada página como ícono de la pestaña [render]; se puede recomprimir o reemplazar por una versión más liviana. Ahorro no medido. Hallazgo de la Épica 10 · Iteración 02. | Baja | Épica 11 · It. 02 (íconos del navegador con el isotipo, D-09) |
+| DT-43 | ✅ **Resuelta** (08-12-2026, Épica 11 · It. 02, D-09 y D-07-I02). Los íconos del navegador se rehicieron con el isotipo, con los mismos nombres y rutas y sin cambios en `BaseLayout.astro` [medido]: `icono-192.png` 38.723 → 28.893 B (−9.830 B, −25,4 %) y `apple-touch-icon.png` 26.759 → 20.290 B (−6.469 B, −24,2 %), ambos con la caja `{ left: 106, top: 0, width: 3275, height: 2379 }`. `favicon.ico` 2.678 → 2.823 B (+145 B, +5,4 %, no es ahorro): usa el recorte cerrado `{ left: 681, top: 0, width: 2379, height: 2379 }` para que se lea a 16 px. Limitación conocida: en una pestaña oscura los tallos del favicon se ven poco (tinta oscura del logotipo original; `DESIGN.md` §5, candidato de deuda). Respaldo del «antes» en `referencia/e11-it02-originales/`. Hallazgo de la Épica 10 · Iteración 02. | Baja | Resuelta (Épica 11 · It. 02) |
```

### Propuesta de edición — `_planificacion/README.md` (3 de 3)

**Sección:** Historial del documento (fila nueva tras la del 02-12-2026)

**Motivo:** Registro de los cambios de §12 de esta iteración.

```diff
@@ -286,1 +286,2 @@
 | 02-12-2026  | Épica 10 · It. 04 a 06 y cierre: DT-21 a DT-29, DT-31 a DT-33, DT-35, DT-36, DT-39, DT-40 y DT-42 resueltas o con decisión; DT-27 queda como brecha de Suscripción Floral móvil; se registran DT-45 a DT-50. |
+| 08-12-2026  | Épica 11 · It. 02: DT-43 resuelta (íconos del navegador con el isotipo); DT-35 sigue abierta tras el PageSpeed de la vista previa (falta la red limitada y la It. 07). |
```
