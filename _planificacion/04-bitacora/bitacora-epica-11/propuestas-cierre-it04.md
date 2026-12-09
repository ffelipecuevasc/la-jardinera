# Propuestas -/+ de cierre de la Épica 11 · Iteración 04

**Fecha:** 09-12-2026 · **Agente:** Claude Code · **No se aplica nada:** las aplica el desarrollador.

**Bloques:** 13 (11 para `DESIGN.md` y 2 para `_planificacion/README.md`); el de §14 es OPCIONAL. Cada línea `-` y cada línea de contexto (con un espacio al inicio) es idéntica a la del archivo en el número de línea del encabezado `@@ -L,n +L,m @@`; los `+L` ya descuentan los bloques anteriores del mismo archivo, así que se aplican en orden (o todos a la vez con `patch`). Ambos archivos usan CRLF y terminan **sin salto de línea**: el último bloque de `DESIGN.md` lleva la marca `\ No newline at end of file`.

## `DESIGN.md`

### Propuesta de edición — `DESIGN.md` (1 de 11)

**Sección:** §2.4: tokens de marca

**Motivo:** El banner del Inicio pasa a `primary-brand` con `.bg-brillo` (Patrón B); el degradado, `on-primary-fixed` y los párrafos del Patrón C quedan solo en la franja de beneficios.

```diff
@@ -131,12 +131,12 @@
 | Token                      | Valor     | Naturaleza | Uso                                                                            |
 |:---------------------------|:----------|:-----------|:-------------------------------------------------------------------------------|
 | `primary`                  | reactivo  | Reactivo   | Acentos, enlace activo, rellenos de botones primarios con su pareja `dark:`.   |
-| `primary-brand`            | `#316944` | Estático   | **Solo** botón "Explorar Servicios" del Hero e insignia "Más popular" sobre foto. |
+| `primary-brand`            | `#316944` | Estático   | **Solo** botón "Explorar Servicios" del Hero, insignia "Más popular" sobre foto y fondo del banner del Inicio (§2.7). |
 | `on-primary`               | `#1F2421` | Estático   | Texto oscuro sobre verde claro (modo oscuro).                                  |
-| `primary-container`        | `#8CC79A` | Estático   | Extremo claro del degradado del banner (modo claro).                           |
+| `primary-container`        | `#8CC79A` | Estático   | Extremo claro del degradado de la franja de beneficios (modo claro) y brillo `.bg-brillo` del banner del Inicio (al 28 %). |
 | `primary-fixed`            | `#B4F1C1` | Estático   | Extremo del degradado en oscuro, precios en oscuro, anillos de foco sobre foto. |
-| `on-primary-fixed`         | `#00210D` | Estático   | Titulares y botones del banner en oscuro (8,9:1 sobre `#8CC79A`).              |
-| `on-primary-fixed-variant` | `#17512E` | Estático   | Párrafos del banner en oscuro (4,8:1 sobre `#8CC79A`).                         |
+| `on-primary-fixed`         | `#00210D` | Estático   | Titulares y botones de la franja de beneficios en oscuro (8,9:1 sobre `#8CC79A`) y texto del botón "Agendar Reunión" del banner del Inicio. |
+| `on-primary-fixed-variant` | `#17512E` | Estático   | Párrafos de la franja de beneficios en oscuro (4,8:1 sobre `#8CC79A`).                         |
 | `secondary`                | `#805256` | Estático   | Botón "Explorar las suscripciones", rombo ✦ decorativo.                        |
 | `on-secondary`             | `#FFFFFF` | Estático   | Texto sobre `secondary`.                                                       |
 | `secondary-container`      | `#FFC2C6` | Estático   | Acentos sobre bloques oscuros fijos (Hero, capítulo Novias MaGu).              |
```

### Propuesta de edición — `DESIGN.md` (2 de 11)

**Sección:** §2.5: neutral-100

**Motivo:** Los párrafos del banner pasan a `neutral-50`; `neutral-100` queda solo en el Patrón C de la franja de beneficios.

```diff
@@ -149,7 +149,7 @@
 | `outline`          | `#717971` | Borde de campos de formulario (modo claro).                          |
 | `outline-variant`  | `#C0C9BF` | Siempre con opacidad (`/20`, `/30`, `/40`, `/60`) para bordes y separadores. |
 | `neutral-50`       | `#F8F7F3` | Texto crema sobre bloques oscuros o verdes fijos.                    |
-| `neutral-100`      | `#F1EEE8` | Párrafos sobre el banner verde (modo claro).                         |
+| `neutral-100`      | `#F1EEE8` | Párrafos de la franja de beneficios (modo claro).                         |
 | `neutral-300`      | `#D9DDD8` | Reservado.                                                           |
 | `neutral-500`      | `#676A70` | Reservado.                                                           |
 | `neutral-900`      | `#35363A` | Capa tenue del menú móvil (`bg-neutral-900/40`) y color base de las sombras. |
```

### Propuesta de edición — `DESIGN.md` (3 de 11)

**Sección:** §2.7: banner en Patrón B

**Motivo:** Describe el banner del Inicio en Patrón B (`.bg-brillo`, párrafo `neutral-50`) con sus mínimos medidos y limita el Patrón C a la franja de beneficios.

```diff
@@ -166,9 +166,15 @@
   `text-on-surface-variant` o `text-primary`.
 - **Patrón B — relleno estático autosuficiente + su `on-*`.** Botones y chips que no dependen del tema:
   `bg-secondary text-on-secondary`, `bg-primary-brand text-neutral-50`, y todo bloque de contraste fijo (§3).
+  **Banner del Inicio (Épica 11 · It. 04):** `bg-primary-brand text-neutral-50` con el brillo `.bg-brillo` (degradado radial de
+  `primary-container` al 28 %, arriba a la derecha, definido en `input.css`) y la textura `.bg-noise`; igual en ambos temas, sin
+  variantes `dark:`. Titular `text-neutral-50` con "especial" en itálica `text-secondary-container`; párrafo y nota de reserva
+  `text-neutral-50` (con `neutral-100` el párrafo medía 4,36:1 a 740×360); botón primario `bg-neutral-50 text-on-primary-fixed`
+  y botón de contorno `border-neutral-50/70 text-neutral-50`. Mínimos medidos: titular 4,66:1, párrafo 4,71:1, nota y botón de
+  contorno 5,37:1, botón primario 16,01:1 y borde del contorno 3,51:1 (el párrafo en oscuro a 740×360 solo está calculado).
 - **Patrón C — bloque de marca reactivo.** Fondo `from-primary to-primary-container dark:to-primary-fixed` con primer
-  plano invertido por variante `dark:`. Se usa en el banner "¿Planeando un evento especial?" (Inicio) y en la franja de
-  beneficios de Servicios, Suscripción y Galería.
+  plano invertido por variante `dark:`. Se usa en la franja de beneficios de Servicios, Suscripción y Galería; el banner
+  del Inicio dejó este patrón en la Épica 11 · It. 04 y la It. 05 hará lo mismo con la franja.
 
 | Elemento del Patrón C | Modo claro                                           | Modo oscuro                                                                   |
 |:----------------------|:-----------------------------------------------------|:------------------------------------------------------------------------------|
```

### Propuesta de edición — `DESIGN.md` (4 de 11)

**Sección:** §6: tarjeta de reseña

**Motivo:** Tarjeta de reseña de la It. 04 (comillas, avatar alterno, "· Google", sin logotipo), radio `rounded-2xl` que ya tenía el código y botones de 44 px.

```diff
@@ -373,11 +379,16 @@
 
 - Pista `#testimonials-track`: `flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-space-4 hide-scrollbar
   carousel-fade`. Tarjetas generadas por `carousel.js` desde `src/js/data/reviews.js`.
-- Tarjeta: `bg-surface p-space-4 rounded-xl shadow-sm border border-outline-variant/20 flex-none min-w-[300px]
-  w-[85vw] md:w-[380px] snap-center`, texto de reseña en `font-headline-sm text-body-md italic line-clamp-6`.
+- Tarjeta: `bg-surface p-space-4 rounded-2xl shadow-sm border border-outline-variant/20 flex-none min-w-[300px]
+  w-[85vw] md:w-[380px] snap-center`. Contenido (Épica 11 · It. 04): comillas "“" decorativas (`aria-hidden`) en
+  `text-secondary dark:text-secondary-container`; estrellas con `role="img"` y su etiqueta; texto en `font-headline-sm
+  text-body-md italic line-clamp-6`; pie con avatar de la inicial (`w-9 h-9`, alterna `bg-primary/10 text-primary` y
+  `bg-secondary/10 text-secondary dark:text-secondary-container`), nombre en `<h3>` y fecha seguida de "· Google". Sin el
+  logotipo de Google en cada tarjeta: queda en la insignia de la sección.
 - `.carousel-fade` enmascara los bordes con `mask-image`; los estados `is-at-start`, `is-at-end` e `is-static` los
   controla el módulo. Funciona igual en ambos temas porque recorta opacidad, no pinta color.
 - Indicador de progreso decorativo (`aria-hidden`) y contador `aria-live="polite"` que solo se reescribe si cambia.
+- Botones anterior y siguiente: círculos `w-11 h-11 shrink-0` (44 px, DT-50).
 
 ---
 
```

### Propuesta de edición — `DESIGN.md` (5 de 11)

**Sección:** §10: footer

**Motivo:** Marca con "Jardinera" en itálica, botones sociales de 44 px en todos los anchos y barra inferior nueva con el crédito (sale de la columna 1).

```diff
@@ -513,16 +524,21 @@
 externo**: el espacio sobre el footer lo decide cada página. Rejilla `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4
 gap-space-6`:
 
-1. Marca (`font-headline-md italic`), frase de filosofía y crédito de desarrollo.
+1. Marca ("La *Jardinera*": `font-headline-md` con "Jardinera" en `<em class="italic">`) y frase de filosofía.
 2. Navegación (`<nav data-active-classes="text-primary font-semibold">`) con los 5 enlaces. Enlace inactivo:
    `font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors`. Enlace activo
    (`aria-current="page"`; la 404 no tiene ninguno): `font-body-sm text-body-sm transition-colors text-primary
    font-semibold`.
-3. Contacto (`tel:`, `mailto:`, Google Maps) con íconos `text-primary` y botones sociales `w-11 h-11 lg:w-8 lg:h-8 bg-surface-container`,
+3. Contacto (`tel:`, `mailto:`, Google Maps) con íconos `text-primary` y botones sociales `w-11 h-11 bg-surface-container`,
    siempre visibles (sin `hidden lg:flex`). El segundo `<path>` del ícono de Facebook lleva
    `class="fill-surface-container"` y nunca un color fijo: el relleno debe coincidir con el fondo del botón en ambos
    temas (en oscuro, 6,64:1 frente al círculo).
 4. Medios de pago: Crédito/Débito, Transferencia, Efectivo.
+
+Barra inferior (Épica 11 · It. 04) bajo la rejilla: `mt-space-6 pt-space-3 border-t border-outline-variant/30 flex flex-col md:flex-row
+md:items-center md:justify-between gap-space-1 font-body-xs text-body-xs text-on-surface-variant`. A la izquierda, "© 2026 La Jardinera
+Florería · Valdivia, Región de Los Ríos"; a la derecha, el crédito "© 2026 Desarrollado por Felipe Cuevas." con el enlace en `text-primary
+font-semibold`. La Iteración 06 le agrega el sello de origen.
 
 ---
 
```

### Propuesta de edición — `DESIGN.md` (6 de 11)

**Sección:** §11.1: EncabezadoSeccion

**Motivo:** `EncabezadoSeccion` queda sin sobretítulo y sin ranura para él (D-01-I04 aprobada; la ranura temporal se creó y se retiró en la It. 04).

```diff
@@ -530,10 +546,11 @@
 
 ### 11.1 Encabezado de sección (`EncabezadoSeccion` y `Ramita`)
 
 Componente `src/components/secciones/EncabezadoSeccion.astro` (Épica 11 · It. 02): `Ramita` + título + párrafo de entrada,
-sin sobretítulo (§1.3). Propiedades: `alineacion` (`centro` | `izquierda`), `nivel` (`h1` | `h2`), `id` opcional y `class`
-para el margen exterior (por defecto `mb-space-8`). Ranuras: la por defecto es el título y `entrada` es el párrafo
-(opcional). Clases literales por variante. Los niveles de encabezado de la Épica 10 (DT-25) no cambian al adoptarlo.
+sin sobretítulo (§1.3; la It. 04 creó una ranura temporal `sobretitulo` y la retiró al aprobar la clienta D-01-I04).
+Propiedades: `alineacion` (`centro` | `izquierda`), `nivel` (`h1` | `h2`), `id` opcional y `class` para el margen exterior
+(por defecto `mb-space-8`). Ranuras: la por defecto es el título y `entrada` es el párrafo (opcional). Clases literales por
+variante. Los niveles de encabezado de la Épica 10 (DT-25) no cambian al adoptarlo.
 
 ```astro
 <EncabezadoSeccion nivel="h2" alineacion="centro">
```

### Propuesta de edición — `DESIGN.md` (7 de 11)

**Sección:** §11.1: Ramita

**Motivo:** Nueva Ramita (fleurón de 164 × 24, `w-[176px]`, capullo en `fill-secondary dark:fill-secondary-container`) y estado de adopción tras la It. 04.

```diff
@@ -542,10 +559,13 @@
 </EncabezadoSeccion>
 ```
 
-`Ramita` (`src/components/marca/Ramita.astro`) es la marca de sección que reemplaza al rombo `✦`: SVG en línea de
-`viewBox="0 0 96 28"`, siempre `aria-hidden="true"`, por defecto `w-[116px] h-auto text-primary`. Trazo `currentColor`;
-hojas `fill-primary-container/45` y pétalos `fill-secondary-container/60 dark:fill-secondary-container/80`. Hasta que las
-It. 04 y 05 adopten el componente, el rombo `✦` sigue en las páginas.
+`Ramita` (`src/components/marca/Ramita.astro`) es la marca de sección que reemplaza al rombo `✦`: un fleurón en SVG de
+`viewBox="0 0 164 24"`, siempre `aria-hidden="true"`, por defecto `w-[176px] h-auto text-primary` (Épica 11 · It. 04; la
+versión de la It. 02 era de 96 × 28 y 116 px). Dos filetes que se afinan hacia los extremos, dos pares de hojas en
+`currentColor` (las de atrás con opacidad `.42`, los filetes con `.6`) y un capullo central en
+`fill-secondary dark:fill-secondary-container`. El Inicio ya usa el componente; en Servicios, Suscripción Floral, Galería,
+Contacto y la 404 el rombo `✦` sigue hasta la It. 05. En la cita de Suscripción va en `text-primary` para que el capullo se distinga.
+Medida en el Inicio: 4 por página, 176 px de ancho, 8 px de holgura hasta el título y 0 solapes (7 viewports + 390 px, ambos temas).
 
 ### 11.2 Tarjeta estándar
 
```

### Propuesta de edición — `DESIGN.md` (8 de 11)

**Sección:** §11.2: tarjeta editorial

**Motivo:** Documenta la variante editorial sin caja de la tarjeta de Servicios del Inicio y su carrusel bajo 768 px.

```diff
@@ -552,7 +572,15 @@
 `group flex flex-col bg-surface rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300
 hover:-translate-y-1 border border-outline-variant/30`. Imagen en contenedor `relative w-full aspect-[4/5]
 overflow-hidden bg-surface-container` con `w-full h-full object-cover group-hover:scale-105 transition-transform
 duration-700 ease-out`. Variantes de fondo en Servicios: `bg-primary/10` y `bg-secondary/10`.
+
+**Variante editorial (Servicios del Inicio, Épica 11 · It. 04):** sin caja, borde ni sombra. Enlace `group flex flex-col` con anillo
+de foco (`focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background`);
+imagen `aspect-[4/5] rounded-2xl` con la categoría en una píldora (`absolute left-space-2 bottom-space-2 bg-surface/90
+font-label-sm uppercase`, con ícono de trazo de `w-4 h-4`); título `<h3>` en `headline-md`; descripción en `body-md`; pie con
+`border-t border-outline-variant/30`, etiqueta en `text-primary` y flecha que se desplaza (`group-hover:translate-x-1`). Bajo
+768 px las 4 tarjetas forman un carrusel horizontal (`snap-x snap-mandatory hide-scrollbar`, `w-[78%]`); desde 768 px, rejilla
+de 2 columnas y, desde 1024 px, de 4.
 
 ### 11.3 Botones
 
```

### Propuesta de edición — `DESIGN.md` (9 de 11)

**Sección:** §13: componentes de marca

**Motivo:** Tallos del banner del Inicio solo desde `lg` y de 72 px (antes desde `md`, de 80 px; la holgura medida lo justifica) y nueva forma de la Ramita.

```diff
@@ -691,9 +719,11 @@
   llenas (`star` con `fill="currentColor"`, dentro de `text-warning`). Solo los logotipos de marca (Instagram, WhatsApp,
   Facebook) conservan su forma. Tamaño con `width`/`height` o `w-*`/`h-*`, nunca con `text-[Npx]`. Decorativos con
   `aria-hidden="true"`; los botones solo-ícono llevan `aria-label`.
-- **Componentes de marca:** `src/components/marca/Ramita.astro` (§11.1) e `IlustracionTallos.astro` (adorno de línea de
+- **Componentes de marca:** `src/components/marca/Ramita.astro` (§11.1, fleurón de 164 × 24) e `IlustracionTallos.astro` (adorno de línea de
   `viewBox="0 0 200 300"` para bloques de marca, por defecto `text-neutral-50/25`, en posición absoluta; la base de los tallos
-  se corta 0,8 unidades a propósito y el contenedor lleva `overflow-hidden`, D-06-I02). Ambos con `aria-hidden="true"`.
+  se corta 0,8 unidades a propósito y el contenedor lleva `overflow-hidden`, D-06-I02). Ambos con `aria-hidden="true"`. En el banner del
+  Inicio los tallos se muestran solo desde `lg` (`hidden lg:block`, `w-[72px]`, holgura de 8 a 21 px respecto del texto); con 64 px había
+  solape entre 964 y 1020 px y con 80 px rozaban 10 px a 768 px.
 - **Imágenes:** `.webp` en `public/images/<sección>/`, videos `.mp4` en `public/images/galeria/` (540 px de ancho, H.264
   y póster WebP en `public/images/galeria/posters/`, del mismo tamaño que el video). Siempre con `width`,
   `height` (los del archivo de `src`) y `alt`. `fetchpriority="high"` para la imagen principal sobre el pliegue;
```

### Propuesta de edición — `DESIGN.md` (10 de 11)

**Sección:** §14: regla 8 nueva (OPCIONAL)

**Motivo:** OPCIONAL: deja escrita la causa medida de DT-50 como regla (`shrink-0` en controles solo de ícono dentro de `flex`). Si no se quiere ampliar §14, omitir este bloque y quitar la mención "§14.8" de la entrada de §15 (bloque 11).

```diff
@@ -733,7 +763,10 @@
    avanza solo cada 7 s y anunciar cada cambio sería ruido; el usuario puede pausarlo (ADR-004, WCAG 2.2.2).
 7. **Texto sobre fotografía:** se mide en render real, línea por línea (no el rectángulo completo del bloque), con el
    percentil 95 más claro del fondo y en los 7 viewports de `_planificacion/README.md` §7. Medir el bloque entero mezcla
    líneas de colores distintos y da resultados engañosos.
+8. **Controles solo de ícono dentro de un `flex`:** llevan `shrink-0` además de su tamaño (`w-12 h-12` o `w-11 h-11`); sin él el
+   contenedor los encoge por debajo de 44 px (DT-50: 30 a 40 px a 1280 px en las flechas de la Galería; 48 × 48 px desde la
+   Épica 11 · It. 04).
 
 ---
 
```

### Propuesta de edición — `DESIGN.md` (11 de 11)

**Sección:** §15: registro de cambios

**Motivo:** Entrada de la Épica 11 · It. 04 al final del registro (última línea del archivo, que no termina en salto de línea).

```diff
@@ -769,4 +802,8 @@
 - **Épica 11 · Iteración 03:** tarjeta de vidrio con `rounded-glass` y `shadow-glass` (§4.3, §4.4), tokens `max-w-hero-glass`,
   `max-w-hero-copy` y `w-segment` (§4.1, §4.2), botones del Hero de 48 px con `text-balance` y contorno `/70` (§11.3), control del
   carrusel con contador, segmentos y anillo de foco AA (§11.7, §12.2, DT-49), 808 mediciones de contraste del Hero con la excepción
-  de los segmentos inactivos (§2.10) y excepción de `aria-live="off"` en el contador (§14.6).
\ No newline at end of file
+  de los segmentos inactivos (§2.10) y excepción de `aria-live="off"` en el contador (§14.6).
+- **Épica 11 · Iteración 04:** banner del Inicio en Patrón B con `.bg-brillo` y párrafo `neutral-50` (§2.4, §2.5, §2.7), tarjeta de
+  reseña nueva y botones de 44 px (§6), footer con barra inferior y botones sociales de 44 px (§10), `Ramita` en forma de fleurón de
+  164 × 24 con `w-[176px]` y `EncabezadoSeccion` sin sobretítulo (§11.1), variante editorial de la tarjeta de Servicios (§11.2),
+  tallos del banner desde `lg` (§13) y regla de `shrink-0` en controles solo de ícono (§14.8, DT-50).
\ No newline at end of file
```

## `_planificacion/README.md`

### Propuesta de edición — `_planificacion/README.md` (1 de 2)

**Sección:** §12: DT-50 y DT-52

**Motivo:** DT-50 resuelta en código con verificación en la It. 07 y DT-52 nueva (foco del carrusel de Servicios, Baja, It. 07).

```diff
@@ -268,8 +268,9 @@
 | DT-47 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 05). Regla `.accordion-grid` sin uso en `input.css` (acordeón inexistente). | Baja | Resuelta |
 | DT-48 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). «Descubrir más» con `aria-label="Descubrir más servicios"` (contiene el texto visible, WCAG 2.5.3). `label-content-name-mismatch` aprobada en las 6 corridas de cierre del Inicio [medido]. | Media | Resuelta |
 | DT-49 | **Inicio corregido en código; Suscripción en la It. 05** (08-12-2026, Épica 11 · It. 03, D-01-I03 opción B). El botón de pausa del Inicio lleva el anillo `ring-neutral-50` con `ring-offset-dark-background` sobre un círculo de 36 px dentro de la píldora del control: con Tab, 24 de 24 escenas (4 fotos × 2 temas en 360×740, 768×1024 y 1280×800) con mínimos de 4,62:1 contra el botón y 3,11:1 contra su entorno [render + medido]. Pendiente: el botón `#subscription-hero-toggle` de Suscripción Floral conserva `ring-primary-fixed` (It. 05). Antecedente: anillo de foco `ring-primary-fixed` (#B4F1C1) de los botones de pausa del Inicio y de Suscripción Floral: ≥ 4,25:1 contra el botón, pero 1,00 a 3,09:1 contra la tarjeta clara o fotos claras (bitácora de la Épica 10 · It. 05, §4.2). | Baja | Épica 11 · It. 05 (Suscripción Floral) e It. 07 (verificación) |
-| DT-50 | Enlaces solo de ícono de «Imágenes de nuestros ramos» (Inicio): `w-10 h-10`, y en render miden 40 × 40, 36 × 40, 30 × 40 y 40 × 40 px a 1280 px (`flex` los encoge); bajo los 44 px de `AGENTS.md` §5, regla 10. PageSpeed no lo marca (`target-size` usa 24 px). Hallazgo de la Épica 10 · It. 06. | Media | Épica 11 · It. 04 (verificación en la It. 07) |
+| DT-50 | ✅ **Resuelta en código** (09-12-2026, Épica 11 · It. 04); verificación en la It. 07. Las 4 flechas de la Galería del Inicio pasan a `w-12 h-12 shrink-0` y los botones de reseñas a `w-11 h-11 shrink-0`: en render miden 48 × 48 y 44 × 44 px en los 7 viewports y en 390 px, en modo claro [render]. Antecedente: Enlaces solo de ícono de «Imágenes de nuestros ramos» (Inicio): `w-10 h-10`, y en render miden 40 × 40, 36 × 40, 30 × 40 y 40 × 40 px a 1280 px (`flex` los encoge); bajo los 44 px de `AGENTS.md` §5, regla 10. PageSpeed no lo marca (`target-size` usa 24 px). Hallazgo de la Épica 10 · It. 06. | Media | Resuelta en código; verificación en la Épica 11 · It. 07 |
 | DT-51 | `email-decode.min.js` (`/cdn-cgi/scripts/…/cloudflare-static/`) inyectado solo en el dominio propio, no en las vistas previas: ~1.245 B, prioridad Medium, termina entre 120 y 196 ms, antes del LCP, sin bloqueo del render y sin efecto en las metas (hallazgo del cierre de la Épica 10, 03-12-2026, Anexo B de `bitacora-cierre-epica-10.md`). No es código del repositorio. Causa probable [inferido]: *Email Address Obfuscation* (Scrape Shield) de Cloudflare; con esa función, los correos pueden verse como «[email protected]» sin JavaScript. Desactivarla es una decisión del desarrollador en el panel de Cloudflare. | Baja | Por decidir |
+| DT-52 | En el carrusel de Servicios bajo 768 px, Chrome no re-centra con Tab una tarjeta que ya asoma parcialmente (la 2.ª y la 4.ª); sí lo hace con las ocultas, y la última es alcanzable por snap (`scrollLeft` 814). El foco no queda oculto, así que no incumple WCAG 2.4.11. Corregirlo exige JS fuera del alcance de la It. 04. | Baja | Épica 11 · It. 07 |
 
 ---
 
```

### Propuesta de edición — `_planificacion/README.md` (2 de 2)

**Sección:** §13: historial

**Motivo:** Fila del historial con fecha 09-12-2026 para la It. 04.

```diff
@@ -285,7 +286,8 @@
 | 30-11-2026  | Épica 10 · It. 02 y 03: se registran DT-37 a DT-44 (navegador del agente, medición con `scripts/psi.mjs`, hallazgos de imágenes y ajuste del hook) y se actualiza DT-38 con la vista previa en `localhost`. |
 | 02-12-2026  | Épica 10 · It. 04 a 06 y cierre: DT-21 a DT-29, DT-31 a DT-33, DT-35, DT-36, DT-39, DT-40 y DT-42 resueltas o con decisión; DT-27 queda como brecha de Suscripción Floral móvil; se registran DT-45 a DT-50. |
 | 08-12-2026  | Épica 11 · It. 02: DT-43 resuelta (íconos del navegador con el isotipo); DT-35 sigue abierta tras el PageSpeed de la vista previa (falta la red limitada y la It. 07). |
 | 08-12-2026  | Épica 11 · It. 03: DT-49 corregida en código en el Inicio (Suscripción Floral queda para la It. 05); DT-35 confirmada con red limitada en 3 corridas y sigue abierta hasta la certificación de la It. 07. |
+| 09-12-2026  | Épica 11 · It. 04: DT-50 resuelta en código (verificación en la It. 07); se registra DT-52 (foco del carrusel de Servicios); DT-35 sigue abierta hasta la certificación de la It. 07. |
 
 Las bitácoras de las Épicas 01 a 06 conservan las rutas `_antigravity/...` que usaban al momento de escribirse: son
 registro histórico y no se editan.
```