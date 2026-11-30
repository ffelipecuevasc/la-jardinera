# Iteración 07: Modo Oscuro, Accesibilidad y Cierre de la Épica

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` (completo), `_planificacion/README.md` §7
y §8, `DESIGN.md` §2, §12.4 y §14, la definición de esta épica (§7, Definition of Done) y las bitácoras de las
Iteraciones 01 a 06 con sus reservas. Esta iteración no agrega diseño: verifica, corrige lo que encuentre dentro del
alcance de la épica y la cierra. No inventes métricas.

**Autorización explícita de esta iteración:** correcciones puntuales en los archivos que tocaron las Iteraciones 01 a
06, solo para defectos de esta épica encontrados aquí; crear la bitácora de cierre; preparar las propuestas -/+ finales.
Un defecto ajeno a la épica se registra, no se corrige. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

1. Revisar el modo oscuro como un tema diseñado y no como una inversión: superficies, rosa como acento, rellenos de los
   ornamentos y del sello, y bloques de contraste fijo.
2. Certificar la accesibilidad y el rendimiento de todo lo cambiado en la épica.
3. Consolidar la documentación y cerrar la épica.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

Build, número de archivos en `_site/` y SHA-256 del script del tema [medido].

### Tarea 1: Modo oscuro [render] [medido]

1. Las 6 páginas en tema oscuro, 7 viewports: superficies en su rampa (`background` < `surface` <
   `surface-container-low` < `surface-container`), sin bloques que encandilen (el banner y `FranjaBeneficios` son
   `primary-brand` sólido), rosa legible, ornamentos y sello visibles.
2. Cambio de tema con la View Transitions API sin saltos de diseño.
3. Primera visita con sistema oscuro: sin destello (ADR-003).

### Tarea 2: Accesibilidad [medido] [render]

1. Contraste WCAG 2.1 AA de todo texto y componente no textual nuevo o cambiado, en ambos temas, medido en render
   real; el hero con el protocolo de `DESIGN.md` §2.10.
2. Teclado: orden de tabulación, foco visible en píldoras y círculos, carruseles de servicios y reseñas, control del
   hero, modales y Lightbox.
3. Objetivos táctiles de 44 × 44 px en móvil.
4. Movimiento reducido: todo efecto nuevo (flechas, zoom de imágenes, carruseles) tiene su alternativa
   (`DESIGN.md` §12.4).
5. Encabezados sin saltos y nombres accesibles de los controles (sin reabrir DT-24 ni DT-25).
6. Contraste forzado (`forced-colors: active`): ornamentos y sello no tapan contenido.

### Tarea 3: Rendimiento [medido]

Método de D-07 en la vista previa de la rama y, tras la fusión, en producción: 5 páginas indexables, móvil y escritorio,
3 corridas. Comparar con el cierre de la Épica 10. Peso de fuentes antes y después (Noto Serif Display agregada,
Montserrat 300 retirada). Una brecha se registra con causa y decisión del desarrollador.

### Tarea 4: Regresión global [render]

6 páginas × 7 viewports × 2 temas contra las capturas de la Tarea 0 de la Iteración 01: mismo orden de secciones y mismos
destinos de enlace; diferencias solo de lo especificado en la épica. Consola sin errores. Invariantes de `AGENTS.md`
§5 por búsqueda de texto en `_site/**/*.html`.

### Tarea 5: Documentación de cierre

1. `bitacora-epica-11/bitacora-cierre-epica-11.md`: DoD de la definición con evidencia por casilla, tabla consolidada de
   textos cambiados con la aprobación de la clienta, decisiones tomadas y deuda nueva.
2. Propuestas -/+ finales para `DESIGN.md` §15 (registro de la Épica 11) y para cualquier sección que haya quedado
   desalineada con el código.
3. Línea en `estado-actual.md` y mensaje de commit: `Épica 11 - Iteración 07: modo oscuro, accesibilidad y cierre del
   refinamiento visual.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Exactamente 1 `<script>` sin `src` por página (ADR-003), 0 `style=`, 0 `onclick`, 0 `<style>`, IDs únicos.
* Header y capa tenue según la regla 7; footer único; 6 páginas en `_site/`.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Modo oscuro diseñado**
    * **Dado** las 6 páginas en tema oscuro,
    * **Entonces** ningún bloque es más claro que `surface-container-high`, salvo fotografías y los botones `neutral-50`.
* **Escenario 2: Accesibilidad**
    * **Entonces** 0 fallas AA de contraste medidas, foco visible en todo control y 44 px en móvil.
* **Escenario 3: Rendimiento**
    * **Entonces** las medianas de Performance de las 5 páginas son iguales o mejores que el cierre de la Épica 10, o la
      brecha está registrada con decisión.
* **Escenario 4: Cierre**
    * **Entonces** la bitácora de cierre tiene cada casilla del DoD con evidencia y las propuestas -/+ están entregadas.
