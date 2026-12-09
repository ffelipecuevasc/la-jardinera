# Bitácora de Ejecución - Épica 11 - Iteración 03

**Fecha de ejecución:** 08-12-2026
**Agente:** Claude Code
**Objetivo:** Inicio: hero refinado (tarjeta de vidrio, titular, párrafo y botones), control del carrusel con contador, segmentos y
anillo de foco AA (DT-49) y franja de beneficios.
**Estado:** 🔒 **Cerrada (08-12-2026), Completada con reservas.** Aprobación visual del desarrollador en la vista previa
`https://41611a02.la-jardinera.pages.dev/` (claro y oscuro; 1280, 1024, 360 y 320 px; control del carrusel; anillo de foco con
Tab; movimiento reducido; franja de beneficios) y prueba de red limitada hecha por él (§2.8) [informado]. Reservas: §7.2.

Rótulos: **[medido]** = cifra de una medición local (build, archivos, script de contraste); **[código]** = leído del código
fuente; **[render]** = observado en el navegador del agente sobre `http://localhost:4331`; **[inferido]** = deducción sin
medición directa; **[informado]** = dicho o hecho por el desarrollador.

## 1. Resumen ejecutivo

* **Código (commit de avance `df13e0c` de `feat/refinamiento-visual`):** tarjeta de vidrio con radio y sombra propios, titular
  sin cortes, párrafo de 34 em, botones de 48 px con `text-balance`, control del carrusel en píldora (contador `01 / 04`, 4
  segmentos y botón de pausa con anillo de foco sobre el círculo de 36 px) y franja de beneficios con íconos de trazo sin
  círculo [código]. Textos visibles sin cambios.
* **Contraste (Tarea 5):** 56 escenas (4 fotos × 7 viewports × 2 temas), **808 mediciones, 0 fallas** salvo los 24 valores de
  los segmentos inactivos del contador, aceptados como excepción justificada (§2.6) [medido]. Es la primera medición del hero
  desde los cambios de la It. 01 y reemplaza a las 416 de la Épica 09: queda cerrada la reserva que arrastraban las It. 01 y 02.
* **Anillo de foco real (DT-49):** 24 de 24 escenas enfocadas con Tab (`:focus-visible`), mínimos de 4,62 contra el botón,
  10,23 contra la separación y 3,11 contra el entorno; Escenario 5 cumplido (§2.7) [render + medido].
* **ADR-004 intacto** (7 s, 1000 ms, pausa con teclado, pestaña oculta, fuera de pantalla y movimiento reducido) [render].
* **DT-35 confirmada con red limitada** por el desarrollador (3 corridas, sin Layout Shift sobre `#titular`), **sigue abierta**:
  la certificación es de la It. 07 (§2.8) [informado].
* **DT-49:** Inicio corregido en código; el botón de Suscripción Floral queda para la It. 05 (§7.2).
* Cierre documental: esta bitácora, la línea de `estado-actual.md` y `propuestas-cierre-it03.md` (17 bloques: 11 para `DESIGN.md`,
  3 para `_planificacion/README.md` y 3 para `decisiones-tecnicas.md`).

## 2. Ejecución

### 2.1 Tarea 0: estado inicial [medido + código]

* Rama `feat/refinamiento-visual`; los cierres de las It. 01 y 02 están en `HEAD~1` (`294ad82`) [medido, `git`].
* CSS de partida: 50.911 B (cierre de la It. 02). Script del tema (ADR-003) `65a74ed8…`, igual en las 6 páginas.
* Capturas del «antes» en `.playwright-mcp/it03-antes/` (14 archivos `ANCHOxALTO-tema.png`: 7 viewports × 2 temas) [render].
* Sin PageSpeed en esta iteración (la medición es en la It. 07).

### 2.2 Tokens nuevos de `tailwind.config.js` [código]

Los cinco tokens los propuse en `propuestas-it03.md` (2 bloques) y los aplicó el desarrollador; se verificó el archivo
(BOM y CRLF conservados, build correcto, línea por línea).

| Token | Clase | Valor |
|:--|:--|:--|
| `borderRadius.glass` | `rounded-glass` | `1.25rem` (20 px) |
| `boxShadow.glass` | `shadow-glass` | `inset 0 1px 0 rgb(255 255 255 / 0.12), 0 30px 70px -30px rgb(53 54 58 / 0.6)` |
| `maxWidth.hero-glass` | `max-w-hero-glass` | `55rem` (880 px) |
| `maxWidth.hero-copy` | `max-w-hero-copy` | `34em` |
| `spacing.segment` | `w-segment` | `1.375rem` (22 px) |

### 2.3 Cambios en el código [código]

* **`src/pages/index.astro`** (solo `#titular` y la franja de beneficios):
    * Contenedor: `pt-24 pb-space-10 md:pb-space-8`. Tarjeta: `max-w-hero-glass px-6 py-9 md:px-16 md:py-14 rounded-glass border
      border-white/15 bg-dark-background/60 backdrop-blur-xl backdrop-saturate-150 shadow-glass` (tinte `/60` sin cambios).
    * Titular: `span` de acento con `whitespace-nowrap`; párrafo con `max-w-hero-copy` (conserva el `<em>`).
    * Botones: `min-h-12 px-space-3 md:px-space-4 py-3 text-center text-balance rounded-full`; el de contorno con
      `border-neutral-50/70` y `hover:bg-surface-container-lowest/10`.
    * Control (`#hero-carousel-control`): píldora `bg-dark-background/65 border-white/15 p-1 pl-space-2` con
      `inset-x-0 mx-auto w-fit` en móvil y `md:right-space-2` en escritorio; contador `aria-live="off"`; 4 segmentos
      `w-segment h-0.5` decorativos (`aria-hidden`); botón de 44 × 44 px (`w-11 h-11`) con un círculo interior de 36 px que
      lleva el anillo: `group-focus-visible:ring-2 ring-neutral-50 ring-offset-2 ring-offset-dark-background`.
    * Franja: íconos de trazo `w-7 h-7 text-primary` con `aria-hidden="true"`, sin círculo ni sombra; dos columnas con
      `border-outline-variant/30`; títulos `font-body-sm text-body-sm font-semibold text-on-surface` (sin `uppercase`).
* **`src/js/modules/hero-carousel.js`** (solo contador y segmentos): `renderProgress()` actualiza el texto `0N / 0M` y alterna
  literalmente `bg-secondary-container` y `bg-neutral-50/40`; se llama en `advance()` y en la rama de movimiento reducido. El
  control se oculta y se muestra con `hidden`. Temporizadores, intervalos y pausas no se tocaron.
* **`scripts/medir-contraste-hero.mjs`** (nuevo, autorizado por el desarrollador): lee pares PNG + JSON de una carpeta de
  `.playwright-mcp/`, aplica el protocolo de `DESIGN.md` §2.10 (percentil 95 del fondo por línea) y entrega resumen por elemento,
  fallas, excepción, holgura y la tabla del anillo de foco real. Uso: `node scripts/medir-contraste-hero.mjs .playwright-mcp/it03-t5b`.
  **Límite:** las rutinas que capturan las escenas (foto fija, primer plano oculto, rectángulos por línea) se ejecutaron con el
  navegador del agente y no están guardadas en el repositorio.
* `input.css` sin cambios (el bloque del hero no hizo falta tocarlo).

### 2.4 Parada visual intermedia [render]

Antes de medir contraste se revisó el hero en 320, 360, 412, 740×360, 768, 1024 y 1280 px en claro y oscuro
(`.playwright-mcp/it03-parada/`). Se encontró y se corrigió:

* **«Explorar Servicios» en 2 líneas a 360 px:** necesitaba 270,2 px y el ancho interior era 270 [medido]. Decisión del
  desarrollador (opciones A + E): `px-space-3 md:px-space-4` y `text-balance` centrado, sin tocar tamaño de letra, espaciado ni
  flecha. Resultado: a 360 px los botones miden 48 / 48; a 320 px solo «Explorar Servicios» queda en 2 líneas (aceptado).
* **Control con `left-1/2`:** encogía el botón de pausa a 36 × 44 px, partía el contador y solapaba 2 px con la tarjeta a 360 px.
  Se reemplazó por `inset-x-0 mx-auto w-fit` con `shrink-0` y `whitespace-nowrap`, y se agregó `pb-space-10 md:pb-space-8`
  bajo la tarjeta.
* Se quitó `backdrop-blur-md` de la píldora del control (la tarjeta ya difumina; sin desenfoque anidado).

### 2.5 Tarea 5: protocolo y primera pasada [medido]

* **Método:** el de `DESIGN.md` §2.10 y §14.7: foto fija, primer plano oculto con CSS inyectado, captura de `#titular` y JSON con
  los rectángulos; por línea de texto, percentil 95 del fondo (se descarta el 5 % más claro) y razón de contraste WCAG.
  Umbrales: 4,5:1 texto normal; 3:1 texto grande y no textual. El hero es de contraste fijo: claro = oscuro.
* **Medidas del control:** anillo contra el botón (círculo de 15 a 17,5 px del centro); contra la separación (18,5 a 19,5 px);
  contra el **entorno** (corona de 22 a 27 px, definición fijada para toda la iteración); y, como dato adicional, una banda de
  2 px justo fuera del anillo (22 a 24 px).
* **Primera pasada** (control con el botón al borde de la píldora, borde del contorno en `/50`): 56 escenas, 808 mediciones,
  **40 fallas** `.playwright-mcp/it03-t5-resultados.md`: borde del botón de contorno 8 (mínimo 2,43), segmentos inactivos 24
  (2,22 a 2,98) y anillo contra entorno 8 (mínimo 1,27). Todo el texto cumplía (56 de 56 escenas).
* **Decisiones del desarrollador sobre las 40 fallas:** (1) anillo: `p-1` en la píldora, sin subir el tinte; (2) borde de contorno:
  `border-neutral-50/70`; (3) segmentos inactivos: aceptados como excepción. Tinte de la tarjeta sin cambios en `/60`
  (no hizo falta `/65`).

### 2.6 Tarea 5: resultado final [medido]

`.playwright-mcp/it03-t5b/` (112 archivos) y `.playwright-mcp/it03-t5b-resultados.md`: 56 escenas, **808 mediciones** (15
elementos × 56 escenas, menos 32 de «Ubicación», que está oculta bajo 768 px), 1.144 líneas, **0 fallas** y 24 valores de la
excepción. Claro y oscuro idénticos en 28 de 28 parejas (comparado por programa).

| Elemento | Umbral | Mediciones | Mínimo | Peor caso (viewport · foto) | Fallas |
|:--|--:|--:|--:|:--|--:|
| Florería | 3 | 56 | 5,42 | 320×640 · foto 4 | 0 |
| La Jardinera | 3 | 56 | **3,87** | 320×640 · foto 4 | 0 |
| Párrafo | 4,5 | 56 | 5,71 | 1280×800 · foto 2 | 0 |
| Explorar Servicios | 4,5 | 56 | 6,06 | 1024×768 · foto 1 | 0 |
| Suscripción Floral | 4,5 | 56 | 4,96 | 768×1024 · foto 2 | 0 |
| Borde del botón de contorno | 3 | 56 | **3,26** | 768×1024 · foto 2 | 0 |
| Ubicación (solo ≥ 768 px) | 4,5 | 24 | 5,95 | 768×1024 · foto 3 | 0 |
| Descubrir más | 4,5 | 56 | 5,05 | 768×1024 · foto 2 | 0 |
| Contador | 4,5 | 56 | 5,43 | 1280×800 · foto 3 | 0 |
| Ícono de pausa | 3 | 56 | 4,43 | 1024×768 · foto 3 | 0 |
| Segmento activo | 3 | 56 | 3,85 | 1024×768 · foto 3 | 0 |
| Segmentos inactivos (excepción) | 3 | 56 | 2,23 | 1024×768 · foto 3 | 24 (excepción) |
| Anillo vs botón | 3 | 56 | 4,49 | 1024×768 · foto 3 | 0 |
| Anillo vs entorno (22 a 27 px) | 3 | 56 | **3,83** | 1024×768 · foto 3 | 0 |
| Anillo vs separación | 3 | 56 | 14,70 | (constante) | 0 |
| **Total** | | **808** | | | **0** (+ 24 de la excepción) |

Dato adicional, banda de 2 px (22 a 24 px) en las escenas sin foco: 56 escenas, mínimo 5,53 (1024×768 · foto 3), 0 bajo 3:1.

**Antes y después de lo modificado (mínimos de las 56 escenas):**

| Elemento | Antes | Después | Fallas antes → después |
|:--|--:|--:|:--|
| Anillo vs entorno (`p-1` en la píldora) | 1,27 | **3,83** | 8 → 0 |
| Borde del contorno (`/50` → `/70`) | 2,43 | **3,26** | 8 → 0 |
| Anillo vs botón | 4,43 | 4,49 | 0 → 0 |
| Segmento activo | 3,82 | 3,85 | 0 → 0 |
| Segmentos inactivos | 2,22 | 2,23 | 24 → 24 (excepción) |

**Excepción justificada, segmentos inactivos (`bg-neutral-50/40`):** son decorativos y llevan `aria-hidden`; el estado lo comunica
el contador, que cumple 4,5:1 (mínimo 5,43). La WCAG 1.4.11 (contraste de elementos no textuales) exige 3:1 solo a los
componentes de interfaz y objetos gráficos necesarios para entender el contenido; estos no lo son. Valores medidos: 24 de 56
escenas bajo 3:1, entre 2,23 y 2,98 (1024×768 · foto 3 el peor caso).

**Holgura control–tarjeta** (≥ 8 px en todos; no se tocó `pb-space-*`):

| 320×640 | 360×740 | 412×915 | 740×360 | 768×1024 | 1024×768 | 1280×800 |
|--:|--:|--:|--:|--:|--:|--:|
| 10 | 10 | 75 | 10 | 164 | 36 | 51 |

La píldora mide 247 × 54 px en los 7 viewports.

### 2.7 Tarea 6: foco real y ADR-004 [render + medido]

**Anillo de foco real (DT-49, Escenario 5).** Botón enfocado con Tab (`:focus-visible` confirmado en 24 de 24), 4 fotos × 2
temas en 360×740, 768×1024 y 1280×800 (`.playwright-mcp/it03-foco/` y `it03-foco-resultados.md`). Claro y oscuro iguales salvo
hasta 0,06 en 2 de 12 pares (1280×800, fotos 1 y 2).

| Viewport | Mínimo vs botón | Mínimo vs separación | Mínimo vs entorno (22 a 27 px) | Banda 22–24 px (mín.) | Banda 23–25 px (mín., diagnóstico) |
|:--|--:|--:|--:|--:|--:|
| 360×740 | 8,24 | 10,23 | 4,76 | 2,55 | 11,06 |
| 768×1024 | 4,87 | 14,49 | 3,17 | 2,88 | 5,76 |
| 1280×800 | 4,62 | 14,70 | **3,11** | 2,88 | 5,91 |
| **Mínimo de los 3** | **4,62** | **10,23** | **3,11** | 2,55 | 5,76 |

0 de 24 escenas con el anillo bajo 3:1 contra el botón, la separación o el entorno.

**Banda de 2 px con el anillo real:** en 12 de 24 escenas (8 de 360×740 y la foto 3 de 768×1024 y 1280×800, en ambos temas) la
banda de 22 a 24 px dio entre 2,55 y 2,88, a diferencia de las escenas sin foco (≥ 5,53). Es el borde suavizado del propio
anillo, que cae dentro de esa banda; desplazada 1 px (23 a 25 px) el mínimo es 5,76. **La medida oficial es la corona de 22 a 27 px**
(definición fijada antes de medir); la banda de 2 px es un dato adicional y no cuenta como falla.

**ADR-004 [render]:**

| Comprobación | Resultado |
|:--|:--|
| Intervalo entre inicios de transición | 7.003 y 7.002 ms |
| Transición | `transform` de `1s` con `cubic-bezier(0.16, 1, 0.3, 1)`; `transitionend` a los 1.046–1.069 ms |
| Pausa con teclado | Enter pausó (10,8 s sin cambio, ícono ▶, etiqueta «Reanudar presentación de imágenes», sin `aria-pressed`) y Espacio reanudó |
| Hero fuera de pantalla | 32 s sin cambio; reanudó al volver |
| Pestaña oculta | **Simulada** (`visibilityState` y evento `visibilitychange`): 18 s sin cambio y reanudó. El navegador del agente no oculta pestañas |
| Movimiento reducido | Control oculto, 1 foto y 0 descargas de las fotos 2 a 4, en caliente y en carga nueva; Starlight sin animación; al restaurar, el control vuelve |

**Titular sin desplazamiento [render]:** a 360×740 y 1280×800, CLS de la carga 0 y 0 desplazamientos registrados. Con Display
final, con el respaldo ajustado y con `serif` sin ajuste, las líneas y el alto de la tarjeta son idénticos (360 px: 2 líneas y
559 px; 1280 px: 1 línea y 462,8 px). Ancho del titular a 1280 px: 662,9 px con Display final, 662,0 px con el respaldo y
567,3 px con `serif` sin ajuste.

### 2.8 Red limitada y DT-35 [informado]

El navegador del agente no controla la red, así que la prueba la hizo el desarrollador en Chrome DevTools sobre la vista previa:
Fast 3G, caché desactivada, CPU 4×, 360×740 y 1280×800, 3 corridas.

* Sin Layout Shift sobre `section#titular` en las 3 corridas.
* El titular mantuvo 2 líneas a 360 px y 1 línea a 1280 px, sin saltar al llegar la fuente; «La Jardinera» no se partió.
* DevTools no mostró un valor numérico de CLS: se documenta «sin Layout Shift registrado», sin cifra.

**DT-35 no se da por resuelta.** Queda confirmada con red limitada y abierta hasta la certificación de la It. 07 (PageSpeed).

### 2.9 Invariantes y build [medido + código]

* `pnpm run build:cf`: 6 páginas, CSS 50.911 → **53.002 B**.
* Script del tema `65a74ed8…` en las 6 páginas, sin cambios; 0 `style=`, 0 `onclick`, 0 `<style>`, exactamente 1 `<script>` sin
  `src`, 0 IDs duplicados, 0 `href="#"` en la navegación.
* `fetchpriority="high"` solo en la foto 1 del Inicio; sin scrims; header sin descendientes `fixed` y capa tenue como hermana.
* Consola del navegador sin errores: sin dato en los registros de esta iteración (no se guardó el resultado); queda para la
  revisión del desarrollador.

## 3. Decisiones de la iteración

Solo las dos primeras tienen identificador en la especificación; las demás son decisiones del desarrollador tomadas en el chat
durante la iteración y no llevan ID.

| ID | Decisión | Estado |
|:--|:--|:--|
| D-01-I03 | Forma del anillo de foco: **opción B**. Anillo `ring-2 ring-neutral-50` con `ring-offset-2 ring-offset-dark-background` sobre el círculo de 36 px, dentro del objetivo de 44 px, y píldora `bg-dark-background/65` con `p-1`, sin `backdrop-blur-md`. | **Decidida (08-12-2026)** |
| D-02-I03 | Brillo interior `0.12` y sombra `0.6` de `shadow-glass`, como punto de partida. | **Decidida (08-12-2026)** |
| — | Contador con `aria-live="off"`. | **Decidida (08-12-2026)**; excepción a `DESIGN.md` §14.6 propuesta |
| — | Botón de contorno con `hover:bg-surface-container-lowest/10` (token en lugar de `white/10`). | **Decidida (08-12-2026)** |
| — | Títulos de la franja en 14 px (`body-sm`) con `font-semibold`, sin `uppercase`, y textos sin cambios. | **Decidida (08-12-2026)** |
| — | Botones del hero en 2 líneas a 360 px: `px-space-3 md:px-space-4` y `text-balance`; a 320 px solo «Explorar Servicios» en 2 líneas. | **Decidida (08-12-2026)** |
| — | Control centrado en móvil con `inset-x-0 mx-auto w-fit`, `shrink-0`, `whitespace-nowrap` y `pb-space-10 md:pb-space-8`. | **Decidida (08-12-2026)** |
| — | Anillo contra el entorno: `p-1` en la píldora, sin subir el tinte; medida con la corona de 22 a 27 px. | **Decidida (08-12-2026)** |
| — | Borde del botón de contorno `border-neutral-50/70`. | **Decidida (08-12-2026)** (desviación, §5) |
| — | Segmentos inactivos aceptados como excepción de contraste. | **Decidida (08-12-2026)** (desviación, §5) |

## 4. Verificación de criterios de aceptación

| Escenario | Resultado | Evidencia |
|:--|:--|:--|
| 1. Contraste | ✅ con excepción | 808 mediciones, 0 fallas; 24 valores de segmentos inactivos aceptados (§2.6) [medido] |
| 2. Titular | ✅ | 1 línea a 1280 px y 2 líneas a 360 px, sin cortar «La Jardinera» (§2.7) [render]; 1024 y 320 px los revisó el desarrollador en la vista previa [informado], sin medición propia (sin dato) |
| 3. Control del carrusel | ✅ | `renderProgress()` en cada cambio [código]; pausa con Enter y Espacio (§2.7) [render]; control visto en la vista previa [informado] |
| 4. Jerarquía | ✅ | Un solo botón sólido (`bg-primary-brand`) y otro de contorno [código] |
| 5. Foco del botón de pausa (DT-49) | ✅ | 24 de 24: mínimos 4,62 (botón), 10,23 (separación), 3,11 (entorno) (§2.7) [render + medido]; anillo visto con Tab en la vista previa [informado] |

Distinción: lo marcado [código] o [medido] está confirmado por código o por medición; lo marcado [render] está confirmado en
render real con el navegador del agente; lo [informado] lo revisó o midió el desarrollador.

## 5. Desviaciones, hallazgos y deuda detectada fuera de alcance

**Desviaciones respecto de la especificación (`iteracion-03.md`):**

* **Borde del botón de contorno `border-neutral-50/70` en lugar de `/50` (Tarea 2.3):** con `/50` el mínimo era 2,43:1 (8 fallas
  contra el umbral de 3:1 de los elementos no textuales); con `/70`, 3,26:1 y 0 fallas [medido].
* **Segmentos inactivos como excepción de contraste:** `bg-neutral-50/40`, 2,23 a 2,98:1 en 24 de 56 escenas. Decorativos y
  `aria-hidden`; el contador comunica el estado; WCAG 1.4.11 (§2.6).
* **Contador con `aria-live="off"`** (lo pedía la especificación): `DESIGN.md` §14.6 manda `aria-live="polite"` en contadores;
  se propone la excepción (motivo: el carrusel avanza solo cada 7 s y anunciarlo sería ruido; la pausa existe).
* **Píldora del control con `p-1`:** agregada para que el anillo no quede pegado al borde y mida ≥ 3:1 contra el entorno
  (1,27 antes, 3,83 después).
* **Franja de beneficios, textos sin cambios:** la especificación pedía tipo oración («Despacho en el día», «Pagos seguros y
  facturación») y 15 px. Por decisión del desarrollador los textos quedan «Despacho en el Día» y «Pagos Seguros &amp;
  Facturación» y los títulos miden 14 px (`body-sm`) con `font-semibold`. El cambio de texto queda **pendiente de la clienta**.
* **Hover del botón de contorno:** `bg-surface-container-lowest/10` en lugar de `white/10` (token del proyecto).
* **Anillo con `neutral-50` y no con `primary-fixed`** (D-01-I03): `primary-fixed` medía 1,00 a 3,09:1 contra fondos claros.

**Hallazgos y registro:**

* **Hook:** `bloquear-comandos-riesgosos.mjs` bloqueó un comando que ejecutaba el script con una opción de simulación de tinte
  (`--simular-tinte`) y la edición que lo incluía. Se reportó, no se buscó otra vía y se retiró la opción del script; la
  simulación no hizo falta (el tinte se quedó en `/60`).
* **Hook:** un script de medición escrito fuera de `scripts/` fue bloqueado; el desarrollador autorizó crear
  `scripts/medir-contraste-hero.mjs`.
* **Hook durante el cierre documental:** `bloquear-comandos-riesgosos.mjs` bloqueó un comando de solo lectura que combinaba
  `git show` de `DESIGN.md` con dos `grep` (mensaje: «navegador por consola: se usa solo el servidor MCP configurado»). El comando no
  abría ningún navegador: falso positivo probable [inferido; no se identificó qué parte lo activó]. No se reformuló para esquivarlo:
  los datos se obtuvieron con las herramientas Grep y Read.
* **Lienzo de la vista previa de la It. 01** (`claude.ai/artifact/WP9qmWePQ9hoWQTYF31uwm`) no existe: se trabajó con la
  especificación.
* **Pestaña oculta simulada:** el navegador del agente no la reproduce (§2.7).
* **Banda de 2 px con foco** (§2.7): dato adicional, no es una falla.
* **Salto de línea en `index.astro`:** en la línea 144 el cierre del control y el de `</section>` están en la misma línea
  (`</div>        </section>`); es solo formato. No se corrigió (sin dato sobre su origen).

## 6. Archivos modificados y propuestas para archivos protegidos

### 6.1 Archivos de la iteración

Lista contra `git status` y el commit de avance `df13e0c`:

| Archivo | Cambio |
|:--|:--|
| `src/pages/index.astro` | Modificado (`#titular`, control y franja de beneficios) |
| `src/js/modules/hero-carousel.js` | Modificado (contador y segmentos) |
| `tailwind.config.js` | Modificado por el desarrollador (5 tokens) |
| `scripts/medir-contraste-hero.mjs` | Nuevo |
| `_planificacion/04-bitacora/bitacora-epica-11/propuestas-it03.md` | Nuevo (2 bloques, aplicados) |
| `_planificacion/04-bitacora/bitacora-epica-11/bitacora-iteracion-03.md` | Nuevo (esta bitácora) |
| `_planificacion/04-bitacora/bitacora-epica-11/propuestas-cierre-it03.md` | Nuevo (17 bloques, sin aplicar) |
| `_planificacion/04-bitacora/estado-actual.md` | Modificado (línea de la It. 03) |

Fuera del repositorio publicado: las capturas y los informes de `.playwright-mcp/it03-*` (carpetas `it03-antes`, `it03-fondo`,
`it03-parada`, `it03-t5`, `it03-t5b`, `it03-despues`, `it03-despues-final` e `it03-foco`).

### 6.2 Propuestas para archivos protegidos

`propuestas-cierre-it03.md`: 11 bloques para `DESIGN.md` (§2.10, §4.1, §4.2, §4.3, §4.4, §11.3, §11.7 ×2, §12.2, §14.6 y §15, con
las entradas de las It. 01 y 03), 3 para `_planificacion/README.md` (§12: DT-35 y DT-49, y fila del historial) y 3 para
`decisiones-tecnicas.md` (ADR-004: texto de la decisión, accesibilidad y verificación en render). Las líneas `-` y de contexto se
copiaron de cada archivo por número de línea y un segundo script, independiente, comprobó los 17 bloques contra los archivos
actuales y los aplicó sobre copias (0 errores); el desarrollador los aplica. `DESIGN.md` y `_planificacion/README.md` terminan
sin salto de línea y así deben quedar.

## 7. Entrega a la Iteración 04

### 7.1 Para las iteraciones siguientes

* **Tokens disponibles:** `rounded-glass`, `shadow-glass`, `max-w-hero-glass`, `max-w-hero-copy` y `w-segment` (§2.2). `rounded-glass`
  y `shadow-glass` son de la tarjeta de vidrio del hero; el resto de las tarjetas sigue con `rounded-2xl` y las sombras de
  `DESIGN.md` §4.4.
* **Patrones nuevos reutilizables:**
    * Anillo de foco dentro de un control compacto: botón de 44 px con círculo interior de 36 px que lleva `ring-2
      ring-neutral-50 ring-offset-2 ring-offset-dark-background`, y la píldora con `p-1` para que el entorno del anillo sea el
      fondo de la píldora y no la foto.
    * Centrado de un bloque `absolute` sin `left-1/2`: `inset-x-0 mx-auto w-fit`; con `shrink-0` y `whitespace-nowrap` en lo que no
      debe encogerse.
    * Botones que pueden partirse: `px-space-3 md:px-space-4`, `text-center text-balance`.
    * Segmentos de progreso decorativos con `aria-hidden` y el estado en un contador (excepción de contraste, §2.6).
* **Script de medición:** `scripts/medir-contraste-hero.mjs` sirve para cualquier nueva medición del hero (lee pares PNG + JSON). Las
  rutinas de captura no están en el repositorio (§2.3).
* **`EncabezadoSeccion.astro` sigue sin uso en las páginas:** se adopta en las It. 04 y 05; hasta entonces el rombo `✦` sigue en
  las páginas (preexistente de la It. 02).
* **Reservas heredadas que pasan a la It. 04 o posteriores:** botones del banner del Inicio en 2 líneas (preexistente, It. 04);
  «Celebraciones» y «Condolencias» desbordan en Servicios de 1024 a 1084 px (It. 05); 8 botones «Ver más» de Servicios y 3 CTAs
  de planes de Suscripción Floral conservan su altura (It. 05, D-05-I01).
* **Logotipo completo sin uso** (4 WebP, 41.536 B, sin borrar) y cajas de recorte para la Épica 12: sin cambios desde la It. 02.

### 7.2 Reservas y pendientes que siguen abiertos

1. **DT-35 sigue abierta:** confirmada con red limitada (§2.8), pendiente la certificación de la It. 07.
2. **DT-49 en Suscripción Floral:** el botón `#subscription-hero-toggle` conserva `focus-visible:ring-primary-fixed`; se corrige en la
   It. 05. En el Inicio quedó corregida.
3. **Copy de la franja de beneficios:** «Despacho en el día» y «Pagos seguros y facturación» (tipo oración) quedan pendientes de la
   clienta; hoy se conservan los textos de siempre.
4. **Safari y dispositivo Apple sin probar** (el desarrollador no dispone de ellos).
5. **`/favicon.ico` a 200:** lo confirma el desarrollador en un navegador normal (el navegador del agente aborta esa petición).
6. **Pestaña oculta:** solo se probó simulada [render]; el desarrollador puede confirmarla en un navegador normal.
7. **Escenario 2 a 1024 y 320 px:** sin medición propia; lo revisó el desarrollador en la vista previa [informado].

## 8. Mensaje de commit sugerido

`Épica 11 - Iteración 03: hero refinado, control del carrusel con foco AA (DT-49) y franja de beneficios.`
