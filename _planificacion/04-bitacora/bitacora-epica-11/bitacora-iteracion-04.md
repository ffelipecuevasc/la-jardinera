# Bitácora de Ejecución - Épica 11 - Iteración 04

**Fecha de ejecución:** 08-12-2026 al 09-12-2026
**Agente:** Claude Code
**Objetivo:** Inicio: secciones bajo el hero (Servicios, Suscripción, Galería, Reseñas y banner) y footer de las 6 páginas, con
las flechas de la Galería rehechas en 48 px (DT-50).
**Estado:** 🔒 **Cerrada (09-12-2026), Completada con reservas.** Aprobación visual del desarrollador en la vista previa
`https://90b01284.la-jardinera.pages.dev/` (fleurón, banner, textos aprobados por la clienta y altura del Inicio) [informado].
Reservas: §7.2.

Rótulos: **[medido]** = cifra de una medición local o de PageSpeed (build, archivos, script de contraste, API de Google);
**[código]** = leído del código fuente; **[render]** = observado en el navegador del agente sobre `http://localhost:4331`;
**[calculado]** = recalculado a partir de una captura anterior, sin render nuevo; **[inferido]** = deducción sin medición
directa; **[informado]** = dicho o hecho por el desarrollador.

**Nota de procedencia de las cifras.** Esta bitácora se redactó primero en una sesión nueva, sin el registro de las vueltas anteriores, y
se corrigió después con los datos que el desarrollador informó a partir de los informes de las vueltas 1 a 3. Las cifras de contraste se
**recalcularon con `scripts/medir-contraste-it04.mjs` sobre las capturas y los JSON que quedaron en `.playwright-mcp/`** (09-12-2026); las de
PageSpeed, el alto del Inicio y las cajas de las flechas se midieron en el cierre; el barrido del banner, la holgura de los tallos, la
Ramita, las alturas del Inicio por vuelta, el hash del script del tema y los errores de método son datos de las vueltas **[informado]**.
Lo que sigue sin registro (barrido de la Tarea 0, cajas «antes» de las flechas) va como «sin dato». La numeración «vuelta 1, 2 y 3»
coincide con las carpetas y sus horas (§2.5).

## 1. Resumen ejecutivo

* **Código (commits de avance `19c1b6f` y `9f23c0a` de `feat/refinamiento-visual`):** Servicios como carrusel imantado bajo 768 px y
  tarjetas editoriales; Suscripción con cita y nueva Ramita; Galería en mosaico de filas fijas con flechas de 48 px; reseñas con
  tarjeta nueva y botones de 44 px; banner en Patrón B (`bg-primary-brand` + `.bg-brillo` + `.bg-noise`) con botones apilados; footer con
  marca refinada, botones sociales de 44 px y barra inferior [código].
* **DT-50 resuelta en código:** las 4 flechas de la Galería miden 48 × 48 px y los 2 botones de reseñas 44 × 44 px en los 7 viewports de `_planificacion/README.md` §7 (más 390 px), en modo claro;
  antes, 40 × 40, 36 × 40, 30 × 40 y 40 × 40 px a 1280 px [render + dato de DT-50]. La verificación formal es de la It. 07.
* **Altura del Inicio a 390 px:** 10.067 → **8.419 px** (−16,4 %); a 1280 px, 5.971 → 5.800 px (−2,9 %). Altura de la captura de
  página completa, mismo método en ambos extremos [medido].
* **Contraste (banner, Galería y Servicios):** el último cálculo (312 mediciones) da 0 fallas; el mínimo del banner es 4,66 en el
  titular, 4,71 en el párrafo, 5,37 en la nota y los botones y 3,51 en el borde del botón de contorno (§2.5) [medido / calculado].
* **PageSpeed de la vista previa `90b01284`:** Inicio móvil, mediana de 3 corridas, **97** (línea base 87); Inicio escritorio **100**;
  las otras 5 páginas, 91 a 100 en móvil y 100 en escritorio; CLS 0 y Accesibilidad 100 en las 16 corridas. Best Practices 96
  (DT-28) y SEO 69 (66 en la 404) por ser vista previa con `noindex` (§2.6) [medido].
* **Textos:** D-01-I04 aprobada por la clienta (incluidos el © del footer y el «· Google»); D-02-I04 resuelta con la opción (b): botones del
  banner en 1 línea los dos desde 444 px, mismo alto y 0 desbordes en los 241 anchos del barrido (§2.4) [informado].
* **Cierre documental:** esta bitácora, la línea de `estado-actual.md`, la corrección de `iteracion-04.md` y
  `propuestas-cierre-it04.md` (§6.2).

## 2. Ejecución

### 2.1 Tarea 0: estado inicial [medido]

* Rama `feat/refinamiento-visual`; `HEAD~2` es el cierre de la It. 03 (`5d634d6`) [medido, `git`].
* CSS de partida: 53.002 B (cierre de la It. 03). Capturas del «antes» en `.playwright-mcp/it04-antes/` (`inicio-390-claro.png` de
  390 × 10.067 px e `inicio-1280-claro.png` de 1280 × 5.971 px) y `.playwright-mcp/it04-tarea0/` (40 capturas de Inicio, Servicios,
  Suscripción Floral y Galería, 5 viewports × 2 temas) [render].
* **Barrido de los botones del banner (Tarea 0, punto 4):** el resultado numérico de ese primer barrido (anchos, altos y líneas cada 4 px)
  **no se conservó en un archivo**; sin dato. Lo que consta es la decisión que tomó el desarrollador con él (D-02-I04, §3). El barrido
  final, el de la vuelta 3, está en §2.4.
* **Cajas «antes» de las flechas de la Galería:** solo consta la cifra de DT-50 (40 × 40, 36 × 40, 30 × 40 y 40 × 40 px a 1280 px);
  las de 360 px y las de los botones de reseñas: sin dato.

### 2.2 Cambios en el código [código]

* **`src/pages/index.astro`** (de la línea 188 en adelante):
    * **Servicios:** `EncabezadoSeccion` centrado, sin sobretítulo ni números «01» a «04»; carrusel `flex md:grid` con `snap-x
      snap-mandatory`, `hide-scrollbar` y tarjetas `w-[78%]` bajo 768 px; tarjeta editorial sin caja (imagen `aspect-[4/5]
      rounded-2xl`, etiqueta de categoría en píldora `bg-surface/90` con ícono, título `<h3>` en `headline-md`, descripción en
      `body-md` y pie con línea fina y flecha). Las 4 tarjetas siguen siendo enlaces del DOM, en el mismo orden.
    * **Suscripción:** sin píldora; primer párrafo en `body-lg`, los dos siguientes en `body-md`; `<blockquote>` con `Ramita` de 176 px
      (`text-primary`) y la frase en `headline-md` itálica; insignia «Florería Fresca» bajo la foto bajo 768 px y superpuesta desde
      768 px (`md:right-0 lg:-right-6`, DT-45); botón en `bg-secondary`.
    * **Galería:** `EncabezadoSeccion` a la izquierda y entrada a la derecha; mosaico `grid-cols-12` (`auto-rows-[380px]
      md:auto-rows-[460px]`, tramos 7/5 y 5/7); leyendas sobre degradado propio `from-dark-background/90 via-dark-background/40`; etiqueta
      `bg-dark-background/60`; descripción `text-neutral-50/85`; flechas `w-12 h-12 shrink-0` con el `aria-label` «Ver … en la Galería»
      de la Épica 10; botón de Instagram de contorno.
    * **Reseñas:** `EncabezadoSeccion` a la izquierda e insignia de Google a la derecha con «4,9» en `headline-xl-mobile`; botones
      anterior/siguiente `w-11 h-11 shrink-0`; el contador conserva `aria-live="polite"`.
    * **Banner:** `bg-primary-brand text-neutral-50` con `bg-brillo` y `bg-noise`, igual en ambos temas; titular con «especial» en
      itálica `secondary-container`; párrafo `text-neutral-50`; nota «Reserva con antelación» con ícono de calendario; botones en
      `grid grid-cols-1 auto-rows-fr` (apilados en todos los anchos), «Agendar Reunión» en `bg-neutral-50 text-on-primary-fixed` y
      «Contactar por WhatsApp» con `border-neutral-50/70`; `IlustracionTallos` solo desde 1024 px (`hidden lg:block`, `w-[72px]`).
* **`src/js/modules/carousel.js`:** plantilla de la tarjeta de reseña con comillas «“» decorativas (`aria-hidden`) en `secondary` (en
  oscuro `secondary-container`), estrellas con `role="img"` y su etiqueta (DT-24), texto `font-headline-sm text-body-md italic`, avatar
  de inicial que alterna `bg-primary/10` y `bg-secondary/10` (las dos variantes escritas completas) y fecha con «· Google»; se retira el
  logotipo de Google de cada tarjeta. El nombre sigue siendo `<h3>` (DT-25).
* **`src/components/SiteFooter.astro` (6 páginas):** marca «La *Jardinera*» en Display con `<em class="italic">`; botones sociales
  `w-11 h-11` en todos los anchos (se quita `lg:w-8 lg:h-8`); el crédito sale de la columna 1 a una barra inferior nueva con `border-t
  border-outline-variant/30`: «© 2026 La Jardinera Florería · Valdivia, Región de Los Ríos» a la izquierda y «© 2026 Desarrollado por
  Felipe Cuevas.» a la derecha. Enlaces desde `NAVEGACION`, sin cambios.
* **`src/components/marca/Ramita.astro`:** nueva versión, fleurón de `viewBox="0 0 164 24"`: dos filetes que se afinan, dos pares de hojas
  en `currentColor` y capullo central en `fill-secondary dark:fill-secondary-container`; ancho por defecto `w-[176px]` (antes `w-[116px]`).
* **`src/components/secciones/EncabezadoSeccion.astro`:** `Ramita` en `w-[176px]`; sin sobretítulo (el slot `sobretitulo` se creó y se
  retiró, D-01-I04).
* **`src/css/input.css`:** clase `.bg-brillo` (degradado radial `ellipse 60% 90% at 100% 0%` de `primary-container` al 28 % a transparente
  al 70 %), en `@layer components` junto a `.bg-noise`. Compilada: `.bg-brillo{background-image:radial-gradient(60% 90% at 100% 0,#8cc79a47,#0000 70%)}` [medido].
* **`scripts/medir-contraste-it04.mjs`** (nuevo): mide contraste con el protocolo de `DESIGN.md` §2.10 y §14.7 sobre pares PNG + JSON de
  una carpeta de `.playwright-mcp/`. **Límite:** las rutinas que capturan las escenas no están en el repositorio.
* `tailwind.config.js`: sin cambios en esta iteración.

### 2.3 Equivalencias de tamaño por tokens y valores arbitrarios de layout [código]

La especificación fijó algunos tamaños en píxeles que no existen como token; se usó el token más cercano (`AGENTS.md` §5, regla 4), sin
inventar tamaños.

| Elemento | Especificación | Aplicado |
|:--|:--|:--|
| Descripción de la tarjeta de Servicios | 15 px | `body-md` (16 / 24 px) |
| Cita de Suscripción | Display itálica de 26 px | `headline-md` itálica (25 / 29 px) |
| Cifra «4,9» de la insignia de Google | Display de 46 px | `headline-xl-mobile` (36 / 40 px) |
| Texto de la tarjeta de reseña | Noto Serif itálica de 17 px | `font-headline-sm` (Noto Serif) con `text-body-md` (16 / 24 px), sin cambio respecto del código previo |

Sin equivalencia (token exacto): título de tarjeta y de leyenda `headline-md` (25 / 29 px, D-06-I01), entrada de Suscripción `body-lg` (18 px)
y círculos de 48 y 44 px (`w-12`, `w-11`).

**Valores arbitrarios de layout agregados** (cada uno es un valor propio del diseño, sin token equivalente):

| Clase | Usos | Dónde y motivo |
|:--|--:|:--|
| `w-[78%]` | 4 | Ancho de las tarjetas del carrusel de Servicios bajo 768 px (el siguiente asoma) |
| `aspect-[4/5]` | 4 | Imagen de las tarjetas de Servicios (ya documentado en `DESIGN.md` §11.2) |
| `auto-rows-[380px]` / `md:auto-rows-[460px]` | 1 | Alto de fila fijo del mosaico de la Galería (sin huecos) |
| `min-[340px]:px-space-3` | 2 | Relleno de los botones del banner: `px-space-2` bajo 340 px |
| `w-[176px]` | 3 | `Ramita` (por defecto, `EncabezadoSeccion` y cita de Suscripción) |
| `w-[72px]` | 1 | `IlustracionTallos` del banner |

Conteo por búsqueda sobre las líneas agregadas por `git diff 19c1b6f~1 HEAD -- src` [medido].

### 2.4 Verificación de render de cierre [render]

Hecha el 09-12-2026 sobre el build final en `http://localhost:4331`, **solo en modo claro** (modo oscuro: sin dato en esta pasada; el
tamaño de los controles no depende del tema [código]). Consola sin errores (0 de 0 mensajes de nivel error).

| Viewport | Alto del Inicio | Desborde horizontal | 4 flechas de la Galería | 2 botones de reseñas | Botón «Agendar Reunión» | Botón «Contactar por WhatsApp» |
|:--|--:|:--|:--|:--|:--|:--|
| 320×640 | 8.625 | No | 48 × 48 | 44 × 44 | 184 × 70 · 2 líneas | 184 × 70 · 2 líneas |
| 360×740 | 8.413 | No | 48 × 48 | 44 × 44 | 224 × 70 · 2 líneas | 224 × 70 · 2 líneas |
| 390×844 | 8.419 | No | 48 × 48 | 44 × 44 | 254 × 70 · 1 línea | 254 × 70 · 2 líneas |
| 412×915 | 8.392 | No | 48 × 48 | 44 × 44 | 276 × 70 · 1 línea | 276 × 70 · 2 líneas |
| 740×360 | 8.206 | No | 48 × 48 | 44 × 44 | 604 × 52 · 1 línea | 604 × 52 · 1 línea |
| 768×1024 | 7.584 | No | 48 × 48 | 44 × 44 | 307,8 × 52 · 1 línea | 307,8 × 52 · 1 línea |
| 1024×768 | 5.925 | No | 48 × 48 | 44 × 44 | 307,8 × 52 · 1 línea | 307,8 × 52 · 1 línea |
| 1280×800 | 5.800 | No | 48 × 48 | 44 × 44 | 307,8 × 52 · 1 línea | 307,8 × 52 · 1 línea |

* **Botones del banner (D-02-I04), barrido de la vuelta 3** [medido en la vuelta 3, informado por el desarrollador]: cada 4 px entre 320 y
  1280 px (**241 anchos**), en claro y oscuro, con las transiciones desactivadas solo para medir (§5). Líneas de «Agendar Reunión» y de
  «Contactar por WhatsApp»:

  | Ancho (px) | Agendar Reunión | Contactar por WhatsApp |
  |:--|--:|--:|
  | 320 a 332 | 2 líneas | 2 líneas |
  | 336 a 372 | 2 líneas | 2 líneas |
  | 376 a 440 | 1 línea | 2 líneas |
  | 444 a 1280 | **1 línea** | **1 línea** |

  Los dos botones miden el mismo alto en los 241 anchos y hay 0 desbordes horizontales (del banner y de la página). Los dos quedan en 1
  línea **desde 444 px** (a 1280 px, el hallazgo de la It. 01 eran 205 × 68 y 227 × 68 px en 2 líneas); bajo 444 px el de WhatsApp se
  parte siempre, y el de «Agendar Reunión» también bajo 376 px. Cambios que lo logran: opción (b) (apilado en todos los anchos con
  `auto-rows-fr` y `md:shrink-0`) y relleno `px-space-2 min-[340px]:px-space-3`. La opción (c) falló: con el texto largo los botones
  quedaban en 2 o 3 líneas. Mi pasada de cierre (tabla de arriba, 8 anchos) coincide con el barrido en esos 8 anchos; a 390 y 412 px la
  caja de 70 px de «Agendar Reunión» viene de la fila igualada, no de su texto. El barrido en oscuro no se repitió en el cierre.
* **Altura del Inicio, captura de página completa** (mismo método que `it04-antes`): 390 px → 8.419 (antes 10.067); 1280 px → 5.800 (antes
  5.971). `.playwright-mcp/it04-cierre/inicio-390-claro.png` y `inicio-1280-claro.png`. Alto del Inicio a 390 px por vuelta: **8.536**
  (vuelta 1), **8.452** (vuelta 2) y **8.419 px** (vuelta 3, coincide con la medición de cierre) [informado].
* **Nueva Ramita (fleurón)** [medido en la vuelta 3, informado]: 4 por página en el Inicio, de 176 px de ancho, con 8 px de holgura hasta el
  título y 0 solapes, en 16 combinaciones (7 viewports + 390 px, claro y oscuro). En la cita de Suscripción pasa a `text-primary` para que
  el capullo (`secondary`) se distinga.
* **Tallos del banner** [medido en la vuelta 3, informado]: 72 px de ancho y visibles solo desde 1024 px, con 8 a 21 px de holgura respecto
  del texto. Con 64 px había solape entre 964 y 1020 px y con 80 px rozaban 10 px a 768 px.
* **Árbol de encabezados:** del código, el Inicio queda `h1`, `h2` (Servicios), 4 × `h3`, `h2` (Suscripción), `h2` (Galería), 4 × `h3`, `h2`
  (Experiencias), 10 × `h3` (reseñas inyectadas), `h2` (banner) y los 4 `h2` del footer, igual que en la Épica 10 (DT-25) [código; no se
  extrajo del DOM en esta pasada].

### 2.5 Contraste: vueltas 1 a 3 [medido / calculado]

Ejecutado el 09-12-2026 con `node scripts/medir-contraste-it04.mjs .playwright-mcp/<carpeta>`: lee los PNG con el texto oculto y los
JSON con los rectángulos por línea; percentil de fondo más desfavorable por línea y WCAG 2.1 AA (4,5:1 texto normal; 3:1 texto grande y no
textual). 14 escenas por vuelta (7 viewports × 2 temas) salvo la verificación en render real.

| Vuelta | Carpeta | Qué se midió | Mediciones | Fallas |
|:--|:--|:--|--:|--:|
| 1 | `it04-contraste` | Banner con la píldora y «Contactar WhatsApp» (textos sin aprobar), leyendas y etiquetas de la Galería, números y categorías de Servicios [medido] | 314 | **0** |
| 2 | `it04v2-contraste` | Textos aprobados, banner apilado con la nota, párrafo en `neutral-100` [medido] | 312 | **2** |
| 3a | `it04v2-recalculo` | Mismas capturas de la vuelta 2 con el párrafo en `neutral-50` [calculado] | 312 | **0** |
| 3b | `it04v2-real` | Una escena, 740×360 en claro, con el párrafo ya en `neutral-50` [render] | 5 | **0** |

**Fallas de la vuelta 2:** «Banner: párrafo» a 4,36:1 (mínimo 4,5) en 740×360, claro y oscuro, con `text-neutral-100`. Se subió a `text-neutral-50`.
Tras el cambio: 4,71:1 [calculado, 14 escenas] y 4,71:1 [render, 740×360 claro]. **El párrafo en oscuro a 740×360 solo está calculado**, no
medido en render (el bloque es de contraste fijo, así que se espera igual a claro, pero no hay captura que lo confirme).

**Mínimos del último cálculo (vuelta 3a), por elemento:**

| Elemento | Umbral | Mínimo | Peor caso (viewport · tema) |
|:--|--:|--:|:--|
| Banner: titular | 3 | 4,66 | 740×360 · claro |
| Banner: «especial» | 3 | 3,44 | 740×360 · claro |
| Banner: párrafo | 4,5 | 4,71 | 740×360 · claro |
| Banner: nota «Reserva con antelación» | 4,5 | 5,37 | 412×915 · claro |
| Banner: ícono de calendario (no textual) | 3 | 5,37 | 412×915 · claro |
| Banner: «Agendar Reunión» | 4,5 | 16,01 | 1024×768 · claro |
| Banner: «Contactar por WhatsApp» | 4,5 | 5,37 | 1280×800 · claro |
| Banner: borde del botón de contorno (no textual) | 3 | 3,51 | 1280×800 · claro |
| Galería: etiqueta | 4,5 | 9,52 | 740×360 · claro |
| Galería: título | 3 | 3,81 | 768×1024 · claro |
| Galería: descripción (`neutral-50/85`) | 4,5 | 5,38 | 768×1024 · oscuro |
| Servicios: categoría (tarjetas 1 a 4) | 4,5 | 9,60 | 360×740 · oscuro (tarjeta 4) |

Comparación con la vuelta 1: la nota y el ícono se agregaron; el borde del contorno subió de 3,32 a 3,51 y «Contactar» de 5,07 a 5,37 (por el cambio de
texto y de composición). Los números sobre la foto de Servicios ya no existen. **No hay medición de contraste** de la Ramita nueva (decorativa,
`aria-hidden`; sí su geometría, §2.4), de las tarjetas de reseña ni del footer en esta iteración: sin dato.

### 2.6 Tarea 1: PageSpeed de la vista previa `90b01284` [medido]

`node scripts/psi.mjs` el 09-12-2026, 4 categorías, archivos en `_planificacion/04-bitacora/bitacora-epica-11/pagespeed/it04-vista-previa-*`. Las
corridas 1 y 2 del Inicio móvil fallaron la primera vez (HTTP 500 de Google) y se repitieron; los resultados son los de la repetición.

**Inicio (3 corridas por estrategia):**

| Estrategia | Corrida | Perf | Acc | BP | SEO | FCP | LCP | TBT | CLS |
|:--|:--|--:|--:|--:|--:|--:|--:|--:|--:|
| Móvil | 1 | 97 | 100 | 96 | 69 | 1,7 s | 2,5 s | 0 ms | 0 |
| Móvil | 2 | 97 | 100 | 96 | 69 | 1,7 s | 2,5 s | 0 ms | 0 |
| Móvil | 3 | 96 | 100 | 96 | 69 | 1,7 s | 2,5 s | 0 ms | 0 |
| **Móvil, mediana** | | **97** | 100 | 96 | 69 | 1,7 s | 2,5 s | 0 ms | 0 |
| Escritorio | 1 a 3 | 100, 100, 100 | 100 | 96 | 69 | 0,3 s | 0,5 s | 10 ms | 0 |
| **Escritorio, mediana** | | **100** | 100 | 96 | 69 | 0,3 s | 0,5 s | 10 ms | 0 |

**Otras 5 páginas (1 corrida por estrategia):**

| Página | Móvil: Perf · FCP · LCP | Escritorio: Perf · FCP · LCP | Acc | BP | SEO | CLS | TBT |
|:--|:--|:--|--:|--:|--:|--:|--:|
| Servicios | 98 · 1,5 s · 2,3 s | 100 · 0,2 s · 0,5 s | 100 | 96 | 69 | 0 | 0 ms |
| Suscripción Floral | 91 · 0,9 s · 3,5 s | 100 · 0,5 s · 0,6 s | 100 | 96 | 69 | 0 | 0 ms |
| Galería | 99 · 1,6 s · 1,6 s | 100 · 0,3 s · 0,3 s | 100 | 96 | 69 | 0 | 0 ms |
| Contacto | 100 · 1,5 s · 1,5 s | 100 · 0,2 s · 0,2 s | 100 | 96 | 69 | 0 | 0 ms |
| 404 (`/404`) | 100 · 0,9 s · 0,9 s | 100 · 0,2 s · 0,2 s | 100 | 96 | **66** | 0 | 0 ms |

**Contra las metas:**

| Meta | Resultado |
|:--|:--|
| Móvil ≥ 85 (Suscripción exenta, DT-27) | ✅ Inicio 97 (mediana); 91 a 100 en las demás, **incluida Suscripción (91)**. Línea base del Inicio: 87 → **+10** |
| Escritorio ≥ 95 | ✅ 100 en las 6 páginas |
| CLS ≤ 0,1 | ✅ 0 en las 16 corridas |
| Accesibilidad 100 | ✅ 100 en las 16 corridas |
| Best Practices 100 (96 en vistas previas, DT-28) | ✅ 96 en las 16; la auditoría `errors-in-console` falla en los 16 archivos por el CORS de `cloudflareinsights.com/cdn-cgi/rum` (DT-28) |
| SEO 100 | ⚠️ **No cumplida en la vista previa:** 69 (66 en la 404). Causa medida: la auditoría `is-crawlable` da 0 en los 16 archivos (la vista previa lleva `noindex`; criterio ya documentado en las It. 01 y 02). **No es comparable con producción** y queda para la certificación de la It. 07 |

* **404, SEO 66 y no 69:** la única auditoría de SEO que falla es `is-crawlable`; no se diagnosticó el origen de los 3 puntos de diferencia con las otras
  páginas (sin dato).
* **Suscripción Floral móvil:** LCP de 3,5 s (sobre los 2,5 s de «bueno»), con Perf 91 [medido]; la meta de 85 se cumple, la brecha de DT-27 no se
  reproduce en esta corrida. Una sola corrida: no es una mediana.
* **Referencias previas del repositorio:** Inicio móvil 95 a 99 en la vista previa de la It. 01 (bitácora de la It. 02) y línea base de 87 que indica el encargo.
* Sin diferencia de método con las It. 01 y 02 (misma API, `psi.mjs`, 4 categorías).

### 2.7 Invariantes y build [medido + código]

* `pnpm run build:cf`: 6 páginas, sin errores; CSS 53.002 → **53.756 B** (+754 B) [medido].
* Clases nuevas presentes en el CSS compilado (`.bg-brillo` por texto) [medido].
* En `_site/*.html` de las 6 páginas: 0 `style="`, 0 `onclick`, 0 `<style>`, exactamente 1 `<script>` sin `src`, 0 `href="#"` y 0 IDs duplicados [medido].
* **Script del tema (ADR-003):** `65a74ed8…`, verificado en las 6 páginas en las vueltas 1 a 3 con el método del ADR-003, sin cambios respecto de
  las iteraciones anteriores [informado].
* En el cierre, además, comprobé con un método propio (`awk` sobre el contenido del `<script>` sin `src`) que el script es idéntico en las 6
  páginas de `_site/`. Es otro cálculo y no es comparable con el anterior [medido].
* Pie de las 6 páginas con la barra inferior; «La <em>Jardinera</em>» presente en Inicio, Contacto y 404 (revisadas) [medido].
* Sin `sobretitulo` en `src/`. Los rombos `✦` que quedan están en Servicios, Suscripción Floral, Galería, Contacto y 404 (It. 05) [medido].

## 3. Decisiones de la iteración

| ID | Decisión | Estado |
|:--|:--|:--|
| D-01-I04 | Los textos de la especificación §1.2: se retiran los 4 sobretítulos y la píldora de Suscripción, la píldora del banner pasa a nota con ícono de calendario, «Contactar por WhatsApp», «4,9» y se retiran los números de Servicios. | **Aprobada por la clienta**, incluidos el © del footer y el «· Google» (código en `9f23c0a`, 09-12-2026) [informado] |
| D-02-I04 | Botones del banner: **opción (b)**, apilados en todos los anchos, en filas iguales (`grid grid-cols-1 auto-rows-fr`), y desde 768 px la columna no se encoge (`md:w-auto md:shrink-0`). Relleno `px-space-2 min-[340px]:px-space-3`. La opción (c) **falló**: con el texto largo, los botones quedaban en 2 o 3 líneas. Resultado del barrido de la vuelta 3 (241 anchos, claro y oscuro): 1 y 1 líneas desde 444 px, 1 y 2 entre 376 y 440 px y 2 y 2 entre 320 y 372 px; mismo alto en los dos botones y 0 desbordes (§2.4). | **Decidida (09-12-2026)** |
| — | Equivalencias de tamaño por tokens (§2.3). | **Aplicada** |
| — | Valores arbitrarios de layout (§2.3), 6 en total. | **Aplicada** |
| — | Slot `sobretitulo` de `EncabezadoSeccion`: **creado** en el commit `19c1b6f` como temporal hasta D-01-I04 y **retirado** en `9f23c0a` al aprobarse. | **Cerrada** |
| — | Pie de página: «© 2026 La Jardinera Florería · Valdivia, Región de Los Ríos» a la izquierda y «© 2026 Desarrollado por Felipe Cuevas.» a la derecha; el texto de la izquierda era nuevo. | **Aprobado por la clienta** (parte de D-01-I04) [informado] |
| — | Reseñas: «· Google» tras la fecha, en lugar del logotipo de Google en cada tarjeta. | **Aprobado por la clienta** (parte de D-01-I04) [informado] |
| — | `IlustracionTallos` del banner **solo desde 1024 px** (`hidden lg:block`, antes `md:block`) y de 72 px (antes 80 px), para que no pase bajo el texto: holgura de 8 a 21 px; con 64 px había solape entre 964 y 1020 px y con 80 px rozaban 10 px a 768 px [informado]. | **Decidida** |
| — | Párrafo del banner en `text-neutral-50` (antes `neutral-100`): `neutral-100` medía 4,36:1 en 740×360 (§2.5). | **Decidida** |
| — | Tres correcciones de contraste preexistentes en la Galería (abajo). | **Aplicada** |
| — | Nueva `Ramita` (fleurón de 164 × 24, `w-[176px]`, capullo en `secondary` y `secondary-container` en oscuro); en la cita de Suscripción, `text-primary` para que el capullo se distinga. | **Aprobada visualmente por el desarrollador** |

**Correcciones de contraste preexistentes** (de `git diff 19c1b6f~1 19c1b6f` sobre las leyendas de la Galería; los valores «antes» no tienen
medición registrada, solo el código): (1) píldora de la etiqueta `bg-surface-container-lowest/20` → `bg-dark-background/60`; (2) degradado de la
leyenda `from-dark-background/80 via-dark-background/20` → `/90` y `/40`; (3) descripción `text-dark-neutral-100` → `text-neutral-50/85`.
Resultado: etiqueta ≥ 9,52, título ≥ 3,81 y descripción ≥ 5,38 (§2.5).

## 4. Verificación de criterios de aceptación

| Escenario | Resultado | Evidencia |
|:--|:--|:--|
| 1. Contraste del banner | ✅ con una reserva | 0 fallas en el último cálculo; mínimos 4,66 (titular), 4,71 (párrafo), 5,37 (nota y WhatsApp), 3,51 (borde) (§2.5) [medido / calculado]. Reserva: el párrafo en oscuro a 740×360 está calculado, no medido en render. «Igual en ambos temas»: sin variantes `dark:` en el bloque [código] |
| 2. Mosaico | ✅ por código | Filas de 380 y 460 px fijas y tramos 7/5 y 5/7 [código]. Sin medición propia de altura de filas en esta pasada (sin dato) |
| 3. Móvil más corto | ✅ | 10.067 → 8.536 (vuelta 1) → 8.452 (vuelta 2) → 8.419 px (vuelta 3) a 390 px (§2.4) [medido / informado]; los 4 servicios en carrusel imantado [código]. Gestos táctiles reales: 🕒 PENDIENTE |
| 4. Sin sobretítulos | ✅ | Ningún H2 del Inicio con sobretítulo; slot retirado [código] |
| 5. Accesibilidad (DT-50) | ✅ | 4 flechas de 48 × 48 px con su `aria-label`; reseñas de 44 × 44 px; en 7 viewports, modo claro (§2.4) [render]. Modo oscuro: sin dato |

Distinción: [código] o [medido] confirma por código o medición; [render] confirma en el navegador del agente; [calculado] y [informado] se
distinguen arriba.

## 5. Desviaciones, hallazgos y deuda detectada fuera de alcance

**Desviaciones respecto de la especificación (`iteracion-04.md`):**

* **`<h3>` y no `<h2>` en las tarjetas de Servicios del Inicio:** la especificación (Tarea 1, punto 2) decía `<h2>`; el árbol de la Épica 10 (DT-25) y el
  código dejan `<h3>` bajo el `<h2>` de la sección. Es un error de la especificación, corregido en `iteracion-04.md`.
* **Botones del banner (D-02-I04):** no quedan en 1 línea en todos los anchos: bajo 444 px el de WhatsApp se parte y bajo 376 px también el de «Agendar
  Reunión» (§2.4). Es el alcance de la opción (b); los dos botones mantienen siempre el mismo alto y no hay desbordes.
* **Tamaños por equivalencia de token** (§2.3): 15, 26, 46 y 17 px no se aplicaron literalmente.
* **`.bg-brillo` en `input.css`:** clase nueva con `theme('colors.primary-container / 28%')`, necesaria porque el brillo no es una utilidad de Tailwind.
* **El banner deja el Patrón C por el B**, como pedía la Tarea 5; `DESIGN.md` §2.7 todavía lo describe en Patrón C (propuesta de cierre).

**Errores de método corregidos durante la iteración** [informado]:

* **Barrido con transiciones activas:** el barrido de los botones del banner leía el relleno a mitad de la animación (`transition-all`). Se corrigió
  desactivando las transiciones solo para medir (el sitio no cambia). Eso explica el «3 líneas» aparente a 320 px en una pasada anterior.
* **Medición con `flex-wrap`:** las tarjetas 3 y 4 de Servicios bajo 768 px se midieron (contraste de la categoría, §2.5) con las 4 tarjetas una
  bajo otra con `flex-wrap`, al ancho del carrusel. No cambia el sitio.
* **Párrafo del banner en oscuro a 740×360:** solo calculado (§2.5).

**Hallazgos y registro:**

* **Hook:** `bloquear-comandos-riesgosos.mjs` bloqueó, en el cierre, un `curl` a la vista previa y un `node -e` de lectura de un PNG. No se buscó otra vía: la
  altura de las capturas se leyó de la cabecera del PNG con `od`.
* **Medición de la 404:** `psi.mjs` midió `https://90b01284.la-jardinera.pages.dev/404` (no una ruta inexistente); la página real con estado HTTP 404 no se
  midió (sin dato).
* **Error HTTP 500 de PageSpeed** en 2 de 3 corridas móviles del Inicio; se repitieron sin cambios en el sitio.
* **Alto del Inicio en la sesión anterior:** el JSON de `it04v2-real/740x360-actual.json` registra un alto de 10.814 px a 740×360, frente a los 8.206 px de
  hoy. Sin explicación (posible diferencia de estado de la página al capturar); no se usa para ninguna conclusión.
* **Salto de línea en `index.astro`:** persisten `</div>        </section>` en las líneas 147 y 187 (solo formato; no se corrigió).
* **`galeria-1` (alt):** el texto alternativo de `galeria-1` («Primer plano de flores de temporada: ranúnculos, tulipanes loro blancos…») pasa a la It. 06
  (decisión del desarrollador).

## 6. Archivos modificados y propuestas para archivos protegidos

### 6.1 Archivos de la iteración

| Archivo | Cambio |
|:--|:--|
| `src/pages/index.astro` | Modificado (Servicios, Suscripción, Galería, Reseñas y banner) |
| `src/js/modules/carousel.js` | Modificado (tarjeta de reseña) |
| `src/components/SiteFooter.astro` | Modificado (6 páginas) |
| `src/components/marca/Ramita.astro` | Modificado (fleurón) |
| `src/components/secciones/EncabezadoSeccion.astro` | Modificado (Ramita de 176 px, sin sobretítulo) |
| `src/css/input.css` | Modificado (`.bg-brillo`) |
| `scripts/medir-contraste-it04.mjs` | Nuevo |
| `_planificacion/03-planificacion/epicas/epica-11-refinamiento-visual/iteracion-04.md` | Modificado (`<h3>`, §5) |
| `_planificacion/04-bitacora/bitacora-epica-11/bitacora-iteracion-04.md` | Nuevo (esta bitácora) |
| `_planificacion/04-bitacora/bitacora-epica-11/propuestas-cierre-it04.md` | Nuevo (sin aplicar) |
| `_planificacion/04-bitacora/bitacora-epica-11/pagespeed/it04-vista-previa-*.json` | Nuevos (16 archivos) |
| `_planificacion/04-bitacora/estado-actual.md` | Modificado (línea de la It. 04) |

Fuera del repositorio publicado: capturas e informes de `.playwright-mcp/it04-*`, `it04v2-*`, `it04v3` e `it05-*`.

### 6.2 Propuestas para archivos protegidos

`propuestas-cierre-it04.md`: 13 bloques, 11 para `DESIGN.md` (§2.4, §2.5, §2.7, §6, §10, §11.1 ×2, §11.2, §13, §14 [opcional] y §15) y 2 para
`_planificacion/README.md` (DT-50 y DT-52 nueva en un solo bloque, y la fila del historial). Las líneas `-` y de contexto las toma de los archivos un
script generador (por número de línea) y un segundo script independiente comprobó los 13 bloques contra los archivos actuales (encabezados `@@`,
líneas de contexto y `-`, desplazamientos `+L`) y los aplicó sobre copias: 0 errores, CRLF conservado y los dos archivos sin salto de línea final
[medido]. Los scripts son de trabajo y no están en el repositorio. El desarrollador aplica los bloques.

## 7. Entrega a la Iteración 05

### 7.1 Para las iteraciones siguientes

* **`FranjaBeneficios` con el Patrón B del banner:** `bg-primary-brand text-neutral-50` + `.bg-brillo` + `.bg-noise`, igual en ambos temas, con la medición
  de contraste de la Tarea 2 de la It. 05 (hoy sigue en Patrón C, con `dark:`).
* **`EncabezadoSeccion` en las demás páginas:** Servicios, Suscripción Floral, Galería, Contacto y 404 siguen con el rombo `✦` (§2.7). El componente no
  admite sobretítulo.
* **Nueva `Ramita`:** `w-[176px]`, trazo en `currentColor` y capullo `fill-secondary dark:fill-secondary-container`; úsese con `text-primary`.
* **DT-49 en Suscripción Floral:** el botón `#subscription-hero-toggle` conserva `ring-primary-fixed` (It. 05).
* **Tarjeta editorial de Servicios y flechas `w-12 h-12 shrink-0`:** patrón reutilizable; el `shrink-0` es lo que evitó el encogimiento dentro de `flex` (causa de DT-50).
* **Script de medición:** `scripts/medir-contraste-it04.mjs` (genérico: cada escena declara sus elementos en el JSON).

### 7.2 Reservas y pendientes que siguen abiertos

1. **Safari y dispositivo Apple sin probar** (el desarrollador no dispone de ellos).
2. **Gestos táctiles reales** del carrusel de Servicios y de reseñas: solo comprobados por código y con el navegador del agente.
3. **Foco del carrusel de Servicios (DT-52, nueva, Baja, It. 07):** en el carrusel de Servicios bajo 768 px, Chrome no re-centra con Tab una
   tarjeta que ya asoma parcialmente (la 2.ª y la 4.ª); sí lo hace con las ocultas, y la última es alcanzable por snap (`scrollLeft` 814). El foco no
   queda oculto, así que no incumple WCAG 2.4.11. Corregirlo exige JS fuera del alcance de la It. 04 [informado].
4. **`alt` de `galeria-1`:** pasa a la It. 06.
5. **DT-35 sigue abierta** hasta la certificación de la It. 07; **DT-50** queda resuelta en código, con verificación en la It. 07.
6. **Sin medición de contraste** de la Ramita nueva, de las tarjetas de reseña y del footer, ni el modo oscuro de mi verificación de cierre (§2.4).
7. **Párrafo del banner en oscuro a 740×360:** solo calculado (§2.5).
8. **SEO 100 y BP 100:** verificables solo en producción (la vista previa da 69 y 96); It. 07.

## 8. Mensaje de commit sugerido

`Épica 11 - Iteración 04: secciones del Inicio, banner sólido, footer refinado y flechas de 48 px (DT-50).`
