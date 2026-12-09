# Propuestas -/+ de cierre de la Épica 11 · Iteración 06

**Fecha:** 09-12-2026 · **Agente:** Claude Code · **No se aplica nada:** las aplica el desarrollador.

**Bloques:** 10 (5 para `DESIGN.md`, 1 para `README.md`, 3 para `_planificacion/README.md` y 1 para `AGENTS.md`). Cada línea `-` y de
contexto se leyó del archivo en el número de línea del encabezado `@@ -L,n +L,m @@` (09-12-2026, tras el commit `ad0df66`); los `+L`
descuentan los bloques anteriores del mismo archivo, así que se aplican en orden. Los 4 archivos usan CRLF, sin BOM y sin salto de línea
final; solo el bloque 5 de `DESIGN.md` toca la última línea y lo indica con `\ No newline at end of file`.

## `DESIGN.md`

### Propuesta de edición — `DESIGN.md` (1 de 5)
**Sección:** §10 Footer
**Motivo:** La barra inferior pasó a rejilla de 3 columnas con el sello al centro (D-C, It. 06).
```diff
@@ -541,4 +541,5 @@
-Barra inferior (Épica 11 · It. 04) bajo la rejilla: `mt-space-6 pt-space-3 border-t border-outline-variant/30 flex flex-col md:flex-row
-md:items-center md:justify-between gap-space-1 font-body-xs text-body-xs text-on-surface-variant`. A la izquierda, "© 2026 La Jardinera
-Florería · Valdivia, Región de Los Ríos"; a la derecha, el crédito "© 2026 Desarrollado por Felipe Cuevas." con el enlace en `text-primary
-font-semibold`. La Iteración 06 le agrega el sello de origen.
+Barra inferior (Épica 11 · It. 04; sello en la It. 06) bajo la rejilla: `mt-space-6 pt-space-3 border-t border-outline-variant/30 flex
+flex-col items-center text-center gap-space-2 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-space-3 md:text-left font-body-xs text-body-xs
+text-on-surface-variant`. A la izquierda, "© 2026 La Jardinera Florería · Valdivia, Región de Los Ríos"; al centro, `SelloOrigen` decorativo
+(`w-24 md:w-28 h-auto text-primary`: 96 px bajo `md` y 112 px desde `md`, §11.8); a la derecha (`md:text-right`), el crédito "© 2026
+Desarrollado por Felipe Cuevas." con el enlace en `text-primary font-semibold`. Bajo `md`, apilado y centrado.
```

### Propuesta de edición — `DESIGN.md` (2 de 5)
**Sección:** §11.8 (nueva) Sello de origen
**Motivo:** Componente nuevo de la It. 06; el §11 no lo inventaría.
```diff
@@ -690,1 +691,7 @@
     3,09:1 contra fondos claros.
+
+### 11.8 Sello de origen (`SelloOrigen`)
+
+Componente `src/components/marca/SelloOrigen.astro` (Épica 11 · It. 06): sello «Hecho a mano en *Valdivia* · Los Ríos · Chile» (versión B,
+«Óvalo editorial»), `viewBox="0 0 200 152"`, en línea. Propiedades `class` (por defecto `w-28 h-auto text-primary`) y `decorativo` (`aria-hidden`).
+Usos: footer (96 / 112 px, decorativo, §10), «Zonas de envío» de Suscripción (128 px, `self-end`, `role="img"`) y 404 (140 px, decorativo). Mínimo 96 px. Trazo ≥ 5,61:1.
```

### Propuesta de edición — `DESIGN.md` (3 de 5)
**Sección:** §13 Iconografía e imágenes
**Motivo:** Convención `src/assets/marca/` para SVG de marca en línea y excepción del color fijo de los pétalos.
```diff
@@ -745,1 +752,4 @@
   solape entre 964 y 1020 px y con 80 px rozaban 10 px a 768 px.
+- **SVG de marca en línea (Épica 11 · It. 06):** los SVG de marca que deben heredar el color del tema viven en `src/assets/marca/` y se
+  importan como componente de Astro (en línea, sin petición). `sello-valdivia.svg` es copia exacta del maestro de la épica (SHA-256 `E93FC362…A857`).
+  Excepción de color: sus pétalos quedan fijos en `#FFC2C6` (`secondary-container`) al 65 % en ambos temas; trazos y letras en `currentColor`.
```

### Propuesta de edición — `DESIGN.md` (4 de 5)
**Sección:** §14 Accesibilidad
**Motivo:** Reglas de textos alternativos fijadas en la It. 06.
```diff
@@ -788,1 +798,5 @@
    Épica 11 · It. 04).
+9. **Textos alternativos (Épica 11 · It. 06):** describen solo lo que se ve; nombran especies solo si se reconocen sin duda (si no, color y
+   forma); ~120 caracteres como máximo; sin adjetivos de calidad. En la Galería, `aria-label` = «Ampliar » + `alt`; en los videos, solo lo
+   que muestra el póster. Como máximo 3 `alt` nombran Valdivia o su río (hero-04, `suscripcion-taller` y `nmg6`). Se aceptan nombres de
+   producto y marca: «Gift Card Floral», «Plan Premiere», «Plan Luxe», «Novias MaGu» y «papel kraft».
```

### Propuesta de edición — `DESIGN.md` (5 de 5)
**Sección:** §15 Registro de cambios
**Motivo:** Entrada de la It. 06.
```diff
@@ -830,1 +844,2 @@
-- **Épica 11 · Iteración 05b:** filas de marca y neutrales según su uso real (§2.4, §2.5); campos de Contacto en `rounded-xl` (§4.3) con anillo `ring-primary` AA y botón de envío con tokens del proyecto (§11.4); ranura `antetitulo` de `EncabezadoSeccion`, solo en la Galería, y `Ramita` en Contacto y la 404, sin `✦` en el sitio (§11.1); capítulos de la Galería con su marcado y números «02» / «04» AA en oscuro (§11.5).
\ No newline at end of file
+- **Épica 11 · Iteración 05b:** filas de marca y neutrales según su uso real (§2.4, §2.5); campos de Contacto en `rounded-xl` (§4.3) con anillo `ring-primary` AA y botón de envío con tokens del proyecto (§11.4); ranura `antetitulo` de `EncabezadoSeccion`, solo en la Galería, y `Ramita` en Contacto y la 404, sin `✦` en el sitio (§11.1); capítulos de la Galería con su marcado y números «02» / «04» AA en oscuro (§11.5).
+- **Épica 11 · Iteración 06:** barra inferior del footer en rejilla con el sello de origen (§10), componente `SelloOrigen` (§11.8), SVG de marca en línea desde `src/assets/marca/` con pétalos de color fijo (§13) y reglas de textos alternativos (§14.9).
\ No newline at end of file
```

## `README.md`

### Propuesta de edición — `README.md` (1 de 1)
**Sección:** §13 Desarrollo asistido por inteligencia artificial
**Motivo:** Los hooks bloquean intérpretes con código en línea; las conversiones de archivos (fin de línea, BOM) que lo requieran las
hace el desarrollador en el editor (It. 06, D-G).
```diff
@@ -223,1 +223,3 @@
    WhatsApp ni cuentas de Cloudflare o Google, y no lee secretos.
+5. Los hooks bloquean intérpretes con código en línea (`node -e`, `bash -c`, etc.). Si una tarea necesita convertir finales de línea o BOM y
+   la herramienta de edición no basta, el agente lo informa y el desarrollador lo hace en el editor.
```

## `_planificacion/README.md`

### Propuesta de edición — `_planificacion/README.md` (1 de 3)
**Sección:** §12, DT-42
**Motivo:** La traducción de la Épica 10 no describía las fotos; se completa en la It. 06.
```diff
@@ -263,1 +263,1 @@
-| DT-42 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). Los 5 `alt` en inglés (`galeria-1` a `galeria-4` del Inicio y `suscripcion-taller`) pasan a español de Chile; el de `suscripcion-taller`, «Manos cerrando un sobre de papel kraft con el sello de La Jardinera, junto a flores blancas.», lo aprobó el desarrollador el 02-12-2026 y se aplica en el commit de cierre. | Media | Resuelta (Épica 10 · It. 06) |
+| DT-42 | ✅ **Resuelta** (09-12-2026, Épica 11 · It. 06). La Épica 10 · It. 06 pasó a español los 5 `alt` en inglés (`galeria-1` a `galeria-4` del Inicio y `suscripcion-taller`), pero los de `galeria-1` a `galeria-4` no describían su foto (se tradujeron sin cotejarla). La It. 06 los reescribe según la foto real, junto con los 4 `alt` de las tarjetas de servicios del Inicio, que solo repetían el título; `suscripcion-taller` pasa al texto de la §1.3 aprobado por la clienta [código]. | Media | Resuelta (Épica 11 · It. 06) |
```

### Propuesta de edición — `_planificacion/README.md` (2 de 3)
**Sección:** §12, deudas nuevas
**Motivo:** DT-54, DT-55 y DT-56 (bitácora de la It. 06, §5).
```diff
@@ -274,1 +274,4 @@
 | DT-53 | Hero de Suscripción Floral a 320×640: la tarjeta (668 px) es más alta que el hero (`h-[80vh]` = 512 px) y el `overflow-hidden` recorta 25 px de texto abajo y la `Ramita` arriba (29 px); igual con la foto original, con la variante móvil y con el rombo ✦ anterior, así que es preexistente [medido, Épica 11 · It. 05]. En 360, 412, 740 y 768 px no recorta. Corrección candidata: `min-h-[80vh]` en el hero (cambia la estructura). El botón de pausa (56 px) se superpone al relleno de la tarjeta a 320, 360 y 740 px, sin tapar texto ni controles. | Media | Por decidir |
+| DT-54 | `alt` de la modal de Servicios: `modal.js:184` usa solo el nombre del servicio para la foto principal y `modal.js:206` pone «<servicio> — fotografía N» en su galería; no describen la foto. `servicios.astro:378` lleva `alt=""` en el marcado inicial de esa foto, que se llena al abrir la modal: se deja así a propósito (Épica 11 · It. 06). | Baja | Por decidir |
+| DT-55 | Contenido: la foto de Condolencias (`servicios/condolencias.webp`, `servicios.astro:328`) muestra una mesa con arreglo y faroles de madera, no una corona ni un homenaje; no calza con el servicio (Épica 11 · It. 06). | Baja | Por decidir con la clienta |
+| DT-56 | Textos alternativos con adjetivos de calidad o genéricos (opcional): `galeria.astro:99-100` («de autor»), `:123-124` («elegante»), `:306-307` («fino»), `:318-319` («romántico»), `:342-343` («contemporáneo», «exclusivo») y `suscripcion-floral.astro:349` («exuberante»); `aria-label` de video genéricos en `galeria.astro:87`, `:111`, `:135`, `:184`, `:233`, `:539` y `:551`, y `alt` de planes en `suscripcion-floral.astro:211` y `:269`. `index.astro:61` queda fuera (texto aprobado). | Baja | Épica 11 · It. 07 o posterior (opcional) |
```

### Propuesta de edición — `_planificacion/README.md` (3 de 3)
**Sección:** §13 Historial de esta carpeta
**Motivo:** Fila de la It. 06.
```diff
@@ -293,1 +296,2 @@
 | 09-12-2026  | Épica 11 · It. 05b: Galería, Contacto y 404 con el sistema refinado; «Conversemos» retirado (D-01-I05); sin deudas nuevas ni resueltas en §12; referencia de SEO 58 para la ruta inexistente con estado 404 en las vistas previas. |
+| 09-12-2026  | Épica 11 · It. 06: sello de origen de Valdivia y textos con voz del sur; DT-42 completada (los `alt` de la Galería del Inicio no describían su foto); se registran DT-54 a DT-56. |
```

## `AGENTS.md`

### Propuesta de edición — `AGENTS.md` (1 de 1)
**Sección:** §5, regla 9
**Motivo:** Convención de SVG de marca en línea y criterio de textos alternativos (opcional; el desarrollador decide si consta aquí).
```diff
@@ -149,3 +149,5 @@
 9. **Imágenes** en `.webp` bajo `public/images/` (servidas como `/images/...`), con `width`, `height` reales, `alt`
-   descriptivo y `loading="lazy"` bajo el pliegue; variantes de ancho con `srcset`/`sizes` generadas con
-   `scripts/optimizar-imagenes.mjs`. Contenedores con `aspect-*` para CLS = 0.
+   que describe solo lo que se ve (`DESIGN.md` §14.9) y `loading="lazy"` bajo el pliegue; variantes de ancho con
+   `srcset`/`sizes` generadas con `scripts/optimizar-imagenes.mjs`. Contenedores con `aspect-*` para CLS = 0. Los SVG de
+   marca que heredan el color del tema van en `src/assets/marca/` y se importan como componente de Astro, nunca en
+   `public/`.
```
