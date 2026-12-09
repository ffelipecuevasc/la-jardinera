# Bitácora de Ejecución - Épica 11 - Iteración 05b

**Fecha de ejecución:** 09-12-2026
**Agente:** Claude Code
**Objetivo:** Alcance de la **05b** según D-06: Galería, Contacto y 404 con el sistema refinado (Tareas 5 y 6 de
`iteracion-05.md` y la Tarea 7 acotada a ellas), sin cambiar estilo, diseño ni estructura.
**Estado:** **Completada (09-12-2026).** Aprobación visual del desarrollador en la vista previa
`https://7c0d7564.la-jardinera.pages.dev/` (commit `18ef4ed`) [informado]. Después de esa vista previa no se cambió código.

Rótulos: **[medido]** = medición local (build, archivos, script de contraste, navegador del agente sobre `http://localhost:4331`) o
de la API de PageSpeed; **[código]** = leído del código fuente; **[render]** = observado en el navegador del agente; **[calculado]** =
cálculo sin render nuevo; **[inferido]** = deducción sin medición directa; **[informado]** = dicho por el desarrollador.

## 1. Resumen ejecutivo

* **Galería:** el encabezado de página usa `EncabezadoSeccion` (`h1`) con el sobretítulo en la ranura nueva `antetitulo`. Los 6
  capítulos conservan su marcado (desviación aprobada del Escenario 2, §2). Los números «0N» pasan a Display y «02» / «04» se leen en
  oscuro: de 2,08:1 a **8,82:1** [medido].
* **Contacto:** `EncabezadoSeccion` (`h1`) sin «Conversemos»; campos en `rounded-xl` con anillo de foco `ring-primary` de 2 px (mínimo
  **6,06:1** contra el campo y **6,27:1** contra la tarjeta) y botón de envío con tokens del proyecto [medido].
* **404:** `Ramita` en lugar del `✦`. «404» en Display y botón en píldora ya existían [código].
* **0 `✦` en `src/` y en `_site/`** [medido]. Contraste: 42 escenas, 308 mediciones, 452 líneas y **0 fallas** [medido].
* **PageSpeed de la vista previa `7c0d7564`** (3 corridas): Galería, Contacto y ruta inexistente **100 / 100** (móvil / escritorio), CLS 0
  y Accesibilidad 100 en las 18 corridas [medido].
* Script del tema `65a74ed8…8a67` en las 6 páginas e invariantes de `AGENTS.md` §5 en 0 [medido].

## 2. Decisiones de la iteración

| ID | Decisión | Estado |
|:--|:--|:--|
| D1-I05b | Ranura opcional `antetitulo` en `EncabezadoSeccion` (opción a), **solo** para el encabezado de página de la Galería: `<p>` entre la `Ramita` y el `<h*>`, fuera del encabezado, con las clases del sobretítulo anterior. | Decidida [informado] |
| D1-I05b (desviación del Escenario 2) | Los 6 capítulos de la Galería **no** adoptan `EncabezadoSeccion` ni `Ramita`: conservan «0N —», filete, sobretítulo literal, `h2` en `headline-md/lg` y la entrada a la derecha. Solo cambia la familia del número (`font-headline-sm` → `font-headline-md`, Noto Serif → Noto Serif Display) con el mismo tamaño. | **Desviación aprobada** [informado] |
| D2-I05b | Campos del formulario en `rounded-xl` (la especificación lo pedía; `DESIGN.md` §4.3 y §11.4 decían `rounded-lg`). Propuestas -/+ en `propuestas-it05b.md`. | Decidida [informado] |
| D3-I05b | Foco de los campos `focus:ring-2 focus:ring-primary` (antes `/30`) y botón de envío `text-neutral-50 dark:text-on-primary` (antes `text-white dark:text-neutral-950`, este último fuera de los tokens del proyecto). | Decidida [informado] |
| D4-I05b | Sin efecto: «Novias MaGu» conserva su bloque de contraste fijo sin tocar el componente. | Decidida [informado] |
| D5-I05b | Los capítulos conservan `headline-md/lg`. | Decidida [informado] |
| D6-I05b | Números «02» y «04» con `dark:text-secondary-container`. | Decidida [informado] |
| D7-I05b | **Edición autorizada fuera del alcance:** en el comentario de `.modal-prose` (`src/css/input.css:608`, Servicios) el símbolo `✦` pasa a la palabra «rombo». | Aplicada [informado] |
| D8-I05b | SEO 58 aceptado como referencia de la «ruta inexistente con estado 404» (§4). | Decidida [informado] |

**Literal del sobretítulo 01:** el código y `DESIGN.md` §11.5 dicen «Colección Residencial»; la especificación §1.2 dice «Colección
Residencia». Se conserva el del código. El agente escribió por error «Residential» en un reporte intermedio; no hay nada que
corregir en `DESIGN.md` §11.5.

## 3. Ejecución y mediciones

### 3.1 Tarea 0: estado inicial [medido]

* Rama `feat/refinamiento-visual`, árbol limpio, HEAD `94229f3`. Build con 6 páginas y CSS de 52.415 B. Script del tema `65a74ed8…8a67`
  en las 6 páginas. Invariantes en 0.
* `✦` en el HTML compilado: Galería 1, Contacto 1 y 404 2 (uno de ellos en un comentario que Astro conserva).
* Capturas «antes» de página completa, 3 páginas × 7 viewports × 2 temas (42): `.playwright-mcp/it05b/antes/`.

### 3.2 Tarea 1: inventario [código]

| Página | Encabezados | Botones e íconos | Otros |
|:--|:--|:--|:--|
| Galería | `✦` + sobretítulo + `h1`; 6 capítulos «0N —» + sobretítulo + `h2` | Pausa de videos ya en píldora de 48 px; íconos Lucide | «Novias MaGu» en bloque fijo; 0 `grayscale`; Lightbox `z-[100]` |
| Contacto | `✦` + «Conversemos» + `h1` | Envío en píldora `min-h-12` con `dark:text-neutral-950` | Campos `rounded-lg` con foco `ring-primary/30` |
| 404 | `✦` + «404» en `font-display-hero` + `h1` | Ya en píldora `min-h-12` | — |

Sin `font-light` en las 3 páginas.

### 3.3 Tareas 5 y 6: cambios [código]

| Archivo | Cambio |
|:--|:--|
| `src/components/secciones/EncabezadoSeccion.astro` | Ranura `antetitulo` (`font-label-md text-label-md uppercase tracking-[0.2em] text-primary mb-2`). |
| `src/pages/galeria.astro` | Encabezado con `EncabezadoSeccion` (`h1`, `class="mb-space-3"`) y antetítulo; números de capítulo en `font-headline-md`; «02» y «04» con `dark:text-secondary-container`. |
| `src/pages/contacto.astro` | `EncabezadoSeccion` (`h1`) con la entrada actual; 6 campos `rounded-xl` y `focus:ring-primary`; botón de envío `text-neutral-50 dark:text-on-primary`. |
| `src/pages/404.astro` | `Ramita` (`w-[176px] h-auto text-primary mb-space-2 mx-auto block`) en lugar del `✦`, sus filetes y el `✦` del comentario. |
| `src/css/input.css` | Solo el comentario de la línea 608 (D7-I05b). |

### 3.4 Contraste [medido]

Protocolo de `DESIGN.md` §2.10 / §14.7 con `scripts/medir-contraste-it04.mjs`: línea por línea, percentil 95 (5 para texto oscuro),
transiciones desactivadas, 3 páginas × 7 viewports × 2 temas = 42 escenas.

| Elemento | Umbral | Mínimo | Peor caso |
|:--|--:|--:|:--|
| Galería · antetítulo | 4,5 | 6,27 | 1024×768 · claro |
| Galería · h1 «Galería de» / «Imágenes» | 3 | 13,00 / 6,27 | — |
| Capítulos 01, 03 y 05 · número / sobretítulo | 4,5 | 6,06 / 8,69 | claro |
| Capítulos 02 y 04 · número (`#805256` claro / `#FFC2C6` oscuro) | 4,5 | **5,56 / 8,82** | — |
| Capítulos 02 y 04 · sobretítulo | 4,5 | 8,05 / 7,64 | — |
| Novias MaGu · número / sobretítulo | 4,5 | 10,34 / 8,96 | — |
| Contacto · h1 / entrada | 3 / 4,5 | 14,18 / 8,69 | — |
| Contacto · botón de envío (claro / oscuro) | 4,5 | 6,06 / 8,07 | — |
| Contacto · anillo vs fondo del campo (claro / oscuro) | 3 | **6,06 / 8,07** | — |
| Contacto · anillo vs fondo exterior, tarjeta (claro / oscuro) | 3 | **6,27 / 6,88** | — |
| 404 · «404» / h1 | 3 | 6,06 / 14,18 | — |
| **Total** | | **308 mediciones, 452 líneas, 0 fallas** | |

**Umbral de los números «0N»:** 4,5:1. Miden 18 px en `font-semibold` (600); «texto grande» exige ≥ 24 px o ≥ 18,66 px con 700.
Antes de D6-I05b, «02» y «04» medían **2,08:1** en oscuro (14 fallas, defecto preexistente: el color no había cambiado).

### 3.5 Error de método del script del anillo de foco y su corrección

1. **Primer pase:** el script tomaba como color del anillo el primer `box-shadow` con opacidad, que es el `ring-offset` blanco de 0 px, no
   el anillo de 2 px. Corregido leyendo la sombra de 2 px: `#316944` (claro) y `#8CC79A` (oscuro) [medido].
2. **Segundo pase:** quedaron 6 fallas (1,07 a 1,66:1) en 412 y 768 px. El agente las atribuyó por error a que la banda tocaba el borde
   de 1 px. **La causa real:** `f.focus()` desplazaba la página para mostrar el campo y la caja se calculaba con el `scrollY` leído antes del
   foco, así que las bandas caían sobre otra zona (a 412 px, el campo figuraba en y = 432,75 y está en y = 965,75: 533 px). Las 8 escenas
   que «cumplían» tampoco eran válidas por la misma razón.
3. **Corrección:** `focus({ preventScroll: true })`, caja leída con `scrollX` / `scrollY` después del foco y bandas separadas del borde
   (3 a 5 px por fuera, 3 a 6 px por dentro). Se repitieron las 14 escenas de Contacto: 0 fallas (§3.4).
4. Un intento de recalcular los JSON con un script fuera de `scripts/` fue bloqueado por el hook `bloquear-comandos-riesgosos`; no se
   buscó otra vía y se repitió la medición en el navegador, con la autorización del desarrollador.

### 3.6 Alturas, CLS e invariantes [medido]

* **Botón de envío de Contacto:** 48 px desde 1024 px y **68 px bajo 1024 px** (2 líneas). **Preexistente:** las capturas «antes»
  (`contacto-412x915-oscuro.jpeg`, entre otras) ya lo muestran en 2 líneas y en esta iteración solo cambió el color del texto [render + código].
* Campos: 50 px de alto y 8 px de radio. Botón de pausa de la Galería: 48 px. Botón de la 404: 52 px (76 px a 320 px, 2 líneas, igual que
  antes). `Ramita`: 176 px.
* 404 a 320×640: la `Ramita` queda justo bajo la barra (y ≈ 93 px), la misma posición que tenía el `✦`; no se recorta [render].
* CLS navegando a cada página: 404 y Contacto 0; Galería 0 en móvil, 0,0002 a 1024 px y 0,0001 a 1280 px.
* Build: CSS de 52.415 → 52.352 B. Con D7-I05b el CSS compilado no cambió: `Ramita.DH6JYXoc.css`, 52.352 B, SHA-256 `D967C749…` antes y
  después de editar el comentario. Script del tema `65a74ed8…8a67` en las 6 páginas; 0 `style="`, 0 `onclick`, 0 `<style>`, 0 IDs
  duplicados; 0 `✦` en `src/` y en `_site/`.

### 3.7 Interacciones [render]

* Lightbox: abre desde una tarjeta enfocada, mantiene el foco dentro, cierra con `Escape` y devuelve el foco; `z-[100]`.
* Acordeón: con foco, la tarjeta crece a 690 px y su vecina queda en 69 px (1280 px).
* Pausa de videos: «Pausar videos» ↔ «Reproducir videos»; 0 `grayscale`; todos los videos con `preload="none"`.
* Formulario: con `?service=Gift%20Cards` aparece el aviso y se preselecciona el servicio; al enviar vacío no se envía (3 campos inválidos,
  foco en «Nombre»); email inválido detectado; `window.open` no se llamó (espía sin tocar el guardia `[LJ-GUARDIA]`). Etiquetas y `aria-live`
  intactos.
* 404 anidada (`/no-existe/anidada`): estado 404 y render correcto. Consola: 0 errores salvo el propio 404 del documento.

### 3.8 Capturas

| Página | Antes | Después |
|:--|:--|:--|
| Galería | `.playwright-mcp/it05b/antes/galeria-*.jpeg` (14) | `.playwright-mcp/it05b/despues/galeria-*.jpeg` (14 + `galeria-412x915-oscuro-pliegue.jpeg`) |
| Contacto | `.playwright-mcp/it05b/antes/contacto-*.jpeg` (14) | `.playwright-mcp/it05b/despues/contacto-*.jpeg` (14) |
| 404 | `.playwright-mcp/it05b/antes/404-*.jpeg` (14) | `.playwright-mcp/it05b/despues/404-*.jpeg` (14) |

Las capturas «después» se tomaron antes de D6-I05b (números «02» y «04»); ese cambio se ve en la vista previa aprobada.

## 4. PageSpeed de la vista previa `7c0d7564` [medido]

`node scripts/psi.mjs <url> <estrategia> …/pagespeed/it05b-vista-previa-<página>-<estrategia> 3 15`, Lighthouse 13.7.0.

| Página | Móvil Perf / Acc / BP / SEO | LCP móvil (3 corridas) | Escritorio Perf / Acc / BP / SEO | CLS | Referencia |
|:--|:--|:--|:--|:--|:--|
| `/galeria` | 100 / 100 / 96 / 69 | 1,5 · 0,9 · 1,5 s | 100 / 100 / 96 / 69 | 0 | It. 05: 100 / 100 |
| `/contacto` | 100 / 100 / 96 / 69 | 0,9 · 0,9 · 1,5 s | 100 / 100 / 96 / 69 | 0 | It. 04: 100 / 100 |
| `/pagina-inexistente` | 100 / 100 / 96 / **58** | 1,0 s (TBT 80 ms) | 100 / 100 / 96 / **58** | 0 | It. 04 (`/404`): 100 / 100 |

BP 96 es DT-28 en las vistas previas. **SEO, comparación con los JSON existentes (sin corridas nuevas):**

| Reporte | Auditorías de SEO que fallan | Peso aplicable | SEO |
|:--|:--|--:|--:|
| `it05b-…-galeria-movil-c1`, `it05b-…-contacto-movil-c1` | `is-crawlable` (4,04) | 13,04 | 69 |
| `it04-…-404-movil-c1`, `it04-…-404-escritorio-c1` (`/404`, estado 200) | `is-crawlable` (4,04) | 12,04 | 66 |
| `it05b-…-404-movil-c1`, `it05b-…-404-escritorio-c1` (ruta inexistente, estado 404) | `is-crawlable` (4,04) y `http-status-code` (1) | 12,04 | 58 |

* **El −3 de la 404 (66 frente a 69):** la 404 lleva `noindex` y Lighthouse marca `canonical` (peso 1) como no aplicable, así que el
  denominador baja de 13,04 a 12,04: 1 − 4,04 / 13,04 = 0,69 y 1 − 4,04 / 12,04 = 0,66 [calculado con los pesos medidos].
* **El 58:** la ruta inexistente responde con estado 404 real y suma `http-status-code`: 1 − 5,04 / 12,04 = 0,58. Es lo esperable en
  una página de error; se acepta como referencia (D8-I05b).
* `is-crawlable` falla en todas por el `noindex` de las vistas previas (DT-28).

## 5. Verificación de la Definition of Done (alcance 05b)

| Criterio | Estado | Evidencia |
|:--|:--|:--|
| Build sin errores y clases nuevas en el CSS | ✅ | §3.6 [medido] |
| 0 `✦` en `src/` | ✅ | §3.6 [medido] |
| Escenario 2 (coherencia) | ✅ con desviación aprobada | Capítulos de la Galería sin `EncabezadoSeccion` (D1-I05b) |
| Escenario 3 (interacciones) | ✅ | §3.7 [render] |
| Contraste de tarjetas y formulario en ambos temas | ✅ | §3.4 [medido] |
| Galería a todo color, Lightbox `z-[100]`, `alt` sin cambios | ✅ | §3.7 [render + código] |
| Formulario: etiquetas, `aria-live` y apertura de WhatsApp intactos | ✅ | §3.7; `contact-form.js` sin cambios [código] |
| Pisos de PageSpeed (Perf ≥ 85 / 95, CLS ≤ 0,1, Acc 100) | ✅ | §4 [medido] |
| Script del tema e invariantes | ✅ | §3.6 [medido] |
| Safari y dispositivo Apple | 🕒 PENDIENTE | Sin probar |

## 6. Defectos y hallazgos

1. **Números «02» y «04» de la Galería en oscuro (2,08:1):** preexistente; corregido en esta iteración con autorización (D6-I05b).
2. **Botón de envío de 68 px bajo 1024 px:** preexistente, no es defecto (≥ 44 px); no se corrige.
3. **Lightbox:** los botones de cierre y flechas usan `rounded-lg p-2`; no se midieron sus dimensiones en esta iteración (fuera del
   alcance; para la It. 07).

## 7. Entrega a la Iteración 06

* **`alt` de la Galería y del Inicio** (`galeria-1` incluido) son de la It. 06: no se tocaron aquí.
* `EncabezadoSeccion` tiene ahora 3 ranuras (por defecto, `entrada`, `antetitulo`); `antetitulo` solo lo usa la Galería.
* Los capítulos de la Galería conservan su marcado (desviación aprobada); si la It. 06 o la 07 revisan la coherencia de encabezados, esta
  excepción está registrada.
* Tokens con filas desactualizadas en `DESIGN.md` §2.4 y §2.5 (`neutral-100`, `primary-container`, `on-primary-fixed`,
  `on-primary-fixed-variant`, `primary-brand`, `secondary`, `secondary-container`): propuestas en `propuestas-it05b.md`.
* Herramientas: la función de medición vive en el navegador del agente; para el anillo de foco hay que usar `focus({ preventScroll: true })`
  y leer la caja después del foco. `scripts/medir-contraste-it04.mjs` sirve sin cambios.
* Referencia de SEO para la ruta inexistente con estado 404: **58** (§4).

## 8. Reservas y pendientes

1. Safari y dispositivo Apple sin probar.
2. Las capturas «después» no incluyen D6-I05b (sí la vista previa aprobada).
3. DT-53 (hero de Suscripción a 320×640) sigue por decidir; no es de esta iteración.

## 9. Mensaje de commit sugerido

`Épica 11 - Iteración 05b: Galería, Contacto y 404 con el sistema refinado, números de capítulo AA, bitácora y propuestas (cierre).`
