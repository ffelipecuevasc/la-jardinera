# Iteración 04: Ornamentos de Corazón y Patrones de Fondo

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §5, `DESIGN.md` §2.7, §11.1 (`Ramita`),
§11.8 (`SelloOrigen`) y §13 (componentes de marca, incluida `IlustracionTallos`), la definición de esta épica (§2.4, §2.5,
§2.6 y decisiones D-17 a D-20), las bitácoras de las Iteraciones 01 a 03 y la fila «Temporada» del lienzo (geometría de
la ramita y del corazón del banner). El patrón del lienzo está **descartado**: los patrones válidos son los de
`recursos/`. Trabaja con la temporada encendida solo en local.

**Autorización explícita de esta iteración:** crear `src/components/temporada/` (ornamentos de temporada) y
`src/assets/marca/sello-valdivia-vino-oro.svg`; editar `src/components/marca/*.astro` para elegir la variante con
`SoloTemporada` / `SinTemporada`; editar `src/pages/index.astro` **solo** en el medallón «Florería Fresca» y en la
ilustración del banner; crear `public/images/temporada/` con los 4 patrones; agregar en `src/css/input.css` las reglas
de patrón, limitadas al ámbito `.vino-oro`. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Dar a la temporada su ambiente: corazones dentro del lenguaje botánico y patrones de fondo elegantes, sin que nada de
esto exista ni se descargue con la temporada apagada.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

Build, SHA-256 del script del tema y capturas de referencia en las 4 combinaciones.

### Tarea 1: Ornamentos de temporada [código]

1. `RamitaCorazon.astro`: mismo `viewBox` (`0 0 164 24`) y trazo que `Ramita`, con hojas y flor terminal en forma de
   corazón (relleno rosa y dorado translúcidos), `aria-hidden="true"`.
2. `IlustracionCorazon.astro`: variante con corazón de `IlustracionTallos` (tallos que dibujan un corazón, con hojas y
   tres corazones pequeños), pensada para **el mismo lugar y tamaño** que la actual: banner del Inicio, 72 px, arriba a la
   derecha, desde `lg`, en `currentColor` (D-18). `FranjaBeneficios` sigue sin ilustración.
3. Sello: `src/assets/marca/sello-valdivia-vino-oro.svg`, copia exacta de `recursos/sello-valdivia-vino-oro.svg` (mismo
   SHA-256). `SelloOrigen.astro` elige la variante según la temporada; ambas en línea, con trazo y letras en
   `currentColor` y el rosa del corazón fijo (`#F4B9C0`, excepción documentada D-20).
4. Medallón «Florería Fresca» (`index.astro`): corazón de trazo en lugar del ícono de flor, con la temporada activa. Las
   comillas de reseñas (`carousel.js`) **no** cambian de glifo: toman el acento rosa por variable (It. 03).
5. Cada componente de marca de la Épica 11 elige su variante con `SinTemporada` / `SoloTemporada`. Con la temporada
   apagada, el HTML queda idéntico al de la Iteración 03.

### Tarea 2: Patrones [código]

1. Copiar los 4 SVG de `recursos/` a `public/images/temporada/`, sin cambios salvo la opacidad calibrada en la Tarea 3.
2. En `input.css`, reglas **dentro del ámbito `.vino-oro`** (sin ellas el navegador no pide las imágenes):
   * `.vino-oro .patron-seccion`: `patron-puntos-corazones-{claro|oscuro}.svg`, `background-repeat: repeat`, 112 px; en
     las secciones alternadas (`surface-container-low`), desplazado medio azulejo;
   * `.vino-oro .patron-pie`: `patron-damasco-corazones-{claro|oscuro}.svg`, 40 × 56 px;
   * el modo oscuro usa la variante oscura (`.vino-oro.dark`).
3. Sin patrón en: Hero, fotografías, tarjetas de reseñas, insignia de Google, el interior del banner y de
   `FranjaBeneficios` (D-19), modales, Lightbox y formulario.
4. Las rutas de los patrones se declaran como variables en `tokens.css` (`--patron-secciones`, `--patron-footer`) para
   que el bloque de temporada sea el único lugar donde aparecen.

### Tarea 3: Calibración [medido] [render]

1. Partir de la opacidad 0,30 (claro) y 0,24 (oscuro). Ajustar en pasos de 0,02 hasta que el patrón se perciba a 1 m de
   una pantalla de 1280 px sin competir con los párrafos. Registrar el valor final y capturas del antes y el después.
2. Contraste del texto sobre el punto más claro del patrón (percentil 95 del fondo, como en §2.10) ≥ 4,5:1 en ambos
   modos.
3. Revisión del desarrollador de la intensidad en 360 y 1280 px antes de cerrar.

### Tarea 4: Verificación

1. **Temporada apagada:** HTML idéntico al de la Iteración 03; 0 peticiones a `/images/temporada/` en la pestaña de red
   de las 6 páginas [render].
2. **Temporada encendida:** ornamentos y patrones en las 4 combinaciones y 7 viewports; azulejos sin costuras; la
   ilustración del banner sin solapar el texto de 1024 a 1280 px [render].
3. Movimiento reducido y contraste forzado: una regla explícita quita los patrones en `forced-colors: active` [render].
4. Lista de exclusión: 0 coincidencias, incluidos los nombres de archivo y los comentarios de los SVG [medido].

### Tarea 5: Registro

Bitácora con los valores de opacidad finales, propuesta -/+ para `DESIGN.md` (ornamentos y patrones de temporada,
marcadores `patron-seccion` y `patron-pie`, excepción D-20) y mensaje de commit:
`Épica 12 - Iteración 04: ornamentos de corazón y patrones de fondo de temporada.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Ornamentos y patrones decorativos (`aria-hidden`, fondos CSS), sin texto alternativo que anunciar.
* Sin JS; sin `style=` en el marcado.
* Repositorio con `TEMPORADA_ACTIVA = null` al cerrar.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Cero bytes apagada**
    * **Dado** `TEMPORADA_ACTIVA = null`,
    * **Entonces** ninguna página pide recursos de `public/images/temporada/` ni contiene ornamentos de temporada.
* **Escenario 2: Ambiente**
    * **Dado** la temporada encendida,
    * **Entonces** las secciones muestran el patrón de puntos y corazones, el footer el damasco, y las marcas de sección,
      banner, sello y medallón sus variantes con corazón.
* **Escenario 3: Legibilidad**
    * **Entonces** todo texto sobre patrón mide ≥ 4,5:1 en ambos modos.