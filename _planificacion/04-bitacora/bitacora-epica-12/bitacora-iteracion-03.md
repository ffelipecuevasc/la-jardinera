# Bitácora de Ejecución - Épica 12 - Iteración 03 - Fases A (preparatoria) y B (paleta, logotipo y clases)

**Fecha de ejecución:** 14-12-2026
**Agente:** Claude Code
**Rama y base:** `feat/tema-vino-oro` sobre `f47411a` [medido: `git status` limpio al iniciar].
**Objetivo de la Fase A:** dejar listas, con el diseño permanente **idéntico**, las tres piezas que la paleta de la It. 03 no logra solo con variables: un token propio para el texto del botón dorado (D-14), el marco dorado del banner y la selección de texto por variables. La paleta, el logotipo, el cambio de clases y las mediciones de contraste son la **Fase B**.
**Estado:** ✅ Fase A implementada y verificada con la temporada apagada (código y render). 🕒 Pendiente del desarrollador: aplicar la propuesta A de `propuestas-it03.md` (`tailwind.config.js`) antes de la Fase B. La línea de `estado-actual.md` queda para el cierre de la iteración (se pidió no tocarlo en esta fase). El repositorio queda con `TEMPORADA_ACTIVA = null`.

Etiquetas: [código] confirmado por lectura o búsqueda en el código; [medido] salida de un comando o de una medición; [render] confirmado en el navegador del agente (Edge sin cabeza, `http://localhost:4331`); [informado] dicho por el desarrollador. Lo no medido va como 🕒 PENDIENTE.

---

## 1. Resumen ejecutivo

* **Token `on-primary-brand`:** variable `--color-on-primary-brand: 248 247 243` en `:root`, con el valor de `neutral-50`. Ninguna clase del marcado cambió; la clase `text-on-primary-brand` llega con la propuesta A (`tailwind.config.js`) y se usa en la Fase B [código, medido].
* **Marco del banner:** `.bg-brillo` (el velo interior que comparten el banner del Inicio y `FranjaBeneficios`) dibuja un `outline` de 1 px con desplazamiento −1 px, leído de `--color-banner-line` y `--banner-line-alpha` (0 % en el diseño permanente). Probado una vez con magenta opaco, solo en local y revertido: se ve de 1 px en los dos bloques, sigue las esquinas redondeadas y no desplaza el layout [render].
* **Selección de texto:** una sola regla `::selection` que lee `--color-selection-bg`, `--selection-bg-pct` y `--color-selection-text` (valores del claro en `:root` y del oscuro en `.dark`). El resultado calculado es idéntico al anterior en ambos modos [render, `getComputedStyle(el, '::selection')`].
* **ADR-006:** corregida la viñeta «Apagada (`null`)»: el CSS lleva 15 apariciones inertes de `vino-oro` (los selectores `:is(.dark *, .vino-oro *)`); lo que debe ser 0 es el HTML y los demás recursos [medido].
* **Hallazgo propio (corregido en la fase):** en modo de colores forzados (Windows en alto contraste) el navegador pinta de negro opaco un `outline` aunque su color sea transparente. Sin remedio, el marco habría aparecido en el diseño permanente para esas personas; se agregó una regla `@media (forced-colors: active)` que lo quita [render: emulación de colores forzados] (§4.3).
* **Verificación [render] de las 84 combinaciones** (6 páginas × 7 viewports × 2 temas): 84 de 84 capturas idénticas píxel a píxel a la referencia; estilo calculado idéntico salvo **una** propiedad de **un** elemento por bloque (`outline-color` de `.bg-brillo`, que pasa de «el color del texto» a «verde transparente»); `_site/` difiere de la línea base solo en el CSS y en el nombre del CSS dentro del HTML.

## 2. Línea base (Tarea 0)

| Dato | Valor | Etiqueta |
|:--|:--|:--|
| `pnpm run build:cf` sobre `f47411a` | Código 0, «6 page(s) built in 6.54s»; CSS `Ramita.B6fENkoO.css`, 57.148 B | [medido] |
| Copia de `_site/` fuera del repositorio | 201 archivos, en la carpeta de trabajo del agente | [medido] |
| SHA-256 del script del tema (texto entre `<script>` y `</script>`, 700 caracteres) | `65A74ED8017D1A2F7C9D3801BCE83298AE616A88AECDD4159233980137958A67`, idéntico en las 6 páginas; 1 `<script>` sin `src` por página | [medido] |
| Constante de temporada | `export const TEMPORADA_ACTIVA = null;` | [código] |
| 84 volcados de estilo calculado y 84 capturas de referencia | **Se reutilizan los de la It. 02 con la temporada apagada** (`.playwright-mcp/ap02-*`, 84 `.json` y 84 `.png`, mismo método de la It. 01: 21 propiedades de color, 16 variables y geometría por elemento; claro/oscuro con `classList`; movimiento reducido; transiciones terminadas; 700 ms de espera) | [render] |
| Validación de esa referencia contra el `_site/` de `f47411a` | Se volvieron a tomar 2 combinaciones sobre este `_site/` antes de editar: Inicio 320 px claro (JSON y PNG **idénticos byte a byte** a `ap02`) e Inicio 1280 px oscuro (PNG idéntico; JSON idéntico salvo el ancho de `#carousel-progress-thumb`, 72,7 contra 70,4 px: el indicador de la It. 01 §4.2) | [render] |
| Selección de texto, línea base | Antes de editar, en un párrafo del Inicio: claro `color(srgb 1 0.760784 0.776471 / 0.7)` con texto `rgb(25, 28, 25)`; oscuro `color(srgb 0.501961 0.321569 0.337255 / 0.85)` con texto `rgb(248, 247, 243)` | [render] |
| Marco, línea base | `.bg-brillo` antes de editar: `outline: 3px none rgb(248, 247, 243)`, `box-shadow: none`, `border-radius: 0px`; su contenedor: `rounded-2xl` (16 px), `overflow: hidden`, `shadow-xl` | [render] |

Por qué no se recapturó la referencia completa: el único cambio entre la It. 02 y `f47411a` es `darkMode: ['variant', '&:is(.dark *, .vino-oro *)']` en `tailwind.config.js`, que con la temporada apagada no cambia ninguna regla que coincida (It. 02 §4.4). La muestra de arriba lo confirma, pero **no es una recaptura de las 84** (§6, reserva 1).

## 3. Cambios realizados (por archivo)

| Archivo | Cambio | Líneas |
|:--|:--|:--|
| `src/css/tokens.css` (CRLF, sin BOM) | **`:root`:** `--color-on-primary-brand: 248 247 243` (después de `primary-brand-block`); `--color-banner-line: 49 105 68` y `--banner-line-alpha: 0%`; `--color-selection-bg: 255 194 198`, `--selection-bg-pct: 70%` y `--color-selection-text: 25 28 25`. **`.dark`:** `--color-selection-bg: 128 82 86`, `--selection-bg-pct: 85%` y `--color-selection-text: 248 247 243`. `.vino-oro` y `.vino-oro.dark` siguen vacíos | +23 |
| `src/css/input.css` (CRLF, con BOM) | `::selection` y `.dark ::selection` se reemplazan por **una** regla `::selection` que lee las 3 variables de selección; `.bg-brillo` suma `border-radius: inherit`, `outline: 1px solid rgb(var(--color-banner-line) / var(--banner-line-alpha))` y `outline-offset: -1px`; regla nueva `@media (forced-colors: active) { .bg-brillo { outline: none; } }` | +22 / −7 |
| `_planificacion/04-bitacora/decisiones-tecnicas.md` (CRLF, sin BOM) | Solo la viñeta «Apagada (`null`)» de las Consecuencias del ADR-006 | +5 / −2 |
| `_planificacion/04-bitacora/bitacora-epica-12/` | Esta bitácora y `propuestas-it03.md` | nuevos |

Ningún `.astro`, ningún `.js`, ningún archivo protegido. `git diff --stat`: 3 archivos modificados, 50 inserciones y 9 eliminaciones [medido].

### 3.1 Decisiones de diseño del marco

* **Por qué `outline` y no `box-shadow`.** La indicación era evaluar si la sombra de `.bg-brillo` la pisaría `shadow-xl`. En el marcado real, `shadow-xl` está en el **contenedor** (`div.relative.isolate…rounded-2xl…shadow-xl`, `index.astro:679` y `FranjaBeneficios.astro:13`) y `.bg-brillo` es un `<div class="absolute inset-0 …">` hijo suyo, que no lleva ninguna utilidad de sombra [código]. Una `box-shadow` inset en `.bg-brillo` habría funcionado hoy. Se eligió `outline` con `outline-offset: -1px` porque: (1) no ocupa espacio y no mueve el layout; (2) ninguna utilidad de sombra o anillo de Tailwind (`shadow-*`, `ring-*`, que escriben `box-shadow`) puede pisarlo si alguien las agrega a ese elemento; (3) sigue el `border-radius` en los navegadores actuales (medido en Edge, ver §4.2).
* **`border-radius: inherit`.** `.bg-brillo` mide lo mismo que su contenedor (medido: 1200 × 336 y 280 × 524 px, ambos con el mismo origen). Sin heredar el radio, las esquinas de la línea quedarían rectas y el `overflow-hidden` del contenedor las recortaría. Con el valor heredado (16 px) el fondo del velo se recorta igual que antes, porque el contenedor ya lo recortaba: no cambia ningún píxel.
* **Dos variables y no una.** `--color-banner-line` (tres componentes RGB, como los demás tokens) y `--banner-line-alpha` (porcentaje) permiten que la temporada ponga dorado al 100 % (o al valor que decida) sin salirse del formato de `tokens.css`. El diseño permanente usa 0 %.
* **Una regla de selección y no dos.** El resultado es el mismo y la temporada solo redefine variables. Con la regla anterior `.dark ::selection`, la temporada en modo claro habría seguido la selección del modo claro (D-15; riesgo de la definición §8, It. 02 §4.6).

## 4. Verificación (`TEMPORADA_ACTIVA = null`)

### 4.1 Compilación y `_site/`

| Comprobación | Resultado | Etiqueta |
|:--|:--|:--|
| Build sin errores | Código 0, 6 páginas; CSS final `Ramita.C5byuWiZ.css`, **57.346 B** (+198 B frente a los 57.148 B de la base) | [medido] |
| Archivos de `_site/` | 201 contra 201: cambia solo el nombre del CSS (`B6fENkoO` → `C5byuWiZ`) y, por referenciarlo, los 6 HTML | [medido] |
| HTML contra la base | Las 6 páginas idénticas **salvo el nombre del CSS** (0 otras diferencias) | [medido] |
| CSS regla a regla | 603 reglas en la base y 602 en el nuevo. **Solo en la base (7):** `:root` y `.dark` (sin las variables nuevas), `::selection` y `::-moz-selection` con `secondary-container`, `.dark ::selection` y `.dark ::-moz-selection`, y `.bg-brillo` sin marco. **Solo en el nuevo (6):** `:root` (+6 variables) y `.dark` (+3), `::selection` y `::-moz-selection` leyendo variables, `.bg-brillo` con `border-radius: inherit`, `outline` y `outline-offset`, y `@media (forced-colors:active){.bg-brillo{outline:none}}`. Las otras 596 son idénticas y el orden de las comunes es igual (603 − 7 + 6 = 602) | [medido] |
| Variables | `:root` pasa de 64 a 70 y `.dark` de 10 a 13; 0 variables quitadas, 0 cambiadas, 6 y 3 nuevas (las de §3) | [medido] |
| Apagada, sin rastro | `vino-oro`: 0 apariciones en los 6 HTML y 0 en los demás archivos de `_site/` (201 archivos escaneados por bytes); **15 apariciones en el CSS**, todas `:is(.dark *,.vino-oro *)` de las variantes `dark:` (iguales en la base) | [medido] |
| Invariantes de `AGENTS.md` §7 | 0 `style="`, 0 `onclick`, 0 `<style`, 0 `href="#"`, 1 `<script>` sin `src` por página con el SHA-256 de la base en las 6, 0 IDs duplicados | [medido] |
| Lista de exclusión (definición §2.6), con límites de palabra | `_site/`: 0 coincidencias (20 archivos de texto por extensión y los 201 por bytes); `src/`: 35 archivos, 0; 0 nombres de archivo o carpeta | [medido] |
| Hexadecimales fuera de `tokens.css` | Las líneas agregadas en `src/` con hexadecimal son 6, todas comentarios de `tokens.css`; 0 `rgb()` literales agregados. Fuera de `tokens.css` solo quedan el `#FFC2C6` de `SelloOrigen.astro` (comentario, grupo c) y los 4 `#000` de las máscaras de `.carousel-fade` (grupo c), como en la It. 01 | [medido] |
| Constante | `export const TEMPORADA_ACTIVA = null;` | [medido] |
| Consola del navegador | 23 mensajes en la sesión, 0 errores y 0 advertencias | [render] |

### 4.2 Render: 84 combinaciones y prueba del marco

La comparación de las 84 se hizo con la compilación `Ramita.C4Q0-TYA.css` (la de §4.3 sin la regla de colores forzados); ver §4.3 para lo que se repitió con la compilación final.

| Comprobación | Resultado | Etiqueta |
|:--|:--|:--|
| 84 capturas contra la referencia | **84 de 84 idénticas píxel a píxel** (0 píxeles distintos), incluida la Galería | [render] |
| 84 volcados de estilo calculado | 28 idénticos (todas las de Contacto y 404, que no usan `.bg-brillo`). Las otras 56 (Inicio, Servicios, Suscripción Floral y Galería × 7 viewports × 2 temas) difieren en **una sola propiedad de una sola fila** cada una: `outline-color` del `div.bg-brillo`, de `rgb(248, 247, 243)` (el color del texto heredado, con `outline-style: none`) a `rgba(49, 105, 68, 0)` (transparente). No hay ninguna otra diferencia de estilo, de variable ni de geometría salvo la de abajo | [render] |
| Geometría | Una sola: `#carousel-progress-thumb` del Inicio a 768 px (claro y oscuro), de 43 a 43,1 px: el indicador de la It. 01 §4.2 | [render] |
| Lectura estricta de «estilo calculado idéntico» | **No es literal:** el `outline-color` de `.bg-brillo` cambia en 4 páginas, porque el marco existe en el CSS aunque no se vea. Cualquier técnica de marco (outline, sombra, borde, fondo) cambia al menos una propiedad medida; esta cambia una sola y es invisible | [render] |
| Selección de texto, después (la línea base se midió solo en el Inicio, antes de editar; las demás páginas se compararon con ese valor, porque la regla era global) | Inicio, Servicios, Suscripción Floral, Contacto y 404: claro `color(srgb 1 0.760784 0.776471 / 0.7)` y texto `rgb(25, 28, 25)`; oscuro `color(srgb 0.501961 0.321569 0.337255 / 0.85)` y texto `rgb(248, 247, 243)`: **idénticos a la línea base** en ambos modos. La Galería lee otros valores (claro `rgba(49, 105, 68, 0.2)` con texto `rgb(49, 105, 68)`; oscuro `rgba(140, 199, 154, 0.2)` con `rgb(140, 199, 154)`) porque su `<body>` lleva `selection:bg-primary/20 selection:text-primary` (`galeria.astro:9`); esa regla no cambió (el CSS compilado no la toca). Hallazgo, §5 punto 1 | [render] |
| **Prueba del marco con color visible** (solo local, revertida) | Con `--color-banner-line: 255 0 255` y `--banner-line-alpha: 100%`: ver la tabla siguiente | [render] |

**Prueba del marco (magenta opaco, ya revertida).** Se midió por píxeles en capturas del viewport (320 × 1000) y del elemento `.bg-brillo` (1280 × 800):

| Bloque | Viewport y tema | Marco medido |
|:--|:--|:--|
| Banner del Inicio | 1280 px, claro y oscuro | Línea de 1 px en los 4 bordes (filas 0 y 335, columnas 0 y 1199 de la captura del elemento); la fila superior empieza en x = 14: sigue la esquina de 16 px |
| Banner del Inicio | 320 px, claro y oscuro | Filas 100 y 739, columnas 20 y 299 (rect del bloque: x 20–300, y 100,2–740,2); la fila superior empieza en x = 34 (esquina redondeada); 0 píxeles magenta fuera del bloque |
| `FranjaBeneficios` (Servicios) | 1280 px, claro y oscuro | Idem: 1 px en los 4 bordes, esquina redondeada |
| `FranjaBeneficios` (Servicios) | 320 px, claro | Filas 101 y 624, columnas 20 y 299 (rect: x 20–300, y 100,75–624,75); esquina redondeada; 0 píxeles fuera del bloque |
| Layout | En los 6 volcados con el marco visible, la geometría de las filas del banner y de la franja (y de todo lo que las rodea) es igual a la referencia. Las únicas diferencias de geometría son de 0,3 a 0,4 px de ancho en filas que están lejos de esos bloques (en el Inicio, a y ≈ 4142 px con 1280 px de ancho y a y ≈ 6058 px con 320 px) y aparecen igual contra la compilación sin marco visible, así que no vienen del marco | [render] |
| Estilo del elemento | `outline: 1px solid rgb(255, 0, 255)`, `outline-offset: -1px`, `border-radius: 16px`; el overlay y su contenedor miden lo mismo | [render] |

La prueba se revirtió: `--color-banner-line: 49 105 68` y `--banner-line-alpha: 0%` [código]; el CSS volvió al mismo contenido (`Ramita.C4Q0-TYA.css`, 57.291 B) y 0 apariciones de «255 0 255» o «PRUEBA» en `src/` [medido].

### 4.3 Colores forzados y compilación final

* **Hallazgo:** con la compilación `C4Q0-TYA` (sin regla de colores forzados), con `forcedColors: active` emulado, el `outline` de `.bg-brillo` se calculó como `1px solid rgb(0, 0, 0)`: el navegador sustituye por un color opaco del sistema el color de un `outline`, aunque el nuestro fuera transparente. Era un marco visible nuevo para quien usa alto contraste [render, emulación].
* **Corrección:** `@media (forced-colors: active) { .bg-brillo { outline: none; } }`, de 55 bytes en el CSS minificado. Con la compilación final y colores forzados: `outline: 3px none rgb(0, 0, 0)` (sin marco); sin colores forzados: `1px solid rgba(49, 105, 68, 0)`, `outline-offset: -1px`, `border-radius: 16px` [render].
* **Compilación final** (`C5byuWiZ`, +55 B exactos sobre `C4Q0-TYA`: 57.346 contra 57.291 B): la regla nueva no coincide sin colores forzados. Se repitieron 6 combinaciones de las 84 como comprobación (Inicio 1280 px claro y oscuro; Servicios 320 px claro y oscuro; Galería 1024 px claro y oscuro): los 6 volcados son **idénticos byte a byte** a los de la pasada de las 84; de las 6 capturas, 5 idénticas y 1 distinta (Inicio 1280 claro: 368.941 píxeles, nivel máximo 41, dentro del Hero, y es la **misma cifra** que la It. 01 §4.4 midió como ruido de decodificación de fotos en esa misma combinación); al recapturarla, 0 píxeles distintos contra la referencia [render].
* Un cambio posterior, solo de un comentario de `input.css` (para no escribir un `rgb(0, 0, 0)` literal), dejó el CSS compilado con el mismo nombre de archivo, `C5byuWiZ` [medido].

## 5. Hallazgos y deuda fuera de alcance (no corregidos aquí)

1. **La Galería tiene su propia selección de texto.** `galeria.astro:9` pone `selection:bg-primary/20 selection:text-primary` en el `<body>`, que gana a la regla global dentro de esa página. Con la temporada, `primary` pasa a dorado y esa selección sigue a `primary` por sí sola; pero no lee las variables de selección que creó esta fase, así que la Fase B debe decidir si la Galería se queda así (selección dorada translúcida) o se alinea con las demás páginas. No cambió nada aquí.
2. **Los `.bg-brillo` son velos interiores, no los contenedores.** El marco se dibuja en el hijo `absolute inset-0` del bloque. Está bajo la textura `.bg-noise` (`opacity-20`, `mix-blend-overlay`) y el contenido (`z-10`): el dorado de la Fase B quedará apenas modulado por el ruido, a ~20 %. Se verá en la Fase B; si no convence, el cambio es de una línea en `input.css`.
3. **El arnés bloquea `location` en `browser_evaluate`** (`revisar-evaluate-playwright.mjs`). Se identificó cada página por `document.title`. Sin efecto en los datos.
4. **Quedó sin recomprobar**: el envío del formulario, el menú móvil, los modales y el Lightbox (ninguna clase ni regla de esos componentes cambió; ver §6).
5. **`_planificacion/02-arquitectura/stack-tecnologico.md` §2** (pendiente de la It. 01 §7.9) no se tocó.

## 6. Reservas

1. **La referencia de las 84 combinaciones es la de la It. 02, no una recaptura sobre `f47411a`.** Se validó con 2 combinaciones tomadas sobre el `_site/` de esta base (§2); lo demás se da por equivalente porque el único cambio de código entre ambas es la variante `dark:` ampliada, que con la temporada apagada no coincide con nada. Si se quiere una referencia propia de las 84, hay que recapturarla.
2. **Las 84 combinaciones se midieron con `C4Q0-TYA`, no con la compilación final `C5byuWiZ`.** La diferencia es una regla dentro de `@media (forced-colors: active)`; se comprobó con 6 combinaciones, no con las 84 (§4.3).
3. **Solo Edge sin cabeza.** No hay medición en Firefox, Safari ni dispositivos reales. Los colores forzados se **emularon** (`forcedColors: active`); no se probó el modo de alto contraste real de Windows.
4. **El marco se midió solo con magenta opaco.** El color y la opacidad finales son de la Fase B; no se comprobó contraste ni legibilidad de ningún marco dorado.
5. **«Idéntico» tiene un matiz medido:** una propiedad calculada (`outline-color` del velo) cambió en 4 páginas, de forma invisible (§4.2). Las capturas son idénticas.
6. **Modo oscuro por `classList`** (método de la It. 01), no con el botón de tema; el botón y el script de arranque no se tocaron.
7. **La prueba del marco se hizo con el servidor de vista previa local** sobre un `_site/` compilado con el color de prueba; después se recompiló el estado final (`C5byuWiZ`) y se detuvo la vista previa.
8. **`estado-actual.md` no se actualizó** (indicación de esta fase): la línea va al cerrar la iteración.

## 7. Archivos modificados y propuestas para archivos protegidos

* **Modificados:** `src/css/tokens.css`, `src/css/input.css`, `_planificacion/04-bitacora/decisiones-tecnicas.md` (viñeta del ADR-006).
* **Creados:** esta bitácora y `_planificacion/04-bitacora/bitacora-epica-12/propuestas-it03.md`.
* **Propuestas -/+ (sin aplicar):** A. `tailwind.config.js` (1 línea `-`: ancla `primary-brand-block`; +2 líneas: comentario y `"on-primary-brand"`); B. `DESIGN.md` (7 líneas `-` en 3 bloques: §2.1 dos veces y §12.5). Las 8 líneas `-` se verificaron por programa como idénticas a la línea completa del archivo actual y con una única coincidencia [medido]. Orden: la A es requisito de la Fase B.
* **Para la Fase B (pasadas de clases, no hechas aquí):** `text-neutral-50` → `text-on-primary-brand` en `index.astro:82` (botón «Explorar Servicios») y `suscripcion-floral.astro:274` (insignia «Más popular»); el resto del texto crema de los bloques oscuros queda en `neutral-50`.

## 8. Mensaje de commit sugerido

`Épica 12 - Iteración 03 (Fase A): variables previas de temporada sin cambio visual.`


---

# FASE B: paleta, logotipo de temporada y clases de texto de marca

**Fecha de ejecución:** 14-12-2026
**Agente:** Claude Code
**Rama y base:** `feat/tema-vino-oro` sobre `e448f5e` [medido: `git log`], árbol limpio al iniciar.
**Estado:** ✅ implementada y verificada con la temporada apagada y encendida (código y render, Edge sin cabeza). 🕒 **No se midió contraste AA** (es la Fase C). El repositorio queda con `TEMPORADA_ACTIVA = null`.
**Precondición:** `tailwind.config.js` tiene la clave `"on-primary-brand": withOpacity('--color-on-primary-brand')` (líneas 83 y 84) [código]: la propuesta A de la Fase A ya estaba aplicada.

## 9. Resumen ejecutivo de la Fase B

* **Clases:** `text-neutral-50` → `text-on-primary-brand` en el botón «Explorar Servicios» (`index.astro:82`) y en la insignia «Más popular» (`suscripcion-floral.astro:274`); 2 comentarios corregidos (`index.astro:678` y `FranjaBeneficios.astro:5`, ahora `primary-brand-block`). Apagada: el color calculado es idéntico [render].
* **Paleta:** `.vino-oro` con **41** variables y `.vino-oro.dark` con **25**, todas con el hexadecimal en el comentario y solo con los valores aprobados que entregó el desarrollador [código, medido en el CSS compilado].
* **Logotipo:** modo nuevo `isotipo-vino-oro` en `scripts/optimizar-imagenes.mjs`; genera `public/logos/la-jardinera-isotipo-vino-oro.webp`, **160 × 116 px, 12.634 B** (≤ 15 KiB), con `CAJA_ISOTIPO` desde `recursos/la-jardinera-vino-oro.png` (3446 × 3504) [medido]. `SiteHeader.astro`: dos `SinTemporada` (una por isotipo permanente) y un `SoloTemporada` con **una** imagen.
* **Apagada:** `_site/` difiere de la base solo en las 2 clases, el comentario del banner, el CSS (y su nombre) y el archivo nuevo `logos/la-jardinera-isotipo-vino-oro.webp`; `<header>` byte a byte idéntico en las 6 páginas; ninguna página referencia el logotipo de temporada; el navegador no lo pide [medido, render].
* **Encendida (solo en local):** barrido de colores calculados de todos los elementos, 6 páginas × 2 modos × 2 viewports (más el Inicio en 7 viewports): **0 colores con matiz verde**. El mismo barrido con la temporada apagada marca 2.576 en el Inicio claro, lo que valida el detector [render].

## 10. Línea base (Tarea 0, temporada apagada)

| Dato | Valor | Etiqueta |
|:--|:--|:--|
| Build sobre `e448f5e` | Código 0, 6 páginas; CSS `Ramita.C5byuWiZ.css`, 57.346 B (el mismo de la compilación final de la Fase A) | [medido] |
| Copia de `_site/` fuera del repositorio | 201 archivos | [medido] |
| SHA-256 del script del tema | `65A74ED8017D1A2F7C9D3801BCE83298AE616A88AECDD4159233980137958A67`, idéntico en las 6 páginas, 1 `<script>` sin `src` por página | [medido] |
| Referencia de render | Se usan los volcados y capturas de la Fase A (`n03-*`, que eran idénticos a `ap02-*`) | [render] |

## 11. Cambios realizados (por archivo)

| Archivo | Cambio | Líneas |
|:--|:--|:--|
| `src/css/tokens.css` | Bloques `.vino-oro` (41 variables) y `.vino-oro.dark` (25), con cabeceras nuevas. Sin tocar `:root` ni `.dark` | +103 / −4 |
| `src/components/SiteHeader.astro` | Import de `SinTemporada` y `SoloTemporada`; el logotipo en tres envoltorios (dos `SinTemporada`, uno por isotipo, con sus comentarios afuera, y un `SoloTemporada`). Solo el logotipo | +10 / −4 |
| `src/pages/index.astro` | `:82` `text-neutral-50` → `text-on-primary-brand`; `:678` comentario | +2 / −2 |
| `src/pages/suscripcion-floral.astro` | `:274` `text-neutral-50` → `text-on-primary-brand` | +1 / −1 |
| `src/components/secciones/FranjaBeneficios.astro` | `:5` comentario (`primary-brand-block`) | +1 / −1 |
| `scripts/optimizar-imagenes.mjs` | Modo `isotipo-vino-oro` (documentado en la cabecera y en el texto de uso) | +21 / −1 |
| `public/logos/la-jardinera-isotipo-vino-oro.webp` (nuevo) | Isotipo de la variante B, 12.634 B | nuevo |
| `propuestas-it03.md` y esta bitácora | Ampliados | — |

`src/css/input.css`, `tailwind.config.js` y todo archivo protegido: sin cambios. `src/data/temporada.js` se editó solo para encender la temporada en local y quedó **byte a byte igual a `HEAD`** (hash `51e7ec3…` igual al de `HEAD`; `git diff` vacío). Nota: `git status` lo sigue listando como modificado por un efecto de `core.autocrlf` (aviso «LF will be replaced by CRLF»), sin diferencias de contenido.

### 11.1 Cómo se escribió la paleta

Los tripletes RGB se generaron por programa desde la tabla de hexadecimales (no a mano), y el hexadecimal va en el comentario de cada variable. Reglas aplicadas:

* **Todo token que `.dark` redeclara se escribe en ambos bloques de temporada** (`.vino-oro` va después de `.dark` y, con igual especificidad, gana en modo oscuro). Son los 9 reactivos que el desarrollador dio con dos valores (`background`, `surface`, `surface-container-low`, `surface-container`, `surface-container-high`, `on-surface`, `on-surface-variant`, `on-background`, `primary`) y las 3 variables de selección de la Fase A.
* **`on-primary-container` se omite**, como se indicó: `.dark` lo redeclara (`180 241 193`, verde), así que en la temporada **sigue con su valor verde** en ambos modos. No hay ninguna clase que lo use [código: 0 usos en `src/`; barrido: 0 elementos con ese color], pero queda como variable verde en el CSS (se suma a la deuda DT-63).
* **Un valor que no cambia entre claro y oscuro se escribe solo en `.vino-oro`**; el oscuro lo hereda. Los que cambian (13 tokens fijos y `banner-line`) están en los dos bloques.
* **No se inventó ningún valor.** Variables nuevas de la fase: `--color-on-primary-brand` (3A0A13), `--color-banner-line` (E2C07E / D4B06C) con `--banner-line-alpha: 100%`, y la selección (fondo E2C07E / D4B06C, 70 % / 85 %, texto 3A0A13), todas de la lista entregada. Sin valor, por no usarse: `primary-fixed-dim`, `inverse-*`, `tertiary*`, `secondary-fixed*`, `secondary-light`, `secondary-hover`, `surface-dim` y afines; `surface-container-lowest`, `white` y `black` quedan fijos.
* **Por construcción** (no medido en el contraste): `on-primary` = `on-primary-brand` = `on-primary-fixed` = `on-secondary-container` = `3A0A13` y `dark-background` = `2E0810` en ambos modos (D-16).

### 11.2 Decisión de marcado del logotipo

`SiteHeader.astro` se escribió para que, apagada, el HTML del header salga **idéntico byte a byte**. El primer intento (un solo `SinTemporada` con los dos `<img>` y sus comentarios adentro) daba un `<header>` distinto: Astro descarta los comentarios HTML dentro de la ranura y suma líneas en blanco. Se resolvió con un envoltorio por imagen, los comentarios de la Épica 11 afuera, el comentario de temporada como `{/* … */}` (que no se emite) y `<SoloTemporada>` pegado al cierre del segundo `SinTemporada`. Efecto secundario aceptado: con la temporada **encendida** quedan en el HTML los dos comentarios de los isotipos permanentes («variante original…», «variante blanca…»), sin imagen; no contienen ninguna palabra de la lista de exclusión.

## 12. Verificación con la temporada apagada

| Comprobación | Resultado | Etiqueta |
|:--|:--|:--|
| Build | Código 0; CSS `Ramita.CMkFV6yM.css`, **59.721 B** (+2.375 B frente a la base) | [medido] |
| Archivos de `_site/` | 202 contra 201: cambian el CSS (nombre y contenido) y los 6 HTML; **nuevo** `logos/la-jardinera-isotipo-vino-oro.webp` (12.634 B) | [medido] |
| HTML contra la base | `servicios`, `galeria`, `contacto` y `404`: idénticos salvo el nombre del CSS. `index`: solo `text-neutral-50` → `text-on-primary-brand` en el botón del Hero y el comentario de `:678`. `suscripcion-floral`: solo la clase de la insignia | [medido] |
| `<header>` | **Idéntico byte a byte (con espacios y comentarios) en las 6 páginas** | [medido] |
| CSS regla a regla | 602 reglas en la base y 605 en el nuevo; 0 solo en la base; 3 solo en el nuevo: `.vino-oro{…}` (41 variables), `.vino-oro.dark{…}` (25) y `.text-on-primary-brand`. Orden de las comunes igual | [medido] |
| `vino-oro` | **HTML: 0.** CSS: 17 apariciones = las 15 inertes de `:is(.dark *,.vino-oro *)` más los 2 selectores de los bloques de temporada (las variables de la temporada son CSS que nunca coincide sin la clase, `AGENTS.md` regla 11). Demás recursos: 0 | [medido] |
| Logotipo de temporada en `_site/` | El archivo existe en `_site/logos/`; **ninguna de las 6 páginas lo referencia** (0 apariciones en HTML) y ningún otro archivo lo nombra | [medido] |
| Red apagada, Inicio | Pide `la-jardinera-isotipo.webp` y `la-jardinera-isotipo-blanco.webp`; **no** pide el de temporada | [render] |
| Color calculado de las 2 clases | Muestra apagada: Inicio 1280 px y Suscripción Floral 412 px, claro y oscuro (4 combinaciones): los 4 volcados de estilo calculado (725 y 400 filas) son **idénticos a los de la Fase A** (0 filas distintas; incluyen el botón del Hero y la insignia) y las 4 capturas son idénticas píxel a píxel | [render] |

## 13. Verificación con la temporada encendida (solo local, ya revertida)

La constante se cambió a `'vino-oro'` en `src/data/temporada.js`, se compiló (`<html class="light vino-oro bg-background text-on-surface">` en las 6 páginas) y se sirvió en `localhost:4331`. Después se volvió a `null` y se recompiló (`<html class="light bg-background text-on-surface">`) [medido].

| Comprobación | Resultado | Etiqueta |
|:--|:--|:--|
| Barrido de colores calculados | Por elemento y pseudoelemento con contenido: `color`, fondo, 4 bordes (solo los pintados), `outline` (solo si se pinta), `fill` y `stroke` de SVG, degradados, sombras, `caret`, `accent` y `scrollbar`. Se marca el matiz verde (70° a 170°, saturación ≥ 0,12, alfa ≥ 0,02). **Inicio:** 724 elementos × 7 viewports × claro y oscuro (14 pasadas). **Servicios, Suscripción Floral, Galería, Contacto y 404:** 356, 399, 554, 252 y 191 elementos × 1280 y 360 px × claro y oscuro (20 pasadas). **Resultado: 0 colores con matiz verde en las 34 pasadas** | [render] |
| Validación del detector | Con la temporada apagada, la misma función marca 2.576 apariciones verdes en 23 combinaciones distintas en el Inicio claro (por ejemplo `caret-color`, `accent-color` y `scrollbar-color` de `<html>` y el `color` de 128 enlaces) | [render] |
| Capturas del Inicio | 7 viewports × claro y oscuro (14 capturas, `v03-index-*`): la piel completa se ve en vino y dorado, sin verde. Con las 14 permanentes que ya existían de la Fase A, son las **4 combinaciones** (permanente/temporada × claro/oscuro) × 7 viewports | [render] |
| Páginas interiores | 20 capturas más (Servicios, Suscripción Floral, Galería, Contacto y 404 × 1280 y 360 px × 2 modos) y capturas de página completa de Inicio (claro) y Contacto (claro y oscuro). Revisadas a ojo: ver §15 | [render] |
| Campos de Contacto | `#contact-name` en oscuro: fondo `rgb(20, 6, 10)`, texto `rgb(243, 232, 224)`, borde `rgb(212, 176, 108)`, marcador de posición `rgba(212, 189, 180, 0.7)`. En claro (D-15) los campos también salen en vino oscuro con borde dorado | [render] |
| Menú móvil (360 px, abierto, claro y oscuro) | Panel `rgb(20, 6, 10)` en oscuro (por `dark-surface-container-low` con la variante ampliada, también en claro), borde dorado al 30 %, enlace activo `rgb(212, 176, 108)`. Legible a simple vista; contraste sin medir | [render] |
| Selección de texto | En 5 páginas: fondo `color(srgb 0.886 0.753 0.494 / 0.7)` (E2C07E al 70 %) en claro y `…0.831 0.690 0.424 / 0.85` (D4B06C al 85 %) en oscuro, texto `rgb(58, 10, 19)`. **Galería:** su `<body>` lleva `selection:bg-primary/20 selection:text-primary`: claro `rgba(226, 192, 126, 0.2)` con texto `rgb(226, 192, 126)`; oscuro `rgba(212, 176, 108, 0.2)` con `rgb(212, 176, 108)`. Es dorada como las demás, pero con otro estilo (translúcida, texto dorado) | [render] |
| Logotipo | 1 `<img>` de logotipo por página: `la-jardinera-isotipo-vino-oro.webp`, `alt="Logotipo La Jardinera"`, `width="160" height="116"`, `h-[38px] w-auto … block` (HTML y `_site/` encendidos); `la-jardinera-isotipo.webp` y `-blanco` no aparecen | [medido] |
| Red encendida, Inicio | Pide `la-jardinera-isotipo-vino-oro.webp`; **no** pide `la-jardinera-isotipo.webp` ni `la-jardinera-isotipo-blanco.webp` | [render] |
| Marco del banner | Visible en el banner del Inicio (dorado, 1 px, sobre el vino) en la captura de página completa | [render] |

## 14. Invariantes y listas (ambos estados)

| Comprobación | Apagada | Encendida | Etiqueta |
|:--|:--|:--|:--|
| 0 `style="`, 0 `onclick`, 0 `<style`, 0 `href="#"`, 0 IDs duplicados | ✅ | ✅ | [medido] |
| 1 `<script>` sin `src` por página con el SHA-256 `65A74ED8…8A67` | ✅ (6 de 6) | ✅ (6 de 6) | [medido] |
| Lista de exclusión (límites de palabra) en `_site/` | 0 (202 archivos por bytes) | 0 (202 archivos por bytes) | [medido] |
| Lista de exclusión en `src/` (35 archivos) y nombres de archivo | 0 | 0 | [medido] |
| Hexadecimales fuera de `tokens.css` | Líneas agregadas fuera de `tokens.css` en `src/` con hexadecimal o `rgb()` literal: **0**; en el script, 0. Quedan los del grupo (c): `#FFC2C6` de `SelloOrigen.astro` y 4 `#000` de máscaras | igual | [medido] |
| `TEMPORADA_ACTIVA` | `null` (verificado con `git diff` y por hash) | `'vino-oro'` solo durante la prueba | [medido] |

## 15. Hallazgos visuales para la Fase C (sin medir contraste)

1. **«La Jardinera» del header (`.fx-spotlight`) se ve tenue** en la temporada, en ambos modos: el efecto deja la tinta «apagada» al 32 % de `on-surface` (`--spotlight-unlit`) y sobre el vino queda poco legible. Es texto de marca y está en la medición D-21 del header.
2. **Hero, tarjeta de vidrio sobre fotos claras:** en Suscripción Floral la foto del hero es gris claro y la tarjeta (tinta `#2E0810` al 60 %) queda en un malva donde el texto crema se lee, pero hay que medirlo con el protocolo de `DESIGN.md` §2.10. El titular del Inicio (crema y dorado) y el botón dorado se ven bien sobre la foto 1.
3. **Botón de contorno «Suscripción Floral» y «Descubrir más» del Hero:** borde y texto crema semitransparentes sobre la foto; con el menú móvil abierto, el Hero queda bajo el velo y esos controles se ven apagados. Medir.
4. **Marcadores de posición de Contacto** (`#D4BDB4` al 70 % sobre vino casi negro): se leen suave. Medir (AA para texto).
5. **Galería:** la selección de texto es dorado translúcido con texto dorado (otro estilo que el resto); decidir si se alinea con las variables de selección.
6. **Íconos del header (redes y botón de tema):** los círculos son un vino algo más claro que el fondo y los íconos se ven; medir el no-texto (3:1).
7. **Anillos de foco, hover y activos** no se recorrieron (solo estado en reposo). Los anillos usan `primary-fixed` (E8C987) y `neutral-50`; el `ring-offset` del banner es `primary-brand-block` (3A0A13).
8. **El marco dorado del banner queda bajo la textura `.bg-noise`** (20 %, `mix-blend-overlay`): se ve, con el borde modulado por el ruido.
9. **Las fotos de «Imágenes de nuestros ramos» del Inicio salieron en blanco en la captura de página completa** (imágenes diferidas): artefacto de la captura, no de la temporada.
10. **`on-primary-container` sigue verde como variable** (sin uso), y `--color-primary-fixed-dim`, `inverse-*`, `tertiary*`, etc. conservan su valor verde o rosa de la paleta permanente (sin uso; DT-63).

## 16. Reservas de la Fase B

1. **No se midió contraste AA** (Fase C). Los hallazgos de §15 son de inspección visual.
2. **Barrido de colores en reposo:** no cubre hover, foco, `:active`, modales (el modal de servicios está en el DOM y se barre, pero no se abrió), Lightbox, estados de error del formulario ni el menú móvil más allá de la captura. El detector mira solo el matiz verde; no valida que el color sea el «correcto».
3. **Matiz verde:** umbral 70°–170° con saturación ≥ 0,12 y alfa ≥ 0,02. Un verde muy desaturado o casi transparente no se marcaría. No se listó ninguna excepción porque no hubo ninguna.
4. **Viewports de las páginas interiores:** barrido y captura solo a 1280 y 360 px (el Inicio sí en los 7); las otras 5 páginas en los otros 5 viewports quedan 🕒 PENDIENTES para la Fase C.
5. **Modo oscuro por `classList`** (método de las fases anteriores), no con el botón de tema.
6. **Solo Edge sin cabeza.** Apagada: 4 combinaciones medidas contra la referencia, no las 84; el cambio de la fase en apagado es acotado (2 clases y el `<header>` idéntico) y el CSS nuevo son 3 reglas.
7. **El archivo del logotipo de temporada se publica con la temporada apagada** (queda en `_site/logos/`, sin referencia). `AGENTS.md` regla 11 dice que con `null` no puede quedar rastro «ni imágenes» en el HTML ni en los recursos. La indicación de esta fase aceptó que el archivo exista en `_site/logos/` si ninguna página lo referencia, y así quedó (se sirve si alguien pide la URL; ninguna página lo descarga). Si se quiere que no exista en `_site/`, habría que sacarlo de `public/` o generarlo en la compilación, cosa que esta fase no hace; conviene decidirlo antes de cerrar la iteración.
8. **Los dos comentarios del HTML de los isotipos permanentes** quedan en el HTML encendido (§11.2).
9. **`git status` lista `src/data/temporada.js` como modificado** sin diferencias de contenido (§11).

## 17. Archivos modificados y propuestas para archivos protegidos (Fase B)

* **Modificados:** los de §11. **Creado:** `public/logos/la-jardinera-isotipo-vino-oro.webp`.
* **Propuestas -/+ (`propuestas-it03.md`):** las secciones A y B de la Fase A ya están aplicadas por el desarrollador; la **sección C** (nueva) propone 3 bloques para `DESIGN.md` (§2.1: `.vino-oro` con 41 y 25 variables; §2.4: fila de `on-primary-brand`; §2.8: logotipo de temporada). Sus 5 líneas `-` se verificaron por programa como idénticas a la línea completa del archivo actual y con una única coincidencia [medido]. La sección «Temas de temporada», la regla del marco en §2.7 y la nota de DT-62 en §2.10 quedan para el cierre de la iteración, después de la Fase C.

## 18. Mensaje de commit sugerido (Fase B)

`Épica 12 - Iteración 03 (Fase B): paleta Vino y Oro, logotipo de temporada y clases de texto de marca.`


---

# FASE C: contraste y registro

**Fecha de ejecución:** 14-12-2026
**Agente:** Claude Code
**Rama y base:** `feat/tema-vino-oro` sobre `35191a6` [medido: `git log`]. Al iniciar el árbol estaba limpio; durante la fase aparece `DESIGN.md` modificado por el desarrollador (aplicó la sección C de las propuestas) [medido: `git status`]; no se tocó.
**Estado:** ✅ mediciones hechas con la temporada encendida en local (temporal) y revertida: `src/data/temporada.js` queda byte a byte igual a `HEAD`. **No se cambió ningún hexadecimal aprobado ni `tokens.css`**: el protocolo del Hero pasa, así que no hizo falta oscurecer la tinta (D-16). 🔴 **3 fallas de contraste y 1 hallazgo** requieren decisión del desarrollador (§22). Quedan 🕒 las reservas de §23.

Etiquetas: [código] lectura del código; [medido] salida de un comando o de una medición; [render] medido en el navegador del agente (Edge sin cabeza, `http://localhost:4331`); [cálculo] razón calculada desde los hexadecimales aprobados.

## 19. Resumen ejecutivo de la Fase C

* **Hero (§2.10), 808 mediciones [render]:** 56 escenas (4 fotos × 7 viewports × 2 temas) con `medir-contraste-hero.mjs`: **0 fallas** en texto, borde del contorno, íconos, segmento activo y anillo. Mínimos: «Florería» 5,08:1; «La Jardinera» 4,29:1 (texto grande, umbral 3); párrafo 4,96:1; el resto de los textos sobre 5,4:1. El anillo de foco con Tab real, 24 escenas: 0 bajo 3:1 (mínimos 4,63 contra el botón y 4,04 contra el entorno).
* **Hero de Suscripción Floral (foto gris clara), 72 mediciones [render]:** 0 fallas; mínimo 7,81:1.
* **Pares de tokens, 6 páginas × 2 modos [render]:** 85 pares distintos de texto, campo, marcador de posición, borde e ícono: **0 fallas** (mínimo de texto 5,49:1; marcador de posición 5,56:1 y 5,77:1).
* **Banner y franja (D-19) [render]:** 154 mediciones por píxeles: 0 fallas (mínimo 7,27:1); marco dorado: mediana 8,2:1, mínimo 4,87:1.
* **Header (D-21) [render]:** enlaces neutros 5,32:1 (0 fallas) y texto de marca iluminado 6,20:1 (0 fallas). 🔴 **Texto de marca «apagado» (32 %): 56 de 56 escenas bajo 4,5:1 (1,97 a 2,60:1).** 🔴 **Enlace activo: 1 falla, 4,47:1** (foto 3, 1280×800, claro; las otras 15 pasan).
* 🔴 **Selección de texto de la Galería: falla AA en claro sobre `surface-container` (3,93:1) y `surface-container-high` (3,45:1)** [cálculo]; en las demás páginas el mínimo es 5,54:1.
* **Apagada:** `_site/` idéntico al de la Fase B: 202 de 202 archivos con el mismo SHA-256 (HTML byte a byte y CSS `CMkFV6yM`) y 0 coincidencias de la lista de exclusión [medido].

## 20. Método

| Tema | Detalle |
|:--|:--|
| Estado | `TEMPORADA_ACTIVA = 'vino-oro'` compilado en local (`<html class="light vino-oro …">`), vista previa en `localhost:4331`. Después `null` y recompilación. Movimiento normal para el Hero (el carrusel se pausó con su botón); movimiento reducido para los barridos de pares. Modo oscuro por `classList` (método de las fases anteriores). |
| Hero y header | `medir-contraste-hero.mjs` y `medir-contraste-it04.mjs` sobre escenas con el primer plano transparente y los rellenos visibles, protocolo de `DESIGN.md` §2.10: percentil 95 de la luminancia del fondo por línea, peor línea por elemento. Las 56 escenas sirven al Hero y al header (D-21). Los colores del primer plano **salen del render** (`getComputedStyle` y `--ink`), no de constantes. |
| Constantes del script del Hero | `medir-contraste-hero.mjs` trae `neutral-50 = #F8F7F3` y `dark-background = #1F2421` fijos del diseño permanente. Los usa para el **borde del botón de contorno, los segmentos inactivos y el anillo en escenas normales**. Con la temporada valen `#F7ECDF` y `#2E0810`. Esos 5 valores se **recalcularon** con los colores reales (réplica en Python de las mismas fórmulas, sobre las mismas capturas); el informe del script para ellos no es válido para la temporada. Las diferencias: borde 4,32 → 4,04; anillo vs botón 5,07 → 4,67; vs entorno 5,21 → 4,79; vs separación 14,70 → 15,55; segmentos inactivos 2,58 → 2,46. Los elementos de texto no usan esas constantes (su color viene del JSON) y no cambian. |
| Cambios al protocolo | El arnés actual bloquea `.click()` y la creación de `<style>` desde la página. Se pausó el carrusel con `browser_click`, el primer plano se ocultó con estilos en línea puestos y retirados desde la medición (la página original queda intacta al recargar) y la foto se fijó con `hidden` y clases, como en la Épica 11. El ícono de pausa se midió en el círculo de 36 px: con el carrusel pausado el glifo visible es el de «reanudar» (mismo tamaño). |
| Pares de tokens | Barrido de todo el texto visible (colores calculados del render, fondos translúcidos compuestos sobre sus ancestros; lo que está sobre foto, desenfoque o degradado se mide por píxeles aparte) y de campos, marcadores de posición, bordes de campo e íconos del header y del footer. |
| Calculado vs medido | Las tablas de §21.5 y §21.6 son [cálculo] desde los hexadecimales aprobados; contrastan, no reemplazan, a las mediciones de render. |

## 21. Resultados

### 21.1 Tarea 1: pares de tokens en render real (6 páginas × claro y oscuro, 1280×800)

Cobertura pedida: Inicio y una página interior (Contacto) en las 4 combinaciones, ampliada a Servicios, Suscripción Floral, Galería y 404. Tabla consolidada por par de colores [render]: **mínimo por modo (n elementos; página del mínimo)**. Los fondos «compuesto» son tarjetas translúcidas ya mezcladas con lo que tienen debajo. Falsa alarma descartada: el barrido marcó 1 «ícono» a 1,06:1 a 1,40:1 en cada página; es el sello de Valdivia del footer (`SelloOrigen`, `decorativo`, SVG con sus propios trazos en `currentColor` = `primary`): el detector leyó el `fill` negro por defecto de la raíz del SVG. Su trazo real es `primary` sobre el footer (8,63:1 claro y 9,65:1 oscuro, como los demás íconos del footer).

| Tipo | Primer plano (token) | Fondo (token) | Claro: mín. (n) | Oscuro: mín. (n) | Umbral | Resultado |
|:--|:--|:--|--:|--:|--:|:--|
| Texto | secondary-container (claro) | compuesto #78303C | 5,49 (5; index) | — | 4,5 | cumple |
| Marcador de posición | compuesto #B89591 | surface-container-low / surface-dark (claro) | 5,56 (4; contacto) | — | 4,5 | cumple |
| Texto | primary (claro) | compuesto #762C32 | 5,56 (5; index) | — | 4,5 | cumple |
| Marcador de posición | compuesto #9A8681 | surface-container-low / surface-dark (oscuro) | — | 5,77 (4; contacto) | 4,5 | cumple |
| Texto | compuesto #E4CEC5 | surface-container (claro) | 6,51 (4; index) | — | 4,5 | cumple |
| Ícono (no textual) | on-surface-variant (claro) | surface-container (claro) | 6,57 (36; 404) | — | 3 | cumple |
| Texto | primary (claro) | surface (claro) | 6,70 (17; galeria) | — | 4,5 | cumple |
| Texto grande | primary (claro) | surface (claro) | 6,70 (2; galeria) | — | 3 | cumple |
| Texto grande | secondary-container (claro) | surface (claro) | 6,96 (10; index) | — | 3 | cumple |
| Texto | on-primary / on-primary-brand | primary-brand (oscuro) | — | 7,21 (2; index) | 4,5 | cumple |
| Texto | secondary-container (oscuro) | compuesto #3F2428 | — | 7,26 (5; index) | 4,5 | cumple |
| Texto | primary (oscuro) | compuesto #3B1E1D | — | 7,35 (5; index) | 4,5 | cumple |
| Texto | primary (claro) | background (claro) / on-secondary | 7,71 (8; galeria) | — | 4,5 | cumple |
| Texto grande | primary (claro) | background (claro) / on-secondary | 7,71 (1; 404) | — | 3 | cumple |
| Texto | on-surface-variant (claro) | surface (claro) | 7,81 (21; galeria) | — | 4,5 | cumple |
| Texto | on-primary / on-primary-brand | primary (oscuro) | — | 8,30 (3; 404) | 4,5 | cumple |
| Texto grande | on-surface / neutral-50 (claro) | surface-container (claro) | 8,41 (4; index) | — | 3 | cumple |
| Texto grande | hero-accent / primary-fixed | compuesto #541820 | 8,58 (1; suscripcion-floral) | — | 3 | cumple |
| Borde de campo (no textual) | primary (claro) | surface-container-low / surface-dark (claro) | 8,63 (6; contacto) | — | 3 | cumple |
| Borde de campo vs relleno (no textual) | primary (claro) | surface-container-low / surface-dark (claro) | 8,63 (6; contacto) | — | 3 | cumple |
| Ícono (no textual) | primary (claro) | surface-container-low / surface-dark (claro) | 8,63 (36; 404) | — | 3 | cumple |
| Texto | primary (claro) | surface-container-low / surface-dark (claro) | 8,63 (17; 404) | — | 4,5 | cumple |
| Texto grande | primary (claro) | surface-container-low / surface-dark (claro) | 8,63 (1; index) | — | 3 | cumple |
| Texto grande | secondary-container (oscuro) | primary-brand-block (oscuro) | — | 8,64 (1; index) | 3 | cumple |
| Texto | on-primary / on-primary-brand | primary-brand (claro) | 8,68 (2; index) | — | 4,5 | cumple |
| Texto | primary (oscuro) | surface (oscuro) | — | 8,73 (17; galeria) | 4,5 | cumple |
| Texto grande | primary (oscuro) | surface (oscuro) | — | 8,73 (2; galeria) | 3 | cumple |
| Texto | secondary-container (claro) | surface-container-low / surface-dark (claro) | 8,96 (2; galeria) | — | 4,5 | cumple |
| Texto | on-surface-variant (claro) | background (claro) / on-secondary | 8,99 (20; 404) | — | 4,5 | cumple |
| Ícono (no textual) | on-surface-variant (oscuro) | surface-container (oscuro) | — | 9,15 (36; 404) | 3 | cumple |
| Texto | on-surface-variant (claro) | compuesto #541820 | 9,20 (1; suscripcion-floral) | — | 4,5 | cumple |
| Texto grande | secondary-container (oscuro) | surface (oscuro) | — | 9,26 (10; index) | 3 | cumple |
| Texto | secondary-container (oscuro) | compuesto #2E0810 | — | 9,36 (1; galeria) | 4,5 | cumple |
| Texto grande | hero-accent / primary-fixed | surface-container-low / surface-dark (claro) | 9,38 (2; suscripcion-floral) | — | 3 | cumple |
| Texto | primary (oscuro) | background (oscuro) | — | 9,39 (8; galeria) | 4,5 | cumple |
| Texto grande | primary (oscuro) | background (oscuro) | — | 9,39 (1; 404) | 3 | cumple |
| Borde de campo (no textual) | primary (oscuro) | surface-container-low / surface-dark (oscuro) | — | 9,65 (6; contacto) | 3 | cumple |
| Borde de campo vs relleno (no textual) | primary (oscuro) | surface-container-low / surface-dark (oscuro) | — | 9,65 (6; contacto) | 3 | cumple |
| Ícono (no textual) | primary (oscuro) | surface-container-low / surface-dark (oscuro) | — | 9,65 (36; 404) | 3 | cumple |
| Texto | primary (oscuro) | surface-container-low / surface-dark (oscuro) | — | 9,65 (17; 404) | 4,5 | cumple |
| Texto grande | primary (oscuro) | surface-container-low / surface-dark (oscuro) | — | 9,65 (1; index) | 3 | cumple |
| Texto | on-primary / on-primary-brand | primary (claro) | 9,80 (3; 404) | — | 4,5 | cumple |
| Texto | on-surface / neutral-50 (claro) | compuesto #6C1C2B | 9,83 (4; index) | — | 4,5 | cumple |
| Texto | on-surface / neutral-50 (claro) | surface (claro) | 9,99 (22; index) | — | 4,5 | cumple |
| Texto grande | on-surface / neutral-50 (claro) | surface (claro) | 9,99 (9; galeria) | — | 3 | cumple |
| Texto | on-surface-variant (oscuro) | surface (oscuro) | — | 10,02 (21; galeria) | 4,5 | cumple |
| Texto | on-surface-variant (claro) | surface-container-low / surface-dark (claro) | 10,06 (112; 404) | — | 4,5 | cumple |
| Texto | on-surface-variant (oscuro) | compuesto #2E0810 | 10,13 (1; galeria) | 10,13 (1; galeria) | 4,5 | cumple |
| Texto grande | secondary-container (claro) | primary-brand-block (claro) | 10,18 (1; index) | — | 3 | cumple |
| Texto | secondary-container (oscuro) | surface-container-low / surface-dark (oscuro) | — | 10,23 (2; galeria) | 4,5 | cumple |
| Texto | compuesto #DBCBC2 | surface-container (oscuro) | — | 10,41 (4; index) | 4,5 | cumple |
| Texto | on-surface-variant (oscuro) | compuesto #1E0F0F | — | 10,42 (1; suscripcion-floral) | 4,5 | cumple |
| Texto | on-surface-variant (oscuro) | background (oscuro) | — | 10,77 (20; 404) | 4,5 | cumple |
| Texto | secondary-container (claro) | compuesto #2E0810 | 10,83 (1; galeria) | — | 4,5 | cumple |
| Texto | on-surface-variant (oscuro) | surface-container-low / surface-dark (oscuro) | — | 11,07 (112; 404) | 4,5 | cumple |
| Texto | background (claro) / on-secondary | on-surface / neutral-50 (claro) | 11,50 (1; index) | 11,50 (1; index) | 4,5 | cumple |
| Texto | on-surface / neutral-50 (claro) | background (claro) / on-secondary | 11,50 (3; suscripcion-floral) | — | 4,5 | cumple |
| Texto grande | on-surface / neutral-50 (claro) | background (claro) / on-secondary | 11,50 (15; 404) | — | 3 | cumple |
| Texto grande | hero-accent / primary-fixed | compuesto #1E0F0F | — | 11,66 (1; suscripcion-floral) | 3 | cumple |
| Texto | on-surface / neutral-50 (claro) | compuesto #541820 | 11,77 (4; suscripcion-floral) | — | 4,5 | cumple |
| Texto grande | on-surface / neutral-50 (claro) | compuesto #541820 | 11,77 (1; suscripcion-floral) | — | 3 | cumple |
| Texto | on-surface-variant (claro) | compuesto #2E0810 | 12,16 (1; galeria) | 12,16 (1; galeria) | 4,5 | cumple |
| Texto grande | hero-accent / primary-fixed | surface-container-low / surface-dark (oscuro) | — | 12,39 (2; suscripcion-floral) | 3 | cumple |
| Texto de campo | on-surface / neutral-50 (claro) | surface-container-low / surface-dark (claro) | 12,87 (6; contacto) | — | 4,5 | cumple |
| Marcador de posición | on-surface / neutral-50 (claro) | surface-container-low / surface-dark (claro) | 12,87 (1; contacto) | — | 4,5 | cumple |
| Texto | on-surface / neutral-50 (claro) | surface-container-low / surface-dark (claro) | 12,87 (30; 404) | — | 4,5 | cumple |
| Texto grande | on-surface / neutral-50 (claro) | surface-container-low / surface-dark (claro) | 12,87 (20; 404) | — | 3 | cumple |
| Texto grande | on-surface / neutral-50 (claro) | surface-container (oscuro) | — | 14,05 (4; index) | 3 | cumple |
| Texto | on-surface / neutral-50 (claro) | primary-brand-block (oscuro) | — | 14,36 (9; galeria) | 4,5 | cumple |
| Texto grande | on-surface / neutral-50 (claro) | primary-brand-block (oscuro) | — | 14,36 (7; galeria) | 3 | cumple |
| Texto | on-primary / on-primary-brand | on-surface / neutral-50 (claro) | 14,62 (1; index) | 14,62 (1; index) | 4,5 | cumple |
| Texto | on-surface / neutral-50 (claro) | primary-brand-block (claro) | 14,62 (9; galeria) | — | 4,5 | cumple |
| Texto grande | on-surface / neutral-50 (claro) | primary-brand-block (claro) | 14,62 (7; galeria) | — | 3 | cumple |
| Texto | on-surface (oscuro) | compuesto #2C0E15 | — | 14,76 (4; index) | 4,5 | cumple |
| Texto | on-surface (oscuro) | surface (oscuro) | — | 14,88 (22; index) | 4,5 | cumple |
| Texto grande | on-surface (oscuro) | surface (oscuro) | — | 14,88 (9; galeria) | 3 | cumple |
| Texto | on-surface (oscuro) | compuesto #1E0F0F | — | 15,47 (4; suscripcion-floral) | 4,5 | cumple |
| Texto grande | on-surface (oscuro) | compuesto #1E0F0F | — | 15,47 (1; suscripcion-floral) | 3 | cumple |
| Texto grande | on-surface / neutral-50 (claro) | compuesto #2E0810 | 15,55 (1; galeria) | 15,55 (1; galeria) | 3 | cumple |
| Texto | on-surface (oscuro) | background (oscuro) | — | 16,00 (3; suscripcion-floral) | 4,5 | cumple |
| Texto grande | on-surface (oscuro) | background (oscuro) | — | 16,00 (15; 404) | 3 | cumple |
| Texto de campo | on-surface (oscuro) | surface-container-low / surface-dark (oscuro) | — | 16,44 (6; contacto) | 4,5 | cumple |
| Marcador de posición | on-surface (oscuro) | surface-container-low / surface-dark (oscuro) | — | 16,44 (1; contacto) | 4,5 | cumple |
| Texto | on-surface (oscuro) | surface-container-low / surface-dark (oscuro) | — | 16,44 (30; 404) | 4,5 | cumple |
| Texto grande | on-surface (oscuro) | surface-container-low / surface-dark (oscuro) | — | 16,44 (20; 404) | 3 | cumple |

Pares pedidos, con su fila en la tabla y su medición:

| Par pedido | Resultado en render | Umbral |
|:--|:--|--:|
| `on-surface` y `on-surface-variant` sobre los fondos y las 4 superficies | texto normal mínimo 5,49 a 6,51:1 en las tarjetas translúcidas del Inicio; 7,81:1 sobre `surface`; 8,99:1 sobre `background` | 4,5 |
| `primary` sobre `background`, `surface` y los contenedores | 7,71:1, 6,70:1 y 8,63:1 (claro); 9,39:1, 8,73:1 y 9,65:1 (oscuro) | 4,5 |
| `on-primary-brand` / `primary-brand` (botón del Hero e insignia «Más popular») | 8,68:1 (claro) y 7,21:1 (oscuro) | 4,5 |
| `on-primary` / `primary` (botones primarios) | 9,80:1 (claro) y 8,30:1 (oscuro) | 4,5 |
| `on-secondary` / `secondary` («Explorar las suscripciones») | 11,50:1 | 4,5 |
| `on-secondary-container` / `secondary-container` (medallón) | 10,18:1 y 8,80:1 [cálculo] | 3 |
| `neutral-50` sobre `primary-brand-block` | banner y franja: 11,23:1 a 14,62:1 [render por píxeles, §21.4] | 4,5 |
| `hero-accent` | «La Jardinera» del Hero 4,29:1 (grande; §21.2); `$30.000` en Suscripción 8,58:1 | 3 |
| Marcadores de posición y texto de campos de Contacto (`outline-dark`, `surface-dark`) | marcador 5,56:1 (claro) y 5,77:1 (oscuro); texto 12,87:1 y 16,44:1 | 4,5 |
| Texto de tarjetas y 404 | 404: mínimo 8,30:1 (botón) y 8,63:1 (texto); tarjetas: ver tabla | 4,5 |

**No textuales (3:1) [render]:**

| Elemento | Resultado | Método |
|:--|:--|:--|
| Borde de campos de Contacto (`outline-dark`) contra el entorno y contra el relleno | 8,63:1 (claro) y 9,65:1 (oscuro) | colores calculados |
| Íconos del header y del footer | círculo `on-surface-variant` sobre `surface-container`: 6,57:1 y 9,15:1; `primary`: 8,63:1 y 9,65:1 | colores calculados |
| Anillos de foco con **Tab real** (`:focus-visible` confirmado): enlaces de Contacto, 6 campos y textarea | anillo dorado de 2 px contra el fondo: 7,71:1 (claro) y 9,39:1 (oscuro) en los enlaces; 8,63:1 y 9,65:1 en los campos | 8 paradas × 2 modos |
| Anillo del botón «Enviar por WhatsApp» | anillo dorado contra el fondo 8,63:1 y 9,65:1. 🔴 hallazgo en §22.4 (halo blanco) | 1 parada × 2 modos |
| Anillos de los botones del banner (`ring-neutral-50`, desplazamiento `primary-brand-block`) | 14,62:1 (claro) y 14,36:1 (oscuro) | 2 paradas × 2 modos |
| Anillo del botón de pausa del Hero | ver §21.2 | 24 escenas |
| Marco dorado del banner y de la franja (D-19, decorativo) | mediana 8,16:1; percentil 5 por escena de 5,31 a 5,39:1; mínimo absoluto 4,87:1 | píxel de la línea contra el interior, a lo largo del borde superior, 28 capturas |

**Selección de texto (`::selection`):**

| Página | Resultado | Método |
|:--|:--|:--|
| Normal (variables, Fase A): fondo dorado al 70 % (claro) / 85 % (oscuro), texto `#3A0A13` | mínimo **5,54:1** (claro, sobre `surface-container-low`) y **6,14:1** (oscuro); sobre `background` 5,70 y 6,18 | [render, Fase B] valores calculados del `::selection` en 5 páginas + [cálculo] sobre los 5 fondos |
| Galería (`<body>` con `selection:bg-primary/20 selection:text-primary`): texto `primary` sobre `primary` al 20 % | claro: `background` 5,13; `surface-container-low` 5,68; `surface` 4,54; 🔴 **`surface-container` 3,93; `surface-container-high` 3,45**. Oscuro: mínimo 4,78 (`surface-container-high`) | [render, Fase B] valores + [cálculo] sobre los 5 fondos |

La Galería usa `background` (5 veces), `surface-container-low` (3), `surface-container` (1: un botón) y `surface` (1) [código]; la falla en claro alcanza al texto seleccionado sobre `surface-container` y es marginal (4,54:1) sobre `surface`.

### 21.2 Tarea 2: Hero del Inicio en temporada (protocolo §2.10 completo)

56 escenas = 4 fotos × 7 viewports (320×640, 360×740, 412×915, 768×1024, 740×360, 1024×768, 1280×800) × 2 temas: **808 mediciones, 1.120 líneas** [render]. Titular: «Florería» en `neutral-50` (`#F7ECDF`) y «La Jardinera» en `hero-accent` (`#E8C987`), tinta de la tarjeta `#2E0810` al 60 % (la clase `bg-dark-background/60`, D-16, sin tocar).

| Elemento | Umbral | Mediciones | Mínimo | Peor caso (viewport · foto · tema) | Fallas |
|:--|--:|--:|--:|:--|--:|
| «Florería» (crema) | 3 | 56 | 5,08 | 768×1024 · foto 3 · claro | 0 |
| «La Jardinera» (dorado) | 3 | 56 | 4,29 | 412×915 · foto 3 · claro | 0 |
| Párrafo | 4,5 | 56 | 4,96 | 768×1024 · foto 3 · claro | 0 |
| «Explorar Servicios» (`on-primary-brand` sobre el relleno dorado) | 4,5 | 56 | 7,21 | 1024×768 · foto 1 · oscuro | 0 |
| «Suscripción Floral» (botón de contorno) | 4,5 | 56 | 6,39 | 768×1024 · foto 3 · claro | 0 |
| Borde del botón de contorno (recalculado, §20) | 3 | 56 | 4,04 | 768×1024 · foto 3 · claro | 0 |
| Ubicación | 4,5 | 24 | 5,49 | 768×1024 · foto 3 · claro | 0 |
| «Descubrir más» | 4,5 | 56 | 6,35 | 768×1024 · foto 3 · claro | 0 |
| Contador | 4,5 | 56 | 6,95 | 740×360 · foto 4 · claro | 0 |
| Ícono de pausa | 3 | 56 | 4,63 | 412×915 · foto 4 · claro | 0 |
| Segmento activo (`secondary-container`) | 3 | 56 | 3,59 | 1024×768 · foto 4 · oscuro | 0 |
| Anillo vs botón (recalculado) | 3 | 56 | 4,67 | 412×915 · foto 4 · claro | 0 |
| Anillo vs entorno, corona de 22 a 27 px (recalculado) | 3 | 56 | 4,79 | 768×1024 · foto 3 · claro | 0 |
| Anillo vs separación (`ring-offset-dark-background`, recalculado) | 3 | 56 | 15,55 | todas | 0 |
| **Total** | | **808** | | | **0** |
| Segmentos inactivos (`neutral-50/40`; excepción decorativa, `aria-hidden`) | 3 | 56 | 2,46 | 1280×800 · foto 4 · claro | 32 de 56 bajo 3 (excepción, igual que en el diseño permanente) |

* **Titular con movimiento:** el protocolo mide la tinta base de cada palabra (con movimiento reducido el texto queda sólido). Con animación, la tinta de «Florería» y «La Jardinera» pasa entre crema y dorado; como dato adicional, **«Florería» con el dorado `#E8C987` (peor caso) mide 3,71:1 como mínimo** (768×1024 · foto 3 · claro), sobre el umbral de 3 del texto grande [render].
* **Anillo de foco con Tab real, 24 escenas** (360×740, 768×1024 y 1280×800 × 4 fotos × 2 temas; clic en el titular y 4 pulsaciones de Tab hasta el botón; `:focus-visible` confirmado en las 24; anillo `rgb(247, 236, 223)` y separación `rgb(46, 8, 16)`): contra el botón mínimo **4,63:1**, contra la separación **11,62:1**, contra el entorno (corona oficial) **4,04:1**; **0 de 24 bajo 3:1**. Dato adicional, banda de 2 px: mínimo 2,68:1 (borde suavizado del anillo, 360×740; no cuenta); 1 px más afuera, 5,84:1.
* **Tinta (D-16):** el protocolo no falla, así que la tinta `#2E0810` y el `/60` quedan como están [código].
* **Hero de Suscripción Floral** (foto gris clara; 4 fotos × 3 viewports × 2 modos = 24 escenas, 72 mediciones con `medir-contraste-it04.mjs` [render]): la tarjeta es `bg-surface/85` y, por la variante `dark:` ampliada, `dark:bg-dark-surface-container-low/85` (`rgba(77, 15, 27, .85)` en claro y `rgba(20, 6, 10, .85)` en oscuro) con desenfoque sobre la foto y `bg-black/30`; no usa la tinta del Hero. Título (`on-surface-dark`) mínimo 10,05:1 (umbral 3), lema y párrafo (`dark-on-surface-variant`) 7,81:1 (umbral 4,5); **0 fallas**.

### 21.3 Tarea 3: header de temporada sobre las 4 fotos (D-21)

56 escenas (las mismas del Hero); `medir-contraste-it04.mjs` y una réplica en Python para el detalle por escena [render]. Los enlaces de la barra solo existen desde 1024 px (16 escenas).

| Elemento | Umbral | Mediciones | Mínimo | Peor caso | Fallas |
|:--|--:|--:|--:|:--|--:|
| Texto de marca «La Jardinera», tramo iluminado (`on-surface`) | 4,5 | 56 | 6,20 (claro) y 8,74 (oscuro) | foto 3 · 1280×800 · claro | 0 |
| 🔴 Texto de marca, **tramo apagado (`--spotlight-unlit` al 32 %)** | 4,5 | 56 | **1,97** (claro) y **2,30** (oscuro) | foto 3 · 1280×800 · claro | **56** (rango 1,97 a 2,42 en claro; 2,30 a 2,60 en oscuro) |
| Enlaces neutros (`on-surface-variant`) | 4,5 | 16 | 5,32 | foto 2 · 1024×768 · claro | 0 |
| 🔴 Enlace activo (`primary`) | 4,5 | 16 | **4,47** | **foto 3 · 1280×800 · claro** | **1** (el siguiente peor: 4,75 en foto 3 · 1024×768 · claro) |

La DT-62 del diseño permanente no se corrige (D-21). La falla del enlace activo en la temporada es la misma situación que la DT-62 (enlace `text-primary` sobre `bg-surface/80` con desenfoque, foto con follaje oscuro, tema claro), esta vez con el dorado, y de 0,03:1 por debajo del umbral.

### 21.4 Banner y franja de beneficios (D-19) [render]

28 capturas de página completa con el texto transparente: banner del Inicio y franja de Servicios, 7 viewports × 2 modos; `medir-contraste-it04.mjs`. El texto va sobre `primary-brand-block` con el brillo `.bg-brillo` (dorado al 28 %) y la textura `.bg-noise`.

| Elemento | Umbral | Mediciones | Mínimo | Peor caso | Fallas |
|:--|--:|--:|--:|:--|--:|
| Banner: titular (`neutral-50`, grande) | 3 | 14 | 11,38 | 320×640 · claro | 0 |
| Banner: «especial» (`secondary-container`, grande) | 3 | 14 | 7,27 | 740×360 · oscuro (`#EBA9B1`) | 0 |
| Banner: párrafo y nota de reserva (`neutral-50`) | 4,5 | 28 | 11,23 | 740×360 · claro | 0 |
| Banner: texto del botón «Agendar Reunión» (`on-primary-fixed` sobre `neutral-50`) | 4,5 | 14 | 14,62 | 1024×768 · claro | 0 |
| Banner: texto del botón de WhatsApp (`neutral-50`) | 4,5 | 14 | 13,87 | 1280×800 · oscuro | 0 |
| Franja: títulos (grande) y párrafos (`neutral-50`) | 3 y 4,5 | 28 | 11,11 | 768×1024 · claro | 0 |
| Íconos de la franja y del banner (no textuales) | 3 | 42 | 13,15 | 768×1024 · oscuro | 0 |
| **Total** | | **154** | | | **0** |

Se excluyó la ilustración `IlustracionTallos` (72 px, `neutral-50/25`, decorativa).

### 21.5 Pares de superficie calculados desde los hexadecimales aprobados [cálculo]

| Token | Claro (`background` / `surface` / `container-low` / `container` / `container-high`) | Oscuro (ídem) |
|:--|:--|:--|
| `on-surface` | 11,50 / 9,99 / 12,87 / 8,41 / 7,12 | 16,00 / 14,88 / 16,44 / 13,59 / 12,06 |
| `on-surface-variant` | 8,99 / 7,81 / 10,06 / 6,57 / 5,57 | 10,77 / 10,02 / 11,07 / 9,15 / 8,12 |
| `primary` | 7,71 / 6,70 / 8,63 / 5,63 / 4,77 | 9,39 / 8,73 / 9,65 / 7,98 / 7,08 |

Todos sobre 4,5:1; el mínimo es `primary` claro sobre `surface-container-high` (4,77:1), que ningún texto del sitio usa hoy como fondo.

### 21.6 Pares fijos calculados [cálculo]

`on-primary-brand`/`primary-brand` 8,68 y 7,21; `on-primary`/`primary` 9,80 y 8,30; `on-secondary`/`secondary` 11,50; `on-secondary-container`/`secondary-container` 10,18 y 8,80; `neutral-50`/`primary-brand-block` 14,62 y 14,36; `hero-accent`/tinta `#2E0810` 11,34; `neutral-50`/tinta 15,55; `secondary-container`/`primary-brand-block` 10,18 y 8,64. Coinciden con las mediciones de render (mismas razones donde el fondo es sólido).

### 21.7 Tarea 4: apagada

Con `TEMPORADA_ACTIVA = null`, `pnpm run build:cf` (código 0, 6 páginas): **202 de 202 archivos con el mismo SHA-256 que la compilación de la Fase B**, incluidos los 6 HTML (byte a byte) y `_astro/Ramita.CMkFV6yM.css`; 0 archivos distintos, 0 solo en una de las dos. Lista de exclusión (límites de palabra) por bytes: **0** en los 202 archivos apagados y **0** en los 202 encendidos. `src/data/temporada.js`: mismo hash que `HEAD` (`51e7ec3…`) [medido].

## 22. Fallas y hallazgos que requieren decisión del desarrollador

No se corrigió ninguna; no se cambió ningún hexadecimal aprobado.

### 22.1 🔴 Texto de marca «La Jardinera» del header, tramo apagado (56 de 56 escenas)

* **Valor:** 1,97 a 2,42:1 en claro y 2,30 a 2,60:1 en oscuro (umbral 4,5). El tramo iluminado (centro del efecto) sí pasa: 6,20:1 y 8,74:1.
* **Causa:** `.fx-spotlight` (`input.css`) deja el texto fuera del haz con `--spotlight-unlit: rgb(var(--color-on-surface) / 0.32)`. Con crema al 32 % sobre el vino del header, ya no alcanza. Es la misma regla del diseño permanente; en él no se midió el tramo apagado.
* **Candidatos (ninguno aplicado):**
  1. **No cambiar nada**: el texto de un logotipo o nombre de marca está exento de contraste mínimo en WCAG 1.4.3 («texto que forma parte de un logotipo o nombre de marca»). Es lo que justificaría dejarlo.
  2. Subir la opacidad del tramo apagado en la temporada con una variable por tema (por ejemplo `--spotlight-unlit-alpha` en `tokens.css`, 32 % en el diseño permanente): para llegar a 4,5:1 en el peor caso medido haría falta **78 % en claro y 62 % en oscuro** (mediana 66 % y 54 %) [cálculo sobre los fondos medidos]. Cambia el efecto en la temporada.
  3. Una opacidad fija de 80 % para las dos pieles. Reduce el efecto a casi nada.
* Hay que tocar `input.css` (permitido en una iteración posterior) y, si se hace por variable, `tokens.css`.

### 22.2 🔴 Enlace activo del header, 4,47:1 (1 de 16)

* **Valor:** 4,47:1 (umbral 4,5) con la foto 3 a 1280×800 en claro; 4,75:1 con la foto 3 a 1024×768. Las otras 14 escenas: 5,39:1 o más.
* **Causa:** `text-primary` (`#E2C07E`) sobre `bg-surface/80` con desenfoque (`backdrop-blur-xl`) y la foto 3 detrás (fondo `#7E3F4B` en el percentil 95).
* **Candidatos con hexadecimales ya aprobados (ninguno aplicado):**
  1. `primary-fixed` / `hero-accent` `#E8C987` para el enlace activo: **4,87:1** en la peor escena (5,17 y 5,86 en las siguientes). Cambia `SiteHeader.astro` (clases del enlace activo y `data-active-classes`) y `src/js` si el módulo de navegación usa la clase.
  2. `on-surface` `#F7ECDF` como color del enlace activo (6,67:1): pierde la distinción de color; quedaría solo el subrayado.
  3. Subir `bg-surface/80` a `/85` o `/90` en el header de temporada: más fondo sólido, menos efecto de vidrio (se afecta el diseño permanente si no se condiciona).
  4. Aceptar como excepción transitoria, como la D-09-I08 del diseño permanente (la falla ocurre solo mientras se muestra la foto 3).

### 22.3 🔴 Selección de texto de la Galería (claro): 3,93:1 y 3,45:1

* **Valor:** texto `primary` (`#E2C07E`) sobre `primary` al 20 % compuesto sobre el fondo: `surface-container` 3,93:1 y `surface-container-high` 3,45:1; `surface` 4,54:1 (marginal); en oscuro el mínimo es 4,78:1 [cálculo].
* **Causa:** `galeria.astro:9` pone `selection:bg-primary/20 selection:text-primary` en el `<body>`, que gana a la regla global del sitio. Es el mismo estilo del diseño permanente (en el permanente, `primary` verde sobre su 20 %).
* **Candidatos (no se editó `galeria.astro`):**
  1. **Alinear la Galería a las variables del sitio**: quitar las dos utilidades `selection:` del `<body>` de `galeria.astro`. La selección pasa a dorado al 70 % con texto `#3A0A13`: mínimo **5,54:1** (claro) y 6,14:1 (oscuro). Es también lo coherente con la Fase A (una sola regla que lee variables).
  2. Mantener el estilo propio y cambiar el texto seleccionado a `on-surface` (`selection:text-on-surface`): mínimo 5,15:1 (claro) y 8,15:1 (oscuro).

### 22.4 Hallazgo: halo blanco del botón «Enviar por WhatsApp» (no es una falla de contraste)

El botón de envío de Contacto usa `focus-visible:ring-offset-2` sin color de desplazamiento, así que el anillo dorado de 2 px lleva por dentro un halo de 2 px de `#FFFFFF` (blanco fijo de Tailwind, grupo (c)) [render: `box-shadow` `rgb(255, 255, 255) 0 0 0 2px, rgb(226, 192, 126) 0 0 0 4px`]. El anillo contra el fondo de la página sí cumple (8,63:1 y 9,65:1), pero queda un doble anillo blanco y dorado que en el diseño permanente (fondo claro) pasaba inadvertido. Candidato: un `ring-offset-*` con token del sitio en `contacto.astro` (fuera del alcance de esta fase).

### 22.5 Registro: `--color-on-primary-container` queda verde y sin uso

`--color-on-primary-container` no tiene valor de temporada (así se pidió): `.dark` lo redeclara en verde (`180 241 193`) y `:root` en `26 84 49`, de modo que en la temporada **sigue verde en ambos modos**. Ninguna clase lo usa (0 usos en `src/`; 0 elementos con ese color en el barrido de la Fase B), así que no se ve. Se anota en la sección D de `propuestas-it03.md` y en la deuda DT-63 (variables sin uso).

## 23. Reservas

1. **Solo estado en reposo:** no se midió hover, `:active`, modales (servicio y Lightbox), el menú móvil abierto ni estados de error del formulario.
2. **Fuera del barrido de pares por píxeles (sobre foto o degradado):** etiquetas y títulos de las tarjetas de Servicios y de la Galería del Inicio (4 + 4 tarjetas con imagen), leyendas de la Galería, **capítulo «Novias MaGu»** (el barrido lo midió contra su tinta sólida `#2E0810`, entre 9,36 y 15,55:1, sin contar la foto de fondo ni el degradado), el modal de servicio y el Lightbox. Quedan 🕒 PENDIENTES de una pasada con el método de la It. 04.
3. **Pares de tokens solo a 1280×800** (las 6 páginas); el Hero y el header, en los 7 viewports. Los pares usan los mismos tokens en todos los anchos, pero la maquetación cambia qué fondo toca cada texto.
4. **Hero de Suscripción Floral:** 3 viewports (360, 768, 1280), no los 7. **El anillo de foco del botón de pausa de Suscripción (DT-49) no se repitió** (usa las mismas clases `ring-neutral-50` y `ring-offset-dark-background` y el mismo relleno que el del Inicio, pero no se midió).
5. **Anillos de foco:** con Tab real en Contacto (8 paradas) y en el banner (2) y en el botón de pausa del Hero; no en el header, el footer ni los demás enlaces.
6. **La réplica en Python** de `medir-contraste-hero.mjs` y `medir-contraste-it04.mjs` usa las mismas fórmulas sobre las mismas capturas, pero no es el script del repositorio; se usó solo para los 5 valores que el script calcula con constantes del diseño permanente y para el detalle por escena (§20).
7. **Otras limitaciones:** el modo oscuro se activó por `classList`; el color del texto de la marca apagada se tomó como `on-surface` al 32 % (el alfa del código), no desde el degradado renderizado; el peor caso real depende de qué letras caigan fuera del haz.
8. **El barrido de verdes de la Fase B y esta fase** miran colores calculados en reposo; los fondos de las tarjetas de reseñas y de las tarjetas de planes son translúcidos y se compusieron sobre sus ancestros (no por píxeles).
9. **Solo Edge sin cabeza**; ninguna medición en Firefox, Safari ni dispositivos reales.
10. **Estado del repositorio al cerrar:** `TEMPORADA_ACTIVA = null`; `_site/` compilado apagado; vista previa detenida; archivos de la fase: esta bitácora, `propuestas-it03.md` (sección D) y una línea en `estado-actual.md`. `DESIGN.md` figura modificado por el desarrollador (propuestas de la sección C), ajeno a esta fase.

## 24. Archivos modificados y propuestas (Fase C)

* **Modificados:** `_planificacion/04-bitacora/bitacora-epica-12/bitacora-iteracion-03.md` (esta sección), `propuestas-it03.md` (sección D) y `_planificacion/04-bitacora/estado-actual.md` (una línea al final, con BOM y CRLF). **Sin cambios:** `tokens.css`, `input.css`, `tailwind.config.js`, todo `.astro` y `.js`, y los archivos protegidos.
* **Propuestas -/+ de la sección D** (para aplicar con la decisión de §22): `DESIGN.md` (a) sección nueva §2.12 «Temas de temporada», (b) §2.7 marco del banner, (c) §2.10 nota de la DT-62 (D-21); `AGENTS.md` (d) regla 11, «sin rastro» reformulado como «no se referencia ni se descarga».

## 25. Mensaje de commit sugerido (Fase C)

`Épica 12 - Iteración 03 (Fase C): mediciones de contraste y registro.`


---

# FASE D: decisiones sobre las fallas y cierre

**Fecha de ejecución:** 14-12-2026
**Agente:** Claude Code
**Rama y base:** `feat/tema-vino-oro` sobre `9b8f1f4`, árbol limpio al iniciar [medido: `git status`].
**Estado:** ✅ decisiones aplicadas y verificadas (código y render). El repositorio queda con `TEMPORADA_ACTIVA = null`.

## 26. Decisiones sobre las fallas y cierre

### 26.1 Decisiones del desarrollador (14-12-2026)

| ID | Decisión | Efecto |
|:--|:--|:--|
| D-22 | Enlace activo del header en temporada (4,47:1; foto 3, 1280×800, claro): **excepción transitoria**, resuelta junto con la DT-62 (destino «Por decidir»). | Sin cambio de código. Registrada en `definicion-epica.md`, en la DT-62 y en la propuesta de `DESIGN.md`. |
| D-23 | Texto de marca «La Jardinera», tramo apagado (`--spotlight-unlit` al 32 %; 1,97 a 2,60:1, 56 de 56 escenas): **se deja**. Excepción justificada por la exención de marca de la WCAG 1.4.3; la regla es la misma del diseño permanente. | Sin cambio de código. |
| D-24 | Selección de la Galería: se quita de `galeria.astro:9` (`bodyClass`) solo `selection:bg-primary/20 selection:text-primary`. | Cambio de código (§26.2). Cambio deliberado del diseño permanente (§26.4). |
| DT-64 | Halo blanco del botón «Enviar por WhatsApp» de Contacto: deuda nueva. **No se toca `contacto.astro`.** | Fila DT-64 en la propuesta para `_planificacion/README.md`. |

`definicion-epica.md` tiene la tabla de decisiones (§6, hasta D-21): se agregaron **D-22, D-23 y D-24** con el formato existente (`Decidido (14-12-2026)`) y sin tocar las demás filas [medido: `git diff`]. La DT-64 no va ahí (es deuda, no decisión de la épica).

**Estado de las fallas de la Fase C:** la falla de la selección de la Galería queda **resuelta**; el texto de marca y el enlace activo quedan como **excepciones documentadas** (D-23 y D-22). Fallas de contraste abiertas sin decisión: **0**. Excepciones: 2.

### 26.2 Cambio de código

`src/pages/galeria.astro:9` [medido: `git diff`, 1 línea cambiada, el resto idéntico]:

```diff
-    bodyClass="bg-background font-body-md text-body-md text-on-surface selection:bg-primary/20 selection:text-primary"
+    bodyClass="bg-background font-body-md text-body-md text-on-surface"
```

Antes de editar, `grep "selection:" src` dio **1 coincidencia** (la de `galeria.astro:9`); después, **0**: solo la Galería usaba utilidades `selection:` [medido].

### 26.3 Verificación

**Apagada (`TEMPORADA_ACTIVA = null`)** contra la compilación previa (CSS `CMkFV6yM`, 202 archivos) [medido]:

| Comprobación | Resultado |
|:--|:--|
| Build | Código 0, 6 páginas; CSS `Ramita.BeIDupUw.css`, **58.893 B** (−828 B). |
| HTML | `index`, `servicios`, `suscripcion-floral`, `contacto` y `404`: **idénticos byte a byte** salvo el nombre del CSS. `galeria.html`: cambia **solo** el `class` del `<body>` (se va `selection:bg-primary/20 selection:text-primary`). |
| CSS regla a regla | 605 reglas → 597: **8 reglas solo en la base** y 0 solo en el nuevo; las otras 597 idénticas y en el mismo orden. Las 8: `.selection\:bg-primary\/20 ::selection`, `… ::-moz-selection`, `.selection\:bg-primary\/20::selection`, `… ::-moz-selection`, `.selection\:text-primary ::selection`, `… ::-moz-selection`, `.selection\:text-primary::selection` y `… ::-moz-selection`. |
| Archivos | 202 contra 202: cambian el CSS (nombre y contenido) y los 6 HTML (por el nombre del CSS). |
| `vino-oro` | HTML 0; CSS 17 (las mismas 17 de antes: 15 inertes de `:is(.dark *, .vino-oro *)` y los 2 bloques de temporada). |
| Lista de exclusión (límites de palabra, por bytes) | **0** en los 202 archivos. |
| SHA-256 del script del tema | `65A74ED8…8A67`, 1 `<script>` sin `src` por página, igual en las 6 (línea base de esta fase). |

**`::selection` de la Galería, antes y después, apagada** [render: `getComputedStyle(párrafo, '::selection')`]:

| Modo | Antes (con `selection:` en el `<body>`) | Después (regla del sitio) | Otra página (Servicios), antes y después |
|:--|:--|:--|:--|
| Claro | fondo `rgba(49, 105, 68, 0.2)`, texto `rgb(49, 105, 68)` | fondo `color(srgb 1 0.760784 0.776471 / 0.7)` (`#FFC2C6` al 70 %), texto `rgb(25, 28, 25)` | `color(srgb 1 0.760784 0.776471 / 0.7)` y `rgb(25, 28, 25)`, sin cambio |
| Oscuro | fondo `rgba(140, 199, 154, 0.2)`, texto `rgb(140, 199, 154)` | fondo `color(srgb 0.501961 0.321569 0.337255 / 0.85)` (`#805256` al 85 %), texto `rgb(248, 247, 243)` | `color(srgb 0.501961 0.321569 0.337255 / 0.85)` y `rgb(248, 247, 243)`, sin cambio |

### 26.4 El cambio es deliberado en el diseño permanente

Con la temporada apagada, la Galería **sí cambia**: la selección de texto pasa de verde translúcido (`primary` al 20 %, texto verde) al rosa del sitio (`secondary-container` al 70 % en claro y `secondary` al 85 % en oscuro). Es el único cambio visible de esta fase con la temporada apagada, decidido por el desarrollador (D-24). Queda documentado con los valores anteriores en la propuesta para `DESIGN.md` §12.5.

**Encendida (solo en local, ya revertida)** [render]: `<html class="light vino-oro …">`; la Galería (34 elementos) y Servicios (37) muestran **un único valor** de selección cada una y es el mismo: claro `color(srgb 0.886 0.753 0.494 / 0.7)` (`#E2C07E` al 70 %), oscuro `color(srgb 0.831 0.690 0.424 / 0.85)` (`#D4B06C` al 85 %), texto `rgb(58, 10, 19)` (`#3A0A13`) en ambos modos. El `<body>` de la Galería ya no lleva ninguna clase `selection:`.

**Contraste de la selección sobre los 5 fondos** [cálculo desde los hexadecimales aprobados; el fondo de la selección compuesto sobre el fondo de la página]:

| Modo | `background` | `surface` | `surface-container-low` | `surface-container` | `surface-container-high` | Mínimo |
|:--|--:|--:|--:|--:|--:|--:|
| Claro | 5,70 | 5,90 | 5,54 | 6,16 | 6,40 | **5,54** |
| Oscuro | 6,18 | 6,28 | 6,14 | 6,36 | 6,46 | **6,14** |

Todo sobre 4,5:1 (esperado ≥ 5,54:1: cumple). Antes, la Galería en claro bajaba a 3,93:1 y 3,45:1.

Lista de exclusión con la temporada encendida: **0** en los 202 archivos. Constante revertida: `src/data/temporada.js` con el mismo hash que `HEAD` (`51e7ec3…`) y `git status` sin ese archivo [medido]. Recompilado apagado: mismo CSS `BeIDupUw` y mismos resultados de arriba.

### 26.5 Documentos y propuestas

* `definicion-epica.md`: D-22 a D-24 agregadas (permitido en esta fase).
* `propuestas-it03.md`, **sección E** (A a D intactas): **E.1** `DESIGN.md` §2.12 final (reemplaza al bloque D de la §2.12; aplica uno u otro), con la tabla de las **41 variables** (las 25 de `.vino-oro.dark` marcadas) y las decisiones en lugar de «fallas abiertas»; **E.2** `DESIGN.md` §12.5 con el cambio de la Galería; **E.3** `_planificacion/README.md`: DT-62 (destino «Por decidir», D-21, D-22), DT-63 (con `--color-on-primary-container` verde y sin uso) y DT-64, más una fila del historial. Las 7 líneas `-` se verificaron por programa como idénticas y únicas; el texto de la DT-62 de `propuestas-it01.md` coincide con la línea actual del README.
* **Aclaración:** la línea de la It. 03 de `estado-actual.md` decía «propuestas de las secciones C y D por aplicar»: **la C ya está aplicada** y la D está pendiente (reemplazada en la §2.12 por E.1). La línea nueva de la Fase D lo deja dicho; no se editó la anterior.

### 26.6 Reservas abiertas al cierre de la iteración

1. **Solo Edge sin cabeza.** Ninguna medición en Firefox, Safari ni dispositivos reales.
2. **Solo estado en reposo:** sin hover, `:active`, estados de error del formulario ni menú móvil abierto medido.
3. **Pares de tokens medidos solo a 1280×800** (las 6 páginas); el Hero y el header, en los 7 viewports; el Hero de Suscripción en 3, y su anillo de pausa (DT-49) no se repitió.
4. **Colores forzados emulados** (`forcedColors: active`, que quita el marco): no se probó el alto contraste real de Windows.
5. **Modo oscuro por `classList`**, no con el botón de tema.
6. **Pendientes de la It. 05** (cobertura de las páginas interiores): modales de servicio y Lightbox, formulario con error y envío, y las 6 páginas en los 7 viewports y 4 combinaciones.
7. **Contraste sobre foto fuera del Hero** sin medir por píxeles: etiquetas de las tarjetas de Servicios, leyendas de la Galería y el capítulo «Novias MaGu» (el barrido lo midió solo contra su tinta sólida).
8. **Excepciones vigentes (decisiones del desarrollador):** enlace activo del header en la temporada (D-22, junto con la DT-62), texto de marca apagado (D-23), segmentos inactivos del contador (decorativos; ya documentados).
9. **Deuda nueva:** DT-64 (halo blanco); DT-63 ampliada (`--color-on-primary-container` verde y sin uso).
10. **Propuestas sin aplicar:** secciones D y E de `propuestas-it03.md` (`DESIGN.md`, `AGENTS.md`, `_planificacion/README.md`); la C ya está aplicada.
11. **Reservas de la It. 04 en adelante, sin tocar:** ornamentos y patrones de fondo (Épica 12 · It. 04) y vista previa para la clienta (It. 06).

### 26.7 Archivos modificados (Fase D)

`src/pages/galeria.astro` (1 línea); `definicion-epica.md` (3 filas); esta bitácora; `propuestas-it03.md` (sección E); `_planificacion/04-bitacora/estado-actual.md` (una línea nueva al final). Sin cambios: `tokens.css`, `input.css`, `tailwind.config.js`, el resto de `.astro` y `.js`, y los archivos protegidos.

### 26.8 Mensaje de commit sugerido (Fase D)

`Épica 12 - Iteración 03 (Fase D): selección de la Galería alineada a las variables y decisiones sobre las fallas de contraste.`
