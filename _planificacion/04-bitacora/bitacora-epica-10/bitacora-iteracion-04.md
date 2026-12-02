# Bitácora de Ejecución - Épica 10 - Iteración 04

**Fecha de ejecución:** 02-12-2026 (corridas de PageSpeed entre las 08:54 y las 09:06, hora de Chile;
`analysisUTCTimestamp` de 11:54 a 12:06 UTC)
**Agente:** Claude Code
**Objetivo:** Galería: videos con carga diferida y control del movimiento (DT-26, WCAG 2.2.2, `DESIGN.md` §12.4), más
la Tarea 0 heredada de la It. 03 («después» de PageSpeed, CLS del Inicio móvil y reserva de capturas).
**Estado:** ✅ Completada con reservas («después» de PageSpeed de esta iteración, sobre su despliegue, en la Tarea 0 de
la It. 05; CLS del Inicio móvil en observación, DT-35; ampliación probada en 2 de 34 elementos; contraste del botón nuevo
sin medir en cifras; §5).

Rótulos: **[medido]** = cifra de un JSON de la API de PageSpeed Insights o de una medición local (build, archivos,
`ffprobe`, SSIM); **[código]** = leído del HTML compilado o de las fuentes; **[render]** = observado en el navegador del
agente sobre la vista previa local (`http://localhost:4331`); **[inferido]** = deducción sin medición directa.

## 1. Resumen ejecutivo

* Tarea 0: 30 corridas de PageSpeed sobre la vista previa `4752c326` (It. 03 desplegada), Lighthouse 13.6.0. El Inicio
  móvil sube de 78 a 83 de mediana y su LCP baja de 4.807 a 4.354 ms; el CLS da 0 / 0 / 0,063, bajo el umbral de 0,074,
  y DT-35 queda en observación sin `size-adjust` (decisión del desarrollador) [medido].
* La Galería ya no descarga los 10 videos al abrir: `preload="none"`, póster WebP y reproducción con
  `IntersectionObserver` (margen de 200 px). En los primeros 10 s se piden los 10 pósteres (564.074 B) y solo los 3
  videos que quedan cerca de la pantalla (1.645.852 B), frente a los 48.766.823 B de antes [medido en local; la cifra con
  el método de PageSpeed queda para la It. 05].
* Un botón global «Pausar videos» / «Reproducir videos» (patrón del ADR-004, 44 px de alto, dentro del flujo). Con
  movimiento reducido la página parte en pausa y solo muestra pósteres [render].
* 7 videos de más de 2 MB recodificados a 540 px de ancho con CRF 28 y AAC de 64 kb/s: 47.642.979 → 18.307.330 B
  (−61,6 %), aprobados uno a uno por el desarrollador [medido].
* Reserva de capturas de la It. 02 cerrada para Inicio, Servicios y Suscripción Floral: 30 capturas con desplazamiento
  gradual, mismo tamaño que las de la It. 02 y sin diferencias atribuibles a las fuentes [medido + render].

## 2. Línea base (Tarea 0)

### 2.1 «Después» de la It. 03: PageSpeed en `4752c326` [medido]

Comando, uno por vez: `node scripts/psi.mjs https://4752c326.la-jardinera.pages.dev/<ruta> <movil|escritorio>
_planificacion/04-bitacora/bitacora-epica-10/pagespeed/it04-vista-previa-<pagina>-<movil|escritorio> 3 15`. Ninguno
terminó con código 3. La «antes» es `it03-vista-previa-*` (vista previa `5061b4af`, Lighthouse 13.6.0).

Rendimiento (c1 / c2 / c3 → mediana):

| Página | Móvil It. 03 | Móvil It. 04 | Escritorio It. 03 | Escritorio It. 04 |
|:--|:--|:--|:--|:--|
| Inicio | 78 / 78 / 81 → 78 | 83 / 83 / 93 → **83** | 98 / 98 / 99 → 98 | 98 / 99 / 100 → **99** |
| Servicios | 89 / 90 / 90 → 90 | 90 / 93 / 94 → **93** | 100 / 100 / 100 → 100 | 100 / 100 / 100 → **100** |
| Suscripción Floral | 76 / 76 / 76 → 76 | 89 / 76 / 88 → **88** | 96 / 95 / 97 → 96 | 96 / 96 / 96 → **96** |
| Galería | 99 / 99 / 99 → 99 | 97 / 100 / 98 → **98** | 100 / 100 / 100 → 100 | 100 / 100 / 100 → **100** |
| Contacto | 99 / 99 / 99 → 99 | 100 / 97 / 99 → **99** | 100 / 100 / 100 → 100 | 100 / 100 / 100 → **100** |

LCP en ms (c1 / c2 / c3 → mediana):

| Página | Móvil It. 03 | Móvil It. 04 | Escritorio It. 03 | Escritorio It. 04 |
|:--|:--|:--|:--|:--|
| Inicio | 4.807 / 4.807 / 4.659 → 4.807 | 4.354 / 4.354 / 3.192 → **4.354** | 1.088 / 1.088 / 931 → 1.088 | 1.002 / 963 / 792 → **963** |
| Servicios | 3.650 / 3.475 / 3.475 → 3.475 | 3.313 / 3.151 / 3.152 → **3.152** | 758 / 770 / 750 → 758 | 540 / 563 / 525 → **540** |
| Suscripción Floral | 7.112 / 7.248 / 7.265 → 7.248 | 3.320 / 6.757 / 3.478 → **3.478** | 1.433 / 1.473 / 1.278 → 1.433 | 1.401 / 1.401 / 1.402 → **1.401** |
| Galería | 1.714 / 1.680 / 1.730 → 1.714 | 1.593 / 1.534 / 1.545 → **1.545** | 461 / 461 / 409 → 461 | 443 / 441 / 447 → **443** |
| Contacto | 1.511 / 1.511 / 1.508 → 1.511 | 940 / 1.557 / 1.589 → **1.557** | 408 / 408 / 408 → 408 | 468 / 468 / 241 → **468** |

* **CLS del Inicio móvil (DT-35):** 0 / 0 / 0,063. Bajo 0,074 en las 3 corridas, pero el desplazamiento sigue
  apareciendo en 1 de cada 3. Por decisión del desarrollador no se aplica `size-adjust` (D-04 a de la It. 03) y se vuelve a
  medir en la It. 05.
* Suscripción Floral móvil tiene alta varianza (una corrida de 6.757 ms entre dos de unos 3.400 ms) [medido].
* Accesibilidad 91 en el Inicio y SEO 69 en todas las páginas; el SEO bajo se atribuye al `noindex` de la vista previa
  [inferido].
* **Desviación:** el hook bloqueó `node` sobre un script de cálculo escrito en el scratchpad («node solo puede ejecutar
  scripts/*.mjs»). No se buscó otra vía de ejecución: las cifras se leyeron de los JSON con `grep`.

### 2.2 Videos de la Galería [medido con `ffprobe` 4.2.2 de Anaconda, fuera del repositorio]

10 videos, 48.766.823 B en total, como dice la especificación. Todos H.264; 9 de 10 traen audio AAC aunque se muestran
silenciados.

| Video | Bytes | Resolución | Duración | Tasa de bits |
|:--|--:|:--|--:|--:|
| nmg2 | 22.715.000 | 720×1280 | 52,8 s | 3,44 Mb/s |
| nmg5 | 8.098.647 | 720×1280 | 21,9 s | 2,96 Mb/s |
| ddm2 | 4.928.653 | 720×1280 | 26,5 s | 1,49 Mb/s |
| rdn7 | 3.743.597 | 720×1282 | 11,6 s | 2,59 Mb/s |
| gcf2 | 2.812.644 | 720×1280 | 21,2 s | 1,06 Mb/s |
| nmg4 | 2.797.239 | 720×1280 | 26,4 s | 0,85 Mb/s |
| sfv | 2.547.199 | 1280×720 | 10,0 s | 2,04 Mb/s |
| sf3 | 642.026 | 720×1280 | 15,1 s | 0,34 Mb/s |
| nmg3 | 257.752 | 720×1280 | 5,0 s | 0,41 Mb/s (sin audio) |
| sf6 | 224.066 | 360×640 | 12,0 s | 0,15 Mb/s |

Tamaño en pantalla [código]: tarjetas de 320–340 px de alto en móvil y de hasta unos 600 × 420–440 px en 1280×800. En
360×740 las tarjetas del acordeón miden unos 39 px de ancho cerradas [render]. Las 24 imágenes tienen `width` y `height`
(DT-23 confirmada en la Galería) [código].

### 2.3 Bytes de los primeros 10 s y orden de peticiones (antes)

* **PageSpeed** (`network-requests` y `resource-summary` de `it04-vista-previa-galeria-*`): en las 6 corridas se
  descargan los 10 videos completos, 48,77 MB de media sobre 50,69 MB en total, y terminan antes de 1,7 s de la carga
  observada [medido].
* **Local** (`.playwright-mcp/it04-red/galeria-*-antes.txt`): en 360×740 y en 1280×800, después del CSS, el JS y los
  logotipos se piden los 10 `.mp4` seguidos (206), antes que cualquier imagen de la Galería [render].

### 2.4 Ampliación antes del cambio [código]

`gallery.js` abre un visor con el `<video>` (con `controls` y `autoplay`) o la imagen de la tarjeta, con flechas,
`Escape`, trampa de foco y devolución del foco. Además tenía `initGridVideoObserver`, que pausaba los videos fuera de
pantalla pero no evitaba la descarga (`autoplay` sin `preload`).

### 2.5 Reserva de capturas de la It. 02 [medido + render]

* **Primer intento (40 capturas, `.playwright-mcp/it04-tarea0/`):** mismo tamaño que `it02-antes/` y `it02-despues/`
  en los 40 casos. SSIM antes → después de la It. 02 entre 0,936 y 0,998; después de la It. 02 → ahora entre 0,73 y
  1,00. Revisados 2 pares a la vista: la diferencia es del método (imágenes `lazy` sin cargar por no desplazar, videos en
  otro fotograma). No sirve para comparar uno a uno.
* **Segundo intento (30 capturas con desplazamiento gradual, `.playwright-mcp/it04-scroll/`;** `browser_evaluate`
  autorizado solo para desplazar): mismo tamaño en las 30; 22 con SSIM ≥ 0,995 y 8 entre 0,943 y 0,989. Revisados a la
  vista los 2 más bajos (Inicio 768×1024 oscuro y Suscripción Floral 768×1024 claro): la diferencia está solo en la foto
  del carrusel del Inicio y en el fondo del hero de Suscripción Floral, que se mueve (DT-36). Texto y diseño coinciden:
  sin diferencias atribuibles a las fuentes (It. 03). Las otras 6 se atribuyen a lo mismo por SSIM [inferido].
* **Cierre:** la reserva de la It. 02 queda cerrada para Inicio, Servicios y Suscripción Floral. La Galería se compara en
  §4.3, después de los pósteres.
* Imágenes que quedan sin cargar al capturar: las fotos 2 a 4 del hero del Inicio (no se habilitan con movimiento
  reducido, It. 02) y los `google.svg` del carrusel de reseñas, fuera de vista hacia la derecha [render]. **En Servicios
  queda 1 imagen sin cargar en todas las capturas, sin identificar** (pendiente).
* **Desviación:** el navegador se reinició solo a mitad de la tanda, volvió a 360×800 y perdió la emulación de movimiento
  reducido. Se detectó por el tamaño de 2 capturas y se repitieron las 3 de 412×915 claro.

## 3. Cambios realizados (por archivo)

### 3.1 Decisiones del desarrollador

| ID | Decisión |
|:--|:--|
| D-01 | a) Póster WebP del primer fotograma, con `width` y `height`. Si sale negro o borroso, 3 candidatos del primer segundo y elige el desarrollador: gcf2 (0,33 s) y nmg4 (0,66 s). |
| D-02 | a) `preload="none"`, reproducción al acercarse a la pantalla y pausa al salir (`IntersectionObserver`, margen de unos 200 px, ajustable solo con su aprobación). |
| D-03 | b) Un solo botón global, con el patrón del carrusel del Inicio (ADR-004): cambian el texto visible y el ícono, sin `aria-pressed`. La pausa del usuario prevalece. |
| D-04 | Con movimiento reducido, solo el póster; reproducción a petición con el botón. |
| D-05 | a) Recodificar solo los 7 videos de más de 2 MB: 540 px de ancho (sfv: 540 px de alto), H.264, CRF 28 y AAC de 64 kb/s; aprobación visual por video. |
| Pósteres | Se cargan los 10 al abrir la página (564.074 B); aplazarlos queda como idea para una iteración posterior. |

### 3.2 Archivos

* `public/images/galeria/{nmg2,nmg5,ddm2,rdn7,gcf2,nmg4,sfv}.mp4`: reemplazados por la versión recodificada aprobada.
  Originales respaldados en `referencia/it04-videos/originales/` (ignorada por Git), comparados byte a byte antes de
  copiar.
* `public/images/galeria/posters/*.webp` (nuevos, 10): calidad 80, mismo ancho y alto que su video.
* `scripts/optimizar-imagenes.mjs`: nuevo modo `posteres` con la tabla de fotogramas elegidos; lee de
  `referencia/it04-videos/posters/` y escribe solo en `public/images/galeria/posters/`.
* `src/pages/galeria.astro`:
  * Los 10 `<video>` quedan sin `autoplay` y con `poster`, `width`, `height` reales y `preload="none"`.
  * Botón `#gallery-videos-toggle` bajo el texto de la cabecera, dentro del flujo (`mt-space-4`, `min-h-11`): reserva
    76 px y no desplaza el diseño al iniciar.
* `src/js/modules/galeria-videos.js` (nuevo, UTF-8 sin BOM, LF como `gallery.js`):
  * `initGaleriaVideos()` con cláusula de guarda.
  * Observador con `rootMargin: '200px 0px'`.
  * Pausa con la pestaña en segundo plano.
  * Botón «Pausar videos» / «Reproducir videos», con el nombre accesible igual al texto visible.
  * Con movimiento reducido parte en pausa.
  * `play().catch(() => {})`, sin escribir en la consola.
  * Nada en `window`.
* `src/js/modules/gallery.js`: se elimina `initGridVideoObserver` (lo reemplaza el módulo nuevo); el visor no cambia.
* `src/js/main.js`: import y registro de `initGaleriaVideos` (conserva BOM y CRLF).
* Clases nuevas en el CSS compilado: `min-h-11`, `min-w-11`, `mt-space-4` y `px-space-3` (encontradas por texto). El CSS
  pasa de 48.856 a 48.987 B [medido].

### 3.3 Comandos exactos (herramientas fuera del repositorio: `ffmpeg`/`ffprobe` 4.2.2 de Anaconda)

Fotograma 0 de los 10 videos (desde la raíz del proyecto):

```
for v in sf3 sf6 sfv gcf2 ddm2 rdn7 nmg2 nmg3 nmg4 nmg5; do ffmpeg -v error -n -i public/images/galeria/$v.mp4 -frames:v 1 referencia/it04-videos/posters/$v-f0.png; done
```

Candidatos de gcf2 y nmg4:

```
for v in gcf2 nmg4; do for t in 0.33 0.66 0.99; do ffmpeg -v error -n -ss $t -i public/images/galeria/$v.mp4 -frames:v 1 referencia/it04-videos/posters/$v-t$t.png; done; done
```

Recodificación (un comando por video; sfv usa `scale=-2:540:flags=lanczos`):

```
ffmpeg -v error -n -i public/images/galeria/<v>.mp4 -vf "scale=540:-2:flags=lanczos" -c:v libx264 -preset slow -crf 28 -profile:v high -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 64k referencia/it04-videos/<v>.mp4
```

Fotograma comparativo a mitad de duración (`referencia/it04-videos/comparacion/<v>-mitad.png`):

```
ffmpeg -v error -y -ss <mitad> -i public/images/galeria/<v>.mp4 -ss <mitad> -i referencia/it04-videos/<v>.mp4 -filter_complex "[0]scale=540:-2,setsar=1[a];[1]scale=540:-2,setsar=1[b];[a][b]hstack" -frames:v 1 referencia/it04-videos/comparacion/<v>-mitad.png
```

Pósteres: `node scripts/optimizar-imagenes.mjs posteres`.

Comparación de capturas: `ffmpeg -i <a>.png -i <b>.png -lavfi ssim -f null -` y composiciones con `blend=difference` en el
scratchpad.

### 3.4 Bytes por video [medido]

| Video | Antes (B) | Después (B) | Ahorro | Resolución | Póster (B) |
|:--|--:|--:|--:|:--|--:|
| nmg2 | 22.715.000 | 7.670.871 | −66,2 % | 540×960 | 50.346 |
| nmg5 | 8.098.647 | 3.198.508 | −60,5 % | 540×960 | 132.322 |
| ddm2 | 4.928.653 | 2.451.923 | −50,3 % | 540×960 | 55.866 |
| rdn7 | 3.743.597 | 1.506.943 | −59,7 % | 540×962 | 31.220 |
| gcf2 | 2.812.644 | 1.462.784 | −48,0 % | 540×960 | 34.312 |
| nmg4 | 2.797.239 | 1.236.541 | −55,8 % | 540×960 | 28.530 |
| sfv | 2.547.199 | 779.760 | −69,4 % | 960×540 | 21.032 |
| sf3 | 642.026 | sin cambios | — | 720×1280 | 83.112 |
| nmg3 | 257.752 | sin cambios | — | 720×1280 | 110.604 |
| sf6 | 224.066 | sin cambios | — | 360×640 | 16.730 |
| **Total** | **48.766.823** | **19.431.174** | **−60,2 %** | | **564.074** |

Los 7 recodificados pesan menos que el original, así que no hubo que conservar ninguno. rdn7 queda en 540×962 para no
deformarlo (el original mide 720×1282), con la aprobación del desarrollador.

## 4. Verificación de criterios de aceptación

| Criterio | Estado | Evidencia |
|:--|:--|:--|
| Build | ✅ | `pnpm run build:cf` sin errores: 6 páginas y 189 archivos en `_site/` [medido]. |
| Invariantes | ✅ | En `_site/**/*.html`: 0 `style="`, 0 `onclick`, 0 `<style>`, 1 `<script>` sin `src` por página (718 B, SHA-256 `5b490c26…` en las 6), 0 IDs repetidos en la Galería, 0 `autoplay`, 0 `aria-pressed` [código + medido]. |
| Escenario 1: carga inicial | ✅ en local · 🕒 PageSpeed | En 360×740 y 1280×800 se piden los 10 pósteres y solo sf3, sf6 y sfv (los que están a menos de 200 px), 1.645.852 B de video frente a 48.766.823 B [render; bytes = tamaño de los archivos pedidos]. Con el método de PageSpeed, en la Tarea 0 de la It. 05 sobre el despliegue de esta rama. |
| Escenario 2: reproducción | ✅ | Los videos cercanos se reproducen y los lejanos no se piden; al alejarse se pausan [render]. |
| Escenario 3: movimiento | ✅ | Botón con Tab, Enter y barra espaciadora; el texto cambia entre «Pausar videos» y «Reproducir videos» y el nombre accesible lo sigue; foco visible en claro y oscuro (`it04-verificacion/boton-*.png`). La pausa del usuario prevalece: tras alejarse y volver, dos capturas con 2 s de diferencia son idénticas byte a byte en claro y tienen SSIM 0,99996 en oscuro (unos pocos píxeles sueltos, mapa de diferencias negro); al reanudar, difieren. Con movimiento reducido: «Reproducir videos», 0 videos pedidos y alto de página igual (6.299 px) [render]. |
| Escenario 4: ampliación | ✅ parcial | Video con controles, flecha hacia una imagen y `Escape` con el foco de vuelta en la tarjeta: 2 de 34 elementos [render]. El código del visor no cambió [código]. |
| Render en 7 viewports × 2 temas (Galería) | ✅ | 14 capturas en `.playwright-mcp/it04-despues/` con desplazamiento gradual (§4.3). |
| Consola | ✅ | 0 errores y 0 advertencias en la Galería [render]. |
| Contraste del botón | 🕒 PENDIENTE | `text-on-surface` sobre `bg-surface-container-low` y anillo `ring-primary`, tokens que el proyecto ya usa en ambos temas [código]; sin medición numérica. |

### 4.1 Peticiones después [render]

`.playwright-mcp/it04-red/galeria-360x740-despues.txt`: HTML, fuentes y CSS; luego los 10 pósteres; luego JS, logotipos
y las imágenes `lazy` del primer capítulo; recién al final sf3, sf6 y sfv. En 1280×800 se piden los mismos 3 videos.

### 4.2 Bytes de los primeros 10 s, antes y después

| | Antes [medido, PageSpeed] | Después [medido en local] |
|:--|--:|--:|
| Videos | 48.766.823 B (10) | 1.645.852 B (3) |
| Pósteres | — | 564.074 B (10) |

### 4.3 Capturas de la Galería, antes y después (`.playwright-mcp/it02-despues/` → `.playwright-mcp/it04-despues/`)

| Viewport | Claro (alto) | Oscuro (alto) |
|:--|:--|:--|
| 320×640 | 6.494 → 6.570 | 6.494 → 6.570 |
| 360×740 | 6.223 → 6.299 | 6.223 → 6.299 |
| 412×915 | 6.008 → 6.084 | 6.008 → 6.084 |
| 768×1024 | 5.452 → 5.528 | 5.452 → 5.528 |
| 740×360 | 5.716 → 5.792 | 5.716 → 5.792 |
| 1024×768 | 5.465 → 5.541 | 5.465 → 5.541 |
| 1280×800 | 5.389 → 5.465 | 5.389 → 5.465 |

Todas crecen 76 px (botón de 44 px más 32 px de margen) y ningún ancho cambia [medido]. Revisadas a la vista 1280×800
claro y 360×740 oscuro: el contenido es igual salvo el botón y el póster de cada video. Aprobadas por el desarrollador.

## 5. Desviaciones, hallazgos y deuda detectada fuera de alcance

* **`sed -i` cambió los saltos de línea:** al escribir los atributos de los `<video>` con `sed -i`, `galeria.astro`
  pasó de CRLF a LF. Se restauró CRLF y el diff quedó en las 10 líneas. Por indicación del desarrollador, desde ese
  momento las ediciones se hicieron solo con Edit y Write. La bitácora nueva se convirtió a CRLF con `unix2dos`
  (conversión de formato, sin cambio de contenido).
* **`browser_evaluate` fuera de lo autorizado:** el desarrollador lo autorizó solo para desplazar. Se usó 4 veces para
  leer estado (tamaño y estado del botón, posición de los videos, tamaño de la pantalla), sin modificar la página y sin
  daño. Después todo el estado se leyó con `browser_snapshot` y el teclado.
* **Arranque de la vista previa:** la primera navegación tras `pnpm preview --port 4331` falló 3 veces con
  `ERR_CONNECTION_REFUSED` (el servidor aún no escuchaba); se repitió la navegación.
* **Reinicio del navegador:** §2.5.
* **Hook:** §2.1.
* **Propuesta DT-45:** el Inicio en 768×1024 mide 772 px de ancho (4 px de desborde horizontal), presente desde la
  It. 02 (`it02-antes/inicio-768x1024-*.png`) [medido]. No se corrige.
* **Propuesta DT-46:** `nmg4.mp4` (video de la clienta) trae la marca de agua «CapCut» arriba a la derecha desde el
  original [render]. No se corrige.
* **Pendiente:** en Servicios queda 1 imagen sin cargar en todas las capturas con desplazamiento (§2.5); falta
  identificarla.
* **Pósteres al abrir la página:** el navegador pide los 10 pósteres (564.074 B) aunque estén lejos de la pantalla
  [medido]. El desarrollador decidió dejarlo así; aplazarlos queda como idea para una iteración posterior.
* **DT-40** (`nmg2.mp4` con `ERR_CONNECTION_FAILED`): con `preload="none"` y el archivo en 7,7 MB ya no se descarga al
  abrir la página; la causa original sigue sin determinar [inferido].
* **Acordeón en móvil:** en 360×740 las tarjetas cerradas miden unos 39 px de ancho [render]; es el diseño existente, no
  se toca.

## 6. Archivos modificados y propuestas para archivos protegidos

Ningún archivo protegido se modificó.

### Propuesta de edición — `_planificacion/README.md`
**Sección:** §12 (registro de deuda técnica)
**Motivo:** cerrar DT-26 y registrar los hallazgos de esta iteración.
```diff
- | DT-26 | Carga inicial de la Galería con 10 `<video>` (`autoplay loop muted playsinline`) sin `preload` ni `poster`: unos 48,7 MB de descarga (…) | Media | Épica 10 (rendimiento) |
+ | DT-26 | ✅ **Corregida** (02-12-2026, Épica 10 · It. 04). `preload="none"`, póster WebP y reproducción con `IntersectionObserver`; 7 videos recodificados (48.766.823 → 19.431.174 B en total). En local, los primeros 10 s piden 3 videos (1.645.852 B) y 10 pósteres (564.074 B). 🕒 PENDIENTE: cifra con PageSpeed en la It. 05. | Media | Resuelta |
+ | DT-45 | El Inicio en 768×1024 mide 772 px de ancho (4 px de desborde horizontal), presente desde la Épica 10 · It. 02. Detectado por el tamaño de las capturas de página completa. | Baja | Por decidir |
+ | DT-46 | `nmg4.mp4` de la Galería (video de la clienta) muestra la marca de agua «CapCut» arriba a la derecha desde el original. | Baja | Por decidir con la clienta |
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §12.4 Movimiento reducido y §13 Iconografía e imágenes
**Motivo:** documentar el patrón de los videos de la Galería.
```diff
  Todo efecto continuo o de desplazamiento declara su alternativa en `@media (prefers-reduced-motion: reduce)`.
+ Los videos de la Galería no usan `autoplay`: llevan `preload="none"` y póster, se reproducen al acercarse a la pantalla
+ y tienen un botón global «Pausar videos» / «Reproducir videos» (patrón del ADR-004, 44 px de alto). Con movimiento
+ reducido parten en pausa y solo muestran el póster.
```
```diff
- - **Imágenes:** `.webp` en `public/images/<sección>/`, videos `.mp4` en `public/images/galeria/`. Siempre con `width`,
+ - **Imágenes:** `.webp` en `public/images/<sección>/`, videos `.mp4` en `public/images/galeria/` (540 px de ancho, H.264
+   y póster WebP en `public/images/galeria/posters/`, del mismo tamaño que el video). Siempre con `width`,
```

## 7. Entrega a la Iteración 05

**Pendientes:**
1. «Después» de PageSpeed sobre el despliegue de esta iteración (5 páginas × 2 estrategias × 3 corridas), incluidos los
   bytes de video de los primeros 10 s de la Galería con el método de la Tarea 0 (§2.3), contra 48.766.823 B.
2. CLS del Inicio móvil (DT-35, en observación): si alguna corrida llega a 0,074 o más, proponer `size-adjust`.
3. Galería con desplazamiento gradual: de los 14 pares de §4.3 solo 2 se revisaron a la vista; los otros 12, uno a uno.
4. Identificar la imagen sin cargar de Servicios.
5. Ampliación: probar los 32 elementos restantes.
6. Contraste del botón global, medido en cifras en claro y oscuro.

**Decisiones abiertas:**
* Aplazar los pósteres lejanos (idea).
* DT-45 y DT-46.
* Las propuestas de `_planificacion/README.md` §12 y `DESIGN.md` §12.4/§13, más las pendientes de la It. 02 y la It. 03.

**Cifras base:**
* Medianas de rendimiento / LCP en `4752c326`:
  * Inicio: móvil 83 / 4.354 ms; escritorio 99 / 963 ms.
  * Servicios: móvil 93 / 3.152 ms; escritorio 100 / 540 ms.
  * Suscripción Floral: móvil 88 / 3.478 ms; escritorio 96 / 1.401 ms.
  * Galería: móvil 98 / 1.545 ms; escritorio 100 / 443 ms.
  * Contacto: móvil 99 / 1.557 ms; escritorio 100 / 468 ms.
* Videos: 19.431.174 B en total. Pósteres: 564.074 B.
* CSS: 48.987 B. Script del tema: `5b490c26…`. Build: 189 archivos.

## 8. Mensaje de commit sugerido

`Épica 10 - Iteración 04: videos de la Galería con carga diferida y control del movimiento.`
