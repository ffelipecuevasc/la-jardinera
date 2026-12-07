# Propuestas -/+ de la Iteración 01 (Épica 11)

**Fecha:** 07-12-2026 · **Agente:** Claude Code · **Archivos protegidos:** `tailwind.config.js` y `DESIGN.md`

**Bloques:** 29 (10 de `tailwind.config.js` y 19 de `DESIGN.md`). Las especificaciones de `iteracion-01.md`, `iteracion-03.md` e `iteracion-05.md` las ajustó el desarrollador y no se proponen de nuevo.

**Cómo leerlo:** cada bloque lleva su encabezado `@@ -L,n +L,m @@` con el número de línea (del archivo del repositorio al 07-12-2026, antes de aplicar nada) donde empieza la zona anterior. Las líneas `-` son idénticas y consecutivas a las del repositorio; las líneas con un espacio al inicio son contexto que ya existe. Aplicar de abajo hacia arriba en cada archivo mantiene válidos los números de línea. Decisiones de origen: D-01-I01 a), D-02-I01 c), D-03-I01 B), D-04-I01 a) y D-05-I01 (bitácora de la It. 01, §3).

### Propuesta de edición — `tailwind.config.js` (1 de 29)

**Sección:** theme.extend.borderRadius

**Motivo:** `full` vuelve a los 9999 px de Tailwind (D-01-I01 a). `2xl` ya existe como 1 rem por defecto, así que no se agrega.

```diff
@@ -154,1 +154,1 @@
-                "DEFAULT": "0.125rem", "lg": "0.25rem", "xl": "0.5rem", "full": "0.75rem"
+                "DEFAULT": "0.125rem", "lg": "0.25rem", "xl": "0.5rem"
```

### Propuesta de edición — `tailwind.config.js` (2 de 29)

**Sección:** theme.extend.fontFamily (headline-lg y display-hero-mobile)

**Motivo:** Titulares grandes en Noto Serif Display con el respaldo métrico `Noto Serif Display Fallback` entre Display y `serif` (D-02-I01 c). Con `"Noto Serif"` como segundo nombre, el navegador lo descargaría mientras llega Display.

```diff
@@ -174,2 +174,2 @@
-                "headline-lg": ["Noto Serif", "serif"],
-                "display-hero-mobile": ["Noto Serif", "serif"],
+                "headline-lg": ["Noto Serif Display", "Noto Serif Display Fallback", "serif"],
+                "display-hero-mobile": ["Noto Serif Display", "Noto Serif Display Fallback", "serif"],
```

### Propuesta de edición — `tailwind.config.js` (3 de 29)

**Sección:** theme.extend.fontFamily (display-hero y headline-md)

**Motivo:** Mismo cambio de familia y respaldo métrico (D-02-I01 c).

```diff
@@ -180,2 +180,2 @@
-                "display-hero": ["Noto Serif", "serif"],
-                "headline-md": ["Noto Serif", "serif"],
+                "display-hero": ["Noto Serif Display", "Noto Serif Display Fallback", "serif"],
+                "headline-md": ["Noto Serif Display", "Noto Serif Display Fallback", "serif"],
```

### Propuesta de edición — `tailwind.config.js` (4 de 29)

**Sección:** theme.extend.fontFamily (headline-xl-mobile)

**Motivo:** Mismo cambio de familia y respaldo métrico (D-02-I01 c).

```diff
@@ -184,1 +184,1 @@
-                "headline-xl-mobile": ["Noto Serif", "serif"],
+                "headline-xl-mobile": ["Noto Serif Display", "Noto Serif Display Fallback", "serif"],
```

### Propuesta de edición — `tailwind.config.js` (5 de 29)

**Sección:** theme.extend.fontFamily (headline-xl)

**Motivo:** Mismo cambio de familia y respaldo métrico (D-02-I01 c). Es la última entrada del objeto: sin coma final.

```diff
@@ -186,1 +186,1 @@
-                "headline-xl": ["Noto Serif", "serif"]
+                "headline-xl": ["Noto Serif Display", "Noto Serif Display Fallback", "serif"]
```

### Propuesta de edición — `tailwind.config.js` (6 de 29)

**Sección:** theme.extend.fontSize (display-hero-mobile)

**Motivo:** Escala de la vista previa aprobada: 44 / 48 px, tracking -0.02em (valores iniciales; se afinan en render).

```diff
@@ -191,5 +191,5 @@
-                "display-hero-mobile": ["40px", {
-                    "lineHeight": "48px",
-                    "letterSpacing": "-0.01em",
-                    "fontWeight": "400"
-                }],
+                "display-hero-mobile": ["44px", {
+                    "lineHeight": "48px",
+                    "letterSpacing": "-0.02em",
+                    "fontWeight": "400"
+                }],
```

### Propuesta de edición — `tailwind.config.js` (7 de 29)

**Sección:** theme.extend.fontSize (display-hero)

**Motivo:** Escala de la vista previa aprobada: 70 / 72 px, tracking -0.025em y peso 500, el máximo cargado de Display (D-04-I01).

```diff
@@ -200,1 +200,1 @@
-                "display-hero": ["64px", {"lineHeight": "72px", "letterSpacing": "-0.02em", "fontWeight": "400"}],
+                "display-hero": ["70px", {"lineHeight": "72px", "letterSpacing": "-0.025em", "fontWeight": "500"}],
```

### Propuesta de edición — `tailwind.config.js` (8 de 29)

**Sección:** theme.extend.fontSize (headline-md)

**Motivo:** Escala de la vista previa aprobada: 27 / 31 px, tracking -0.01em. Afecta también al texto de marca del header y del footer (se remide DT-02).

```diff
@@ -201,1 +201,1 @@
-                "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "400"}],
+                "headline-md": ["27px", {"lineHeight": "31px", "letterSpacing": "-0.01em", "fontWeight": "400"}],
```

### Propuesta de edición — `tailwind.config.js` (9 de 29)

**Sección:** theme.extend.fontSize (headline-xl-mobile)

**Motivo:** Escala de la vista previa aprobada: 36 / 40 px, tracking -0.015em.

```diff
@@ -204,1 +204,1 @@
-                "headline-xl-mobile": ["32px", {"lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "400"}],
+                "headline-xl-mobile": ["36px", {"lineHeight": "40px", "letterSpacing": "-0.015em", "fontWeight": "400"}],
```

### Propuesta de edición — `tailwind.config.js` (10 de 29)

**Sección:** theme.extend.fontSize (headline-xl)

**Motivo:** Escala de la vista previa aprobada: 52 / 56 px, tracking -0.02em. Es la última entrada del objeto: sin coma final.

```diff
@@ -206,1 +206,1 @@
-                "headline-xl": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.015em", "fontWeight": "400"}]
+                "headline-xl": ["52px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "400"}]
```

### Propuesta de edición — `DESIGN.md` (11 de 29)

**Sección:** §1.1 Familias (tabla)

**Motivo:** Noto Serif Display entra con sus pesos cargados (400 y 500, cursiva 400); Noto Serif queda para texto serif menor; Montserrat sin 300, porque el cuerpo ya no usa `font-light`.

```diff
@@ -38,2 +38,3 @@
-| Display y titulares     | **Noto Serif** | 400, 600 · itálica 400, 600                           |
-| Cuerpo e interfaz       | **Montserrat** | 300, 400, 500, 600, 700 · itálica 400, 600, 700       |
+| Titulares grandes       | **Noto Serif Display** | 400, 500 · itálica 400                        |
+| Texto serif menor       | **Noto Serif** | 400, 600 · itálica 400, 600                           |
+| Cuerpo e interfaz       | **Montserrat** | 400, 500, 600, 700 · itálica 400, 600, 700            |
```

### Propuesta de edición — `DESIGN.md` (12 de 29)

**Sección:** §1.1 Restricción de pesos

**Motivo:** Documenta que Display llega hasta 500 y su cursiva es estática en 400 (`font-semibold` sintetizaría el trazo) y el respaldo métrico de DT-35.

```diff
@@ -43,2 +43,8 @@
-rango de peso del `@font-face` correspondiente en `src/css/input.css` (archivos variables de `public/fonts/`, Montserrat
-v31 y Noto Serif v33, licencia SIL OFL). La cursiva de Montserrat parte en 400: `font-light italic` usa la cara de 400.
+rango de peso del `@font-face` correspondiente en `src/css/input.css` (archivos variables de `public/fonts/`, Montserrat
+v31, Noto Serif v33 y Noto Serif Display v29, licencia SIL OFL). Noto Serif Display llega hasta 500 y su cursiva es
+estática en 400: `font-semibold` o `font-bold` sobre ella obligan a sintetizar el trazo. La cursiva de Montserrat parte
+en 400.
+
+**Respaldo métrico (DT-35):** `Noto Serif Display Fallback` (normal e itálica) usa una fuente local con `size-adjust` (y
+overrides de métrica si la medición lo exige) para que el titular conserve sus saltos de línea mientras llega Display.
+Va entre `Noto Serif Display` y `serif` en las familias `font-display-*` y `font-headline-*` de titulares grandes.
```

### Propuesta de edición — `DESIGN.md` (13 de 29)

**Sección:** §1.2 Escala (display y titulares xl)

**Motivo:** Nuevos tamaños, tracking y peso del token `display-hero`.

```diff
@@ -50,4 +50,4 @@
-| `display-hero`        | 64 / 72 px            | -0.02em    | 400  | `font-display-hero`   |
-| `display-hero-mobile` | 40 / 48 px            | -0.01em    | 400  | `font-display-hero-mobile` |
-| `headline-xl`         | 48 / 56 px            | -0.015em   | 400  | `font-headline-xl`    |
-| `headline-xl-mobile`  | 32 / 40 px            | -0.01em    | 400  | `font-headline-xl-mobile` |
+| `display-hero`        | 70 / 72 px            | -0.025em   | 500  | `font-display-hero`   |
+| `display-hero-mobile` | 44 / 48 px            | -0.02em    | 400  | `font-display-hero-mobile` |
+| `headline-xl`         | 52 / 56 px            | -0.02em    | 400  | `font-headline-xl`    |
+| `headline-xl-mobile`  | 36 / 40 px            | -0.015em   | 400  | `font-headline-xl-mobile` |
```

### Propuesta de edición — `DESIGN.md` (14 de 29)

**Sección:** §1.2 Escala (headline-md)

**Motivo:** Nuevo tamaño y tracking de `headline-md`.

```diff
@@ -55,1 +55,1 @@
-| `headline-md`         | 24 / 32 px            | —          | 400  | `font-headline-md`    |
+| `headline-md`         | 27 / 31 px            | -0.01em    | 400  | `font-headline-md`    |
```

### Propuesta de edición — `DESIGN.md` (15 de 29)

**Sección:** §1.3 Mapa de uso (H1 del hero)

**Motivo:** D-04-I01 a): `font-medium` con el patrón de DT-19 (`md:` y `lg:`), porque los tokens `md:text-headline-xl` y `lg:text-display-hero` fijan su propio peso.

```diff
@@ -72,1 +72,1 @@
-| H1 del Hero (Inicio)             | `font-display-hero text-headline-xl-mobile md:text-headline-xl md:leading-none lg:text-display-hero font-semibold md:font-semibold lg:font-semibold tracking-tight` + §7 |
+| H1 del Hero (Inicio)             | `font-display-hero text-headline-xl-mobile md:text-headline-xl md:leading-none lg:text-display-hero font-medium md:font-medium lg:font-medium tracking-tight` + §7 |
```

### Propuesta de edición — `DESIGN.md` (16 de 29)

**Sección:** §1.3 Mapa de uso (sobretítulo)

**Motivo:** Regla nueva de la épica: prohibido el sobretítulo sobre un encabezado.

```diff
@@ -76,1 +76,1 @@
-| Sobretítulo (kicker)             | `font-label-md text-label-md uppercase tracking-widest text-primary`                     |
+| Sobretítulo (kicker)             | **Prohibido sobre un encabezado** (Épica 11). Solo como etiqueta suelta: `font-label-md text-label-md uppercase tracking-widest text-primary` |
```

### Propuesta de edición — `DESIGN.md` (17 de 29)

**Sección:** §1.3 Mapa de uso (fila nueva)

**Motivo:** `text-wrap: balance` en títulos y `pretty` en párrafos (Tarea 3.3).

```diff
@@ -81,1 +81,2 @@
 | Texto secundario / metadatos     | `font-body-sm text-body-sm text-on-surface-variant`                                      |
+| Ajuste de texto                  | `h1, h2, h3` con `text-wrap: balance` y `p` con `text-wrap: pretty` (`@layer base` de `input.css`) |
```

### Propuesta de edición — `DESIGN.md` (18 de 29)

**Sección:** §2.2 Tokens reactivos (`surface`)

**Motivo:** Superficie cálida de tarjetas: `--color-surface` claro `252 251 248` y oscuro `37 43 39`.

```diff
@@ -104,1 +104,1 @@
-| `surface`                | Tarjetas, paneles, header, panel móvil      | `#F8FAF4` | `#212623` |
+| `surface`                | Tarjetas, paneles, header, panel móvil      | `#FCFBF8` | `#252B27` |
```

### Propuesta de edición — `DESIGN.md` (19 de 29)

**Sección:** §4.3 Radios (`xl` y `2xl`)

**Motivo:** Tarjetas e imágenes pasan a `rounded-2xl`; `xl` queda para paneles internos y elementos pequeños.

```diff
@@ -274,2 +274,2 @@
-| `rounded-xl`    | 0,5 rem  | Tarjetas, imágenes, paneles.                                         |
-| `rounded-2xl`   | 1 rem    | Valor por defecto de Tailwind (no redefinido): formulario de contacto, hoja del modal. |
+| `rounded-xl`    | 0,5 rem  | Paneles internos y elementos pequeños.                               |
+| `rounded-2xl`   | 1 rem    | Valor por defecto de Tailwind (no redefinido): tarjetas, imágenes, formulario de contacto, hoja del modal. |
```

### Propuesta de edición — `DESIGN.md` (20 de 29)

**Sección:** §4.3 Radios (`full`)

**Motivo:** Cierra la deuda de §5.1: `rounded-full` ya no está redefinido y deja de existir la fila `rounded-[999px]`.

```diff
@@ -277,2 +277,1 @@
-| `rounded-full`  | **0,75 rem** | **No es un círculo.** Está redefinido: produce esquinas de 12 px.  |
-| `rounded-[999px]` | píldora/círculo real | Única forma de lograr un círculo verdadero.               |
+| `rounded-full`  | 9999 px (Tailwind por defecto) | Píldoras y círculos reales: botones, íconos, chips. No está redefinido. |
```

### Propuesta de edición — `DESIGN.md` (21 de 29)

**Sección:** §5 Notas de auditoría, nota 1

**Motivo:** Deuda de diseño resuelta por la It. 01.

```diff
@@ -309,2 +309,2 @@
-1. **`rounded-full` redefinido a 0,75 rem.** Los botones "circulares" del header y footer son cuadrados redondeados.
-   Decisión pendiente: mantenerlo como rasgo de la marca o migrar a `rounded-[999px]`.
+1. **`rounded-full` redefinido a 0,75 rem (resuelto en la Épica 11 · Iteración 01).** `rounded-full` vuelve al valor por
+   defecto de Tailwind: los botones circulares y las píldoras son formas reales.
```

### Propuesta de edición — `DESIGN.md` (22 de 29)

**Sección:** §7.1 Descripción (marcado del H1)

**Motivo:** Mismo cambio de peso que §1.3 (D-04-I01).

```diff
@@ -357,1 +357,1 @@
-<h1 class="font-display-hero text-headline-xl-mobile md:text-headline-xl md:leading-none lg:text-display-hero text-neutral-50 font-semibold md:font-semibold lg:font-semibold max-w-4xl tracking-tight">
+<h1 class="font-display-hero text-headline-xl-mobile md:text-headline-xl md:leading-none lg:text-display-hero text-neutral-50 font-medium md:font-medium lg:font-medium max-w-4xl tracking-tight">
```

### Propuesta de edición — `DESIGN.md` (23 de 29)

**Sección:** §7.3 Jerarquía tipográfica

**Motivo:** «Florería» pasa de 600 a 500 (D-04-I01).

```diff
@@ -381,1 +381,1 @@
-| "Florería"        | 600  | Redonda | `neutral-50`          |
+| "Florería"        | 500  | Redonda | `neutral-50`          |
```

### Propuesta de edición — `DESIGN.md` (24 de 29)

**Sección:** §7.4 Reglas técnicas (regla 1)

**Motivo:** El efecto escala con el titular: 36 px bajo `md`, 52 px desde `md` y 70 px desde `lg`.

```diff
@@ -388,1 +388,1 @@
-1. Tamaños de destellos y desplazamientos en `em`: el efecto escala con el titular (32 px bajo `md`, 48 px desde `md`, 64 px desde `lg`).
+1. Tamaños de destellos y desplazamientos en `em`: el efecto escala con el titular (36 px bajo `md`, 52 px desde `md`, 70 px desde `lg`).
```

### Propuesta de edición — `DESIGN.md` (25 de 29)

**Sección:** §10 Footer (contacto)

**Motivo:** Tarea 4.2: los botones sociales miden 44 px en móvil (`w-11 h-11`) y conservan 32 px desde `lg`.

```diff
@@ -485,1 +485,1 @@
-3. Contacto (`tel:`, `mailto:`, Google Maps) con íconos `text-primary` y botones sociales `w-8 h-8 bg-surface-container`,
+3. Contacto (`tel:`, `mailto:`, Google Maps) con íconos `text-primary` y botones sociales `w-11 h-11 lg:w-8 lg:h-8 bg-surface-container`,
```

### Propuesta de edición — `DESIGN.md` (26 de 29)

**Sección:** §11.3 Botones (primario)

**Motivo:** Píldora de 48 px de alto mínimo (`rounded-full min-h-12`).

```diff
@@ -516,1 +516,1 @@
-| Primario             | `bg-primary hover:bg-primary/90 text-neutral-50 dark:text-on-primary rounded-lg px-space-4 py-3.5 font-label-lg text-label-lg uppercase tracking-wider shadow-md` |
+| Primario             | `bg-primary hover:bg-primary/90 text-neutral-50 dark:text-on-primary rounded-full min-h-12 px-space-4 py-3.5 font-label-lg text-label-lg uppercase tracking-wider shadow-md` |
```

### Propuesta de edición — `DESIGN.md` (27 de 29)

**Sección:** §11.3 Botones (forma)

**Motivo:** Regla de forma común a todas las variantes y excepciones transitorias de la Épica 11 (D-05-I01).

```diff
@@ -522,1 +522,5 @@
 | Ícono (header)       | `w-11 h-11 lg:w-9 lg:h-9 rounded-full bg-surface-container text-on-surface-variant hover:text-primary hover:bg-surface-container-high` |
+
+**Forma:** todas las variantes son píldoras (`rounded-full`) de 48 px de alto mínimo (`min-h-12`). Excepciones
+transitorias de la Épica 11: los 2 botones del hero conservan 44 px hasta la It. 03, y los 8 botones «Ver más» de las
+tarjetas de Servicios (32 px) y los 3 CTAs de planes de Suscripción Floral (40 px) hasta la It. 05.
```

### Propuesta de edición — `DESIGN.md` (28 de 29)

**Sección:** §11.6 Tarjetas de planes

**Motivo:** Precios en `font-medium` (D-04-I01).

```diff
@@ -546,1 +546,1 @@
-sobre la foto. Precios `text-primary dark:text-primary-fixed font-semibold`.
+sobre la foto. Precios `text-primary dark:text-primary-fixed font-medium`.
```

### Propuesta de edición — `DESIGN.md` (29 de 29)

**Sección:** §12 (subsección 12.5 nueva)

**Motivo:** Superficies del navegador tematizadas (Tarea 3.4).

```diff
@@ -608,1 +608,7 @@
 reducido parten en pausa y solo muestran el póster.
+
+### 12.5 Superficies del navegador
+
+En `@layer base` de `input.css`, con tokens: `::selection` con `secondary-container` al 70 % y texto `on-surface` (en
+`.dark`, `secondary` al 85 % con texto `neutral-50`); `caret-color` y `accent-color` en `primary`; `scrollbar-color` del
+documento con `primary` al 35 %. Son colores estáticos del navegador: no animan.
```
