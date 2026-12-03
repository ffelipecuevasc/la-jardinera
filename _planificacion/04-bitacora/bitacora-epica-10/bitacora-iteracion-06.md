# Bitácora de Ejecución - Épica 10 - Iteración 06

**Fecha de ejecución:** 02-12-2026
**Agente:** Claude Code
**Objetivo:** Medición final, accesibilidad pendiente (DT-24, DT-25, DT-48, DT-42), DT-45, reservas de la It. 05 y cierre
de la Épica 10.
**Estado:** ✅ Completada con reservas: 12 corridas de PageSpeed tras el push 🕒 PENDIENTES (URL del desarrollador);
Suscripción Floral móvil 81 registrada como brecha (D-01 a);
medición en producción tras la fusión 🕒 PENDIENTE; DT-38 bloquea la fusión (le corresponde al desarrollador).

Rótulos: **[medido]** = cifra de un JSON de PageSpeed o de una medición local; **[código]** = leído de las fuentes o del
HTML compilado; **[render]** = observado en el navegador del agente sobre `http://localhost:4331`; **[inferido]** =
deducción sin medición directa; **[informado]** = dato del desarrollador.

## 1. Resumen ejecutivo

* **Tarea 0 (30 corridas sobre `0d09c90b`, verificada contra `b74030c`):** Inicio móvil 85 / 84 / 85 → **85** (cumple por
  mediana, con una corrida en 84); Suscripción Floral móvil 81 / 81 / 81 → **81** (brecha de 4 frente a D-01, registrada
  según D-01 a); las otras 8 celdas cumplen. CLS ≤ 0,001 en las 30. DT-35, DT-39 y DT-40 se cierran [medido].
  * Nota posterior (03-12-2026): DT-35 quedó abierta; ver `bitacora-cierre-epica-10.md`, Anexo A.3 y §5.2.
* **Accesibilidad:** DT-24 (`role="img"` en las estrellas y `aria-label` en los 4 enlaces de ícono), DT-25 (encabezados
  según D-03), DT-48 («Descubrir más servicios») y los 5 `alt` de DT-42. Árbol de encabezados sin saltos en las 6
  páginas [render]. Geometría idéntica antes y después en 12 de 12 combinaciones medidas [render].
* **DT-45:** el Inicio ya no desborda (772 → 768 px en 768; 904 → 900 en 900; 1027 → 1023 en 1023); el distintivo
  conserva su saliente de 24 px desde 1024 px [render].
* **Reservas de la It. 05 cerradas:** contraste `/60` 16 de 16 sin fallas en los viewports verticales; intervalo de
  Suscripción Floral 5.004 a 5.012 ms y del Inicio 7.000 a 7.010 ms; render de Inicio y Suscripción Floral en los 6
  viewports pendientes × 2 temas; DT-33 medida (14,22 a 18,10:1) [render + medido].
* **Hallazgos:** los enlaces de ícono miden 40 × 40, 36 × 40, 30 × 40 y 40 × 40 px (DT-50); el CSS baja 263 B porque
  Tailwind generaba `.table` y `.shadow` a partir del texto de los `alt` en inglés [render + medido].

## 2. Línea base (Tarea 0)

### 2.1 Verificación de la URL [medido]

* `HEAD` = `f025732` (solo planificación); `git diff b74030c HEAD -- src public scripts astro.config.mjs` vacío.
* `pnpm run build:cf` local: `BaseLayout.DA9pA8VJ.css` y `BaseLayout.astro_astro_type_script_index_0_lang.Ve_wI5Pa.js`,
  los mismos *hash* que sirve `0d09c90b` (`it06-vista-previa-inicio-movil-c1`). La URL corresponde a `b74030c`.
* Lighthouse 13.6.0, igual que la base de la It. 02.

### 2.2 PageSpeed, 30 corridas (`it06-vista-previa-*`, código 0 en las 10 ejecuciones) [medido]

Comando, uno por vez: `node scripts/psi.mjs https://0d09c90b.la-jardinera.pages.dev<ruta> <movil|escritorio>
_planificacion/04-bitacora/bitacora-epica-10/pagespeed/it06-vista-previa-<pagina>-<movil|escritorio> 3 15`.
0 coincidencias de `AIza` o `key=` en los 30 JSON.

| Página | Disp. | Perf c1/c2/c3 → med | LCP ms c1/c2/c3 → med | FCP ms | TBT ms | Speed Index ms | CLS | Acc |
|:--|:--|:--|:--|:--|:--|:--|:--|:--|
| Inicio | Móvil | 85 / 84 / 85 → **85** | 3.902 / 3.904 / 3.902 → 3.902 | 1.670 / 1.719 / 1.718 | 0 / 0 / 0 | 4.492 / 4.487 / 4.408 | 0 / 0 / 0 | 91 |
| Inicio | Escritorio | 99 / 99 / 99 → 99 | 755 / 755 / 755 → 755 | 491 / 491 / 491 | 0 / 0 / 0 | 772 / 772 / 772 | 0,001 ×3 | 91 |
| Servicios | Móvil | 91 / 96 / 91 → 91 | 3.320 / 2.851 / 3.304 → 3.304 | 1.529 / 901 / 1.515 | 0 / 0 / 0 | 2.834 / 901 / 2.712 | 0 / 0 / 0 | 98 |
| Servicios | Escritorio | 100 / 100 / 100 → 100 | 487 / 522 / 522 → 522 | 433 / 242 / 242 | 0 / 0 / 0 | 518 / 306 / 306 | 0,001 / 0 / 0 | 98 |
| Suscripción Floral | Móvil | 81 / 81 / 81 → **81** | 4.980 / 4.951 / 4.951 → 4.951 | 1.531 / 1.552 / 1.552 | 0 / 0 / 0 | 3.028 / 2.862 / 2.862 | 0 / 0 / 0 | 100 |
| Suscripción Floral | Escritorio | 99 / 99 / 99 → 99 | 1.001 / 961 / 961 → 961 | 241 / 241 / 443 | 0 / 0 / 0 | 351 / 414 / 475 | 0 / 0 / 0 | 100 |
| Galería | Móvil | 99 / 97 / 100 → 99 | 1.546 / 1.534 / 901 → 1.534 | 1.546 / 1.534 / 901 | 0 / 0 / 0 | 2.762 / 4.094 / 901 | 0,001 / 0 / 0,001 | 100 |
| Galería | Escritorio | 100 / 100 / 100 → 100 | 433 / 259 / 415 → 415 | 433 / 259 / 415 | 0 / 0 / 0 | 433 / 338 / 557 | 0,001 ×3 | 100 |
| Contacto | Móvil | 97 / 96 / 100 → 97 | 1.554 / 1.671 / 901 → 1.554 | 1.554 / 1.671 / 901 | 0 / 73 / 0 | 4.270 / 4.226 / 901 | 0 / 0 / 0 | 100 |
| Contacto | Escritorio | 100 / 100 / 100 → 100 | 241 / 243 / 478 → 243 | 241 / 243 / 478 | 0 / 0 / 0 | 280 / 434 / 537 | 0 ×3 | 100 |

Best Practices 96 y SEO 69 en las 30 (vista previa: DT-28 y `noindex`; no comparables con producción) [medido + doc].

### 2.3 Frente a las metas de D-01 y a las bases [medido]

| Página | It. 01 producción (13.5.0) | It. 02 base (13.6.0) | It. 05 «antes» | It. 06 | Meta móvil ≥ 85 · escritorio ≥ 95 |
|:--|:--|:--|:--|:--|:--|
| Inicio | 68 · 92 | 80 · 98 | 81 · 100 | **85 · 99** | ✅ (por mediana; c2 = 84) · ✅ |
| Servicios | 86 · 97 | 82 · 98 | 94 · 100 | 91 · 100 | ✅ · ✅ |
| Suscripción Floral | 72 · 93 | 76 · 93 | 78 · 97 | **81 · 99** | ❌ brecha de 4 · ✅ |
| Galería | 80 · 98 | 97 · 100 | 100 · 100 | 99 · 100 | ✅ · ✅ |
| Contacto | 86 · 99 | 99 · 100 | 97 · 100 | 97 · 100 | ✅ · ✅ |

CLS ≤ 0,1 en las 30 corridas (máximo 0,001). Accesibilidad 100 salvo Inicio 91 y Servicios 98 (se corrige en esta
iteración; confirmación en las 12 corridas tras el push).

### 2.4 Suscripción Floral móvil: brecha (D-01 a, decisión del desarrollador del 02-12-2026)

* **Clasificación:** mediana 81 (entre 80 y 84) y ningún recurso nuevo antes del LCP → **brecha registrada**. Ninguna
  corrida llega a 85 (81 / 81 / 81); el criterio de la Tarea 0.4 pedía al menos una, pero la regla del desarrollador
  (detenerse solo si la mediana baja de 80 o aparece un recurso nuevo) no se activa [medido]. Sin optimizaciones en esta
  iteración (decisión del desarrollador).
* **Elemento LCP:** `hero-1.webp` en las 6 corridas [medido].
* **Fotos 2 a 4:** en las 6 corridas se pide **solo `hero-2`** (306.831 B, High), en el mismo instante del `load`
  observado o después (móvil: 396 / 396, 281 / 269, 281 / 269 ms; escritorio: 149 / 148, 206 / 206, 152 / 152 ms).
  `hero-3` y `hero-4` no se piden. En la It. 05 se pedían las tres con High antes de `load` en 5 de 6 corridas [medido].
* **Causa probable [inferido]:** `hero-1` de 2752 px de ancho sin versión móvil (152.081 B; ahorro señalado por PageSpeed
  71.697 B [medido]) y `hero-2` (306.831 B; ahorro señalado 176.633 B [medido]) que empieza a bajar en el `load` y compite
  con el LCP en la red 4G lenta simulada. El LCP real observado es de unos 1,3 s (1.294 a 1.422 ms) [medido] frente a
  4.951 ms simulados.
* **Corrección candidata para la épica siguiente [inferido]:** variantes móviles de las 4 fotos del hero (`srcset` /
  `<picture>`, como D-08 en el Inicio).
* **Condiciones de reversión de la It. 05 (Escenario 7):** ninguna se cumple: LCP móvil 6.151 → 4.951 ms (−19,5 %),
  Performance móvil 78 → 81 y escritorio 97 → 99, Inicio móvil 81 → 85 [medido].

### 2.5 DT-35, DT-39 y DT-40 [medido]

* **DT-35 (CLS del Inicio móvil):** 0 / 0 / 0 (escritorio 0,001 ×3); con la It. 05, 6 de 6 corridas en 0. Se cierra.
  * Nota posterior (03-12-2026): DT-35 quedó abierta; ver `bitacora-cierre-epica-10.md`, Anexo A.3 y §5.2.
* **DT-39 (CLS de Contacto móvil, 0,048 en la It. 01):** 0 / 0 / 0, y 0 / 0 / 0 en la It. 05. Se cierra.
* **DT-40 (`nmg2.mp4`):** en las 6 corridas de la Galería se piden 3 videos (1.647.953 a 1.647.989 B), ninguno es
  `nmg2.mp4`, sin errores de red. Se cierra.
* **Inicio móvil:** LCP `hero-01-mobile-828.webp` (84.146 B; antes `hero-01-mobile.webp`, 191.325 B); Inicio 81 → 85.

### 2.6 Selectores por etiqueta en `input.css` [código]

Solo `.modal-prose h3`, `.modal-prose h4` y sus `::before` (L527 a L546), dentro de las modales de Servicios. No alcanzan a
los encabezados que cambia D-03.

## 3. Cambios realizados (por archivo)

Decisiones del desarrollador (02-12-2026): D-01 a), D-02 a), D-03 a), D-04 b), D-05 a), D-06 a), D-07 a) (L-1 a L-8),
D-08 b), D-09 a), D-10 a), D-11 a) (`suscripcion-taller` confirmado por el desarrollador el mismo día), D-12 a).

* `src/js/modules/carousel.js` (CRLF, **con BOM conservado**): estrellas de cada reseña con `role="img"` (el
  `aria-label` ya existía) y SVG de estrella con `aria-hidden="true"`; nombre de la reseña `<h4>` → `<h3>`, mismas clases.
* `src/pages/index.astro` (CRLF, sin BOM):
  * Franja de beneficios: «Despacho en el Día» y «Pagos Seguros & Facturación» `<h4>` → `<p>`, mismas clases.
  * «Descubrir más»: `aria-label="Desplazarse a servicios"` → `aria-label="Descubrir más servicios"` (DT-48).
  * 4 enlaces de ícono: `aria-label` «Ver Ramos de Novia en la Galería», «Ver Decoraciones de Mesa en la Galería», «Ver
    Suscripciones Florales en la Galería» y «Ver Floristería en la Galería»; su SVG con `aria-hidden="true"` (DT-24).
  * Distintivo «Florería Fresca»: `md:-right-6` → `md:right-0 lg:-right-6` (DT-45).
  * `alt` de `galeria-1` a `galeria-4` y de `suscripcion-taller` con los textos aprobados (DT-42).
* `src/pages/servicios.astro` (CRLF, sin BOM): 8 títulos de tarjeta `<h3>` → `<h2>`, mismas clases; `<h3 id="modal-title">`
  sin cambios.
* `src/components/SiteFooter.astro` (CRLF, sin BOM): «Navegación», «Contacto y RRSS» y «Medios de Pago» `<h3>` → `<h2>`,
  mismas clases (6 páginas).

**`suscripcion-taller`:** se comprobó primero que es otra foto que `hero-2` de Suscripción Floral (SHA-256 `a7b30b21…`
frente a `4245c126…`, 928×1152 frente a 2752×1536 y otro motivo: manos cerrando un sobre de papel kraft con el sello de
La Jardinera, contra una florista cortando tallos). El `alt` en inglés no describía la foto. Texto aprobado por el
desarrollador (02-12-2026, 93 caracteres): «Manos cerrando un sobre de papel kraft con el sello de La Jardinera, junto a
flores blancas.»

## 4. Verificación de criterios de aceptación

| Criterio | Estado | Evidencia |
|:--|:--|:--|
| E1: Medición final | ✅ | §2: 30 corridas, c1/c2/c3 por celda, causa y destino de la brecha [medido]. |
| Build | ✅ | `pnpm run build:cf`: 6 páginas, 197 archivos, sin errores. CSS `BaseLayout.Bm1CRM-m.css`, 48.514 B (48.777 en la It. 05) [medido]. |
| Clases nuevas en el CSS | ✅ | `md\:right-0` y `lg\:-right-6` presentes; `md\:-right-6` ya no existe [medido]. |
| Invariantes §7 | ✅ | `_site/*.html`: 0 `style="`, 0 `onclick`, 0 `<style`; 1 `<script>` sin `src` por página, etiqueta de 718 B con SHA-256 `5b490c26…` en las 6; 0 IDs repetidos; 0 `href="#"` [medido]. |
| Codificación | ✅ | Los 4 archivos con CRLF en todas sus líneas; `carousel.js` con BOM; los otros 3 sin BOM [medido]. |
| E2: Accesibilidad (código y render) | ✅ local · 🕒 PageSpeed | Árbol de encabezados sin saltos en las 6 páginas, con las reseñas inyectadas: Inicio `123333223333233333333332222`, Servicios `12222222233222`, Suscripción Floral `123332233333222`, Galería `122222233222`, Contacto `1222222`, 404 `1222` [render, L-7]. 10 contenedores de estrellas con `role="img"`; nombres accesibles de los 5 enlaces correctos [render]. Accesibilidad 100 en PageSpeed: en las 12 corridas tras el push (D-08 b). |
| E3: Sin cambios visibles | ✅ | Geometría de encabezados y enlaces idéntica en Inicio (7 viewports), Servicios (360, 768, 1023, 1280) y 404 (768): 0 diferencias de posición o tamaño y la misma altura de página [render, L-8]. Capturas: §4.1. |
| DT-45 | ✅ | `scrollWidth` = `innerWidth` en 768, 900 y 1023 px (antes 772, 904 y 1027); distintivo 428–748 px con el contenedor en 748 a 768 px; en 1280 px saliente de 24 px igual que antes [render, L-6]. |
| E4: Reservas de la It. 05 | ✅ | §4.2 a §4.5. |
| Consola | ✅ | 0 advertencias; los únicos errores son los 3 404 del documento al abrir a propósito `/pagina-inexistente` [render]. |

### 4.1 Capturas antes y después (`.playwright-mcp/it06-antes/` y `it06-despues/`, página completa, tema claro)

| Página y viewport | Antes | Después | Diferencia |
|:--|:--|:--|:--|
| Inicio 360×740 | `inicio-360-claro.png` (360×9855) | `inicio-360-claro.png` (360×9855) | Píxeles en el hero (otra foto del carrusel) y en las reseñas (desplazamiento automático); geometría idéntica [render + medido]. |
| Inicio 768×1024 | `inicio-768-claro.png` (**772**×7362) | `inicio-768-claro.png` (768×7362) | DT-45 corregido: la página deja de medir 772 px [medido]. |
| Inicio 1280×800 | `inicio-1280-claro.png` (1280×5982) | `inicio-1280-claro.png` (1280×5982) | Solo zonas animadas (carrusel y reseñas) [medido]. |
| Servicios 1280×800 | `servicios-1280-claro.png` (1280×2542) | `servicios-1280-claro.png` (1280×2542) | Solo 38×15 px del nombre «La Jardinera» del header (animación de brillo, ver `zoom-servicios-1280-claro.png`) [render]. |
| 404 768×1024 | `404-768-claro.png` (768×1364) | `404-768-claro.png` (768×1364) | Solo la misma animación del header (`zoom-404-768-claro.png`); el footer `<h2>` se ve igual [render]. |

Render adicional (después) en `.playwright-mcp/it06-render/`: Suscripción Floral en 320×640, 360×740, 412×915, 768×1024,
740×360 y 1024×768, claro y oscuro (`hoja-suscripcion.png`); Inicio en 740×360 y 1024×768, claro y oscuro, y 320×640 y
768×1024 (página completa) en oscuro (`hoja-inicio.png`). Sin desbordes ni elementos rotos [render]. Las capturas de
1280×800 se hicieron antes y después en la It. 05 y en esta.

### 4.2 Contraste de la tarjeta `/60` del Inicio (`.playwright-mcp/it06-contraste/`) [render + medido]

* **Método (Épica 09 · It. 02):** L-2 vuelve transparentes en memoria el texto y los íconos de `.hero-glass`; L-3 lee las
  zonas de cada línea; L-1 espera a que la foto pedida **recién entre** (un cambio observado y 1,3 s de transición) y
  luego se captura la página completa. Fondo = percentil 95 de luminancia por zona; colores nominales: título #F8F7F3,
  acento #FFC2C6 (DT-20), párrafo y «Descubrir más» #F8F7F3. Mínimos: 3:1 (título y acento, texto grande) y 4,5:1.
* **Alcance:** los 4 viewports verticales, los únicos que usan las variantes de la It. 05 (`-540`, `-828`). La tarjeta no
  depende del tema (`bg-dark-background/60`, `text-neutral-50`, sin variantes `dark:`) [código], así que una pasada vale
  para los dos temas. En 740×360, 1024×768 y 1280×800 las fotos no cambiaron desde la Épica 09 [código].

| Viewport | Foto 1 (tít · acento · párr. · descubrir) | Foto 2 | Foto 3 | Foto 4 |
|:--|:--|:--|:--|:--|
| 320×640 | 7,55 · 5,44 · 7,08 · 10,78 | 9,61 · 6,42 · 10,82 · 13,07 | 9,03 · 5,66 · 7,59 · 9,16 | 5,67 · **3,72** · 5,71 · 11,70 |
| 360×740 | 6,94 · 5,46 · 6,84 · 10,54 | 8,49 · 6,31 · 9,71 · 12,79 | 8,50 · 5,60 · 7,65 · 8,37 | 5,69 · 3,76 · 5,86 · 11,43 |
| 412×915 | 7,45 · 7,11 · 6,66 · 8,06 | 8,34 · 8,33 · 10,50 · 8,96 | 7,80 · 5,26 · 7,74 · 9,39 | 5,90 · 3,91 · 6,01 · 9,30 |
| 768×1024 | 9,63 · 5,28 · 6,16 · 6,55 | 9,30 · 7,14 · 8,58 · **5,05** | 7,90 · 5,03 · 6,98 · 8,68 | 8,35 · 4,18 · 6,22 · 11,19 |

**16 de 16 sin fallas.** Peores casos: acento 3,72:1 (foto 4, 320) y «Descubrir más» 5,05:1 (foto 2, 768), la misma cifra
que la Épica 09 en esa combinación, lo que valida el método. La inferencia de la It. 05 (variación ≤ 0,136:1) se confirma.

**Desviación:** la primera pasada en 320 y 360 tomó la foto 2 como «foto 1» (el cambio ocurrió entre la lectura y la
captura; se detectó porque dos fotos daban cifras idénticas). Se repitió con la espera corregida; las cifras de la tabla
son las de la segunda pasada.

### 4.3 Intervalos (L-4) [render]

* **Suscripción Floral:** cambios cada 5.004, 5.012, 5.012 y 5.012 ms (fotos 2 → 3 → 4 → 1 → 2): dentro de 5 s ± 0,2 s.
* **Inicio:** inicio de cada transición cada 7.003, 7.000, 7.010 y 7.003 ms, con 1.002 a 1.010 ms de desplazamiento
  (ADR-004).
* El observador se instaló y se retiró dentro de la misma lectura.

### 4.4 DT-33: anillo de foco del cierre de la modal de Servicios (L-5) [render + medido]

* Modal abierta con su botón y foco llevado al cierre con Tab y Shift+Tab: `:focus-visible` activo, `outline: auto`
  (Chrome lo dibuja en dos tonos), color calculado #101010.
* En la captura del botón (44 × 44 px), píxel de mayor contraste en el borde: claro #101010 sobre #F8FAF4 → **18,10:1**;
  oscuro #F6F6F6 sobre #212623 → **14,22:1**. Supera 3:1 (WCAG 2.4.11 / 1.4.11) en ambos temas. Medición en Chrome; otros
  navegadores dibujan `outline: auto` a su manera [inferido].

### 4.5 Render en los viewports pendientes de la It. 05

Cubierto por §4.1 (render adicional) y §4.2: Suscripción Floral en los 6 viewports × 2 temas; Inicio en los 7 viewports
(geometría) y en 740 y 1024 × 2 temas (capturas).

## 5. Desviaciones, hallazgos y deuda detectada fuera de alcance

* **Hallazgo — tamaño real de los enlaces de ícono (DT-50):** 40 × 40, 36 × 40, 30 × 40 y 40 × 40 px a 1280 px (`flex`
  los encoge junto al texto); bajo los 44 px de `AGENTS.md` §5, regla 10 [render]. No se corrige (decisión del
  desarrollador).
* **Hallazgo — CSS fantasma:** Tailwind generaba `.table` y `.shadow` a partir de las palabras «table» y «shadow» de los
  `alt` en inglés (ninguna página usa esas clases sueltas) [código + medido]. Al traducirlos, el CSS baja de 48.777 a
  48.514 B. Lección: el texto de contenido también alimenta el `content` de Tailwind.
* **Hook:** `git stash list` (solo lectura) fue bloqueado por `bloquear-comandos-riesgosos`; no se buscó otra vía.
* **`pnpm preview stop`** termina con código 1 en la tarea de fondo (igual que en la It. 05).
* **Primera lectura L-3:** tomó el `<span>` de «Explorar servicios» (también apunta a `#servicios`); se corrigió con el
  selector del `aria-label`. A 320 px el párrafo va en un `<em>`; se recorrieron los descendientes.

## 6. Archivos modificados y propuestas para archivos protegidos

Ningún archivo protegido se modificó. Las propuestas -/+ de la épica (`_planificacion/README.md` §12,
`objetivos-y-metricas.md` §2, `DESIGN.md`) están en `bitacora-cierre-epica-10.md` §10.

## 7. Pendientes y entrega

1. **12 corridas de PageSpeed tras el push** (Inicio y Servicios × móvil y escritorio × 3, prefijo
   `it06-cierre-vista-previa-…`), sobre la URL que indique el desarrollador. Criterio: Accesibilidad 100,
   `label-content-name-mismatch` con puntaje 1 y Performance dentro del rango c1–c3 de §2.2.
2. **Producción tras la fusión:** 30 corridas `it06-produccion-*`.
3. **DT-38** antes de fusionar (desarrollador).

## 8. Mensaje de commit sugerido

`Épica 10 - Iteración 06: accesibilidad del Inicio y Servicios, desborde de «Florería Fresca», medición final y cierre de la épica.`
