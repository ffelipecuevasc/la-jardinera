# Propuestas -/+ de cierre de la Épica 11 · Iteración 05b

**Fecha:** 09-12-2026 · **Agente:** Claude Code · **No se aplica nada:** las aplica el desarrollador.

**Bloques:** 9 (8 para `DESIGN.md` y 1 para `_planificacion/README.md`). Cada línea `-` y de contexto es idéntica a la del archivo en
el número de línea del encabezado `@@ -L,n +L,m @@` (leídas el 09-12-2026, tras el commit `18ef4ed`); los `+L` descuentan los bloques
anteriores del mismo archivo, así que se aplican en orden. Ambos archivos usan CRLF, sin BOM y sin salto de línea final; solo el bloque 8
de `DESIGN.md` toca la última línea y lo indica con `\ No newline at end of file`.

**Verificación del uso real de los tokens en `src/`** (clases y `theme()`; 09-12-2026) [código]:

| Token | Uso real | Fila actual de `DESIGN.md` |
|:--|:--|:--|
| `neutral-100` | Solo `hover:bg-neutral-100` del botón «Agendar Reunión» del banner (`index.astro:718`) | Desactualizada (§2.5: «párrafos de la franja») |
| `primary-container` | Solo `.bg-brillo` al 28 % (`input.css:396`), usada por el banner y la franja | Desactualizada (§2.4: «extremo del degradado de la franja») |
| `on-primary-fixed` | Solo el texto del botón «Agendar Reunión» (`index.astro:718`) | Desactualizada (§2.4: «titulares y botones de la franja en oscuro») |
| `on-primary-fixed-variant` | Sin uso | Desactualizada (§2.4: «párrafos de la franja en oscuro») |
| `primary-brand` | Botón del Hero (`index.astro:82`), fondo del banner (`:679`) y de la franja (`FranjaBeneficios.astro:13`), insignia «Más popular» (`suscripcion-floral.astro:271`) y `ring-offset` de los 2 botones del banner (`index.astro:718`, `:728`) | Desactualizada (§2.4: «Solo» 3 usos) |
| `secondary` / `secondary-container` | Además: capullo de la `Ramita` y números «02» / «04» de la Galería (claro / oscuro, It. 05b); ya no hay rombo `✦` | Desactualizadas |

Fuera de esta propuesta: la fila `primary-fixed` (§2.4, línea 137) aún menciona el «extremo del degradado en oscuro» del Patrón C, sin
uso desde la It. 05; queda para la revisión de la It. 07.

## `DESIGN.md`

### Propuesta de edición — `DESIGN.md` (1 de 8)

**Sección:** §2.4 Marca

**Motivo:** Las filas no reflejan el uso real tras las It. 04, 05 y 05b (tabla de arriba).

```diff
@@ -134,9 +134,9 @@
-| `primary-brand`            | `#316944` | Estático   | **Solo** botón "Explorar Servicios" del Hero, insignia "Más popular" sobre foto y fondo del banner del Inicio (§2.7). |
+| `primary-brand`            | `#316944` | Estático   | **Solo** botón "Explorar Servicios" del Hero, insignia "Más popular" sobre foto, fondo del banner del Inicio y de la franja de beneficios (§2.7) y `ring-offset` de los botones del banner. |
 | `on-primary`               | `#1F2421` | Estático   | Texto oscuro sobre verde claro (modo oscuro).                                  |
-| `primary-container`        | `#8CC79A` | Estático   | Extremo claro del degradado de la franja de beneficios (modo claro) y brillo `.bg-brillo` del banner del Inicio (al 28 %). |
+| `primary-container`        | `#8CC79A` | Estático   | Solo el brillo `.bg-brillo` (al 28 %) del banner del Inicio y de la franja de beneficios. |
 | `primary-fixed`            | `#B4F1C1` | Estático   | Extremo del degradado en oscuro, precios en oscuro, anillos de foco sobre foto. |
-| `on-primary-fixed`         | `#00210D` | Estático   | Titulares y botones de la franja de beneficios en oscuro (8,9:1 sobre `#8CC79A`) y texto del botón "Agendar Reunión" del banner del Inicio. |
-| `on-primary-fixed-variant` | `#17512E` | Estático   | Párrafos de la franja de beneficios en oscuro (4,8:1 sobre `#8CC79A`).                         |
-| `secondary`                | `#805256` | Estático   | Botón "Explorar las suscripciones", rombo ✦ decorativo.                        |
+| `on-primary-fixed`         | `#00210D` | Estático   | Solo el texto del botón "Agendar Reunión" del banner del Inicio (sobre `bg-neutral-50`). |
+| `on-primary-fixed-variant` | `#17512E` | Estático   | Sin uso en el DOM desde la Épica 11 · It. 05 (la franja de beneficios pasó al Patrón B). |
+| `secondary`                | `#805256` | Estático   | Botón "Explorar las suscripciones", capullo de la `Ramita` y números «02» y «04» de los capítulos de la Galería (modo claro). |
 | `on-secondary`             | `#FFFFFF` | Estático   | Texto sobre `secondary`.                                                       |
-| `secondary-container`      | `#FFC2C6` | Estático   | Acentos sobre bloques oscuros fijos (Hero, capítulo Novias MaGu).              |
+| `secondary-container`      | `#FFC2C6` | Estático   | Acentos sobre bloques oscuros fijos (Hero, capítulo Novias MaGu), capullo de la `Ramita` y números «02» y «04» de la Galería en oscuro (8,82:1). |
```

### Propuesta de edición — `DESIGN.md` (2 de 8)

**Sección:** §2.5 Texto, contornos y neutrales

**Motivo:** Desde la It. 04 ningún párrafo usa `neutral-100`; solo queda el `hover` del botón del banner.

```diff
@@ -152,1 +152,1 @@
-| `neutral-100`      | `#F1EEE8` | Párrafos de la franja de beneficios (modo claro).                         |
+| `neutral-100`      | `#F1EEE8` | Solo `hover:bg-neutral-100` del botón "Agendar Reunión" del banner del Inicio. |
```

### Propuesta de edición — `DESIGN.md` (3 de 8)

**Sección:** §4.3 Radios

**Motivo:** D2-I05b: los campos del formulario de Contacto pasan a `rounded-xl`.

```diff
@@ -312,2 +312,2 @@
-| `rounded-lg`    | 0,25 rem | Campos de formulario y botones de ícono del visor de la Galería. Los botones de texto son píldoras (`rounded-full`). |
-| `rounded-xl`    | 0,5 rem  | Paneles internos y elementos pequeños.                               |
+| `rounded-lg`    | 0,25 rem | Botones de ícono del visor de la Galería y aviso de servicio de Contacto. Los botones de texto son píldoras (`rounded-full`). |
+| `rounded-xl`    | 0,5 rem  | Paneles internos, elementos pequeños y campos del formulario de Contacto (Épica 11 · It. 05b). |
```

### Propuesta de edición — `DESIGN.md` (4 de 8)

**Sección:** §11.1 Encabezado de sección — ranura `antetitulo`

**Motivo:** D1-I05b: ranura opcional, fuera del `<h*>`, usada solo por el encabezado de página de la Galería.

```diff
@@ -553,3 +553,6 @@
 sin sobretítulo (§1.3; la It. 04 creó una ranura temporal `sobretitulo` y la retiró al aprobar la clienta D-01-I04).
+Excepción (Épica 11 · It. 05b): la ranura opcional `antetitulo` pinta un `<p>` entre la `Ramita` y el título, fuera del `<h*>` para
+no alterar su nombre accesible, con `font-label-md text-label-md uppercase tracking-[0.2em] text-primary mb-2`. Solo la usa el
+encabezado de página de la Galería (D-01-I05, §11.5); mide 6,27:1 como mínimo en ambos temas.
 Propiedades: `alineacion` (`centro` | `izquierda`), `nivel` (`h1` | `h2`), `id` opcional y `class` para el margen exterior
-(por defecto `mb-space-8`). Ranuras: la por defecto es el título y `entrada` es el párrafo (opcional). Clases literales por
+(por defecto `mb-space-8`). Ranuras: la por defecto es el título, `entrada` es el párrafo y `antetitulo` el sobretítulo (ambas opcionales). Clases literales por
```

### Propuesta de edición — `DESIGN.md` (5 de 8)

**Sección:** §11.1 — adopción de la `Ramita`

**Motivo:** Desde la It. 05b no queda ningún `✦`; los capítulos de la Galería no adoptan el componente (desviación aprobada).

```diff
@@ -569,2 +572,2 @@
-`fill-secondary dark:fill-secondary-container`. El Inicio, Servicios y Suscripción Floral ya usan el componente; en Galería,
-Contacto y la 404 el rombo `✦` sigue hasta la It. 05b. En la cita de Suscripción va en `text-primary` para que el capullo se distinga.
+`fill-secondary dark:fill-secondary-container`. El Inicio, Servicios, Suscripción Floral, Contacto y el encabezado de página de la Galería usan el componente; la 404 usa la `Ramita` sola y los capítulos de la
+Galería conservan su marcado (desviación aprobada, It. 05b). Sin rombo `✦` en el sitio desde la It. 05b. En la cita de Suscripción va en `text-primary` para que el capullo se distinga.
```

### Propuesta de edición — `DESIGN.md` (6 de 8)

**Sección:** §11.4 Formularios (Contacto)

**Motivo:** D2-I05b y D3-I05b: `rounded-xl`, anillo `ring-primary` de 2 px y botón de envío con tokens del proyecto.

```diff
@@ -616,4 +619,5 @@
-Etiqueta `font-label-md text-label-md uppercase tracking-wider`; campo `w-full rounded-lg bg-background
+Etiqueta `font-label-md text-label-md uppercase tracking-wider`; campo `w-full rounded-xl bg-background
 dark:bg-dark-background border border-outline dark:border-dark-neutral-100 px-space-2 py-3 font-body-md text-body-md
-focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30`. Campos obligatorios marcados con `*` en
-`text-primary` y `aria-hidden`. Estado del envío en `role="status" aria-live="polite"`.
+focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary`. Campos obligatorios marcados con `*` en
+`text-primary` y `aria-hidden`. Estado del envío en `role="status" aria-live="polite"`. Anillo (Épica 11 · It. 05b): mínimos 6,06:1 contra el
+campo y 6,27:1 contra la tarjeta en claro; 8,07:1 y 6,88:1 en oscuro. Envío: botón primario (§11.3), 6,06:1 / 8,07:1; bajo 1024 px, 2 líneas (68 px).
```

### Propuesta de edición — `DESIGN.md` (7 de 8)

**Sección:** §11.5 Galería

**Motivo:** Encabezado de página con `EncabezadoSeccion` y capítulos con su marcado conservado (It. 05b).

```diff
@@ -628,1 +632,4 @@
 página; la clienta no aprobó retirarlos. Es la única página del sitio con sobretítulos.
+**Épica 11 · It. 05b:** el encabezado de página usa `EncabezadoSeccion` (`h1`) con su sobretítulo en la ranura `antetitulo` (§11.1). Los 6
+capítulos conservan su marcado («0N —», filete, sobretítulo, `h2` en `headline-md/lg` y entrada a la derecha), con el número en
+`font-headline-md` (Display) y «02» / «04» en `text-secondary dark:text-secondary-container` (5,56:1 y 8,82:1).
```

### Propuesta de edición — `DESIGN.md` (8 de 8)

**Sección:** §15 Registro de cambios (última línea del archivo)

**Motivo:** Registro de la It. 05b.

```diff
@@ -822,1 +829,2 @@
-- **Épica 11 · Iteración 05:** franja de beneficios en Patrón B sin píldoras ni tallos y Patrón C sin uso (§2.7); modal de servicio sin la píldora «Servicio» y subtítulos de `.modal-prose` en Display (§8.1, §8.2); tarjetas de Servicios en `bg-surface` con relleno reducido de 1024 a 1107 px (§11.2); fin de las excepciones de altura de los botones (§11.3); la Galería conserva sus sobretítulos (§11.5); planes de Suscripción sin sobretítulos y hero con botón de pausa de 56 px y variantes móviles bajo 768 px en vertical (§11.6, DT-27, DT-49).
\ No newline at end of file
+- **Épica 11 · Iteración 05:** franja de beneficios en Patrón B sin píldoras ni tallos y Patrón C sin uso (§2.7); modal de servicio sin la píldora «Servicio» y subtítulos de `.modal-prose` en Display (§8.1, §8.2); tarjetas de Servicios en `bg-surface` con relleno reducido de 1024 a 1107 px (§11.2); fin de las excepciones de altura de los botones (§11.3); la Galería conserva sus sobretítulos (§11.5); planes de Suscripción sin sobretítulos y hero con botón de pausa de 56 px y variantes móviles bajo 768 px en vertical (§11.6, DT-27, DT-49).
+- **Épica 11 · Iteración 05b:** filas de marca y neutrales según su uso real (§2.4, §2.5); campos de Contacto en `rounded-xl` (§4.3) con anillo `ring-primary` AA y botón de envío con tokens del proyecto (§11.4); ranura `antetitulo` de `EncabezadoSeccion`, solo en la Galería, y `Ramita` en Contacto y la 404, sin `✦` en el sitio (§11.1); capítulos de la Galería con su marcado y números «02» / «04» AA en oscuro (§11.5).
\ No newline at end of file
```

## `_planificacion/README.md`

### Propuesta de edición — `_planificacion/README.md` (1 de 1)

**Sección:** §13 Historial de esta carpeta

**Motivo:** Registro de la It. 05b. §12 no cambia: no se abre ni se cierra ninguna deuda técnica (el SEO de la 404 queda explicado en la
bitácora, §4).

```diff
@@ -292,1 +292,2 @@
 | 09-12-2026  | Épica 11 · It. 05: DT-27 y DT-49 corregidas en código (verificación en la It. 07); se registra DT-53 (recorte del hero de Suscripción a 320×640); D-01-I05 resuelta parcialmente (la Galería conserva sus sobretítulos). |
+| 09-12-2026  | Épica 11 · It. 05b: Galería, Contacto y 404 con el sistema refinado; «Conversemos» retirado (D-01-I05); sin deudas nuevas ni resueltas en §12; referencia de SEO 58 para la ruta inexistente con estado 404 en las vistas previas. |
```
