# Propuestas -/+ de cierre de la Épica 11 · Iteración 05

**Fecha:** 09-12-2026 · **Agente:** Claude Code · **No se aplica nada:** las aplica el desarrollador.

**Bloques:** 10 (7 para `DESIGN.md` y 3 para `_planificacion/README.md`). Cada línea `-` y de contexto es idéntica a la del archivo en
el número de línea del encabezado `@@ -L,n +L,m @@` (leídas el 09-12-2026); los `+L` descuentan los bloques anteriores del mismo
archivo, así que se aplican en orden. Ambos archivos usan CRLF y terminan sin salto de línea; ningún bloque toca la última línea.
§11.4 (Formularios) no cambia en la 05: Contacto es de la 05b.

## `DESIGN.md`

### Propuesta de edición — `DESIGN.md` (1 de 7)

**Sección:** §2.7 Patrones de composición

**Motivo:** La franja de beneficios pasa al Patrón B (It. 05); el Patrón C queda sin uso.

```diff
@@ -175,3 +175,7 @@
-- **Patrón C — bloque de marca reactivo.** Fondo `from-primary to-primary-container dark:to-primary-fixed` con primer
-  plano invertido por variante `dark:`. Se usa en la franja de beneficios de Servicios, Suscripción y Galería; el banner
-  del Inicio dejó este patrón en la Épica 11 · It. 04 y la It. 05 hará lo mismo con la franja.
+  **Franja de beneficios (Épica 11 · It. 05):** `FranjaBeneficios.astro` (Servicios, Suscripción y Galería) con el mismo tratamiento:
+  `bg-primary-brand text-neutral-50` + `.bg-brillo` + `.bg-noise`, sin variantes `dark:`; títulos y párrafos `text-neutral-50`, íconos
+  de trazo `w-8 h-8` sin medallón y sin píldoras (D-01-I05). Sin tallos: solapaban el texto entre 1024 y 1040 px. Mínimo medido 4,58:1.
+- **Patrón C — bloque de marca reactivo.** Fondo `from-primary to-primary-container dark:to-primary-fixed` con primer
+  plano invertido por variante `dark:`. Sin uso desde la Épica 11 · It. 05 (el banner del Inicio y la franja de beneficios
+  pasaron al Patrón B); la tabla siguiente se conserva como referencia.
```

### Propuesta de edición — `DESIGN.md` (2 de 7)

**Sección:** §8.1 Estructura de la modal

**Motivo:** Se retira la píldora «Servicio» sobre el título (D-01-I05); el título sigue siendo `#modal-title`.

```diff
@@ -452,1 +456,1 @@
-móvil (`translate-y-full` → 0, 300 ms) y columna de imagen con rótulo sobre degradado de contraste fijo. Cierre por
+móvil (`translate-y-full` → 0, 300 ms) y columna de imagen con el título sobre degradado de contraste fijo (sin la píldora «Servicio», D-01-I05). Cierre por
```

### Propuesta de edición — `DESIGN.md` (3 de 7)

**Sección:** §8.2 Contrato de datos

**Motivo:** Los subtítulos de `.modal-prose` pasan a Display; el rombo se conserva.

```diff
@@ -463,1 +467,1 @@
-`<li>`, `<strong>`, `<em>`. Su tipografía la gobierna `.modal-prose` en `input.css` (subtítulos con rombo, viñetas en
+`<li>`, `<strong>`, `<em>`. Su tipografía la gobierna `.modal-prose` en `input.css` (subtítulos en Display con rombo, viñetas en
```

### Propuesta de edición — `DESIGN.md` (4 de 7)

**Sección:** §11.2 Tarjeta estándar

**Motivo:** Tarjetas de Servicios en `bg-surface` con imagen `rounded-2xl` y relleno reducido entre 1024 y 1107 px (D-04-I05).

```diff
@@ -575,1 +579,3 @@
-duration-700 ease-out`. Variantes de fondo en Servicios: `bg-primary/10` y `bg-secondary/10`.
+duration-700 ease-out`. En Servicios (Épica 11 · It. 05) las 8 tarjetas usan `bg-surface` (sin las variantes `/10`) e imagen `rounded-2xl`;
+relleno `p-space-4 lg:px-space-3 min-[1108px]:px-space-4` y rejilla `gap-space-4 lg:gap-space-3 min-[1108px]:gap-space-4` (D-04-I05:
+0 desbordes de título y holgura ≥ 4,19 px de 1024 a 1112 px).
```

### Propuesta de edición — `DESIGN.md` (5 de 7)

**Sección:** §11.3 Botones

**Motivo:** Se cierran las excepciones transitorias de altura (D-05-I01).

```diff
@@ -600,2 +606,2 @@
-miden 48 / 48 px y a 320 px solo «Explorar Servicios» pasa a 2 líneas (aceptado). Excepciones transitorias de la Épica 11:
-los 8 botones «Ver más» de las tarjetas de Servicios (32 px) y los 3 CTAs de planes de Suscripción Floral (40 px) hasta la It. 05.
+miden 48 / 48 px y a 320 px solo «Explorar Servicios» pasa a 2 líneas (aceptado). Desde la Épica 11 · It. 05 no quedan excepciones:
+«Ver más» de Servicios es un botón de contorno de 48 px y los 3 CTAs de planes de Suscripción Floral miden 48 px.
```

### Propuesta de edición — `DESIGN.md` (6 de 7)

**Sección:** §11.5 Galería

**Motivo:** D-01-I05 (09-12-2026): la clienta no aprobó retirar los sobretítulos de la Galería.

```diff
@@ -620,1 +626,4 @@
 controles blancos y anillo `focus-visible:ring-white`.
+**Sobretítulos (excepción, D-01-I05 del 09-12-2026):** la Galería conserva sus sobretítulos de capítulo («Colección Residencial»,
+«Gestos & Recuerdos», «Escenografía Botánica», «Línea Nupcial», «El Oficio Diario», «Experiencia Fluvial») y el del encabezado de
+página; la clienta no aprobó retirarlos. Es la única página del sitio con sobretítulos.
```

### Propuesta de edición — `DESIGN.md` (7 de 7)

**Sección:** §11.6 Tarjetas de planes y hero de Suscripción

**Motivo:** Precios con `tabular-nums`, sin «Plan» ni «Recomendado», botones de 48 px, botón de pausa de 56 px (DT-49) y variantes móviles del hero (DT-27).

```diff
@@ -625,1 +634,5 @@
-sobre la foto. Precios `text-primary dark:text-primary-fixed font-medium`.
+sobre la foto. Precios `text-primary dark:text-primary-fixed font-medium tabular-nums` en Display. Sin sobretítulos «Plan» ni «Recomendado»
+(D-01-I05). Botones de 48 px (`min-h-12`); el destacado, `text-neutral-50 dark:text-on-primary` (6,06:1 y 8,07:1). Hero de la página: `Ramita`
+en la tarjeta; botón de pausa de 56 px (`w-14 h-14 bg-dark-background/65`) con el anillo del Inicio sobre un círculo de 36 px (DT-49): 168
+mediciones con las 4 fotos y sus variantes, mínimos 5,03:1 (capa interior), 4,23:1 (corona) y 4,11:1 (ícono). Variantes `hero-N-movil-828.webp`
+(828 × 1366, recorte central) con `<picture>` solo bajo 768 px y en vertical (DT-27).
```

## `_planificacion/README.md`

### Propuesta de edición — `_planificacion/README.md` (1 de 3)

**Sección:** §12, DT-27

**Motivo:** Corregida en código en la It. 05; la medición formal es de la It. 07.

```diff
@@ -248,1 +248,1 @@
-| DT-27 | Suscripción Floral móvil bajo la meta de D-01: 82 / 82 / 82 en producción tras la fusión (03-12-2026, Lighthouse 13.6.0; LCP 4.654 ms; escritorio 99, CLS 0), le faltan 3 puntos; 81 / 81 / 81 en la vista previa `0d09c90b` (Épica 10 · It. 06). Causa probable [inferido]: `hero-1` de 2752 px sin versión móvil y `hero-2` (306.831 B) pedido en el `load`; LCP real ~1,3 s frente a 4,95 s simulado. Corrección candidata: variantes móviles de las 4 fotos del hero. Brecha registrada por decisión del desarrollador (02-12-2026). | Media | Épica 11 · It. 05 (corrección) e It. 07 (medición) |
+| DT-27 | **Corregida en código; medición en la It. 07** (09-12-2026, Épica 11 · It. 05, D-02-I05). Variantes `hero-1` a `hero-4` de 828 × 1366 (recorte central, mismo encuadre) con `<picture>` bajo 768 px en vertical: bytes del hero a 360 px 457.404 → 175.830 B en la primera vista y 842.040 → 331.514 B las 4 [medido]; PageSpeed de la vista previa `a33e5698`, Suscripción móvil 100 / 98 / 100 (mediana 100, LCP 1,9 s) frente a 91 (LCP 3,5 s) en la It. 04 [medido]. Antecedente: 82 / 82 / 82 en producción tras la fusión de la Épica 10 (LCP 4.654 ms); causa: `hero-1` de 2752 px sin versión móvil y `hero-2` (306.074 B) pedido en el `load`. | Media | Corregida en código; medición en la Épica 11 · It. 07 |
```

### Propuesta de edición — `_planificacion/README.md` (2 de 3)

**Sección:** §12, DT-49

**Motivo:** Suscripción corregida en código con botón de 56 px; verificación en la It. 07.

```diff
@@ -270,1 +270,1 @@
-| DT-49 | **Inicio corregido en código; Suscripción en la It. 05** (08-12-2026, Épica 11 · It. 03, D-01-I03 opción B). El botón de pausa del Inicio lleva el anillo `ring-neutral-50` con `ring-offset-dark-background` sobre un círculo de 36 px dentro de la píldora del control: con Tab, 24 de 24 escenas (4 fotos × 2 temas en 360×740, 768×1024 y 1280×800) con mínimos de 4,62:1 contra el botón y 3,11:1 contra su entorno [render + medido]. Pendiente: el botón `#subscription-hero-toggle` de Suscripción Floral conserva `ring-primary-fixed` (It. 05). Antecedente: anillo de foco `ring-primary-fixed` (#B4F1C1) de los botones de pausa del Inicio y de Suscripción Floral: ≥ 4,25:1 contra el botón, pero 1,00 a 3,09:1 contra la tarjeta clara o fotos claras (bitácora de la Épica 10 · It. 05, §4.2). | Baja | Épica 11 · It. 05 (Suscripción Floral) e It. 07 (verificación) |
+| DT-49 | **Corregida en código; verificación en la It. 07** (Inicio: 08-12-2026, Épica 11 · It. 03; Suscripción Floral: 09-12-2026, It. 05, D-03-I05). Anillo `ring-neutral-50` con `ring-offset-dark-background` sobre un círculo de 36 px. En Suscripción el botón mide 56 px (`w-14 h-14 bg-dark-background/65`) para que la corona de 22 a 27 px quede sobre su fondo, como la píldora del Inicio: 168 mediciones (7 viewports × 4 fotos con sus variantes móviles × 2 temas), mínimos 5,03:1 contra la capa interior, 4,23:1 contra la corona y 4,11:1 el ícono [medido]. Con 44 px y halo, la corona caía sobre la foto (1,03 a 2,98:1). Inicio: 24 de 24 escenas, mínimos 4,62:1 y 3,11:1 [render + medido]. Antecedente: `ring-primary-fixed` daba 1,00 a 3,09:1 contra fotos claras (bitácora de la Épica 10 · It. 05, §4.2). | Baja | Corregida en código; verificación en la Épica 11 · It. 07 |
```

### Propuesta de edición — `_planificacion/README.md` (3 de 3)

**Sección:** §12, DT-53 nueva

**Motivo:** Recorte preexistente del hero de Suscripción a 320×640 (medido en la It. 05; no lo produce la variante móvil).

```diff
@@ -273,1 +273,2 @@
 | DT-52 | En el carrusel de Servicios bajo 768 px, Chrome no re-centra con Tab una tarjeta que ya asoma parcialmente (la 2.ª y la 4.ª); sí lo hace con las ocultas, y la última es alcanzable por snap (`scrollLeft` 814). El foco no queda oculto, así que no incumple WCAG 2.4.11. Corregirlo exige JS fuera del alcance de la It. 04. | Baja | Épica 11 · It. 07 |
+| DT-53 | Hero de Suscripción Floral a 320×640: la tarjeta (668 px) es más alta que el hero (`h-[80vh]` = 512 px) y el `overflow-hidden` recorta 25 px de texto abajo y la `Ramita` arriba (29 px); igual con la foto original, con la variante móvil y con el rombo ✦ anterior, así que es preexistente [medido, Épica 11 · It. 05]. En 360, 412, 740 y 768 px no recorta. Corrección candidata: `min-h-[80vh]` en el hero (cambia la estructura). El botón de pausa (56 px) se superpone al relleno de la tarjeta a 320, 360 y 740 px, sin tapar texto ni controles. | Media | Por decidir |
```
