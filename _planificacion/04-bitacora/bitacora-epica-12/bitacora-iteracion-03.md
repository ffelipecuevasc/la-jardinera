# Bitácora de Ejecución - Épica 12 - Iteración 03 - Fase A (preparatoria, sin cambio visual)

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
