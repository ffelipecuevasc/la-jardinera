# Bitácora de Ejecución - Épica 12 - Iteración 04 - Ornamentos de corazón y patrones de fondo de temporada

**Fecha de ejecución:** 14-12-2026
**Agente:** Claude Code
**Rama y base:** `feat/tema-vino-oro` sobre `d080b5c` (línea base de comparación, confirmada por el desarrollador; `500fe04` es su padre y `d080b5c` solo agrega `estado-actual.md`). El desarrollador comiteó las Fases A y B como `55087b8` y las auditó antes de la calibración [medido: `git log`].
**Objetivo:** dar a la temporada su ambiente (corazones dentro del lenguaje botánico y patrones de fondo) sin que nada de esto exista ni se descargue con la temporada apagada.
**Estado:** ✅ implementada y verificada [medido] [render] salvo dos pendientes del desarrollador: la **revisión visual** de la ramita, la ilustración del banner y el medallón a 360 y 1280 px, y su **decisión** sobre las reservas de la §7. `TEMPORADA_ACTIVA = null` al cerrar [medido].

Etiquetas: [código] confirmado por lectura o búsqueda en el código; [medido] salida de un comando o de una medición; [render] confirmado en el navegador del agente (Edge sin cabeza, `http://localhost:4331`); [informado] dicho por el desarrollador.

---

## 1. Resumen ejecutivo

* **Ornamentos (Fase A):** `RamitaCorazon` (164 × 24), `IlustracionCorazon` (72 × 108 px en el banner), sello de temporada (copia exacta de `recursos/`, SHA-256 `f8da3f34…d58e`) y medallón «Florería Fresca» con el ícono `heart` exacto de Lucide. `Ramita.astro` y `SelloOrigen.astro` eligen la variante por dentro con `SinTemporada` / `SoloTemporada`; `index.astro` solo cambia en el medallón y en la ilustración.
* **Patrones (Fase B):** 4 SVG en `public/images/temporada/`, dos variables en `tokens.css` y un bloque de 76 líneas en `input.css`, todo bajo `.vino-oro`: capa `::before` detrás del contenido, azulejo de 112 px en las secciones (medio azulejo de desplazamiento en las 5 alternadas) y de 40 × 56 px en el pie; ancho completo en las dos secciones `max-w-[80rem]` sin tocar sus páginas; contraste forzado los quita.
* **Opacidades finales** (elección del desarrollador, 14-12-2026): puntos y corazones **0,30 claro / 0,32 oscuro**; damasco **0,24 claro / 0,18 oscuro**. Los 4 SVG **ya no son copia exacta** de `recursos/` (solo cambian el atributo `opacity` del `<g>` y el comentario).
* **Contraste:** 0 fallas en 2.128 líneas dentro de los marcadores (1.062 medidas) con el p95 del §2.10 y con el peor píxel (p100). Valor en el límite: **4,71:1** (dorado sobre los puntos, claro, p100).
* **Apagada:** las 6 páginas son idénticas a `d080b5c` salvo el *hash* de la hoja de estilos; 0 peticiones a `/images/temporada/`.

---

## 2. Línea base (Tarea 0)

| Elemento | Valor | Etiqueta |
|:--|:--|:--|
| `git log -1` al iniciar | `d080b5c` (rama `feat/tema-vino-oro`, árbol limpio, `TEMPORADA_ACTIVA = null`) | [medido] |
| Referencia | `_site/` compilado con la temporada apagada desde `d080b5c`, copiado al directorio temporal de la sesión (fuera del repositorio); SHA-256 de las 6 páginas guardados | [medido] |
| Aviso | El texto del encargo decía «HEAD 500fe04»; el HEAD real era `d080b5c`. Se usó `d080b5c` (confirmado por el desarrollador) | [informado] |
| Lienzo de vista previa | `claude.ai/artifact/WP9qmWePQ9hoWQTYF31uwm` devolvió «no encontrado» para esta cuenta; el desarrollador tampoco puede abrirlo. **Las geometrías de `RamitaCorazon` e `IlustracionCorazon` son propias**, derivadas de `Ramita`, `IlustracionTallos` y el corazón del sello | [medido] |

---

## 3. Cambios realizados (por archivo)

| Archivo | Cambio | Líneas |
|:--|:--|--:|
| `src/assets/marca/sello-valdivia-vino-oro.svg` (nuevo) | Copia exacta de `recursos/sello-valdivia-vino-oro.svg`; SHA-256 idéntico y `cmp` byte a byte | 17 |
| `src/components/marca/RamitaCorazon.astro` (nuevo) | Mismo `viewBox`, filetes y `class` que `Ramita`; 4 corazones como hojas (2 de atrás con `.5`, 2 con `.8`) y capullo central rosa (`fill-secondary-container`) con perfil `currentColor`; sin IDs ni `<use>` | 27 |
| `src/components/marca/IlustracionCorazon.astro` (nuevo) | Tallo central, corazón grande de línea con relleno al 28 %, dos ramitas con un corazón pequeño, 4 hojas y un corazón flotante; `currentColor`, `aria-hidden`; trazo ya dividido por la escala de cada corazón | 28 |
| `src/components/marca/Ramita.astro` | Elige `Ramita` (`SinTemporada`) o `RamitaCorazon` (`SoloTemporada`) pegadas a su cierre; cubre todos los usos sin tocar `servicios.astro` ni `suscripcion-floral.astro` | +8 −2 |
| `src/components/marca/SelloOrigen.astro` | Importa los dos SVG y elige con `SinTemporada` / `SoloTemporada` | +8 −1 |
| `src/pages/index.astro` | Imports; ilustración del banner (`SinTemporada` / `SoloTemporada`); medallón «Florería Fresca» con el ícono Lucide `heart` exacto (`stroke-width` 1,6, comentario `<!-- Lucide (ISC) -->`) | +9 −3 |
| `src/css/tokens.css` | Solo `--patron-secciones` y `--patron-footer`, en `.vino-oro` y `.vino-oro.dark` | +10 |
| `src/css/input.css` (BOM conservado) | Bloque «Patrones de fondo de temporada», todo bajo `.vino-oro` | +76 |
| `public/images/temporada/*.svg` (4, nuevos) | Copia de `recursos/` + opacidad final y comentario («Intensidad calibrada en la It. 04: opacidad X.»); 2 líneas distintas por archivo respecto de `recursos/` [medido: `git diff`] | 4 c/u |
| `scripts/medir-contraste-it04-patron.mjs` (nuevo, **no previsto en la autorización**) | Analizador de contraste sobre escenas (p95 y p100, por área); solo lee bajo `.playwright-mcp/`, sin red ni escritura | 126 |

No se tocó: `AGENTS.md`, `README.md`, `DESIGN.md`, `_planificacion/README.md`, `01-vision`, `02-arquitectura`, `tailwind.config.js`, `package.json`, lockfile, `scripts/psi.mjs`, `servicios.astro`, `suscripcion-floral.astro`.

### 3.1 Decisiones técnicas

* **Capa de patrón con `::before` y `z-index: -1`.** La sección crea su contexto de apilamiento (`position: relative; isolation: isolate`); la capa queda sobre el fondo de la sección y bajo todo su contenido. Las modales y el Lightbox están fuera de `<main>` y de las secciones, así que `isolation` no altera su orden de apilamiento [código]. El banner y `FranjaBeneficios` tienen fondo opaco: el patrón no entra (D-19) sin regla propia.
* **Ancho completo sin editar páginas.** `.vino-oro .patron-seccion.max-w-\[80rem\]::before { left: calc(50% - 50vw); width: 100vw }` (sin `transform`, para no desenfocar el trazo de 0,7 px) más `.vino-oro main { overflow-x: clip }`. `100vw` incluye la barra de desplazamiento: sin `clip`, con una barra de 15 px quedan 8 px de desborde en todos los anchos [medido]; con `clip`, 0. `clip` no crea contenedor de desplazamiento.
* **Opacidad dentro del SVG** (atributo `opacity` del `<g>`), no en CSS: es lo que fija la épica y permite calibrar sin variables nuevas.
* **Medio azulejo en las alternadas** con `.patron-seccion.bg-surface-container-low`: alcanza 5 secciones, **no** solo las 3 de `index.astro` del encargo: `index.astro:152`, `:362`, `:601` y `galeria.astro:152`, `:286` [código].

---

## 4. Verificación

### 4.1 Temporada apagada [medido] [render]

* **HTML idéntico a `d080b5c`:** las 6 páginas, comparadas tras normalizar el nombre de la hoja de estilos (`Ramita.BeIDupUw.css` → `Ramita.DtUaG4xP.css`), dan el mismo SHA-256: `index`, `servicios`, `suscripcion-floral`, `galeria`, `contacto` y `404`.
* **0 peticiones a `/images/temporada/`** en la pestaña de red de las 6 páginas (con `static: true`; el mismo listado sí muestra los `.webp` y el `.css`, así que el filtro funciona).
* **Invariantes en `_site/*.html`:** 0 `style="`, 0 `onclick`, 0 `<style>`, exactamente 1 `<script>` sin `src`, 0 `href="#"`, 0 apariciones de `vino-oro`, 0 de `images/temporada`.
* **Capas inertes:** con la temporada apagada, `::before` de `.patron-seccion` y `.patron-pie` computa `content: none` y `position: static` (6 páginas × 360 y 1280 px × 2 modos).
* **Sin scroll horizontal** a 360 y 1280 px, claro y oscuro, en las 6 páginas. Consola sin errores (404, al final).

### 4.2 Temporada encendida (solo local, ya revertida) [render]

**Sin scroll horizontal, 7 viewports × 6 páginas × 2 modos** (360, 390, 768, 1024, 1280, 1440, 1920; en Inicio además 1100 y 1180): `scrollWidth = clientWidth` en todas, y con una barra de desplazamiento de 15 px simulada (el navegador del agente oculta las barras) también. En cada medición el patrón correcto para el modo (`-claro` / `-oscuro`). La simulación: `body` de ancho −15 px como contenedor desplazable, con `html` oculto.

**Ilustración del banner sin solapar texto de 1024 a 1280 px** (Inicio, geometría de la caja de 72 × 108 px contra todo el texto y los botones del banner):

| Viewport | Holgura mínima | Elemento más cercano |
|:--|--:|:--|
| 1024 | 21 px | botón «Agendar Reunión» |
| 1100, 1180, 1280, 1440, 1920 | 8 px | botón «Agendar Reunión» |

0 solapes en ambos modos (mismos valores que `DESIGN.md` §13 declara para `IlustracionTallos`).

**Azulejos sin costuras:** puntos y corazones a 3× en claro y oscuro (límite de sección en Inicio), damasco a 3× en claro y a 3× en oscuro (con las opacidades de partida; el azulejo no cambió), y la sección ancha de Servicios a 1920 px, donde la capa (`left: -320px; width: 1920px`) cruza x = 320 y x = 1600 sin corte. Por construcción, el origen del azulejo cae siempre en x = 0 y los tamaños son enteros [código].

**`overflow-x: clip` en `.vino-oro main`:** `main` mide exactamente el ancho de la ventana (0 → W en las 6 páginas), así que lo recortado ya estaba fuera de pantalla. En las 6 páginas a 360 px solo 5 sombras difusas (`shadow-xl`, `shadow-sm`) de bloques a 20 px del borde cruzan el borde de `main`; ningún elemento enfocable cruza (se probó con 6 px de margen; el máximo del proyecto es 4 px: `ring-2` + `ring-offset-2`). Con Tab real en Contacto a 360 px el anillo queda completo. La ilustración del banner está dentro del banner (`overflow-hidden`). `clip` no crea contenedor de desplazamiento (el header sticky no cambia).

**Contraste forzado:** con `forced-colors: active` ambas capas computan `background-image: none`.

### 4.3 Contraste del texto sobre los patrones [medido]

**Método.** 24 escenas (6 páginas × 360 y 1280 px × claro y oscuro) más 8 para las secciones alternadas: captura de página completa con el texto transparente y, por línea, el percentil 95 del fondo (§2.10) y el peor píxel (p100). Umbral 4,5:1 para todo el texto, grande o pequeño. Herramientas: `scripts/medir-contraste-it04.mjs` (primera pasada, opacidades de partida) y `scripts/medir-contraste-it04-patron.mjs` (resto).

**Qué se mide y qué se excluye.** Dentro de `.patron-seccion` y `.patron-pie` hay 2.128 líneas; se miden 1.062 que están directamente sobre el patrón:

| Excluidas | Líneas | Por qué |
|:--|--:|:--|
| Fondo opaco | 1.048 | Tarjetas (`bg-surface`, `bg-surface-container`, `bg-surface-container-low`), botones, chips, banner y franja: el patrón no está detrás del texto |
| Fuera de la ventana | 18 | Tarjetas de reseñas del carrusel, recortadas por su `overflow-hidden`; no aparecen en la captura |
| Degradado o imagen de fondo | 0 | — |
| Sobre una fotografía | 0 | — |
| Sobre fondo translúcido sin ancestro opaco | 0 | Se buscó explícitamente: los `bg-…/N` del código son velos `black/40` y píldoras `surface/90` sobre fotografías, discos y chips `primary/10` dentro de tarjetas opacas y filetes de 1 px sin texto |

**Resultado con las opacidades finales** (mínimo por superficie; todos los colores de texto, en ambos modos; 0 fallas p95 y 0 fallas p100):

| Superficie | Líneas | Mín. p95 claro / oscuro | Mín. p100 claro / oscuro |
|:--|--:|:--|:--|
| Secciones (todas, 24 escenas) | 438 | 7,71 / 9,39 | **4,71** / 5,68 |
| …de ellas, las alternadas (5 secciones de Inicio y Galería; 8 escenas) | 170 | 8,63 / 9,65 | 5,12 / 5,93 |
| Pie sobre el damasco (6 páginas) | 624 | 6,51 / 8,36 | 5,97 / 7,88 |

Detalle del pie (6 páginas × 360 y 1280 px): claro, crema 9,79 / 8,91, secundario 7,43 / 6,97, dorado 6,51 / 5,97 (p95 / p100); oscuro, crema 14,25 / 13,44, secundario 9,40 / 9,05, dorado 8,36 / 7,88. Contacto y 404 incluidas.

**Por qué se agregó el p100.** El p95 del §2.10 descarta el 5 % más claro de cada rectángulo, y los puntos cubren menos que eso: el p95 de las secciones no cambia con la opacidad de los puntos (7,71 en claro y 9,39 en oscuro, igual a 0,30 que a 0,42). Para los puntos decide el peor píxel.

### 4.4 Calibración: opacidad × contraste [medido]

Medición en Inicio y Servicios, 360 y 1280 px, claro y oscuro (variantes generadas con `sed` sobre el SVG real, como archivos temporales dentro de `_site/`, y borradas al recompilar; `public/` no se tocó). Peor píxel (p100):

| Puntos y corazones | Dorado | Secundario | Principal | Líneas < 4,5 |
|:--|--:|--:|--:|--:|
| Claro 0,30 | 4,71 | 5,41 | 7,03 | 0 |
| Claro 0,36 | 4,21 | 4,84 | 6,29 | 2 |
| Claro 0,42 | 3,79 | 4,36 | 5,66 | 6 |
| Oscuro 0,24 | 6,72 | 7,68 | 11,46 | 0 |
| Oscuro 0,32 | 5,68 | 6,49 | 9,69 | 0 |
| Oscuro 0,40 | 4,88 | 5,57 | 8,31 | 0 |

| Damasco (p95 / p100) | Dorado | Secundario | Principal |
|:--|:--|:--|:--|
| Claro 0,30 | 6,03 / 5,28 | 6,77 / 6,15 | 9,07 / 7,87 |
| Claro 0,24 | 6,51 / 5,97 | 7,43 / 6,97 | 9,79 / 8,91 |
| Claro 0,18 | 7,06 / 6,59 | 8,08 / 7,69 | 10,67 / 9,84 |
| Oscuro 0,24 | 7,84 / 7,19 | 8,69 / 8,26 | 13,36 / 12,26 |
| Oscuro 0,18 | 8,36 / 7,88 | 9,40 / 9,05 | 14,25 / 13,44 |
| Oscuro 0,12 | 8,80 / 8,60 | 9,98 / 9,87 | 15,00 / 14,66 |

**Elección del desarrollador:** puntos claro 0,30 / oscuro 0,32; damasco claro 0,24 / oscuro 0,18. El damasco a 0,30 pesaba visiblemente más que los puntos; en claro los puntos no pueden subir de 0,30 sin romper 4,5:1 en el peor píxel.

### 4.5 Exclusión §2.6 [medido]

0 coincidencias de `valentín`, `valentin`, `enamorados`, `14 de febrero`, `14-02`, `febrero`, `amor y amistad`, `valentine(s)` en `src/`, `public/` y `_site/` (**441 archivos** con la temporada encendida; el contenido se buscó en los de texto —HTML, CSS, JS y los comentarios de los SVG— y los binarios solo por nombre), y 0 nombres de archivo o carpeta con esos términos. 0 clases o IDs en `_site/`.

### 4.6 Estado final [medido]

`TEMPORADA_ACTIVA = null`; `_site/images/temporada/` contiene solo los 4 SVG definitivos (sin variantes temporales); `_site/_astro/` contiene `sello-valdivia-vino-oro.*.svg`.

---

## 5. Hallazgos fuera de alcance (no corregidos aquí)

* **Contacto y la 404 no llevan `patron-seccion`** (solo reciben el patrón del pie): `contacto.astro` y `404.astro` no tienen el marcador de la It. 01. Es decisión de la It. 05 (cobertura de las páginas interiores).
* **`position: relative` en las secciones con patrón.** No se comparó elemento por elemento la geometría con y sin esa regla; se descarta desplazamiento por las capturas de las 6 páginas y porque `scrollWidth`/`clientWidth` coinciden, pero no por una medición geométrica.

---

## 6. Reservas

1. **Revisión visual pendiente del desarrollador** (ramita, ilustración del banner y medallón, a 360 y 1280 px). Las geometrías de `RamitaCorazon` e `IlustracionCorazon` son propias (el lienzo no se pudo leer).
2. **Valor en el límite: 4,71:1** (dorado `#E2C07E` sobre los puntos, modo claro, peor píxel). Pasa 4,5:1, pero **no hay margen para subir la opacidad de los puntos en claro** (a 0,36: 4,21:1 y 2 líneas bajo 4,5:1). El p95 del §2.10 da 7,71:1 y no ve los puntos.
3. **18 líneas fuera de ventana** (tarjetas de reseñas del carrusel, recortadas): no se midieron. Están sobre fondo opaco (`bg-surface`) dentro de su propia tarjeta, así que no dependen del patrón, pero no hay medición propia.
4. **Script no previsto en la autorización:** `scripts/medir-contraste-it04-patron.mjs`. El hook del proyecto solo permite ejecutar `scripts/*.mjs`, así que el analizador no podía vivir fuera. Solo lee bajo `.playwright-mcp/`; el desarrollador decide si lo conserva o lo retira.
5. **Se despliegan sin que nadie los pida:** los 4 SVG de `public/images/temporada/` (≈ 6 KB en total) y `_astro/sello-valdivia-vino-oro.*.svg` (16 KB; Astro lo emite al importarlo como componente aunque la temporada esté apagada). Ninguna página los referencia (0 peticiones). Se propone documentarlo en `DESIGN.md` §2.12 y `AGENTS.md` regla 11 (`propuestas-it04.md`).
6. **Los 4 SVG de `public/` ya no son copia exacta de `recursos/`** (opacidad y comentario). Registrado aquí y en `propuestas-it04.md`.
7. **Barras de desplazamiento simuladas:** el navegador del agente no muestra barras clásicas; «con barra» se probó con una simulación de 15 px, no con un navegador real con barra.
8. **Medición de contraste solo a 360 y 1280 px** (calibración y verificación final). Los otros 5 viewports se verificaron en desborde, patrón correcto y holgura de la ilustración, no en contraste. Los puntos y el damasco tienen el mismo tamaño en todos los anchos, y el texto cambia de posición, no de color.
9. **Consola sin errores:** comprobada en Inicio encendido (Fase A) y en la 404 apagada (cierre); no se revisó página por página con la temporada encendida.
10. **Tab real** solo en Contacto a 360 px; el resto de páginas por geometría (0 elementos enfocables cruzan el borde de `main`).
11. **Primera pasada de calibración** (16 escenas, `it04-c`) con el script previo, sin p100 y sin separar el pie de las secciones; se rehízo completa en `it04-d` y `it04-e`.
12. **Finales de línea:** `sed -i` normalizó a LF los 4 SVG de `public/` y se devolvieron a CRLF; `git diff` confirma 2 líneas cambiadas por archivo.

---

## 7. Archivos modificados y propuestas para archivos protegidos

Archivos de la iteración: los de la §3. Evidencias (ignoradas por Git): `.playwright-mcp/it04-a/` (ornamentos), `it04-b/` y `it04-c/` (patrones y primera calibración), `it04-d/` (comparativas de opacidad: `base/`, `op2/`, `op3/` y `vista/` con capturas visibles) e `it04-e/` + `it04-alt/` (verificación final).

**Propuestas -/+ para archivos protegidos:** `propuestas-it04.md` (7 ediciones de `DESIGN.md` y 1 de `AGENTS.md`; 11 líneas `-` verificadas idénticas al repo [medido]). **Candidatas a deuda técnica** (para `_planificacion/README.md`, que el agente no edita): la reserva 5 (recursos desplegados sin referencia) y que Contacto y la 404 no llevan `patron-seccion`.

---

## 8. Mensaje de commit sugerido

`Épica 12 - Iteración 04: ornamentos de corazón y patrones de fondo de temporada.`
