# Bitácora de Ejecución - Épica 11 - Iteración 02

**Fecha de ejecución:** 07-12-2026 (Parte A y Tarea 0) y 08-12-2026 (Tareas 1 a 7 y cierre)
**Agente:** Claude Code
**Objetivo:** Lenguaje botánico propio: `Ramita`, `IlustracionTallos`, `EncabezadoSeccion`, familia de íconos de trazo, isotipo y
íconos del navegador (DT-43).
**Estado:** 🔒 **Cerrada (08-12-2026), Completada con reservas.** Aprobación visual del desarrollador de los ornamentos, los íconos
de trazo, el isotipo del header y los íconos del navegador (08-12-2026) [informado]. Reservas: §7.2.

Rótulos: **[medido]** = cifra de una medición local (build, archivos, script, JSON de PageSpeed); **[código]** = leído del
código fuente; **[render]** = observado en el navegador del agente sobre `http://localhost:4331`; **[inferido]** = deducción
sin medición directa; **[informado]** = dicho por el desarrollador.

## 1. Resumen ejecutivo

* **Cierre (08-12-2026):** Tareas 0 a 7 hechas. `Ramita`, `IlustracionTallos` (geometría del desarrollador) y `EncabezadoSeccion`
  creados; 121 íconos reemplazados por Lucide de trazo 1,6 y 3 de Lucide Lab ajustados a 1,6; isotipo de 160 × 116 en el header;
  íconos del navegador rehechos con el isotipo (DT-43 resuelta) y favicon con recorte cerrado (D-07-I02). Aprobación visual del
  desarrollador de todo lo anterior [informado]; los 5 viewports restantes los revisó él en la vista previa [informado].
* Lo de abajo es el resumen de la Tarea 0 (07-12-2026):

* Parte A aplicada y verificada (6 de 6 bloques de `propuestas-it04-it05.md` en `iteracion-04.md` e `iteracion-05.md`, el
  cambio de «27 px» en la Tarea 1 de la It. 04 y los rangos medidos en la bitácora de la It. 01, §5.3).
* PageSpeed del «después» de la It. 01 en la vista previa de la rama: 9 corridas válidas, 0 claves de API en los JSON. Inicio
  móvil Performance 95 a 99, CLS 0 en 6 de 6; escritorio 100, CLS 0 en 3 de 3 [medido]. **DT-35 no se da por resuelta** (§2.5).
* Inventario de íconos: 135 `<svg>` en 10 archivos, 53 trazados distintos; 11 de marca (Instagram, WhatsApp, Facebook). Los
  íconos de trazo de Lucide no están en el repositorio ni en `node_modules`: hacen falta sus archivos (§2.6).
* El modo de recorte que falta en `scripts/optimizar-imagenes.mjs` está propuesto (`propuestas-it02-script.md`, 5 bloques);
  la caja de recorte medida del ramo es 3275 × 2379 px (§2.3).

## 2. Línea base

### 2.1 Tarea 0.1: estado inicial [medido]

* Rama `feat/refinamiento-visual`; `git log -3`: `5cb09be`, `4926505`, `35f0425`. El cierre de la It. 01 y los 3 bloques de
  `README.md` y `_planificacion/README.md` están en `HEAD` [medido, `git`].
* `pnpm run build:cf`: código 0, 6 páginas, 199 archivos, CSS 50.672 B.
* Script del tema (ADR-003): SHA-256 `65a74ed8017d1a2f7c9d3801bce83298ae616a88aecdd4159233980137958a67`, igual en las 6 páginas;
  0 `style="`, 0 `onclick`, 0 `<style`, 0 `href="#"`.

### 2.2 Tarea 0.2: íconos del navegador y logotipos de partida [medido]

| Archivo | Bytes | Dimensiones | SHA-256 |
|:--|--:|:--|:--|
| `public/favicon.ico` | 2.678 | ICO con 1 imagen de 32 × 32 (PNG interior de 2.656 B) | `34efb966a86ae7cad2218c9cb8ed96d3b8e1644cf089cac47cb71afa13b708a2` |
| `public/logos/icono-192.png` | 38.723 | 192 × 192, RGBA | `2852c5496a7d46fa709398dce3467f95054fc29bd7eafce269007f6dd3fafcc2` |
| `public/logos/apple-touch-icon.png` | 26.759 | 180 × 180, RGBA (el script aplana el fondo, pero el PNG conserva canal alfa) | `2c23861e735e3e4701774409ce448b6eaa7f9d6d9f02e9869c274aed2ad78d22` |
| `public/logos/la-jardinera-original.png` | 306.435 | 3446 × 3504, RGBA | `d6227e4ab58b519202d8d04113735458ff2c5909f9f0f8ee5e7b840656d9f568` |
| `public/logos/la-jardinera-blanco.png` | 229.345 | 3446 × 3504, RGBA | `112c2d4f75866a73a99750ef9deff329d8e320112e27729efe033e7b45e752ad` |

Los 3 íconos del navegador salen hoy del logotipo completo (con texto): a 32 px el texto no se lee [render, vista de los
archivos]. `icono-192.png` coincide con los 38.723 B de la especificación.

### 2.3 Caja de recorte del ramo (isotipo) [medido, solo lectura]

Con el canal alfa (> 16) de los dos PNG originales (idénticas en ambos): el ramo ocupa de **y = 0 a 2378 y de x = 106 a
3381**, es decir **3275 × 2379 px** (proporción 1,377); debajo quedan la línea (y 2404 a 2552), el texto (y 2660 a 3022), otra
línea (y 3070 a 3217) y la leyenda (y 3286 a 3503, de borde a borde). El ramo toca el borde superior del PNG (y = 0), así que
no hay margen arriba. A 160 px de ancho el recorte da 160 × 116 px (la especificación dice «≈ 160×113»: 3 px de diferencia,
**por confirmar** antes de la Tarea 4); a 38 px de alto da ≈ 52 px de ancho. La caja exacta (x, y, ancho, alto) que se use se
registrará aquí al ejecutar la Tarea 4; la Épica 12 (It. 03, Tarea 2) repite el mismo recorte.

### 2.4 Tarea 0.3: header actual [render]

* Capturas del header (elemento `header`) en `.playwright-mcp/it02-antes/`: `header-1280-claro`, `header-1280-oscuro`,
  `header-320-claro` y `header-320-oscuro` (4 archivos).
* Logotipo: dos `<img>` con `width="44" height="44"`, caja de 43,5 × 44 px, `alt` «Logotipo La Jardinera», `sizes="44px"`,
  `srcset` 88w y 132w; carga `la-jardinera-original-88.webp` (8.002 B) en claro y `la-jardinera-blanco-88.webp` (6.722 B) en
  oscuro. Header de 80 px.
* Íconos de la pestaña: `<link>` a `/favicon.ico` (32), `/logos/icono-192.png` (192) y `/logos/apple-touch-icon.png` (180);
  Chromium pidió `icono-192.png` (38.723 B). **La pestaña del navegador no se puede capturar** con el navegador del agente
  (no tiene interfaz); se documentan los recursos pedidos. 🕒 La revisión visual del ícono de la pestaña la hace el desarrollador.

### 2.5 Tarea 0.4: PageSpeed del «después» de la It. 01 en la vista previa de la rama [medido]

* URL: `https://084b1f63.la-jardinera.pages.dev/` (la entregó el desarrollador). Es el código de la It. 01: las 6 corridas móviles
  y las 3 de escritorio piden `noto-serif-display-v29-latin.woff2` y su cursiva.
* **Lighthouse 13.7.0** (la Épica 10 usó 13.6.0): la base no es estrictamente comparable con las cifras de la Épica 10
  (lección 2 de esa épica).
* **Límite del script:** `scripts/psi.mjs` acepta de 1 a 5 corridas por comando y la tarea pedía 6 en el Inicio móvil. Sin
  editar el script (es de solo lectura para el agente) se hicieron 5 corridas (`it02-vista-previa-inicio-movil-c1` a `-c5`) y
  1 más con otro prefijo (`it02-vista-previa-inicio-movil-b-c1`). Escritorio: 3 (`it02-vista-previa-inicio-escritorio-c1` a
  `-c3`). Todos los comandos salieron con código 0; sin HTTP 429. El `<AJUSTAR>` de la instrucción de la tarea quedó sin
  resolver: se usaron 6 y 3.
* JSON en `bitacora-epica-11/pagespeed/` (9 archivos, 5.935.796 B); 0 coincidencias del patrón completo `AIza[0-9A-Za-z_-]{35}`.

| Dispositivo | Corrida | Perf | FCP (ms) | LCP (ms) | CLS | TBT | Acc / BP / SEO |
|:--|:--|--:|--:|--:|--:|--:|:--|
| Móvil | `-b-c1` | 99 | 1.051 | 2.176 | 0 | 0 | 100 / 96 / 69 |
| Móvil | `-c1` | 97 | 1.692 | 2.428 | 0 | 0 | 100 / 96 / 69 |
| Móvil | `-c2` | 96 | 1.707 | 2.581 | 0 | 0 | 100 / 96 / 69 |
| Móvil | `-c3` | 96 | 1.707 | 2.581 | 0 | 0 | 100 / 96 / 69 |
| Móvil | `-c4` | 96 | 1.707 | 2.581 | 0 | 0 | 100 / 96 / 69 |
| Móvil | `-c5` | 95 | 1.697 | 2.712 | 0 | 0 | 100 / 96 / 69 |
| Escritorio | `-c1` | 100 | 473 | 802 | 0 | 0 | 100 / 96 / 69 |
| Escritorio | `-c2` | 100 | 472 | 662 | 0 | 0 | 100 / 96 / 69 |
| Escritorio | `-c3` | 100 | 472 | 662 | 0 | 0 | 100 / 96 / 69 |

* Mediana móvil: Performance 96, LCP 2.581 ms (redondeado de 2.580,5), CLS 0. Escritorio: Performance 100, LCP 662 ms.
* **Corridas repetidas:** móvil `-c2`, `-c3` y `-c4` y escritorio `-c2` y `-c3` son idénticas al dígito: PageSpeed devolvió un
  resultado en caché [inferido]. **Las 6 corridas móviles son 4 mediciones independientes** (`-b-c1`, `-c1`, `-c2` a `-c4` y
  `-c5`) y las 3 de escritorio son 2.
* Best Practices 96 y SEO 69 son los de una vista previa (DT-28 y `noindex`); no son comparables con producción.
* Fuentes del Inicio en PageSpeed móvil (`-c1`): 258.000 B transferidos en 6 peticiones (Montserrat 38.716, Display 41.984,
  Montserrat cursiva 40.384, Display cursiva 16.778, Noto Serif cursiva 48.686, Montserrat latín extendido 71.452). Coherente
  con los 253.472 B de cuerpo medidos en local en la It. 01 más las cabeceras [inferido].
* **Frente al piso de D-07 (Épica 10, D-01):** Performance móvil ≥ 85 ✅ (95 a 99), escritorio ≥ 95 ✅ (100), CLS ≤ 0,1 ✅ (0),
  Accesibilidad 100 ✅. Best Practices y SEO no se pueden medir en vista previa.
* **DT-35 sigue abierta (corregida en código, NO resuelta).** CLS 0 en 6 de 6 corridas móviles y 3 de 3 de escritorio, con 4 y 2
  mediciones independientes; el defecto apareció en 1 de cada 3 a 6 corridas. Seis corridas en 0 no prueban que desapareció
  (lección 8 de la Épica 10): se cierra con la causa corregida (prueba determinista de la It. 01) y se certifica en la It. 07;
  falta además la prueba con la red limitada. Ninguna corrida registra desplazamientos de diseño ni elemento afectado.

### 2.6 Tarea 3.1: inventario de íconos [código]

135 `<svg>` en 10 archivos (`galeria.astro` 39, `index.astro` 32, `suscripcion-floral.astro` 19, `servicios.astro` 18,
`SiteFooter.astro` 9, `SiteHeader.astro` 8, `contacto.astro` 6, `FranjaBeneficios.astro` 2, `carousel.js` 1 y `404.astro` 1), con
53 trazados distintos. Son de relleno (en los de Material de las tarjetas de Servicios el `fill` está en el `<path>`), salvo los
3 de Lucide Lab de esas mismas tarjetas, que ya son de trazo (`stroke-width="2"`).

| Grupo | Cant. | Tratamiento |
|:--|--:|:--|
| Logotipos de marca (Instagram ×4, WhatsApp ×6, Facebook ×1) | 11 | Se conservan (Tarea 3.3) |
| Gmail en línea (`contacto.astro:63`) | 1 | **Decisión D-03-I02**: ¿marca (se conserva) o ícono de correo? |
| Lucide Lab, ya de trazo (`servicios.astro:122`, `:166`, `:211`) | 3 | Solo `stroke-width` de 2 a 1,6 y el comentario de licencia ya existente |
| Íconos de Material (MDI) a reemplazar por su equivalente de trazo | 120 | Requieren el archivo de cada ícono de Lucide (§2.7) |
| **Total** | **135** | |

* Los íconos que generan los módulos de JavaScript son **uno solo**: la estrella de `carousel.js:17` (`starSvg`). `gallery.js`,
  `modal.js` y `subscription.js` no generan íconos, aunque la especificación los autoriza.
* Los íconos de Material llevan su comentario de licencia solo en 5 casos (`servicios.astro:47`, `:84`, `:254`, `:292`,
  `:330`); el resto no declara fuente. Los íconos de trazo nuevos llevan el comentario de licencia ISC de Lucide.
* Clases `text-[Npx]` en SVG: al menos 38 líneas con `<svg` y esa clase (`index.astro` 24, `SiteFooter.astro` 9,
  `SiteHeader.astro` 4, `carousel.js` 1; solo cuenta las que están en la misma línea que `<svg`). Con `width="24" height="24"`
  declarados la clase no actúa y el ícono mide 24 px (`DESIGN.md` §5.4): para conservar el tamaño renderizado la sustitución
  debe mantener esas dimensiones, no adoptar el tamaño que sugiere la clase.
* Quedan 11 líneas con `✦` en 7 archivos (9 de marcado y 2 comentarios de `input.css`).

### 2.7 Íconos de Lucide que hacen falta (los entrega el desarrollador)

No hay biblioteca de íconos en el repositorio ni en `node_modules`, y no se descargan archivos. Los trazados de Lucide no se
dibujan de memoria. Nombres propuestos, deducidos de la forma y del comentario del ícono actual [inferido; confirmar en
lucide.dev, porque algunos nombres cambian entre versiones, por ejemplo `home` / `house`]:

`maximize` (×34, «Ampliar» de la Galería), `check` (×12), `chevron-right` (×12), `chevron-left` (×2), `star` (×7 y la
plantilla de reseñas), `arrow-right` (×7), `arrow-up-right` (×4), `arrow-down` (×1), `pause` (×3), `play` (×3), `circle-check` (×2),
`compass` (×1), `flower` (×2), `truck` (×3), `sailboat` (×1), `sparkles` (×1), `phone` (×1), `mail` (×1), `map-pin` (×2),
`receipt` (×1), `banknote` (×1), `credit-card` (×1), `arrow-left-right` (×1), `x` (×3), `menu` (×1), `sun` (×1), `moon` (×1),
`house` (×1), `calendar` (×2), `heart` (×1), `shield-check` (×1), `sprout` (×1, plan de Suscripción) y los 5 íconos de
categoría de las tarjetas de Servicios que hoy son de Material: Suscripción, Regalos, Lancha, Eventos y Condolencias
(**decisión D-05-I02**: cuál de Lucide usa cada una).

### 2.8 Sesión del 08-12-2026: aprobaciones y Tareas 1, 2, 3 y 6

#### 2.8.1 Aprobaciones del desarrollador [informado]

* Plan de impacto de la It. 02, `propuestas-it02-script.md` (5 bloques) y caja de recorte `{ left: 106, top: 0, width: 3275,
  height: 2379 }`. El isotipo queda en **160 × 116** (medida real; la especificación decía ≈ 160 × 113).
* Los 5 bloques se aplicaron a `scripts/optimizar-imagenes.mjs` (CRLF conservado; cada línea `-` y de contexto se comprobó
  contra el archivo antes de aplicarla). **Los modos `isotipo` e `iconos-navegador` no se ejecutaron**: D-01-I02 sigue pendiente
  y las Tareas 4 y 5 no se hicieron.
* La geometría de `Ramita.astro` e `IlustracionTallos.astro` la puso el desarrollador y no se cambió ningún trazado. Solo se
  convirtieron sus finales de línea de LF a CRLF (convención del repositorio).
* Íconos: copia exacta desde `referencia/lucide-static-1.88.0/icons/` (ISC), nunca de memoria.

#### 2.8.2 Tarea 1: ornamentos [medido + render]

* Todavía no se usan en ninguna página (se adoptan en las It. 04 y 05). Se renderizaron en una página temporal,
  `_site/prueba-marca.html` (fuera de `src/` y borrada al terminar), con el CSS del build, a tamaño real y a 4×, en claro y
  oscuro. Captura: `.playwright-mcp/it02-despues/marca-claro-oscuro-real-y-4x.png`.
* Clases en el CSS del build: `fill-primary-container/45`, `fill-secondary-container/60`, `text-neutral-50/25`, `w-[116px]` y
  `w-[200px]` (1 coincidencia cada una) [medido].
* Caja de tinta medida con `getBBox()` más medio trazo: **`Ramita`** va de (5,38; 4,13) a (90,63; 26,83), dentro de 96 × 28 ✅.
  **`IlustracionTallos`** va de (18,03; 22,20) a (191,35; **300,80**) en un `viewBox` de 200 × 300: **los 5 tallos terminan en
  y = 300 con remate redondo de 1,6, así que se cortan 0,8 unidades en la base** ❌. Como va apoyada en el borde inferior de un
  bloque, puede ser intencional; no se cambió la geometría. Lo decide el desarrollador (§3, D-06-I02).
* Observación [render]: en oscuro, los pétalos de la `Ramita` (`secondary-container` estático al 60 % sobre la superficie
  oscura) se ven de un rosa apagado; el trazo `text-primary` sí es reactivo.

#### 2.8.3 Tarea 2: `EncabezadoSeccion.astro` [código]

`src/components/secciones/EncabezadoSeccion.astro`: propiedades `alineacion` (`centro` | `izquierda`), `nivel` (`h1` | `h2`) e
`id`; ranura por defecto para el título y ranura `entrada` para el párrafo (opcional); `Ramita` + título + párrafo, sin
sobretítulo; clases literales por variante. **Desviación:** se agregó la propiedad `class` para el margen exterior (por defecto
`mb-space-8`), porque hoy el Inicio usa `mb-space-6` y las páginas internas `mb-space-8`. Todavía no se usa en ninguna página.

#### 2.8.4 Tarea 3: familia de íconos [código + medido]

* El reemplazo lo hizo un script de un solo uso (fuera del repositorio) que identifica cada `<svg>` por su trazado, copia los
  elementos del archivo de Lucide y conserva `class` (sin `text-[Npx]`), `id`, `width`, `height` y `aria-hidden`. Atributos
  nuevos: `viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"
  stroke-linejoin="round"`, con `<!-- Lucide (ISC) -->` como primer hijo.
* **135 de 135 `<svg>`:** 121 reemplazados, 3 de Lucide Lab con `stroke-width` de 2 a 1,6 y 11 de marca sin cambios.
* Reemplazos (cantidad): `maximize` 34, `check` 12, `chevron-right` 12, `arrow-right` 7, `star` 7, `arrow-up-right` 4,
  `pause` 3, `play` 3, `x` 3, `truck` 3, `chevron-left` 2, `circle-check` 2, `calendar` 2, `map-pin` 2, `mail` 2,
  `sparkles` 2, `flower` 2, `sailboat` 2, y 1 de `house`, `compass`, `arrow-down`, `shield-check`, `heart`, `calendar-heart`,
  `gift`, `feather`, `sprout`, `phone`, `credit-card`, `arrow-left-right`, `banknote`, `sun`, `moon`, `menu` y `receipt`.
* Estrellas (D-04-I02): `star` con `fill="currentColor"`. Las de calificación ya estaban dentro de contenedores `text-warning`
  (`index.astro` y `carousel.js`); la de la insignia de Suscripción hereda `text-neutral-50`, porque no es una calificación.
* El ícono de Gmail de `contacto.astro` pasó a `mail` (D-03-I02); su comentario externo dice ahora «Ícono de correo (Lucide
  «mail», D-03-I02)».
* Se retiraron las clases `text-[Npx]` de todos los SVG reemplazados; solo quedan en logotipos de marca, que no se reemplazan
  (Tarea 3.3).
* `aria-label`, `role="img"` y `aria-hidden` sin cambios: el script no agrega ni quita atributos de accesibilidad.

#### 2.8.5 Tarea 6: verificación

* `pnpm run build:cf`: código 0, 6 páginas; CSS de 50.672 a 50.911 B [medido].
* `_site/*.html`: 0 `style="`, 0 `onclick`, 0 `<style`, 0 `href="#"`; 1 `<script>` sin `src` por página, con SHA-256 `65a74ed8…`
  (sin cambios); 0 IDs duplicados; 0 `stroke-width="2"`; 0 `✦` en el marcado de los componentes nuevos (el de `Ramita.astro`
  está en el comentario de su cabecera) [medido].
* Header: ningún descendiente nuevo con `fixed`; en `SiteHeader.astro` solo cambiaron sus 4 íconos [código].
* **Geometría de los íconos** (cajas de todos los `<svg>` con `getBoundingClientRect`, en 1280 × 800 y tema claro; JSON en
  `.playwright-mcp/it02-antes/svg-*.json` y `it02-despues/svg-*.json`) [render + medido]:

| Página | SVG | Dif. máx. (px) | > 1 px |
|:--|--:|--:|--:|
| Inicio | 99 (incluye las estrellas de `carousel.js`) | 2,26 | 1 |
| Servicios | 37 | 0 | 0 |
| Suscripción Floral | 38 | 0 | 0 |
| Galería | 58 | 0 | 0 |
| Contacto | 23 | 0 | 0 |
| 404 | 18 | 0 | 0 |

  La única diferencia es la flecha `arrow-down` del hero, que lleva `animate-bounce`: misma x (959) y mismo tamaño (24 × 24);
  la y fue 521,50 antes y 519,24 después, según el cuadro de la animación en que se midió, y con movimiento reducido es 524,38.
  No hay un «antes» medido con movimiento reducido: para ese ícono, el «≤ 1 px» está **confirmado por código** (mismos `width`,
  `height` y clases), no por medición.
* **Íconos blancos de 48 px sobre fotos (Galería):** a 48 px el trazo de 1,6 se ve de unos 3,2 px, más fino que el de Material,
  y es legible sobre la capa `bg-black/40` [render]. Revisión visual pendiente del desarrollador.
* Consola: sin errores, salvo el 404 esperado de `/no-existe` [render].
* Render: header en 320 y 1280 px en ambos temas y páginas completas en 1280 px. Los otros 5 viewports de `AGENTS.md` §7
  quedan 🕒 PENDIENTES.

#### 2.8.6 Capturas antes y después

Carpetas `.playwright-mcp/it02-antes/` y `.playwright-mcp/it02-despues/` (no se publican). Mismo nombre de archivo en las dos.

| Zona | Antes | Después |
|:--|:--|:--|
| Inicio 1280, claro y oscuro | `inicio-1280-claro.png`, `inicio-1280-oscuro.png` | ídem |
| Servicios 1280, claro y oscuro | `servicios-1280-claro.png`, `servicios-1280-oscuro.png` | ídem |
| Suscripción Floral 1280, claro y oscuro | `suscripcion-1280-claro.png`, `suscripcion-1280-oscuro.png` | ídem |
| Galería 1280, claro y oscuro | `galeria-1280-claro.png` (sin oscuro) | `galeria-1280-claro.png`, `galeria-1280-oscuro.png` |
| Galería: «Ampliar» blanco de 48 px con hover | `galeria-ampliar-hover.png` | ídem |
| Contacto 1280, claro y oscuro | `contacto-1280-claro.png`, `contacto-1280-oscuro.png` | ídem |
| 404 1280, claro | `404-1280-claro.png` | ídem |
| Header 1280 y 320, claro y oscuro | `header-{1280,320}-{claro,oscuro}.png` (Tarea 0) | ídem |
| `Ramita` e `IlustracionTallos`, real y 4× | — | `marca-claro-oscuro-real-y-4x.png` |

### 2.9 Sesión del 08-12-2026 (2): aprobaciones, ajustes y Tareas 4 y 5

#### 2.9.1 Aprobaciones y decisiones [informado]

* Aprobación visual del desarrollador de las Tareas 1, 2, 3 y 6, incluidos los 5 viewports que faltaban (320×640, 412×915,
  768×1024, 740×360 y 1024×768), revisados por él en la vista previa y no capturados por el agente.
* **D-01-I02 aprobada por la clienta**: isotipo para el header y para los íconos del navegador (DT-43). D-02-I02 deja de aplicar.
  Con esto, la decisión D-09 de la Épica 12 (header de temporada con isotipo o con logotipo completo) queda determinada:
  **isotipo**.
* D-06-I02: la base de `IlustracionTallos` queda como está. El comentario del componente dice ahora que el corte de 0,8 unidades
  es intencional y que el contenedor debe llevar `overflow-hidden`.
* Trazo de 1,6 en los íconos blancos de la Galería: aceptado.

#### 2.9.2 Pétalos de la `Ramita` en oscuro [render + cálculo]

Se agregó `dark:fill-secondary-container/80` a los pétalos. Comparación en `.playwright-mcp/it02-despues/ramita-oscuro-60-vs-80.png`
(claro, oscuro al 60 % y oscuro al 80 %). Mezcla de `#FFC2C6` sobre `#1F2421`: ≈ `#A58384` al 60 % y ≈ `#D2A2A5` al 80 %. Al 80 %
el rosa se acerca al del tema claro y deja de verse apagado: **mejora, se conserva**. Es decorativo (`aria-hidden`), sin
exigencia de contraste.

#### 2.9.3 Tarea 4: isotipo [medido + render]

* `node scripts/optimizar-imagenes.mjs isotipo`, código 0. **Caja de recorte sobre los PNG originales de 3446 × 3504 px:
  `{ left: 106, top: 0, width: 3275, height: 2379 }`** (la Épica 12, It. 03, Tarea 2, repite este recorte).

| Archivo | Dimensiones | Bytes | Tope 15 KiB | SHA-256 |
|:--|:--|--:|:--|:--|
| `public/logos/la-jardinera-isotipo.webp` | 160 × 116, RGBA | 13.146 | ✅ | `dac84fcfc0c5a8535b540ecf4f627458c4d5209ae01c1adce86af003918a198c` |
| `public/logos/la-jardinera-isotipo-blanco.webp` | 160 × 116, RGBA | 10.724 | ✅ | `6bd8a945e596aaba1d96fbb87acb6eaa97bff3c5ec5616dff832392362c7b62f` |

* `SiteHeader.astro`: cada `<img>` apunta a su isotipo con `width="160" height="116"`, `h-[38px] w-auto`, el mismo `alt`
  («Logotipo La Jardinera») y el patrón `block dark:hidden` / `hidden dark:block`. Se retiraron `srcset` y `sizes`: un solo
  archivo de 160 px para una caja de 52,4 px equivale a unas 3×. El texto «La Jardinera» no cambia. `h-[38px]` está en el CSS del
  build [medido].
* Medición del header en el Inicio (caja del isotipo, alto del header, hijos de la barra, desborde de la página) [render]:

| Ancho | Tema | Isotipo (px) | Alto header | Solapes | Desborde | Texto en 1 línea |
|--:|:--|:--|--:|--:|:--|:--|
| 320 | claro / oscuro | 52,41 × 38 | 80 | 0 | no | sí |
| 1024 | claro / oscuro | 52,41 × 38 | 80 | 0 | no | sí |
| 1100 | claro / oscuro | 52,41 × 38 | 80 | 0 | no | sí |
| 1279 | claro / oscuro | 52,41 × 38 | 80 | 0 | no | sí |

  En oscuro de escritorio la primera medición dio 55,03 × 39,9: era `group-hover:scale-105` (× 1,05 exacto), porque el puntero
  quedó sobre el logotipo; con el puntero fuera, 52,41 × 38. Las capturas oscuras de 1024, 1100 y 1279 se tomaron sin hover.
  DT-02 sin regresión: el bloque de marca va de 40 a 268,5 px y la navegación empieza en 296 (1024), 334 (1100) y 423,5 (1279).
  Capturas: `.playwright-mcp/it02-despues/header-isotipo-{320,1024,1100,1279}-{claro,oscuro}.png`.
* **WebP del logotipo completo sin uso:** `la-jardinera-original-88.webp` (8.002 B), `-132.webp` (14.722 B),
  `la-jardinera-blanco-88.webp` (6.722 B) y `-132.webp` (12.090 B), 41.536 B en total. 0 referencias en `src/`. No se borraron;
  lo decide el desarrollador. Los PNG originales siguen siendo la fuente del script.

#### 2.9.4 Tarea 5: íconos del navegador (DT-43) [medido + render]

* `node scripts/optimizar-imagenes.mjs iconos-navegador`, código 0. Respaldo del «antes» en `referencia/e11-it02-originales/`
  (SHA-256 idénticos a los de §2.2).

| Archivo | Antes (B) | Después (B) | Diferencia | Dimensiones | SHA-256 después |
|:--|--:|--:|--:|:--|:--|
| `public/favicon.ico` | 2.678 | 2.017 | −661 (−24,7 %) | ICO de 32 × 32 (PNG interior de 1.995 B) | `72817ce4b1f779d9749b8ed044dda16673bc302dd8cf4f6d4047a7930eea76b6` |
| `public/logos/icono-192.png` | 38.723 | 28.893 | **−9.830 (−25,4 %)** | 192 × 192, RGBA | `b773c9d39e86c46071804722f2751bb086fb0ebfb1088803e6e4f942f6129272` |
| `public/logos/apple-touch-icon.png` | 26.759 | 20.290 | −6.469 (−24,2 %) | 180 × 180, RGBA (fondo `#F8F7F3` opaco) | `4d945699bfbe751a39dd04448cd2ba7bf346bd5a157a26711cf186189175af6f` |

* Respuestas en la vista previa local (`fetch` desde el navegador del agente): `icono-192.png` 200 (28.893 B),
  `apple-touch-icon.png` 200 (20.290 B) y los dos isotipos 200. **`/favicon.ico` no se pudo comprobar**: el navegador del agente
  aborta toda petición a ese archivo (`Failed to fetch` y `ERR_ABORTED`) sin que aparezca en el registro de red; la
  configuración `.claude/mcp/playwright.config.json` no lo bloquea y la causa no se identificó. `_site/favicon.ico` existe y su
  SHA-256 es igual al de `public/`. 🕒 Comprobación manual: abrir `http://localhost:4331/favicon.ico` en un navegador normal.
* `BaseLayout.astro` sin cambios (`git diff` vacío): mismas etiquetas `<link>` y mismos `sizes`.
* **Legibilidad a 16 y 32 px** (pestaña clara `#F1F3F4` y oscura `#202124`, con el PNG interior del ICO):
  `.playwright-mcp/it02-despues/favicon-16-32-claro-oscuro.png`. A 32 px se reconoce el ramo. **A 16 px se empasta**: con
  proporción 1,377 el ramo ocupa 16 × 11,6 px y los tallos de tinta oscura casi desaparecen en la pestaña oscura.
* **Propuesta (pendiente de aprobación): recorte cuadrado más cerrado solo para `favicon.ico`**, `{ left: 681, top: 0,
  width: 2379, height: 2379 }`: el cuadrado de 2379 px con más tinta (conserva el 85,8 % de la tinta del ramo; pierde las hojas
  de los extremos). Comparación en `.playwright-mcp/it02-despues/favicon-propuesta-recorte-cerrado.png`. No se aplicó: `public/`
  sigue con el recorte aprobado.
* La pestaña real del navegador no se puede capturar con el navegador del agente (sin interfaz): 🕒 revisión del desarrollador.

#### 2.9.5 D-07-I02: recorte cerrado solo para `favicon.ico` [código + medido + render]

* **Aprobada por el desarrollador (08-12-2026)** [informado]: `CAJA_FAVICON = { left: 681, top: 0, width: 2379, height: 2379 }`
  solo para `favicon.ico`. `icono-192.png`, `apple-touch-icon.png` y el isotipo del header conservan `CAJA_ISOTIPO`.
* Propuesta: `propuestas-it02-script-favicon.md` (5 bloques). El desarrollador autorizó al agente a aplicarla con Edit.
  Antes de editar se verificaron de nuevo contra el repositorio las líneas `-` y de contexto de los 5 bloques (5 de 5 coinciden;
  0 LF sueltos; final `}` + CRLF). SHA-256 del script antes de editar: `0c996c4599b522f6e34f9b98d91f7694d0c083ca61375bc8b5e919d69df537fa`.
* Aplicación de abajo hacia arriba con Edit. Comprobación por script: el resultado es idéntico byte a byte a la propuesta aplicada
  sobre una copia; 20 de 20 líneas `+` presentes; 6 de 6 líneas `-` retiradas (la única que sigue, `const ico = pngAIco(png32,
  32);`, está también en el `+` de `favicon()`); 0 LF sueltos; final igual que antes. `logos()` y `respaldarE11()` sin cambios
  (comparadas por texto). Por lectura, `respaldarE11` solo copia si `!existsSync(copia)`: no pisa el «antes».
* `node scripts/optimizar-imagenes.mjs favicon`, código 0. Resultado:

| Archivo | Recorte | Bytes | Dimensiones | SHA-256 |
|:--|:--|--:|:--|:--|
| `favicon.ico` de la Épica 10 (respaldo) | logotipo completo | 2.678 | 32 × 32 | `34efb966…` (intacto) |
| `favicon.ico` con `CAJA_ISOTIPO` (§2.9.4, reemplazado) | ramo completo | 2.017 | 32 × 32 | `72817ce4…` |
| **`favicon.ico` con `CAJA_FAVICON` (actual)** | cuadrado cerrado | **2.823** | ICO de 32 × 32 (PNG interior de 2.801 B) | `09c0b71c5c6f3b5c50bfe36af70e2288e939a2b5d0d38a757d5fb2054d41e665` |

  El recorte cerrado pesa 806 B más que el completo y 145 B más que el de la Épica 10 (+5,4 %): el ramo ocupa todo el cuadro y
  hay más detalle que comprimir. En DT-43 el ahorro que importa es el de `icono-192.png` (−9.830 B), que no cambia.
* Sin cambios (SHA-256 iguales a §2.9.4): `icono-192.png` `b773c9d3…`, `apple-touch-icon.png` `4d945699…`,
  `la-jardinera-isotipo.webp` `dac84fcf…` y `la-jardinera-isotipo-blanco.webp` `6bd8a945…` [medido].
* `pnpm run build:cf`: código 0; script del tema `65a74ed8…` en las 6 páginas; `BaseLayout.astro` sin cambios; `_site/favicon.ico`
  con el SHA-256 nuevo [medido].
* Legibilidad [render], con el mismo formato de comprobación: recorte completo en
  `.playwright-mcp/it02-despues/favicon-16-32-claro-oscuro.png` y recorte cerrado en
  `.playwright-mcp/it02-despues/favicon-cerrado-16-32-claro-oscuro.png`. **Se lee mejor el recorte cerrado:** a 16 px el ramo
  llena el cuadro completo (antes, 16 × 11,6) y las 3 flores rosadas se distinguen como manchas separadas, también en la pestaña
  oscura; a 32 px se reconocen las flores, las hojas y los tallos. En la pestaña oscura los tallos de tinta oscura siguen poco
  visibles, porque son del color del logotipo original. 🕒 Aprobación visual del desarrollador pendiente.

## 3. Decisiones de la iteración

| ID | Decisión | Estado |
|:--|:--|:--|
| D-01-I02 | Isotipo (clienta). | **Aprobada por la clienta (08-12-2026)** [informado]. Determina la D-09 de la Épica 12: isotipo. |
| D-02-I02 | Qué pasa con DT-43 si la clienta rechaza el isotipo. | **No aplica** (D-01-I02 aprobada). |
| D-03-I02 | Gmail en línea de `contacto.astro`. | **Decidido (08-12-2026): `mail` de Lucide.** |
| D-04-I02 | Estrellas de calificación. | **Decidido (08-12-2026): estrellas llenas, `star` con `fill="currentColor"` y `text-warning`.** |
| D-05-I02 | Íconos de categoría de Servicios. | **Decidido (08-12-2026): se conservan los 3 de Lucide Lab; Suscripción `calendar-heart`, Regalos `gift`, Lancha `sailboat`, Eventos `sparkles` y Condolencias `feather`.** |
| D-06-I02 | `IlustracionTallos`: corte de 0,8 unidades en la base del `viewBox`. | **Decidido (08-12-2026): se deja; es intencional y el contenedor lleva `overflow-hidden`** (comentario en el componente). |
| D-07-I02 | Recorte cuadrado más cerrado solo para `favicon.ico`. | **Decidido (08-12-2026): `CAJA_FAVICON = { left: 681, top: 0, width: 2379, height: 2379 }` solo para el favicon**; aplicado (§2.9.5). Aprobación visual pendiente. |

## 4. Verificación de criterios de aceptación

| Escenario | Resultado | Evidencia |
|:--|:--|:--|
| 1. Ornamentos completos e invisibles para lectores de pantalla | ✅ | `aria-hidden="true"` en ambos [código]; caja de tinta y render a 4× en claro y oscuro (§2.8.2) [render + medido]; corte de 0,8 en la base de `IlustracionTallos` aceptado como intencional (D-06-I02) |
| 2. Íconos no de marca de trazo y del mismo grosor | ✅ | 135 de 135 revisados, 0 `stroke-width="2"` en `_site` (§2.8.4 y §2.8.5) [código + medido]; geometría ≤ 1 px en 274 de 275 cajas, la restante por `animate-bounce` (§2.8.5) [render] |
| 3. Isotipo nítido a 38 px y ≤ 15 KiB | ✅ | 13.146 B y 10.724 B; 52,41 × 38 en 320, 1024, 1100 y 1279 px en ambos temas, header de 80 px, 0 solapes (§2.9.3) [medido + render]; aprobación visual [informado] |
| 4. Íconos del navegador con el isotipo, mismo nombre y ruta, bytes antes y después | ✅ con reservas | §2.9.4, §2.9.5 y §6.1 [medido]; `BaseLayout.astro` sin cambios; `/favicon.ico` a 200 lo confirma el desarrollador en un navegador normal (el navegador del agente aborta esa petición) [informado]; tallos poco visibles en pestaña oscura (§7.2) |
| 5. Sin regresiones | ✅ | Build con código 0, script del tema `65a74ed8…` en las 6 páginas, 0 `style="`, `onclick`, `<style` y `href="#"`, IDs únicos, consola sin errores (§2.8.5) [medido + render]; 5 viewports revisados por el desarrollador [informado] |

Distinción: lo marcado [código] o [medido] está confirmado por código o por medición; lo marcado [render] está confirmado en render
real con el navegador del agente; lo [informado] lo revisó el desarrollador.

## 5. Desviaciones, hallazgos y deuda detectada fuera de alcance

* **Hook (falso positivo, sin otra vía):** `bloquear-comandos-riesgosos.mjs` bloqueó un comando de solo lectura que contenía el
  texto `text-[Npx]` (la subcadena «npx» activa la regla de descarga de paquetes). No se evitó con otro comando de shell: los
  conteos se obtuvieron con la herramienta Grep. Propuesta para el desarrollador: que la regla distinga `npx` como comando de
  `npx` dentro de otro texto (precedente: el falso positivo de «playwright» de la Épica 10 · It. 02, §5).
* **Hook:** `node --check` y otros usos de `node` fuera de `scripts/*.mjs` siguen bloqueados; el JavaScript propuesto para
  `optimizar-imagenes.mjs` se revisó por lectura, no se ejecutó.
* **Vista previa de la It. 01 en Claude:** el artefacto «La Jardinera — Inicio refinado (vista previa)»
  (`https://claude.ai/artifact/WP9qmWePQ9hoWQTYF31uwm`) no se pudo leer desde el agente (no encontrado o no compartido con la
  cuenta). La geometría de la `Ramita` y de `IlustracionTallos` no está en el repositorio: **la entrega el desarrollador**.
* **Límite de `psi.mjs`** y **resultados en caché de PageSpeed** (§2.5).
* **Especificación frente a realidad:** (1) proporción del isotipo, «≈ 160×113» frente a 160 × 116 medido (§2.3);
  (2) `gallery.js`, `modal.js` y `subscription.js` no generan íconos (§2.6).
* **Comentarios cruzados del botón de tema (preexistente, fuera de alcance):** en `SiteHeader.astro`, «Ícono de Sol (oculto en
  dark)» rotula la luna y «Ícono de Luna (oculto en light)» rotula el sol. Se conservó la forma de cada ícono y no se tocaron
  los comentarios.
* **SVG decorativos sin `aria-hidden` (preexistente):** por ejemplo, los 34 «Ampliar» de la Galería (su contenedor sí lo lleva)
  y varios de `index.astro`. No se agregaron atributos (Tarea 3.5: se conservan tal cual).
* **Navegador del agente y `/favicon.ico`:** toda petición a ese archivo se aborta (`Failed to fetch`, `ERR_ABORTED`) sin
  aparecer en el registro de red; la comprobación de legibilidad se hizo con el PNG interior del ICO (mismos bytes).
* **Hook, de nuevo:** el texto `text-[Npx]` dentro de un comando volvió a activar la regla de `npx`; el registro se escribió con
  un script en un archivo.
* Herramientas fuera del repositorio: Python 3.12.3 con Pillow (medición del PNG en solo lectura) y `python -I`; nada instalado.

## 6. Archivos modificados y propuestas para archivos protegidos

### 6.1 Archivos de la iteración

Lista exacta, contra `git status` y los commits `9349722` y `57c8563` del desarrollador:

| Archivo | Cambio |
|:--|:--|
| `_planificacion/03-planificacion/epicas/epica-11-refinamiento-visual/iteracion-04.md` | Modificado (Parte A) |
| `_planificacion/03-planificacion/epicas/epica-11-refinamiento-visual/iteracion-05.md` | Modificado (Parte A) |
| `_planificacion/04-bitacora/bitacora-epica-11/bitacora-iteracion-01.md` | Modificado (§5.3, rangos medidos) |
| `_planificacion/04-bitacora/bitacora-epica-11/bitacora-iteracion-02.md` | Nuevo (esta bitácora) |
| `_planificacion/04-bitacora/bitacora-epica-11/pagespeed/it02-vista-previa-*.json` | Nuevos (9 JSON) |
| `_planificacion/04-bitacora/bitacora-epica-11/propuestas-it02-script.md` | Nuevo (5 bloques, aplicados) |
| `_planificacion/04-bitacora/bitacora-epica-11/propuestas-it02-script-favicon.md` | Nuevo (5 bloques, aplicados) |
| `_planificacion/04-bitacora/bitacora-epica-11/propuestas-cierre-it02.md` | Nuevo (9 bloques, sin aplicar) |
| `_planificacion/04-bitacora/estado-actual.md` | Modificado (línea de la It. 02) |
| `scripts/optimizar-imagenes.mjs` | Modificado (modos `isotipo`, `iconos-navegador` y `favicon`; `CAJA_ISOTIPO` y `CAJA_FAVICON`) |
| `src/components/marca/Ramita.astro` | Nuevo (geometría del desarrollador; CRLF y `dark:fill-secondary-container/80`) |
| `src/components/marca/IlustracionTallos.astro` | Nuevo (geometría del desarrollador; CRLF y comentario de D-06-I02) |
| `src/components/secciones/EncabezadoSeccion.astro` | Nuevo |
| `src/components/SiteHeader.astro` | Modificado (4 íconos e isotipo) |
| `src/components/SiteFooter.astro` | Modificado (íconos) |
| `src/components/secciones/FranjaBeneficios.astro` | Modificado (íconos) |
| `src/js/modules/carousel.js` | Modificado (estrella de las reseñas) |
| `src/pages/404.astro`, `contacto.astro`, `galeria.astro`, `index.astro`, `servicios.astro`, `suscripcion-floral.astro` | Modificados (íconos) |
| `public/logos/la-jardinera-isotipo.webp` y `la-jardinera-isotipo-blanco.webp` | Nuevos |
| `public/favicon.ico`, `public/logos/icono-192.png` y `public/logos/apple-touch-icon.png` | Reemplazados (mismos nombres y rutas) |

Fuera del repositorio publicado: `referencia/e11-it02-originales/` (respaldo del «antes» de los 3 íconos del navegador),
`referencia/lucide-static-1.88.0/` (insumo del desarrollador) y las capturas de `.playwright-mcp/it02-antes/` y `it02-despues/`.
`BaseLayout.astro` sin cambios.

### 6.2 DT-43: bytes de cada archivo, por separado [medido]

| Archivo | Antes (B) | Después (B) | Diferencia |
|:--|--:|--:|:--|
| `logos/icono-192.png` | 38.723 | 28.893 | **−9.830 B (−25,4 %)**: es el ahorro que pedía DT-43 |
| `logos/apple-touch-icon.png` | 26.759 | 20.290 | −6.469 B (−24,2 %) |
| `favicon.ico` | 2.678 | 2.823 | **+145 B (+5,4 %), no es ahorro**: el recorte cerrado (D-07-I02) cambia peso por legibilidad a 16 px |

### 6.3 Propuestas para archivos protegidos

`propuestas-cierre-it02.md`: 6 bloques para `DESIGN.md` (§2.8, §5.8, §11.1, §13 ×2 y §15) y 3 para `_planificacion/README.md`
(§12: DT-35 sigue abierta y DT-43 resuelta; fila del historial). Cada línea `-` y de contexto se verificó con un script contra el
repositorio (9 de 9 bloques) y se aplicaron sobre una copia. Las líneas `-` no cambiaron en la Épica 11; el §15 de `DESIGN.md` no
tiene todavía entrada de la It. 01.

## 7. Entrega a la Iteración 03

### 7.1 Para las iteraciones siguientes

* **`EncabezadoSeccion.astro` no lo usa ninguna página todavía.** Se adopta en las It. 04 y 05; hasta entonces el rombo `✦` sigue
  en las páginas (9 de marcado en 6 archivos y 2 comentarios de `input.css`).
* **Logotipo completo sin uso:** `la-jardinera-original-88.webp` (8.002 B), `-132.webp` (14.722 B), `la-jardinera-blanco-88.webp`
  (6.722 B) y `-132.webp` (12.090 B), **41.536 B en total, sin borrar**; 0 referencias en `src/`. Lo decide el desarrollador. Los
  PNG originales siguen siendo la fuente de `scripts/optimizar-imagenes.mjs`.
* **Cajas de recorte para la Épica 12 (It. 03, Tarea 2):** isotipo, `icono-192.png` y `apple-touch-icon.png` con
  `{ left: 106, top: 0, width: 3275, height: 2379 }`; `favicon.ico` con `{ left: 681, top: 0, width: 2379, height: 2379 }`
  (`CAJA_ISOTIPO` y `CAJA_FAVICON` del script). Con D-01-I02 aprobada, la D-09 de la Épica 12 queda determinada: isotipo.
* **D-06-I02:** la base de `IlustracionTallos` se corta 0,8 unidades a propósito; el contenedor donde se use (banner del Inicio y
  `FranjaBeneficios`) debe llevar `overflow-hidden`.
* Fuera de alcance, sin corregir (§5): comentarios cruzados del sol y la luna en `SiteHeader.astro` y SVG decorativos sin
  `aria-hidden` (los 34 «Ampliar» de la Galería, cuyo contenedor sí lo lleva, y varios de `index.astro`).

### 7.2 Reservas y pendientes que siguen abiertos

1. **DT-35 sigue abierta:** CLS 0 en las corridas de PageSpeed de esta iteración, pero falta la prueba con red limitada (lección 8
   de la Épica 10) y la certificación de la It. 07. No se cierra.
2. **Safari y dispositivo Apple sin probar** (el desarrollador no dispone de ellos), incluido `apple-touch-icon.png`.
3. **Las 416 mediciones de contraste del hero** (reserva 1 de la It. 01) son de la It. 03 y **no se pueden omitir**.
4. **Favicon en pestaña oscura (limitación conocida, candidato de deuda, sin resolver):** a 16 px las flores se distinguen, pero los
   tallos, de la tinta oscura del logotipo original, se ven poco. Posible salida: un segundo `<link rel="icon"
   media="(prefers-color-scheme: dark)">` con la variante blanca. Propuesto para `DESIGN.md` §5.8.
5. **`/favicon.ico` a 200:** el navegador del agente aborta esa petición (causa no identificada; la configuración no la bloquea);
   lo confirma el desarrollador en un navegador normal [informado].

## 8. Mensaje de commit sugerido

`Épica 11 - Iteración 02: cierre documental, favicon con recorte cerrado (D-07-I02), estado actual y propuestas para DESIGN.md y _planificacion/README.md.`
