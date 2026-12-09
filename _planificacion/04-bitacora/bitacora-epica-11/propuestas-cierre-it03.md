# Propuestas -/+ de cierre de la Épica 11 · Iteración 03

## `DESIGN.md`

### Propuesta de edición — `DESIGN.md` (1 de 11)

**Motivo:** §2.10: tabla de contraste del Hero con las 808 mediciones de la Épica 11 · It. 03, excepción de los segmentos inactivos y criterio de la corona del anillo.

```diff
@@ -204,24 +204,43 @@
 | Oscuro | Enlaces neutros          | 7,64:1  | AAA   |
 | Oscuro | Botón Instagram          | 6,64:1  | AA    |
 
-### 2.10 Contrastes medidos en render real (Hero, Épica 09 · Iteración 02)
+### 2.10 Contrastes medidos en render real (Hero, Épica 09 · Iteración 02 y Épica 11 · Iteración 03)
 
 Medidos con píxeles reales en las 4 fotos del carrusel, 7 viewports y ambos temas, con la tarjeta en `/60`. Resultados
 idénticos en ambos temas (el Hero es un bloque de contraste fijo, §3). El fondo se toma en el percentil 95 más claro del
 rectángulo de cada línea de texto, separando las líneas del titular por color.
+La Épica 11 · It. 03 repitió el protocolo con el Hero rehecho (titular, párrafo, botones, control del carrusel y anillo de
+foco): 56 escenas, **808 mediciones y 0 fallas**, salvo la excepción documentada de más abajo (`scripts/medir-contraste-hero.mjs`).
 
 | Elemento                                   | Peor caso medido | Mínimo | Nivel |
 |:-------------------------------------------|:-----------------|:-------|:------|
-| Párrafo (foto 3, 740×360)                  | 5,46:1           | 4,5    | AA    |
-| "La Jardinera" (foto 4, 320×640)           | 3,71:1           | 3      | AA (texto grande) |
-| "Florería" (foto 4, 320×640)               | 5,67:1           | 3      | AA (texto grande) |
-| "Descubrir más" (foto 2, 768×1024)         | 5,05:1           | 4,5    | AA    |
-| Ícono del botón de pausa, tinte `/45` (foto 3, 1024×768) | 3,28:1 | 3   | AA (no textual) |
+| "La Jardinera" (foto 4, 320×640)           | 3,87:1           | 3      | AA (texto grande) |
+| "Florería" (foto 4, 320×640)               | 5,42:1           | 3      | AA (texto grande) |
+| Párrafo (foto 2, 1280×800)                 | 5,71:1           | 4,5    | AA    |
+| "Explorar Servicios" (constante)           | 6,06:1           | 4,5    | AA    |
+| "Suscripción Floral" (foto 2, 768×1024)    | 4,96:1           | 4,5    | AA    |
+| Borde del botón de contorno, `border-neutral-50/70` (foto 2, 768×1024) | 3,26:1 | 3 | AA (no textual) |
+| Ubicación (foto 3, 768×1024; oculta bajo 768 px) | 5,95:1     | 4,5    | AA    |
+| "Descubrir más" (foto 2, 768×1024)         | 5,05:1           | 4,5    | AA    |
+| Contador del carrusel (foto 3, 1280×800)   | 5,43:1           | 4,5    | AA    |
+| Ícono del botón de pausa (foto 3, 1024×768) | 4,43:1          | 3      | AA (no textual) |
+| Segmento activo del contador (foto 3, 1024×768) | 3,85:1      | 3      | AA (no textual) |
+| Anillo de foco contra el botón (foto 3, 1024×768) | 4,49:1    | 3      | AA (no textual) |
+| Anillo de foco contra su entorno, corona de 22 a 27 px (foto 3, 1024×768) | 3,83:1 | 3 | AA (no textual) |
+| Anillo de foco real, enfocado con Tab, contra su entorno (foto 3, 1280×800) | 3,11:1 | 3 | AA (no textual) |
-| Enlace activo del header sobre la foto, claro / oscuro | 4,82:1 / 5,86:1 | 4,5 | AA |
+| Enlace activo del header sobre la foto, claro / oscuro (Épica 09, sin repetir) | 4,82:1 / 5,86:1 | 4,5 | AA |
 
 Con `/45` solo cumplía la foto 1 (11 incumplimientos, 9 de ellos con la foto 4) y con `/55` quedaba "Descubrir más" en
 4,46:1 (foto 2, 768×1024); `/60` es el mínimo con 0 fallas. **Si cambia o se agrega una fotografía, se vuelve a medir**
 (ver §11.7, regla 1).
+
+**Excepción documentada: segmentos inactivos del contador** (`bg-neutral-50/40`). 24 de las 56 escenas dan entre 2,23:1 y
+2,98:1 (peor caso: foto 3, 1024×768). Son decorativos (`aria-hidden`) y el estado lo comunica el contador de texto (mínimo
+5,43:1); la WCAG 1.4.11 exige 3:1 solo a los componentes y gráficos necesarios para entender el contenido.
+
+**Criterio del anillo de foco:** el entorno es la corona de 22 a 27 px alrededor del centro del círculo de 36 px (el anillo
+mide 22 px de radio exterior). La banda de 2 px justo fuera del anillo (22 a 24 px) es solo un dato adicional: con el anillo
+real enfocado, su borde suavizado la baja a 2,55–2,88:1 en 12 de 24 escenas, por eso la medida oficial es la corona.
 
 ---
 
```

### Propuesta de edición — `DESIGN.md` (2 de 11)

**Motivo:** §4.1: token `spacing.segment` (ancho de los segmentos del control del carrusel, Épica 11 · It. 03).

```diff
@@ -261,7 +280,7 @@
 | `space-4`        | 2 rem   | `section-gap`   | 7,5 rem |
 | `space-5`        | 2,5 rem | `gutter`        | 1,5 rem |
 | `margin-mobile`  | 1,25 rem| `margin-desktop`| 2,5 rem |
-| `container-max`  | 80 rem  |                 |         |
+| `container-max`  | 80 rem  | `segment`       | 1,375 rem |
 
 La escala numérica por defecto de Tailwind sigue disponible (`gap-2`, `px-3`, `py-3.5`) y se usa para ajustes finos
 de componentes. Para ritmo entre secciones y bloques, usar siempre los tokens `space-*`.
```

### Propuesta de edición — `DESIGN.md` (3 de 11)

**Motivo:** §4.2: tokens `maxWidth` de la tarjeta de vidrio y de su párrafo (Épica 11 · It. 03).

```diff
@@ -273,6 +292,8 @@
 - **Header fijo de 80 px:** `<main>` compensa con `pt-20`; el Hero del Inicio sube bajo la barra con `-mt-20`.
 - **Breakpoints** (Tailwind por defecto): `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280. Enfoque *mobile-first*: la
   clase base describe el móvil y los prefijos amplían.
+- **Anchos máximos del Hero (Épica 11 · It. 03):** `max-w-hero-glass` (55 rem, 880 px) para la tarjeta de vidrio y
+  `max-w-hero-copy` (34 em, relativo a la letra del párrafo) para su párrafo.
 
 ### 4.3 Radios (tokens `borderRadius`)
 
```

### Propuesta de edición — `DESIGN.md` (4 de 11)

**Motivo:** §4.3: `rounded-glass` (1,25 rem) reemplaza a `rounded-3xl` en la tarjeta de vidrio del Hero.

```diff
@@ -282,7 +303,8 @@
 | `rounded-lg`    | 0,25 rem | Campos de formulario y botones de ícono del visor de la Galería. Los botones de texto son píldoras (`rounded-full`). |
 | `rounded-xl`    | 0,5 rem  | Paneles internos y elementos pequeños.                               |
 | `rounded-2xl`   | 1 rem    | Valor por defecto de Tailwind (no redefinido): tarjetas, imágenes, formulario de contacto, hoja del modal. |
-| `rounded-3xl`   | 1,5 rem  | Valor por defecto de Tailwind (no redefinido). **Solo** la tarjeta de vidrio del Hero (§11.7). |
+| `rounded-glass` | 1,25 rem | Token propio (`tailwind.config.js`, Épica 11 · It. 03): **solo** la tarjeta de vidrio del Hero (§11.7). |
+| `rounded-3xl`   | 1,5 rem  | Valor por defecto de Tailwind (no redefinido). Sin uso en el proyecto desde la Épica 11 · It. 03. |
 | `rounded-full`  | 9999 px (Tailwind por defecto) | Píldoras y círculos reales: botones, íconos, chips. No está redefinido. |
 
 ### 4.4 Sombras
```

### Propuesta de edición — `DESIGN.md` (5 de 11)

**Motivo:** §4.4: `shadow-glass` (valor exacto del token) reemplaza a `shadow-2xl` en la tarjeta de vidrio del Hero.

```diff
@@ -294,9 +316,13 @@
 | Tarjeta en reposo / hover   | `shadow-sm` → `hover:shadow-md` (o `hover:shadow-lg`) |
 | Banners y bloques destacados| `shadow-xl`                                     |
 | Modales                     | `shadow-2xl`                                    |
-| Tarjeta de vidrio del Hero  | `shadow-2xl` (excepción documentada, §11.7)     |
+| Tarjeta de vidrio del Hero  | `shadow-glass` (token propio, §11.7)             |
 
 El color de las sombras personalizadas deriva de `neutral-900` (`#35363A`).
+
+`shadow-glass` (Épica 11 · It. 03) es un token de `tailwind.config.js`: `inset 0 1px 0 rgb(255 255 255 / 0.12), 0 30px 70px
+-30px rgb(53 54 58 / 0.6)`, es decir, un brillo interior de 1 px en el borde superior y una sombra con desplazamiento real.
+Es exclusivo de la tarjeta de vidrio del Hero; `shadow-2xl` queda para los modales.
 
 ### 4.5 Capas (z-index)
 
```

### Propuesta de edición — `DESIGN.md` (6 de 11)

**Motivo:** §11.3: retira la excepción transitoria de los botones del Hero y documenta `px-space-3 md:px-space-4`, `min-h-12`, `text-balance` y `border-neutral-50/70`.

```diff
@@ -536,13 +562,15 @@
 | Marca (solo Hero)    | `bg-primary-brand text-neutral-50 hover:opacity-90`                                           |
 | Secundario           | `bg-secondary text-on-secondary hover:opacity-90`                                             |
 | Contorno             | `text-primary border border-primary/40 hover:bg-primary/10`                                   |
+| Contorno (Hero)      | `border border-neutral-50/70 text-neutral-50 hover:bg-surface-container-lowest/10`             |
 | Tonal                | `bg-primary/10 hover:bg-primary/20 text-primary`                                              |
 | Vidrio (sobre foto)  | `bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 backdrop-blur-md text-neutral-50` |
 | Ícono (header)       | `w-11 h-11 lg:w-9 lg:h-9 rounded-full bg-surface-container text-on-surface-variant hover:text-primary hover:bg-surface-container-high` |
 
-**Forma:** todas las variantes son píldoras (`rounded-full`) de 48 px de alto mínimo (`min-h-12`). Excepciones
-transitorias de la Épica 11: los 2 botones del hero conservan 44 px hasta la It. 03, y los 8 botones «Ver más» de las
-tarjetas de Servicios (32 px) y los 3 CTAs de planes de Suscripción Floral (40 px) hasta la It. 05.
+**Forma:** todas las variantes son píldoras (`rounded-full`) de 48 px de alto mínimo (`min-h-12`). Los 2 botones del Hero
+(Épica 11 · It. 03) llevan `min-h-12 px-space-3 md:px-space-4 py-3 text-center text-balance` para no partirse en móvil: a 360 px
+miden 48 / 48 px y a 320 px solo «Explorar Servicios» pasa a 2 líneas (aceptado). Excepciones transitorias de la Épica 11:
+los 8 botones «Ver más» de las tarjetas de Servicios (32 px) y los 3 CTAs de planes de Suscripción Floral (40 px) hasta la It. 05.
 
 **Botón "Vidrio" dentro de la tarjeta del Hero (§11.7):** no lleva `backdrop-blur-md`. La tarjeta ya difumina el fondo y
 un segundo desenfoque anidado no aporta nada y encarece el pintado.
```

### Propuesta de edición — `DESIGN.md` (7 de 11)

**Motivo:** §11.7: bloque de código de la tarjeta tal como quedó implementada y confirmación del tinte `/60` con las 808 mediciones (regla de subir a `/65`, nunca scrims, sin cambios).

````diff
@@ -576,12 +604,12 @@
 primer plano, idéntico en ambos temas.
 
 ```html
-<div class="hero-glass flex flex-col items-center text-center gap-space-3 p-space-4 md:p-space-8 rounded-3xl border border-white/20 bg-dark-background/60 backdrop-blur-xl backdrop-saturate-150 shadow-2xl">
+<div class="hero-glass flex flex-col items-center text-center gap-space-3 w-full max-w-hero-glass mx-auto px-6 py-9 md:px-16 md:py-14 rounded-glass border border-white/15 bg-dark-background/60 backdrop-blur-xl backdrop-saturate-150 shadow-glass">
     <!-- h1 (§7), párrafo, botones y fila meta -->
 </div>
 ```
 
-1. **Tinte:** `bg-dark-background/60` es el mínimo medido que cumple AA con las 4 fotografías del carrusel (§2.10). Si
+1. **Tinte:** `bg-dark-background/60` es el mínimo medido que cumple AA con las 4 fotografías del carrusel (§2.10; repetido con 808 mediciones en la Épica 11 · It. 03, sin cambios). Si
    cambia o se agrega una fotografía y no alcanza, subir a `/65`; si `/65` tampoco basta, el problema es la fotografía
    (demasiado clara bajo la tarjeta): se cambia la imagen, no se agregan scrims.
 2. **Respaldo sin `backdrop-filter`:** en `input.css`, un bloque `@supports not (...)` **fuera de `@layer`**, después de
````

### Propuesta de edición — `DESIGN.md` (8 de 11)

**Motivo:** §11.7: regla 7 con los tokens propios y reglas nuevas 9 a 11 (botones, control del carrusel y anillo de foco).

```diff
@@ -593,9 +621,26 @@
 5. **Fila meta:** ubicación y enlace "Descubrir Más" van como última fila de la tarjeta, separada con
    `border-t border-white/20`, sin banda ni fondo propios.
 6. **Movimiento:** el ícono con `animate-bounce` lleva `motion-reduce:animate-none` (§12.4).
-7. **Radio y sombra:** `rounded-3xl` y `shadow-2xl` son excepciones documentadas (§4.3 y §4.4), exclusivas de esta tarjeta.
+7. **Radio y sombra:** `rounded-glass` (20 px) y `shadow-glass` son tokens propios (§4.3 y §4.4), exclusivos de esta tarjeta.
 8. **Verificación:** el contraste del texto sobre la tarjeta se mide en render real, línea por línea, con el percentil 95
    del fondo y en 7 viewports (§14, punto 7).
+9. **Botones:** el primario (`bg-primary-brand`) es el único relleno sólido de la tarjeta; el de contorno lleva
+   `border-neutral-50/70` (con `/50` medía 2,43:1 y fallaba; con `/70` el mínimo es 3,26:1, §2.10). Ambos con `min-h-12
+   px-space-3 md:px-space-4 py-3 text-center text-balance` (§11.3).
+10. **Control del carrusel** (`#hero-carousel-control`, ADR-004): píldora fuera de la tarjeta, `absolute bottom-space-2 inset-x-0
+   mx-auto w-fit md:inset-x-auto md:right-space-2 md:mx-0 z-10 inline-flex items-center gap-3 p-1 pl-space-2 rounded-full border
+   border-white/15 bg-dark-background/65 text-neutral-50`, sin `backdrop-blur`. Nace `hidden` y `hero-carousel.js` la muestra solo
+   si hay rotación (sin JS o con movimiento reducido no aparece). Contiene el contador `01 / 04` (`font-label-md text-label-md
+   tabular-nums whitespace-nowrap`, `aria-live="off"`, §14.6), 4 segmentos decorativos `w-segment h-0.5 rounded-full` con
+   `aria-hidden` (activo `bg-secondary-container`, inactivos `bg-neutral-50/40`) y el botón de pausa de 44 × 44 px (`w-11 h-11`)
+   con un círculo interior de 36 px. El tinte `/65` y el `p-1` son parte del diseño: sostienen el contraste del anillo con su
+   entorno. El contenedor de la tarjeta lleva `pb-space-10 md:pb-space-8`, que deja al menos 10 px entre el control y la tarjeta
+   en los 7 viewports.
+11. **Anillo de foco del botón de pausa (D-01-I03, opción B; DT-49):** el botón lleva `focus-visible:outline-none` y el anillo es
+   el sustituto (§14, punto 3), sobre el círculo interior: `group-focus-visible:ring-2 group-focus-visible:ring-neutral-50
+   group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-dark-background`. Medido con Tab (24 de 24 escenas): al
+   menos 4,62:1 contra el botón y 3,11:1 contra su entorno (§2.10). El anillo anterior, `ring-primary-fixed`, medía 1,00 a
+   3,09:1 contra fondos claros.
 
 ---
 
```

### Propuesta de edición — `DESIGN.md` (9 de 11)

**Motivo:** §12.2: el carrusel del Hero del Inicio ahora tiene un control en píldora (contador, segmentos y botón de pausa).

```diff
@@ -612,7 +657,7 @@
 |:--------------------------|:-----------------------------------------------------------------------|
 | Cambio de tema            | View Transitions API con recorte diagonal (`reveal-light` / `reveal-dark`, 0,7 s, `--expo-out`) |
 | Cross-fade del Hero de Suscripción | `opacity` con `duration-1000`, ciclo de 5 s con botón de pausa, pausado con la pestaña oculta o fuera de pantalla; con movimiento reducido, foto 1 fija y sin botón (ADR-004) |
-| Carrusel del Hero del Inicio | `.hero-slide` con `transform` horizontal, 1000 ms `--expo-out`, 7 s entre el inicio de dos transiciones, botón de pausa, pausado con la pestaña oculta o fuera de pantalla; con movimiento reducido, foto 1 fija y sin botón (ADR-004) |
+| Carrusel del Hero del Inicio | `.hero-slide` con `transform` horizontal, 1000 ms `--expo-out`, 7 s entre el inicio de dos transiciones, control en píldora (contador `01 / 04`, 4 segmentos y botón de pausa con anillo de foco, §11.7), pausado con la pestaña oculta o fuera de pantalla; con movimiento reducido, foto 1 fija y sin control (ADR-004) |
 | Elevación de tarjetas     | `hover:-translate-y-1` + sombra, 300 ms                                |
 | Zoom de imagen            | `group-hover:scale-105`, 700 ms `ease-out`                             |
 
```

### Propuesta de edición — `DESIGN.md` (10 de 11)

**Motivo:** §14.6: excepción documentada de `aria-live="off"` en el contador del carrusel del Hero.

```diff
@@ -683,7 +728,9 @@
 3. Foco visible en todo elemento interactivo; nunca `outline-none` sin un anillo sustituto.
 4. Modales con `role="dialog"`, `aria-modal`, trampa de foco, `Escape`, fondo `inert` y retorno del foco.
 5. Estados sincronizados: `aria-expanded`, `aria-current="page"`, `aria-hidden`, `aria-label` dinámico del menú.
-6. Contenido generado accesible: contadores con `aria-live="polite"` que no se reescriben sin cambios.
+6. Contenido generado accesible: contadores con `aria-live="polite"` que no se reescriben sin cambios. Excepción
+   documentada (Épica 11 · It. 03): el contador `01 / 04` del carrusel del Hero lleva `aria-live="off"`, porque el carrusel
+   avanza solo cada 7 s y anunciar cada cambio sería ruido; el usuario puede pausarlo (ADR-004, WCAG 2.2.2).
 7. **Texto sobre fotografía:** se mide en render real, línea por línea (no el rectángulo completo del bloque), con el
    percentil 95 más claro del fondo y en los 7 viewports de `_planificacion/README.md` §7. Medir el bloque entero mezcla
    líneas de colores distintos y da resultados engañosos.
```

### Propuesta de edición — `DESIGN.md` (11 de 11)

**Motivo:** §15: entrada de la Épica 11 · It. 01 (faltaba) y entrada de la It. 03; el archivo sigue terminando sin salto de línea.

```diff
@@ -714,5 +761,12 @@
 - **Épica 10:** fuentes autoalojadas (§1.1), variantes de imágenes, logotipo y favicon (§13), videos de la Galería con
   carga diferida y botón global de pausa (§12.4, §13) y hero de Suscripción Floral con pausa y movimiento reducido (§12.2, §12.4).
   Se retira la regla `.accordion-grid`, sin uso (§12.2).
+- **Épica 11 · Iteración 01:** Noto Serif Display autoalojada con respaldo métrico `Noto Serif Display Fallback` (§1.1), escala
+  y mapa de uso con el H1 del Hero en `font-medium` (§1.2, §1.3, §7), `surface` cálido (§2.2), radios `rounded-2xl` y
+  `rounded-full` (§4.3), botones con `min-h-12` (§11.3) y superficies del navegador tematizadas (§12.5).
 - **Épica 11 · Iteración 02:** isotipo en el header (§2.8), favicon poco legible en pestaña oscura (§5.8), `EncabezadoSeccion`
   y `Ramita` (§11.1), íconos de trazo Lucide, componentes de marca e íconos del navegador con el isotipo (§13).
+- **Épica 11 · Iteración 03:** tarjeta de vidrio con `rounded-glass` y `shadow-glass` (§4.3, §4.4), tokens `max-w-hero-glass`,
+  `max-w-hero-copy` y `w-segment` (§4.1, §4.2), botones del Hero de 48 px con `text-balance` y contorno `/70` (§11.3), control del
+  carrusel con contador, segmentos y anillo de foco AA (§11.7, §12.2, DT-49), 808 mediciones de contraste del Hero con la excepción
+  de los segmentos inactivos (§2.10) y excepción de `aria-live="off"` en el contador (§14.6).
```

## `_planificacion/README.md`

### Propuesta de edición — `_planificacion/README.md` (1 de 3)

**Motivo:** §12, fila DT-35: confirmada con red limitada en 3 corridas sin Layout Shift sobre `#titular`; sigue abierta hasta la certificación de la It. 07 (no se marca como resuelta).

```diff
@@ -253,7 +253,7 @@
 | DT-32 | Al cruzar a ≥ 1024 px con el foco en un enlace del panel móvil, el enlace se oculta y el foco queda en `body` (H-13, Épica 09 · It. 03; ya ocurría antes). | Baja | Épica 11 · It. 07 |
 | DT-33 | ✅ **Resuelta por medición** (02-12-2026, Épica 10 · It. 06). `outline: auto` de Chrome en dos tonos: 18,10:1 en claro y 14,22:1 en oscuro contra el fondo de la modal [render + medido]. Otros navegadores no medidos. | Baja | Resuelta |
 | DT-34 | Limitación aceptada (24-10-2026): con el panel abierto, tras un clic de ratón en el botón de tema, Shift+Tab va al logotipo; se mantiene SM-02 D-01 (H-15, Épica 09 · It. 03). | Baja | Limitación aceptada |
-| DT-35 | **Corregida en código, sigue abierta: falta la prueba con red limitada y la certificación de la It. 07** (07-12-2026, Épica 11 · It. 01, commit `35f0425`; PageSpeed de la It. 02 el 07-12-2026). CLS móvil intermitente del Inicio: 0,06253 en 1 de cada 3 a 6 corridas (It. 04 c3 y cierre de la It. 06 c3, `1298842a`), elemento `section#titular > div.relative`, causa medida «Web font loaded» de `noto-serif-italic-v33-latin.woff2` (`font-display: swap`). Queda bajo el umbral de D-01 (≤ 0,1) y bajo el 0,074 de D-04 de la Épica 10 · It. 03, por eso no se corrige en la Épica 10 (decisión del desarrollador, 02-12-2026). Corrección aplicada: respaldo métrico `Noto Serif Display Fallback` (`size-adjust` de 118 % en 400, 121,5 % en 500 y 111,9 % en la cursiva) entre Noto Serif Display y `serif`, y `preload` de la cursiva de Display solo en el Inicio. Verificación determinista [render]: con el respaldo ajustado el titular y la tarjeta del Inicio miden igual que en el estado final en 320, 360, 412, 768, 1024 y 1280 px y en 740×360; sin ajuste, el titular salta de 2 a 1 línea en 412 px (el viewport de PageSpeed móvil). PageSpeed en la vista previa de la It. 01 (Épica 11 · It. 02, Lighthouse 13.7.0): CLS 0 en 6 de 6 corridas móviles y 3 de 3 de escritorio, con 4 y 2 mediciones independientes (las demás, en caché) [medido]; seis corridas en 0 no prueban que el defecto desapareció. **No se da por resuelta:** falta la red limitada (lección 8 de la Épica 10) y la certificación de la It. 07. El peso de las fotos 2 a 4 del carrusel quedó resuelto (It. 02 y 05). | Media | Épica 11 · It. 07 (red limitada y certificación) |
+| DT-35 | **Confirmada con red limitada (3 corridas, sin Layout Shift sobre `#titular`); sigue abierta, certificación en la It. 07** (07-12-2026, Épica 11 · It. 01, commit `35f0425`; PageSpeed de la It. 02 el 07-12-2026). CLS móvil intermitente del Inicio: 0,06253 en 1 de cada 3 a 6 corridas (It. 04 c3 y cierre de la It. 06 c3, `1298842a`), elemento `section#titular > div.relative`, causa medida «Web font loaded» de `noto-serif-italic-v33-latin.woff2` (`font-display: swap`). Queda bajo el umbral de D-01 (≤ 0,1) y bajo el 0,074 de D-04 de la Épica 10 · It. 03, por eso no se corrige en la Épica 10 (decisión del desarrollador, 02-12-2026). Corrección aplicada: respaldo métrico `Noto Serif Display Fallback` (`size-adjust` de 118 % en 400, 121,5 % en 500 y 111,9 % en la cursiva) entre Noto Serif Display y `serif`, y `preload` de la cursiva de Display solo en el Inicio. Verificación determinista [render]: con el respaldo ajustado el titular y la tarjeta del Inicio miden igual que en el estado final en 320, 360, 412, 768, 1024 y 1280 px y en 740×360; sin ajuste, el titular salta de 2 a 1 línea en 412 px (el viewport de PageSpeed móvil). PageSpeed en la vista previa de la It. 01 (Épica 11 · It. 02, Lighthouse 13.7.0): CLS 0 en 6 de 6 corridas móviles y 3 de 3 de escritorio, con 4 y 2 mediciones independientes (las demás, en caché) [medido]; seis corridas en 0 no prueban que el defecto desapareció. Red limitada (Épica 11 · It. 03, 08-12-2026, hecha por el desarrollador en Chrome DevTools: Fast 3G, caché desactivada, CPU 4×, 360×740 y 1280×800, 3 corridas): sin Layout Shift sobre `section#titular`; el titular mantuvo 2 líneas a 360 px y 1 línea a 1280 px sin saltar al llegar la fuente y «La Jardinera» no se partió; DevTools no mostró un valor numérico de CLS [informado]. **No se da por resuelta:** falta la certificación de la It. 07. El peso de las fotos 2 a 4 del carrusel quedó resuelto (It. 02 y 05). | Media | Épica 11 · It. 07 (certificación) |
 | DT-36 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 05). Fundido cada 5 s, botón `#subscription-hero-toggle` de 44 px con el patrón del ADR-004, movimiento reducido con foto fija y sin descargar las fotos 2 a 4, una sola imagen expuesta y `alt` reales. Verificado en render en 375 y 1280 px. | Media | Resuelta |
 | DT-37 | `@playwright/mcp` 0.0.86 (ADR-005) depende de una versión de `playwright` en pre-publicación (`1.66.0-alpha-2026-11-18`) y se instala también en el build de Cloudflare Pages (`devDependencies`). Al actualizarlo hay que repetir `node .claude/hooks/pruebas/probar-hooks.mjs` y revisar la lista de herramientas de `limitar-playwright-a-local.mjs`; verificar en la vista previa de la rama que la compilación en Cloudflare sigue correcta. | Media | Por decidir |
 | DT-38 | ✅ **Resuelta** (02-12-2026, cierre de la Épica 10). En la máquina Windows del desarrollador: `pnpm preview --port 4331` responde en `http://localhost:4331`; el formulario de `/contacto` con datos inventados deja en consola `[LJ-GUARDIA] window.open -> https://wa.me/…` sin abrir otra pestaña [render]; navegar a `https://lajardinerafloreria.cl` lo rechaza `limitar-playwright-a-local` [medido]; la autoprueba `probar-hooks.mjs` da «Todos los casos coinciden (86)» con PowerShell 7.7.0 [informado]. Detalle: `bitacora-cierre-epica-10.md`, Anexo. | Alta | Resuelta |
```

### Propuesta de edición — `_planificacion/README.md` (2 de 3)

**Motivo:** §12, fila DT-49: Inicio corregido en código con las mediciones del anillo real; Suscripción Floral queda para la It. 05.

```diff
@@ -267,7 +267,7 @@
 | DT-46 | `nmg4.mp4` de la Galería (video de la clienta) muestra la marca de agua «CapCut» arriba a la derecha desde el original. | Baja | Por decidir con la clienta |
 | DT-47 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 05). Regla `.accordion-grid` sin uso en `input.css` (acordeón inexistente). | Baja | Resuelta |
 | DT-48 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). «Descubrir más» con `aria-label="Descubrir más servicios"` (contiene el texto visible, WCAG 2.5.3). `label-content-name-mismatch` aprobada en las 6 corridas de cierre del Inicio [medido]. | Media | Resuelta |
-| DT-49 | Anillo de foco `ring-primary-fixed` (#B4F1C1) de los botones de pausa del Inicio y de Suscripción Floral: ≥ 4,25:1 contra el botón, pero 1,00 a 3,09:1 contra la tarjeta clara o fotos claras (bitácora de la Épica 10 · It. 05, §4.2). | Baja | Épica 11 · It. 03 e It. 05 (verificación en la It. 07) |
+| DT-49 | **Inicio corregido en código; Suscripción en la It. 05** (08-12-2026, Épica 11 · It. 03, D-01-I03 opción B). El botón de pausa del Inicio lleva el anillo `ring-neutral-50` con `ring-offset-dark-background` sobre un círculo de 36 px dentro de la píldora del control: con Tab, 24 de 24 escenas (4 fotos × 2 temas en 360×740, 768×1024 y 1280×800) con mínimos de 4,62:1 contra el botón y 3,11:1 contra su entorno [render + medido]. Pendiente: el botón `#subscription-hero-toggle` de Suscripción Floral conserva `ring-primary-fixed` (It. 05). Antecedente: anillo de foco `ring-primary-fixed` (#B4F1C1) de los botones de pausa del Inicio y de Suscripción Floral: ≥ 4,25:1 contra el botón, pero 1,00 a 3,09:1 contra la tarjeta clara o fotos claras (bitácora de la Épica 10 · It. 05, §4.2). | Baja | Épica 11 · It. 05 (Suscripción Floral) e It. 07 (verificación) |
 | DT-50 | Enlaces solo de ícono de «Imágenes de nuestros ramos» (Inicio): `w-10 h-10`, y en render miden 40 × 40, 36 × 40, 30 × 40 y 40 × 40 px a 1280 px (`flex` los encoge); bajo los 44 px de `AGENTS.md` §5, regla 10. PageSpeed no lo marca (`target-size` usa 24 px). Hallazgo de la Épica 10 · It. 06. | Media | Épica 11 · It. 04 (verificación en la It. 07) |
 | DT-51 | `email-decode.min.js` (`/cdn-cgi/scripts/…/cloudflare-static/`) inyectado solo en el dominio propio, no en las vistas previas: ~1.245 B, prioridad Medium, termina entre 120 y 196 ms, antes del LCP, sin bloqueo del render y sin efecto en las metas (hallazgo del cierre de la Épica 10, 03-12-2026, Anexo B de `bitacora-cierre-epica-10.md`). No es código del repositorio. Causa probable [inferido]: *Email Address Obfuscation* (Scrape Shield) de Cloudflare; con esa función, los correos pueden verse como «[email protected]» sin JavaScript. Desactivarla es una decisión del desarrollador en el panel de Cloudflare. | Baja | Por decidir |
 
```

### Propuesta de edición — `_planificacion/README.md` (3 de 3)

**Motivo:** Historial: fila del 08-12-2026 para los cambios de §12 de esta iteración.

```diff
@@ -285,6 +285,7 @@
 | 30-11-2026  | Épica 10 · It. 02 y 03: se registran DT-37 a DT-44 (navegador del agente, medición con `scripts/psi.mjs`, hallazgos de imágenes y ajuste del hook) y se actualiza DT-38 con la vista previa en `localhost`. |
 | 02-12-2026  | Épica 10 · It. 04 a 06 y cierre: DT-21 a DT-29, DT-31 a DT-33, DT-35, DT-36, DT-39, DT-40 y DT-42 resueltas o con decisión; DT-27 queda como brecha de Suscripción Floral móvil; se registran DT-45 a DT-50. |
 | 08-12-2026  | Épica 11 · It. 02: DT-43 resuelta (íconos del navegador con el isotipo); DT-35 sigue abierta tras el PageSpeed de la vista previa (falta la red limitada y la It. 07). |
+| 08-12-2026  | Épica 11 · It. 03: DT-49 corregida en código en el Inicio (Suscripción Floral queda para la It. 05); DT-35 confirmada con red limitada en 3 corridas y sigue abierta hasta la certificación de la It. 07. |
 
 Las bitácoras de las Épicas 01 a 06 conservan las rutas `_antigravity/...` que usaban al momento de escribirse: son
 registro histórico y no se editan.
```

## `_planificacion/04-bitacora/decisiones-tecnicas.md`

### Propuesta de edición — `_planificacion/04-bitacora/decisiones-tecnicas.md` (1 de 3)

**Motivo:** ADR-004, Decisión: corrige el texto del botón (44 × 44 px abajo a la derecha) por el control en píldora centrado en móvil (Épica 11 · It. 03).

```diff
@@ -350,9 +350,12 @@
   `--expo-out` (`DESIGN.md` §12.3), la entrante desde la derecha y la saliente por la izquierda. Clases `.hero-slide`,
   `.is-active`, `.is-leaving` e `.is-instant` en `@layer components` de `input.css`. Nunca dos transiciones a la vez.
 * **Sin opacidad:** solo `transform`; la foto se ve siempre a pleno color (§11.7, sin scrims).
-* **Botón de pausa/reanudación** (`#hero-carousel-toggle`, 44 × 44 px, esquina inferior derecha del hero, fuera de la
-  tarjeta) con `aria-label` alternante («Pausar…» / «Reanudar presentación de imágenes») e ícono alternante. No usa
-  `aria-pressed`: con un nombre que cambia, el estado ya está en el nombre y se anunciaría dos veces.
+* **Control del carrusel** (`#hero-carousel-control`; actualizado en la Épica 11 · It. 03): píldora `bg-dark-background/65`
+  fuera de la tarjeta, centrada en móvil y abajo a la derecha desde `md` (antes, solo el botón de 44 × 44 px en la esquina
+  inferior derecha). Contiene el contador `01 / 04` (`aria-live="off"`), 4 segmentos decorativos (`aria-hidden`) y el botón de
+  pausa/reanudación (`#hero-carousel-toggle`, objetivo de 44 × 44 px con un círculo interior de 36 px) con `aria-label`
+  alternante («Pausar…» / «Reanudar presentación de imágenes») e ícono alternante. No usa `aria-pressed`: con un nombre que
+  cambia, el estado ya está en el nombre y se anunciaría dos veces.
 
 ### Alternativas descartadas
 
```

### Propuesta de edición — `_planificacion/04-bitacora/decisiones-tecnicas.md` (2 de 3)

**Motivo:** ADR-004, Accesibilidad: anillo de foco, contador con `aria-live="off"`, movimiento reducido sin el control y tinte del control (Épica 11 · It. 03).

```diff
@@ -369,22 +372,22 @@
 ### Accesibilidad
 
 * **WCAG 2.2.2 (Pausar, detener, ocultar):** el movimiento dura más de 5 s y empieza solo, por eso hay botón de pausa
-  operable con clic, Enter y Espacio, con foco visible (`focus-visible:ring-2 focus-visible:ring-primary-fixed`). La
+  operable con clic, Enter y Espacio, con foco visible (anillo `ring-neutral-50` con `ring-offset-dark-background` sobre el círculo de 36 px, D-01-I03 y DT-49). La
   pausa del usuario prevalece: volver a la pestaña o al hero no la reanuda.
 * **Desviación consciente del patrón de carrusel del W3C (D-04):** el patrón APG pausa la rotación cuando el foco de
   teclado o el puntero entran al carrusel y pone el control de rotación primero en el orden de foco. Aquí las pausas
   automáticas son **solo** por pestaña en segundo plano o hero fuera de pantalla, y el botón va después de los enlaces
   de la tarjeta (orden de Tab: «Explorar Servicios», «Suscripción Floral», «Descubrir más», pausa). Se acepta porque las
   fotos son decorativas respecto del contenido (el texto no rota) y el botón cumple 2.2.2.
 * **Lectores de pantalla:** las fotos 2 a 4 parten con `hidden` y, ya habilitadas, las no visibles llevan
-  `aria-hidden="true"`; no hay `aria-live` ni `aria-roledescription`, para no anunciar cada cambio. Cada foto tiene su
+  `aria-hidden="true"`; no hay regiones `aria-live` activas (el contador lleva `aria-live="off"`, `DESIGN.md` §14.6) ni `aria-roledescription`, para no anunciar cada cambio. Cada foto tiene su
   `alt` (D-08).
-* **Movimiento reducido (D-05):** con `prefers-reduced-motion: reduce` se ve solo la foto 1, sin rotación, sin botón y
+* **Movimiento reducido (D-05):** con `prefers-reduced-motion: reduce` se ve solo la foto 1, sin rotación, sin control (contador, segmentos y botón) y
   sin descargar las fotos 2 a 4. El módulo escucha el cambio de la preferencia en caliente.
 * **Contraste:** se midió por foto (bitácora de la Épica 09 · It. 02, §4.2 y §8). Con `/45` solo la foto 1 cumplía (11
   incumplimientos, 9 de la foto 4). **Decisión de cierre:** la tarjeta `hero-glass` sube a `bg-dark-background/60`, el
   mínimo de la escala `/55`, `/60`, `/65` con 0 fallas en las 4 fotos × 7 viewports × 2 temas (`/55` deja 4,46:1 en
-  «Descubrir más» con la foto 2 a 768×1024). El botón de pausa conserva `/45` (ícono ≥ 3,28:1). La foto 4 se mantiene
+  «Descubrir más» con la foto 2 a 768×1024). El botón de pausa tenía `/45` (ícono ≥ 3,28:1); desde la Épica 11 · It. 03 el control va en una píldora `/65` (ícono ≥ 4,43:1). La foto 4 se mantiene
   aunque la tarjeta le tape el rostro a la florista.
 * **Objetivo táctil:** «Descubrir más» lleva `min-h-11` (44 px de alto).
 
```

### Propuesta de edición — `_planificacion/04-bitacora/decisiones-tecnicas.md` (3 de 3)

**Motivo:** ADR-004: subsección con la verificación en render de la Épica 11 · It. 03 (intervalo, transición, teclado, pausas, movimiento reducido y anillo de foco).

```diff
@@ -394,6 +397,19 @@
   parte con `hidden` (sin caja, el navegador no las pide). El módulo quita `hidden` después del evento `load`.
 * **Medido [render]:** las fotos 2 a 4 se piden después de `load` en móvil y escritorio; la foto 1 sigue siendo la
   única con prioridad alta. Con movimiento reducido no se descargan [medido]; sin JS tampoco, por código (quedan con `hidden`).
+
+### Verificación en render (Épica 11 · It. 03)
+
+* **Intervalo y transición:** 7.002 y 7.003 ms entre inicios de transición; `transform` de `1s` con `cubic-bezier(0.16, 1, 0.3, 1)`
+  (`transitionend` a los 1.046–1.069 ms) [render].
+* **Teclado:** Enter pausa (10,8 s sin cambio, ícono ▶, etiqueta «Reanudar presentación de imágenes», sin `aria-pressed`) y Espacio
+  reanuda [render].
+* **Pausas automáticas:** con el hero fuera de pantalla, 32 s sin cambio y reanuda al volver; con la pestaña oculta, 18 s sin cambio
+  y reanuda, **simulando** `visibilityState` y el evento `visibilitychange` (el navegador del agente no oculta pestañas) [render].
+* **Movimiento reducido:** el control queda oculto, se ve 1 foto y no se descargan las fotos 2 a 4, en caliente y en carga nueva;
+  al restaurar la preferencia, el control vuelve [render].
+* **Anillo de foco real (DT-49, D-01-I03):** con Tab, 24 de 24 escenas (4 fotos × 2 temas en 360×740, 768×1024 y 1280×800), con
+  mínimos de 4,62:1 contra el botón y 3,11:1 contra su entorno (`DESIGN.md` §2.10) [render + medido].
 
 ### Consecuencias
 
```
