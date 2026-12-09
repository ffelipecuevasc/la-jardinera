# Iteración 04: Inicio — Secciones de Contenido y Footer

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §5, `DESIGN.md` §2.7, §6, §10, §11.1,
§11.2 y §11.3, la definición de esta épica (§2.2, §2.3 y D-08), las bitácoras de las Iteraciones 01 a 03, la bitácora
de cierre de la Épica 10 (DT-24, DT-25, DT-42, DT-45, DT-48 y DT-50) y el panel «Refinado · escritorio» y «Refinado ·
móvil» de la vista previa. No inventes decisiones.

**Autorización explícita de esta iteración:** `src/pages/index.astro` (secciones Servicios, Suscripción, Galería,
Reseñas y banner), `src/js/modules/carousel.js` (plantilla de la tarjeta de reseña), `src/components/SiteFooter.astro`
(afecta las 6 páginas) y `src/css/input.css`. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Aplicar el sistema refinado a las secciones del Inicio bajo el hero y al footer, corregir los defectos vigentes del
Inicio listados en la definición, §2.2, y resolver DT-50 al rehacer las flechas de la Galería (D-08).

### 1.1 Decisiones aplicables

| ID | Decisión | Estado |
|:---|:---------|:-------|
| D-05 | Secciones del Inicio aprobadas en la vista previa. | Decidido (22-11-2026) |
| D-08 | DT-50 se corrige aquí, al rehacer las flechas de la Galería; la It. 07 la verifica. | Decidido (03-12-2026) |
| D-01-I04 | Confirmación de la clienta de los textos de la §1.2. | Pendiente; los textos no aprobados se conservan |
| D-02-I04 | Objetivo de los botones del banner: ¿«Agendar reunión» y «Contactar WhatsApp» deben quedar en una sola línea en todos los anchos (320 a 1280 px)? La It. 01 midió que hoy se parten en 2 líneas a 1280 px. Se decide con el resultado del barrido de la Tarea 0. | Pendiente; lo decide el desarrollador |

### 1.2 Cambios de texto (requieren D-01-I04)

Textos verificados en `index.astro` el 03-12-2026 [código].

| Ubicación | Actual | Propuesto |
|:----------|:-------|:----------|
| Servicios, sobretítulo | «¿En qué te ayudamos hoy?» | Se retira |
| Suscripción, píldora | «La Jardinera» | Se retira |
| Galería, sobretítulo | «Galería Editorial» | Se retira |
| Reseñas, sobretítulo | «Testimonios Reales» | Se retira |
| Banner, píldora | «Reserva con antelación» | Pasa a nota bajo el párrafo, con ícono de calendario |
| Banner, botón | «Contactar WhatsApp» | «Contactar por WhatsApp» |
| Reseñas, calificación | «4.9» (cifra visible y texto `sr-only`) | «4,9» (`AGENTS.md` §0, formato local) |
| Servicios, números | «01» a «04» | Se retiran |

Los textos alternativos de Suscripción y de la Galería del Inicio **ya no forman parte de esta iteración**: la Épica 10
los pasó a español (DT-42) y el de `suscripcion-taller` lo aprobó el desarrollador el 02-12-2026. Se conservan tal cual;
la It. 06 parte de ellos.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

1. Build, SHA-256 del script del tema, capturas de las secciones en los 7 viewports × 2 temas [medido] [render].
2. Altura total del Inicio en 390 px (10.057 px al 22-11-2026, antes de la Épica 10; se remide aquí) [medido].
3. Caja en render de los 4 enlaces de ícono de la Galería (DT-50: 40 × 40, 36 × 40, 30 × 40 y 40 × 40 px a 1280 px al
   cierre de la Épica 10) y de los botones anterior/siguiente de las reseñas (`w-10 h-10` en el código), en 360 y
   1280 px [medido].
4. **Banner: botones en 2 líneas (hallazgo de la It. 01; bitácora de la It. 01, §5.3, hallazgo 2).** A 1280 px
   «Agendar Reunión» (205 × 68 px) y «Contactar WhatsApp» (227 × 68 px) se parten en 2 líneas. Con `text-wrap` anulado
   y el titular con su fuente anterior siguen igual, así que no lo causó la It. 01. Medir el banner con un barrido
   cada 4 px entre 320 y 1280 px, en claro y oscuro, y registrar en qué anchos cada botón se parte en 2 líneas, con su
   ancho, su alto y su número de líneas por ancho [medido]. Con ese resultado el desarrollador decide D-02-I04 (§1.1).
   **Criterio de salida:** el resultado medido del barrido registrado en la bitácora y 0 desbordes horizontales del
   banner y de la página en todo el barrido.

### Tarea 1: Servicios [código]

1. Encabezado con `EncabezadoSeccion` (centrado), sin sobretítulo.
2. Tarjetas editoriales sin caja, sin borde ni sombra: imagen 4/5 con `rounded-2xl`, la categoría como etiqueta en
   píldora sobre la foto (abajo a la izquierda, fondo `surface/90`, ícono de trazo), título con `headline-md` (25 / 29 px, D-06-I01),
   descripción de 15 px y pie con línea fina, etiqueta en `primary` y flecha que se desplaza al pasar el cursor. El
   título de cada tarjeta sigue siendo `<h3>`, bajo el `<h2>` de la sección (DT-25, Épica 10; corregido en el cierre: la
   especificación decía `<h2>`).
3. Bajo 768 px: carrusel horizontal con `snap-x snap-mandatory`, tarjetas de 78 % de ancho y sin barra visible
   (`hide-scrollbar`), mismo patrón que el carrusel de reseñas. Las 4 tarjetas siguen siendo enlaces del DOM, en el mismo
   orden, con el `aria-label` de «Descubrir más servicios» intacto (DT-48).

### Tarea 2: Suscripción [código]

1. Título sin píldora; el primer párrafo como entrada (18 px, `on-surface`); los dos siguientes en 16 px.
2. La frase «Quien empieza a vivir con flores, difícilmente quiere volver a vivir sin ellas.» como cita en
   `<blockquote>` con Display itálica de 26 px y la `Ramita` en `secondary` encima. Sin borde lateral de color.
3. Insignia flotante «Florería Fresca» con medallón `secondary-container` e ícono de trazo; bajo 768 px se coloca bajo
   la foto en vez de ocultarse. Desde 768 px conserva la posición que corrigió la Épica 10 (DT-45: `md:right-0
   lg:-right-6`, sin desborde en 768, 900 y 1023 px).
4. Botón «Explorar las suscripciones» en `secondary`, píldora, con flecha.

### Tarea 3: Galería [código]

1. Encabezado alineado a la izquierda con `EncabezadoSeccion`; entrada a la derecha.
2. Mosaico sin huecos: `grid-cols-12` con altura de fila fija (460 px en escritorio, 380 px bajo 768 px) y tramos 7/5 y
   5/7.
3. Leyendas sobre un degradado inferior propio de la tarjeta (no es el hero: aquí el degradado está permitido, como hoy)
   con descripción en `neutral-50/85` en vez de `dark-neutral-100`; contraste ≥ 4,5:1 medido sobre las 4 fotos.
4. **Flechas (DT-50):** círculo de 48 px que no se encoge dentro del `flex` (la causa medida de los 30 a 40 px), con el
   `aria-label` «Ver … en la Galería» que dejó la Épica 10 (DT-24) sin cambios. Caja en render ≥ 44 × 44 px en los 7
   viewports.
5. Botón de Instagram de contorno, en píldora.

### Tarea 4: Reseñas [código]

1. Encabezado a la izquierda y la insignia de Google a la derecha, con la cifra en Display de 46 px.
2. Tarjeta (`carousel.js`): comillas de apertura «“» decorativas en `secondary` (`aria-hidden`), estrellas, texto en
   Noto Serif itálica de 17 px, autor con avatar de inicial alternando verde y rosa, y fecha con «· Google». Se retira
   el logotipo de Google de cada tarjeta (queda en la insignia). Las estrellas conservan el `role="img"` y los SVG su
   `aria-hidden` (DT-24).
3. Botones anterior/siguiente en círculo de 44 px (hoy `w-10 h-10`, 40 px [código]). El nombre de la tarjeta sigue
   siendo `<h3>` (DT-25).

### Tarea 5: Banner «¿Planeando un evento especial?» [código]

1. Fondo `primary-brand` sólido con un brillo radial suave arriba a la derecha y la textura `.bg-noise`, **igual en
   ambos temas** (bloque de contraste fijo, Patrón B de `DESIGN.md` §2.7). Desaparece el degradado a
   `primary-container` / `primary-fixed`.
2. `IlustracionTallos` detrás, en la esquina superior derecha, sin pasar bajo el texto.
3. «especial» en itálica `secondary-container`; botón «Agendar reunión» en `neutral-50` con texto `on-primary-fixed`;
   botón de WhatsApp de contorno `neutral-50/55`. Contraste ≥ 4,5:1 en todo el texto (hoy, desde 1,58:1).

La It. 05 aplica este mismo tratamiento a `FranjaBeneficios` (Tarea 2 de la It. 05).

### Tarea 6: Footer (6 páginas) [código]

1. Marca con «La *Jardinera*» en Display y la frase de filosofía; botones sociales de 44 px en círculo.
2. Barra inferior nueva bajo la rejilla, con línea fina: «© 2026 La Jardinera Florería · Valdivia, Región de Los Ríos» a
   la izquierda y «Desarrollado por Felipe Cuevas» a la derecha. El crédito sale de la columna 1. Esta barra recibe el
   sello de origen en la Iteración 06.
3. Enlaces generados desde `NAVEGACION`, con el estado activo intacto. Los títulos de columna siguen siendo `<h2>`
   (DT-25).

### Tarea 7: Verificación y registro

1. Build; render de las secciones en los 7 viewports × 2 temas; altura del Inicio en 390 px antes y después [medido].
2. Contraste medido del banner, de las leyendas y de las tarjetas en ambos temas [medido].
3. DT-50: caja en render de las 4 flechas y de los botones de reseñas en los 7 viewports, todas ≥ 44 × 44 px [medido].
4. Interacciones: carrusel de reseñas (botones, contador, progreso), carrusel de servicios con teclado y táctil.
5. Árbol de encabezados del Inicio y del footer sin saltos, igual al de la Épica 10 [render].
6. Banner: repetir el barrido de la Tarea 0 (punto 4) con el texto y los estilos finales (incluido «Contactar por
   WhatsApp» si D-01-I04 lo aprueba), en claro y oscuro, y compararlo con el de la Tarea 0 [medido]. Resultado
   conforme a D-02-I04 y 0 desbordes horizontales.
7. Bitácora, línea en `estado-actual.md`, propuestas -/+ (`DESIGN.md` §2.7 Patrón C → banner del Inicio en Patrón B,
   §6, §10, §11.2; `_planificacion/README.md` §12, fila de DT-50 «resuelta en código, verificación en la It. 07») y
   mensaje de commit:
   `Épica 11 - Iteración 04: secciones del Inicio, banner sólido, footer refinado y flechas de 48 px (DT-50).`

---

## 3. Auditoría de No-Regresión e Invariantes

* Mismo orden de secciones del Inicio y los mismos destinos de enlace.
* Footer: un solo componente, `aria-current` correcto en las 5 páginas indexables y ninguno en la 404.
* Lo resuelto por la Épica 10 sigue resuelto: DT-24, DT-25, DT-42, DT-45 y DT-48.
* `FranjaBeneficios` (Servicios, Suscripción, Galería) no se toca aquí: Iteración 05.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Contraste del banner**
    * **Dado** el banner en claro y oscuro,
    * **Entonces** todo su texto y sus botones miden ≥ 4,5:1 y el bloque se ve igual en ambos temas.
* **Escenario 2: Mosaico**
    * **Dado** 1024 y 1280 px,
    * **Entonces** las dos filas de la Galería tienen la misma altura y no hay huecos.
* **Escenario 3: Móvil más corto**
    * **Dado** el Inicio en 390 px,
    * **Entonces** su altura total es menor que la de la Tarea 0 y los 4 servicios se recorren con el carrusel.
* **Escenario 4: Sin sobretítulos**
    * **Entonces** ningún H2 del Inicio tiene un sobretítulo encima (salvo los textos rechazados en D-01-I04).
* **Escenario 5: Accesibilidad (DT-50)**
    * **Entonces** las flechas de la Galería conservan su nombre accesible y miden ≥ 44 × 44 px en render, igual que
      todos los controles de la sección, en los 7 viewports.