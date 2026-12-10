# Iteración 07: Modo Oscuro, Accesibilidad y Cierre de la Épica

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` (completo), `_planificacion/README.md` §7
y §8, `DESIGN.md` §2, §12.4 y §14, la definición de esta épica (§7, Definition of Done) las bitácoras de las
Iteraciones 01 a 06 con sus reservas (y, para la Fase 4, la de la Iteración 08, excepcional, con su «Entrega a la Fase 4») y las filas de DT-27, DT-32, DT-35, DT-43, DT-49 y DT-50 de
`_planificacion/README.md` §12. Esta iteración no agrega diseño: verifica, corrige lo que encuentre dentro del
alcance de la épica y la cierra. No inventes métricas.

**Autorización explícita de esta iteración:** correcciones puntuales en los archivos que tocaron las Iteraciones 01 a
06, solo para defectos de esta épica encontrados aquí; `src/js/modules/navigation.js` solo para DT-32; crear la
bitácora de cierre; preparar las propuestas -/+ finales.
Un defecto ajeno a la épica se registra, no se corrige. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

1. Revisar el modo oscuro como un tema diseñado y no como una inversión: superficies, rosa como acento, rellenos de los
   ornamentos y del sello, y bloques de contraste fijo.
2. Certificar la accesibilidad y el rendimiento de todo lo cambiado en la épica.
3. Corregir DT-32 y certificar la deuda que la épica corrigió en iteraciones anteriores: DT-27 (It. 05), DT-35
   (It. 01), DT-43 (It. 02), DT-49 (It. 03 y 05) y DT-50 (It. 04) (D-08).
4. Consolidar la documentación y cerrar la épica.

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
   real; el hero con el protocolo de `DESIGN.md` §2.10. **Nota (10-12-2026):** la certificación final del Hero del Inicio
   es la de la Iteración 08 (fotos 2 a 4 nuevas); la de la Fase 2 de esta iteración corresponde a las fotografías anteriores.
2. Teclado: orden de tabulación, foco visible en píldoras y círculos, carruseles de servicios y reseñas, control del
   hero, modales y Lightbox.
3. Objetivos táctiles de 44 × 44 px en móvil.
4. Movimiento reducido: todo efecto nuevo (flechas, zoom de imágenes, carruseles) tiene su alternativa
   (`DESIGN.md` §12.4).
5. Encabezados sin saltos y nombres accesibles de los controles (sin reabrir DT-24 ni DT-25).
6. Contraste forzado (`forced-colors: active`): ornamentos y sello no tapan contenido.
7. **DT-32 [código] [render]:** al cruzar a ≥ 1024 px con el panel móvil abierto y el foco en uno de sus enlaces, el foco
   pasa a un destino visible (por ejemplo, el botón de menú o el enlace equivalente del menú de escritorio; la opción
   se propone en el plan de impacto y la aprueba el desarrollador) y no queda en `body`. Sin romper SM-02 de la Épica 09
   (Escape devuelve el foco a la hamburguesa) ni DT-34 (limitación aceptada).
8. **DT-49 y DT-50:** anillo de foco de los dos botones de pausa ≥ 3:1 contra el botón y su entorno, sobre las 4 fotos
   de cada hero, en ambos temas; caja en render ≥ 44 × 44 px de las flechas de la Galería del Inicio en los 7 viewports
   [medido].

### Tarea 3: Rendimiento [medido]

Método de D-07 (`node scripts/psi.mjs`, 3 corridas secuenciales, mediana) en la vista previa de la rama y, tras la
fusión, en producción: 5 páginas indexables, móvil y escritorio. JSON en
`bitacora-epica-11/pagespeed/it07-<vista-previa|produccion>-<pagina>-<movil|escritorio>-cN.json`.

1. **Metas (piso de D-01 de la Épica 10):** Performance móvil ≥ 85, escritorio ≥ 95, CLS ≤ 0,1, y Accesibilidad, Best
   Practices y SEO en 100 (en la vista previa, SEO y Best Practices no son comparables: DT-28). Ninguna página bajo su
   cifra de cierre de la Épica 10 en producción: móvil Inicio 87, Servicios 93, Suscripción Floral 82, Galería 100,
   Contacto 100; escritorio 99 a 100.
2. **DT-27:** Suscripción Floral móvil ≥ 85, o brecha registrada con causa y decisión del desarrollador.
3. **DT-35:** CLS del Inicio móvil en cada corrida, con el elemento que se desplaza; la corrida con «Web font loaded» se
   registra aunque la mediana cumpla. Más corridas solo con decisión del desarrollador.
4. **DT-43:** bytes de `favicon.ico`, `icono-192.png` y `apple-touch-icon.png` en el `network-requests` de los JSON,
   frente a la It. 02.
5. **Fuentes:** bytes de fuente por página frente a la Tarea 0 de la It. 01 (Noto Serif Display agregada).

Una brecha se registra con causa y decisión del desarrollador.

### Tarea 4: Regresión global [render]

6 páginas × 7 viewports × 2 temas contra las capturas de la Tarea 0 de la Iteración 01: mismo orden de secciones y mismos
destinos de enlace; diferencias solo de lo especificado en la épica. Consola sin errores. Invariantes de `AGENTS.md`
§5 por búsqueda de texto en `_site/**/*.html`. **Nota (10-12-2026):** en el Hero del Inicio solo la foto 1 sigue siendo
comparable con la It. 01; las fotos 2 a 4 cambian por la Iteración 08 (sus capturas «después» son la nueva referencia).

### Tarea 5: Documentación de cierre

1. `bitacora-epica-11/bitacora-cierre-epica-11.md`: DoD de la definición con evidencia por casilla, tabla consolidada de
   textos cambiados con la aprobación de la clienta, estado final de DT-27, DT-32, DT-35, DT-43, DT-49 y DT-50,
   decisiones tomadas y deuda nueva. Incluye la Iteración 08 (excepcional): sus `alt` aprobados, su certificación del Hero,
   D-09-I08 y DT-62.
2. Propuestas -/+ finales para `DESIGN.md` §15 (registro de la Épica 11, con la It. 08), para `_planificacion/README.md` §12 (estado
   final de cada DT de la épica) y para cualquier sección que haya quedado desalineada con el código.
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
    * **Dado** producción tras la fusión, con el método de D-07,
    * **Entonces** se cumplen las metas de la Tarea 3 y ninguna página baja de su cifra de cierre de la Épica 10, o la
      brecha está registrada con decisión.
* **Escenario 4: Deuda de la épica**
    * **Entonces** DT-27, DT-32, DT-35, DT-43, DT-49 y DT-50 están resueltas con evidencia, o con desviación, causa y
      decisión del desarrollador.
* **Escenario 5: Cierre**
    * **Entonces** la bitácora de cierre tiene cada casilla del DoD con evidencia y las propuestas -/+ están entregadas.