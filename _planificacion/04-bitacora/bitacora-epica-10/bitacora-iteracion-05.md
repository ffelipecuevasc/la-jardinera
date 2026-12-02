# Bitácora de Ejecución - Épica 10 - Iteración 05

**Fecha de ejecución:** 02-12-2026 (corridas de PageSpeed sobre `64426e65` en la tarde, hora de Chile)
**Agente:** Claude Code
**Objetivo:** Hero de Suscripción Floral (DT-36), carga de sus fotos 2 a 4 (DT-27), código muerto (DT-29), variantes del
mapa (D-09) y del carrusel móvil del Inicio (D-08), más la Tarea 0 heredada de la It. 04.
**Estado:** ✅ Completada con reservas (contraste de la tarjeta `/60` del Inicio con el método completo de la Épica 09
pendiente de autorizar `browser_evaluate`; intervalo de 5 s confirmado por código y observado, sin cronometrar al
décimo; render en 375 y 1280 px, no en los 7 viewports; §5).

Rótulos: **[medido]** = cifra de un JSON de PageSpeed o de una medición local; **[código]** = leído de las fuentes o del
HTML compilado; **[render]** = observado en el navegador del agente sobre `http://localhost:4331`; **[inferido]** =
deducción sin medición directa; **[informado]** = dato del desarrollador.

## 1. Resumen ejecutivo

* Tarea 0: 30 corridas sobre `64426e65` (It. 04 desplegada), verificada contra `36a665a` por los *hash* de CSS y JS.
  Suscripción Floral móvil cae a 78 de mediana (88 / 76 / 78): en c2 y c3 `hero-2` a `hero-4` salen con High antes del
  LCP y el LCP sube a 6.751 y 6.151 ms. El Inicio móvil queda en 81: D-08 se activa [medido].
* Reservas de la It. 04 cerradas: 3 videos en los primeros 10 s (1.647.961 a 1.647.983 B frente a 48.766.823 B), CLS del
  Inicio móvil 0 / 0 / 0, 12 de 12 pares de la Galería revisados, visor 34 de 34 en 1280×800 y en 360×740, contraste de
  «Pausar videos» y la imagen «sin cargar» de Servicios identificada. Ninguna condición de reversión se cumple.
* Hero de Suscripción Floral: fundido de 5 s, botón de pausa con el patrón del ADR-004, movimiento reducido con foto fija,
  1 sola imagen en el árbol de accesibilidad, `alt` reales y fotos 2 a 4 con `hidden` hasta `load` [código + render].
* DT-29: `initPlansAccordion()` y `.accordion-grid` retirados; el CSS baja de 48.987 a 48.777 B [medido].
* Variantes: `mapa` 142.400 → 21.078 B (400) / 55.326 B (800); fotos verticales del Inicio, por ejemplo
  `hero-01-mobile` 190.564 → 48.192 B (540) [medido].

## 2. Línea base (Tarea 0)

### 2.1 Estado y verificación de la URL [medido]

* `HEAD` = `b9764a9` (planificación de la It. 05); frente a `36a665a` solo cambia `iteracion-05.md`.
* `pnpm run build:cf`: 6 páginas, 189 archivos. Script del tema: 1 por página, 718 B, SHA-256 `5b490c26…` en las 6.
* `git log` no vincula una vista previa con un commit. Se compararon los recursos: `64426e65` sirve
  `BaseLayout.925bNzvf.css` y `BaseLayout.astro_astro_type_script_index_0_lang.BMeuv_Wy.js`, los mismos *hash* que el
  build local de ese código (`it05-vista-previa-inicio-movil-c1`). La URL corresponde a `36a665a`.

### 2.2 PageSpeed, 30 corridas (`it05-vista-previa-*`, código 0 en las 10) [medido]

Comando, uno por vez: `node scripts/psi.mjs https://64426e65.la-jardinera.pages.dev<ruta> <movil|escritorio>
_planificacion/04-bitacora/bitacora-epica-10/pagespeed/it05-vista-previa-<pagina>-<movil|escritorio> 3 15`.

| Página | Móvil Perf c1/c2/c3 → med | LCP móvil (ms) | Escritorio Perf | LCP escritorio (ms) | CLS móvil |
|:--|:--|:--|:--|:--|:--|
| Inicio | 81 / 83 / 81 → **81** | 4.354 / 4.353 / 4.352 | 99 / 100 / 100 → 100 | 961 / 673 / 682 | 0 / 0 / 0 |
| Servicios | 94 / 96 / 89 → 94 | 3.055 / 2.702 / 3.321 | 100 / 100 / 100 | 601 / 602 / 602 | 0 / 0 / 0 |
| Suscripción Floral | 88 / 76 / 78 → **78** | 3.478 / 6.751 / 6.151 | 97 / 96 / 97 → 97 | 1.321 / 1.367 / 1.281 | 0 / 0 / 0 |
| Galería | 97 / 100 / 100 → 100 | 1.538 / 902 / 902 | 100 / 100 / 100 | 450 / 437 / 432 | 0 / 0,001 / 0,001 |
| Contacto | 97 / 100 / 97 → 97 | 1.580 / 901 / 1.566 | 100 / 100 / 100 | 241 / 440 / 440 | 0 / 0 / 0 |

* Accesibilidad: Inicio 91, Servicios 98, las demás 100. Best Practices 96 en todas (CORS del *beacon*, DT-28). SEO 69
  (`noindex` de la vista previa) [inferido].
* **Suscripción Floral (DT-27):** `hero-2` a `hero-4` con High a los 264–274 ms en móvil c2 y c3 (las corridas de LCP alto)
  y con Low a los 1.372 ms en c1; en escritorio, High en las 3 (169 a 401 ms).
* **Ahorros señalados** (`image-delivery-insight`, móvil c1): `hero-01-mobile.webp` 145.316 B (Inicio); `hero-2`
  176.633 B, `mapa.webp` 119.520 B, `hero-4` 110.919 B, `hero-1` 71.697 B (Suscripción Floral).
* Respecto de `it04-vista-previa-*`: Inicio móvil 83 → 81 y Suscripción Floral móvil 88 → 78 con el mismo código en esas
  páginas: la diferencia es la varianza de la prioridad de `hero-2` a `hero-4` (1 de 3 corridas en la It. 04, 2 de 3 ahora)
  [inferido].

### 2.3 Reservas de la It. 04

| Reserva | Resultado |
|:--|:--|
| Bytes de video (método de PageSpeed) | 6 de 6 corridas: 3 videos (sf3, sf6, sfv), 1.647.961–1.647.983 B, todos 200; pósteres 10, 571.610–571.652 B. Antes: 48.766.823 B [medido]. |
| DT-35 | CLS móvil 0 / 0 / 0 (umbral 0,074). Sin `size-adjust` [medido]. |
| 12 pares de la Galería | 12 de 12 revisados a la vista (composiciones lado a lado, en el scratchpad). Diseño idéntico; cambian el botón (+76 px) y el fotograma de los videos (póster). En 740×360, 1024×768 y 1280×800 la foto de Gift Cards se ve nítida (antes, borrosa). En 320, 360 y 412 la reducción no deja ver el detalle fino [render]. |
| Visor | 34 de 34 en 1280×800 y en 360×740: flecha derecha por los 34; las 24 imágenes con su `alt` en orden; los 10 videos se piden; `Escape` devuelve el foco a la tarjeta de apertura; consola con 0 errores y 0 advertencias [render]. |
| Contraste de «Pausar videos» | Texto 14,85:1 en claro y 12,08:1 en oscuro; anillo `ring-primary` sobre el fondo 6,06 y 8,07:1 y sobre el botón 5,61 y 6,88:1 [código: tokens + cálculo WCAG; no percentil 95 en render]. |
| Imagen sin cargar en Servicios | `#modal-main-image` (`servicios.astro` L368): parte sin `src` y `modal.js` lo asigna al abrir. Es intencional [código]. |

**Condiciones de reversión de la It. 04:** ninguna se cumple. Galería: Performance mediana 100 en móvil y en escritorio,
Best Practices 96 (igual que en la It. 04), 3 videos, 0 errores de red, CLS ≤ 0,001 [medido].

### 2.4 DT-45 (solo búsqueda)

El distintivo «Florería Fresca» (`index.astro` L351: `absolute … md:-right-6`) sobresale 24 px de su contenedor, que
termina en 748 px; su borde llega a 772 px. La captura completa del Inicio en 768×1024 mide 772 px de ancho
(`.playwright-mcp/it05-tarea0/inicio-768x1024-claro.png`) [render + código]. Por geometría afectaría de 768 a 1023 px,
antes de la cuadrícula `lg:` [inferido]. No se corrigió (D-10).

### 2.5 Hero de Suscripción Floral antes del cambio [render + código]

Fundido cada 4 s sin pausa ni movimiento reducido; el árbol de accesibilidad exponía las 4 fotos («Ramo de suscripción
floral 1» a «4»); `hero-2` a `hero-4` se pedían justo después de `hero-1`; `width`/`height` declarados 720×1280 y
1440×1621 frente a 2752×1536 reales.

## 3. Cambios realizados (por archivo)

### 3.1 Decisiones del desarrollador (02-12-2026)

| ID | Decisión |
|:--|:--|
| D-01 a D-06 | Fundido de 5 s; botón igual al del Inicio (44 px, ícono y `aria-label` alternantes, sin `aria-pressed`); pausas de hoy y prevalece la de quien visita; dimensiones reales, sin recortes, `hidden` hasta `load`; lógica en `subscription.js`; `alt` aprobados. |
| Botón | `text-dark-on-background`, con medición de contraste; si no llega a 4,5:1, `text-neutral-50`. Llegó (§4.2). |
| D-07 | Retirar `initPlansAccordion()` y `.accordion-grid`. |
| D-08 | Variantes de 828 px (01 y 03) y 540 px (las cuatro), solo en el `<source>` vertical. |
| D-09 | `mapa` 400 y 800. |
| D-10 | DT-45 solo búsqueda; corrección en la It. 06. |

### 3.2 Archivos

* `src/pages/suscripcion-floral.astro` (CRLF, sin BOM):
  * 4 fotos con `width="2752" height="1536"` y `alt` aprobados; `hero-1` con `fetchpriority="high"`; `hero-2` a `hero-4`
    con `loading="lazy"` y `hidden`.
  * Botón `#subscription-hero-toggle` con las clases del botón del Inicio, salvo `text-dark-on-background` en lugar de
    `text-neutral-50`; parte con `hidden`.
  * `mapa.webp` con `srcset` (400w, 800w, 1069w) y `sizes="(min-width: 1024px) 560px, calc(100vw - 40px)"`.
* `src/js/modules/subscription.js` (LF, sin BOM): reescrito con el patrón de `hero-carousel.js`: `INTERVALO_MS = 5000`,
  avance que espera a que la foto entrante esté cargada y decodificada, pausas por pestaña oculta y hero fuera de pantalla,
  pausa de quien visita, movimiento reducido con escucha en caliente y `aria-hidden` en las fotos no visibles. Se retira
  `initPlansAccordion()`.
* `src/css/input.css` (CRLF, con BOM): se retira el bloque «Acordeón de planes» (`.accordion-grid`, 21 líneas). Búsqueda
  previa: solo lo usaban `input.css` y `subscription.js` [código].
* `src/pages/index.astro` (CRLF, sin BOM): `srcset` y `sizes="max(100vw, 52vh)"` en los 4 `<source>` verticales (con
  `object-cover` en un hero de 92vh, la foto 9:16 se muestra a `max(100vw, 51,75vh)`).
* `scripts/optimizar-imagenes.mjs` (LF): modo `variantes-it05` (`PLAN.variantesIt05`).
* `public/images/suscripcion/mapa-{400,800}.webp` y `public/images/inicio/hero-0{1,2,3,4}-mobile-540.webp`,
  `hero-0{1,3}-mobile-828.webp` (nuevos, calidad 80, mismo recorte).

### 3.3 Bytes de las variantes [medido]

| Archivo | Original (B) | Variante (B) |
|:--|--:|--:|
| `suscripcion/mapa` (1069×1072) | 142.400 | 400: 21.078 · 800: 55.326 |
| `inicio/hero-01-mobile` (1536×2752) | 190.564 | 540: 48.192 · 828: 83.392 |
| `inicio/hero-02-mobile` (864×1536) | 84.726 | 540: 69.928 |
| `inicio/hero-03-mobile` (1536×2752) | 189.450 | 540: 70.954 · 828: 113.140 |
| `inicio/hero-04-mobile` (864×1536) | 78.314 | 540: 36.940 |

## 4. Verificación de criterios de aceptación

| Criterio | Estado | Evidencia |
|:--|:--|:--|
| Build | ✅ | `pnpm run build:cf`: 6 páginas, 197 archivos (189 + 8 variantes) [medido]. |
| Invariantes §7 | ✅ | `_site/*.html`: 0 `style="`, 0 `onclick`, 0 `<style`; 1 `<script>` sin `src` por página con SHA-256 `5b490c26…`; 0 IDs repetidos; 0 `href="#"` [medido]. CSS sin `accordion-grid`; las clases del botón ya existían (`bottom-space-2`, `right-space-2`, `bg-dark-background/45`, `ring-primary-fixed`, `text-dark-on-background`) [medido]. |
| Codificación | ✅ | `index.astro`, `suscripcion-floral.astro` e `input.css` con CRLF en todas sus líneas; `input.css` conserva BOM; `subscription.js` y `optimizar-imagenes.mjs` LF y sin BOM [medido]. |
| E1: intervalo y pausa | ✅ parcial | `INTERVALO_MS = 5000` [código]. Rotación observada 2 → 3 → 4 → 1 [render]. Pausa con clic, Enter y Espacio; `aria-label` alterna; foco visible; pausada 25 s reales (21:25:55 → 21:26:20) incluso tras desplazar el hero fuera de pantalla y volver [render]. 🕒 El intervalo no se cronometró a ± 0,2 s: las esperas de la herramienta no siguen el reloj y medirlo exige `browser_evaluate`. |
| E2: movimiento reducido | ✅ | Con `reduce` emulado: solo `hero-1`, sin botón en el árbol y 0 peticiones de `hero-2` a `hero-4` en 12 s reales. Cambio en caliente: al quitar `reduce` aparece el botón y se pide `hero-2`; al volver a `reduce`, foto 1 sin botón [render]. |
| E3: lector de pantalla | ✅ | El árbol expone 1 sola imagen del hero en todas las observaciones, con el `alt` aprobado; sin `aria-live` [render + código]. |
| E4: carga del hero | ✅ local · 🕒 PageSpeed | 4 fotos 2752×1536, solo `hero-1` con `fetchpriority="high"` [código]. En 375×812: `hero-1`, JS, `mapa-400` y después `hero-2`; `hero-3` y `hero-4` se piden en su turno [render]. La confirmación con PageSpeed, en la Tarea 0 de la It. 06. |
| E5: código muerto | ✅ | `subscription.js` sin `show-plans-btn`, `hide-plans-btn` ni `initPlansAccordion`; `input.css` sin `.accordion-grid` [código]. Planes sin cambios de marcado (el diff de `suscripcion-floral.astro` toca solo el hero y el mapa) [código]. |
| E6: reservas de la It. 04 | ✅ | §2.3. |
| E8: variantes | ✅ parcial | Más livianas que el original (§3.3). El navegador elige `-540` en 375×812 y 412×915, `-828` (01) y el original de 864 (02) en 768×1024, y las de escritorio en 1280×800 [render]. Antes y después en 375 y 1280: SSIM 0,993 y 0,9997 en el Inicio [medido]. |
| Contraste del botón de Suscripción Floral | ✅ | §4.2. |
| Contraste de la tarjeta `/60` (D-08) | 🕒 PENDIENTE | §4.3. |
| Consola | ✅ | 0 errores y 0 advertencias en toda la sesión [render]. |
| Render en 7 viewports × 2 temas | 🕒 PENDIENTE | Solo 375×812 y 1280×800 en claro (antes y después), más oscuro en el hero de Suscripción Floral. |

### 4.1 Capturas antes y después

| Página y viewport | Antes | Después | SSIM | Diferencia visible |
|:--|:--|:--|:--|:--|
| Suscripción Floral 375×812 | `it05-antes/suscripcion-375x812-claro.png` | `it05-despues/suscripcion-375x812-claro-foco.png` | 0,942 | Otra foto del fundido y el botón con foco [render]. |
| Suscripción Floral 1280×800 | `it05-antes/suscripcion-1280x800-claro.png` | `it05-despues/suscripcion-1280x800-claro.png` | 0,9986 | Solo el botón [render]. |
| Inicio 375×812 | `it05-antes/inicio-375x812-claro.png` | `it05-despues/inicio-375x812-claro.png` | 0,9935 | Ninguna a la vista (variante 540) [render]. |
| Inicio 1280×800 | `it05-antes/inicio-1280x800-claro.png` | `it05-despues/inicio-1280x800-claro.png` | 0,9997 | Ninguna [render]. |

Todas en `.playwright-mcp/`.

### 4.2 Contraste del botón de Suscripción Floral (`.playwright-mcp/it05-contraste/`) [medido]

Método: captura del viewport con el botón enfocado por teclado y el fundido pausado en cada foto. Ícono = percentil 90 del
cuadro central; fondo = percentil 95 del anillo interior (radio 13 a 20 px). Anillo de foco medido sobre los 4 ejes
(color #B4F1C1 en los píxeles).

| Viewport | Tema | Ícono/fondo (fotos 1 · 2 · 3 · 4) | Anillo/botón | Anillo/entorno |
|:--|:--|:--|:--|:--|
| 375×812 | claro | 4,93 · 5,25 · 4,93 · 5,18 | 4,25 a 4,53 | 1,00 a 1,11 |
| 375×812 | oscuro | 12,39 · 13,11 · 12,39 · 12,96 | 10,69 a 11,31 | 1,71 a 6,57 |
| 1280×800 | claro | 7,00 · 9,28 · 6,83 · 8,39 | 5,87 a 9,50 | 1,68 a 3,09 |
| 1280×800 | oscuro | 7,00 · 9,28 · 6,83 · 8,39 | 5,87 a 9,50 | 1,68 a 3,09 |

* El ícono supera 4,5:1 en las 16 combinaciones: queda `text-dark-on-background`.
* En 375 px la tarjeta ocupa casi todo el hero y el botón queda sobre su esquina, sin tapar texto. Por eso, en claro, el
  ícono se mide contra el gris del botón sobre la tarjeta clara (4,93:1). En 1280 queda sobre la foto, y foto y botón no
  cambian con el tema: las cifras coinciden.
* El anillo `ring-primary-fixed` contrasta con el botón (≥ 4,25:1) pero no con la tarjeta clara ni con fotos claras
  (1,00 a 3,09:1). Es el mismo anillo del Inicio (ADR-004); queda como hallazgo (§5).

### 4.3 Contraste de la tarjeta `/60` del Inicio (D-08)

* El método de la Épica 09 · It. 02 vuelve transparentes el texto y los íconos con CSS inyectado en el navegador. Aquí
  exige `browser_evaluate`, sin autorización en esta iteración: **🕒 PENDIENTE** la tabla completa de 4 fotos × 7
  viewports × 2 temas.
* Las variantes solo se usan en viewports verticales (320×640, 360×740, 412×915 y 768×1024). En 740×360, 1024×768 y
  1280×800 se usan las fotos de escritorio sin cambios [código + render].
* Comparación de píxeles variante frente a original reducido al mismo tamaño, con desenfoque de 12 px (aproximación del
  `backdrop-blur-xl`) [medido]: diferencia media de luminancia ≤ 0,00052 y máxima por bloque de 24 px ≤ 0,00683. Efecto
  máximo estimado sobre el contraste del texto en la tarjeta: 0,136:1.
* Márgenes más estrechos de la Épica 09 con `/60` en vertical: «La Jardinera» 3,71:1 (mín. 3) y «Descubrir más» 5,05:1
  (mín. 4,5). Una variación ≤ 0,136:1 no alcanza a cruzarlos: no se espera ninguna falla [inferido]. Por eso no se detuvo
  la iteración.

## 5. Desviaciones, hallazgos y deuda detectada fuera de alcance

* **Esperas de la herramienta:** `browser_wait_for` no sigue el reloj (las marcas de los archivos dieron 4 s reales para
  «10 s» de espera en una ocasión). Los tiempos de esta bitácora salen de las marcas de los archivos de *snapshot*.
* **Primera navegación a `localhost:4331`:** `ERR_CONNECTION_REFUSED` hasta que el servidor terminó de arrancar; se
  repitió la navegación.
* **`pnpm preview stop`** termina con código 1 en la tarea de fondo del servidor (es el cierre del proceso).
* **Hallazgo — anillo de foco:** `ring-primary-fixed` (#B4F1C1) tiene 1,00 a 3,09:1 contra la tarjeta clara o fotos
  claras, en Suscripción Floral y por construcción también en el Inicio. Contrasta con el botón (≥ 4,25:1). Propuesta de
  deuda (DT-49).
* **Hallazgo — posición del botón en móvil:** en 375 px queda sobre la esquina de la tarjeta de vidrio (sin tapar texto).
  Es lo decidido en D-02; se registra para revisión visual del desarrollador.
* **Hallazgo — `rounded-full`:** en este proyecto vale 0,75rem (`tailwind.config.js`), así que los botones «redondos» son
  cuadrados redondeados. Igual que en el Inicio; sin cambio.
* **DT-45:** §2.4.
* **Deuda nueva propuesta:** DT-47 (`.accordion-grid` retirado: se registra como resuelta en el acto, para trazabilidad),
  DT-48 (`label-content-name-mismatch` de «Descubrir más», a la It. 06) y DT-49 (anillo de foco).

## 6. Archivos modificados y propuestas para archivos protegidos

Ningún archivo protegido se modificó.

### Propuesta de edición — `_planificacion/README.md`
**Sección:** §12 (registro de deuda técnica)
**Motivo:** cerrar DT-27, DT-29 y DT-36, registrar DT-45 y DT-46 (propuestas de la It. 04) y la deuda nueva.
```diff
- | DT-29 | Código muerto en `src/js/modules/subscription.js` (L85 y L86): maneja `#show-plans-btn` y `#hide-plans-btn`, que no existen en ninguna versión del sitio; su guarda evita errores. Hallazgo de la Épica 08 · Iteración 08 (19-10-2026). Retirarlo sin cambiar el comportamiento visible. | Baja | Épica 10 — Rendimiento y calidad Lighthouse (por planificar) |
+ | DT-29 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 05). `initPlansAccordion()` completo retirado de `subscription.js` (todo dependía de botones inexistentes) y `.accordion-grid` retirado de `input.css`, sin uso en ningún archivo. | Baja | Resuelta |
- | DT-36 | Hero de Suscripción Floral (`initHeroCrossFade()` en `subscription.js`, `#banner-carousel`): fundido automático de 4 fotos cada 4 s, anterior a la Épica 09, sin botón de pausa (WCAG 2.2.2, nivel A) y sin respetar `prefers-reduced-motion` (`DESIGN.md`, principio 4 y §12.4); un lector de pantalla lee las 4 fotos. Detectado el 25-10-2026 (cierre de la Épica 09). Corrección decidida por el desarrollador: intervalo de 5 s, botón de pausa/reproducir de 44×44 px según el patrón del Inicio (ADR-004), foto fija con movimiento reducido, solo la foto visible expuesta a lectores de pantalla y lo que falte al medir. | Media | Épica 10 — Rendimiento y calidad Lighthouse (por planificar) |
+ | DT-36 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 05). Fundido cada 5 s, botón `#subscription-hero-toggle` de 44 px con el patrón del ADR-004, movimiento reducido con foto fija y sin descargar las fotos 2 a 4, una sola imagen expuesta y `alt` reales. Verificado en render en 375 y 1280 px. | Media | Resuelta |
+ | DT-45 | El Inicio en 768×1024 mide 772 px de ancho: el distintivo «Florería Fresca» (`index.astro` L351, `md:-right-6`) sobresale 24 px de un contenedor que termina en 748 px. | Baja | Épica 10 · It. 06 |
+ | DT-46 | `nmg4.mp4` de la Galería (video de la clienta) muestra la marca de agua «CapCut» arriba a la derecha desde el original. | Baja | Por decidir con la clienta |
+ | DT-47 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 05). Regla `.accordion-grid` sin uso en `input.css` (acordeón inexistente). | Baja | Resuelta |
+ | DT-48 | Inicio: «Descubrir más» con `aria-label="Desplazarse a servicios"` falla `label-content-name-mismatch` (`it04-` e `it05-vista-previa-inicio-movil-c1`). | Media | Épica 10 · It. 06 |
+ | DT-49 | Anillo de foco `ring-primary-fixed` (#B4F1C1) de los botones de pausa del Inicio y de Suscripción Floral: ≥ 4,25:1 contra el botón, pero 1,00 a 3,09:1 contra la tarjeta clara o fotos claras (bitácora de la Épica 10 · It. 05, §4.2). | Baja | Por decidir |
```
DT-27 se actualiza al cerrar la épica, con la medición de la It. 06 (la línea completa se entregará entonces).

### Propuesta de edición — `definicion-epica.md`
**Sección:** §5, fila 05
**Motivo:** el alcance cambió con las mediciones de las It. 01 a 04 (D-08 y D-09).
```diff
- | 05 | Suscripción Floral: hero, LCP y código muerto | DT-36, DT-27 y DT-29 resueltas o con desviación registrada. | Sí |
+ | 05 | Suscripción Floral: hero, LCP y código muerto; variantes del mapa y del carrusel móvil del Inicio | DT-36, DT-27 y DT-29 resueltas o con desviación registrada; reservas de la It. 04 cerradas; Inicio móvil ≥ 85 o brecha registrada. | Sí |
```

### Propuesta de edición — `iteracion-06.md`
**Sección:** §1, objetivo 1
**Motivo:** DT-48 y DT-45 entran a la It. 06.
```diff
-   enlaces solo de ícono de «Imágenes de nuestros ramos» (Inicio).
+   enlaces solo de ícono de «Imágenes de nuestros ramos» (Inicio), y alinear el nombre accesible de «Descubrir más»
+   (`aria-label="Desplazarse a servicios"`) con su texto visible (`label-content-name-mismatch`, DT-48).
+   Además, DT-45: corregir el desborde de «Florería Fresca» (`index.astro` L351) y verificarlo en 768 y 900 px.
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §12.4 Movimiento reducido
**Motivo:** documentar el hero de Suscripción Floral.
```diff
  Todo efecto continuo o de desplazamiento declara su alternativa en `@media (prefers-reduced-motion: reduce)`.
+ El hero de Suscripción Floral cambia de foto con un fundido cada 5 s, con el botón de pausa del Inicio (ADR-004). Con
+ movimiento reducido muestra solo la primera foto, sin botón y sin descargar las demás.
```

## 7. Entrega a la Iteración 06

**Pendientes (Tarea 0 de la It. 06):**
1. PageSpeed sobre el despliegue de esta iteración (5 páginas × 2 estrategias × 3 corridas, prefijo
   `it06-vista-previa-…`) y condiciones de reversión de `iteracion-05.md` §4, Escenario 7, frente a
   `it05-vista-previa-*`:
   * Suscripción Floral: 0 de 6 corridas con `hero-2` a `hero-4` en High antes de `load`.
   * Suscripción Floral: Performance mediana ≥ 85 en móvil y ≥ 95 en escritorio, y ninguna corrida móvil bajo 85.
   * Inicio móvil: mediana ≥ 81 (no bajar) y, como meta, ≥ 85.
2. Contraste de la tarjeta `/60` del Inicio con el método de la Épica 09 (4 fotos × 7 viewports × 2 temas), si el
   desarrollador autoriza `browser_evaluate` (§4.3).
3. Intervalo de 5 s cronometrado (± 0,2 s), con la misma autorización.
4. Render de Suscripción Floral y del Inicio en 320×640, 360×740, 412×915, 768×1024, 740×360 y 1024×768, ambos temas.
5. DT-45: corregir el distintivo y verificar el ancho de la página en 768 y en **900 px**.

**Decisiones abiertas:** DT-46, DT-49, la posición del botón de Suscripción Floral en móvil (§5) y las propuestas de §6
más las pendientes de las It. 02 a 04.

**Cifras base (`64426e65`, medianas Perf / LCP):**
* Inicio: móvil 81 / 4.353 ms; escritorio 100 / 682 ms.
* Servicios: móvil 94 / 3.055 ms; escritorio 100 / 602 ms.
* Suscripción Floral: móvil 78 / 6.151 ms; escritorio 97 / 1.321 ms.
* Galería: móvil 100 / 902 ms; escritorio 100 / 437 ms.
* Contacto: móvil 97 / 1.566 ms; escritorio 100 / 440 ms.
* CSS 48.777 B; script del tema `5b490c26…`; build de 197 archivos.

## 8. Mensaje de commit sugerido

`Épica 10 - Iteración 05: hero de Suscripción Floral con pausa, carga diferida, código muerto y variantes de imágenes.`
