# Bitácora de Ejecución - Épica 10 - Iteración 02

**Fecha de ejecución:** 30-11-2026 (corridas de PageSpeed entre las 12:50 y las 13:29, hora de Chile; `analysisUTCTimestamp`
de 15:50 a 16:28 UTC)
**Agente:** Claude Code
**Objetivo:** Logotipos y favicon del tamaño de uso (DT-22), dimensiones declaradas (DT-23), recompresión y variantes de
imágenes (D-03, D-04), LCP de Servicios y carga diferida de las fotos 2 a 4 del carrusel del Inicio (D-05).
**Estado:** ✅ Completada con reservas (54 de 56 pares de capturas antes/después sin comparación visual uno a uno; el
«después» de PageSpeed y la condición de reversión de Servicios se miden tras el push, §5).

Rótulos: **[medido]** = cifra de un JSON de la API de PageSpeed Insights o de una medición local (build, `public/`,
script); **[código]** = leído del HTML compilado o de las fuentes; **[render]** = observado en el navegador del agente
sobre la vista previa local; **[inferido]** = deducción sin medición directa.

## 1. Resumen ejecutivo

* Logotipo del header: los dos PNG de 3446×3504 (537.306 B por página) pasan a WebP de 88 y 132 px con `srcset` y
  `sizes="44px"`: 14.724 B por página a 1× y 2×, 26.812 B a 3× [medido]. Favicon: `favicon.ico` (32 px), `icono-192.png`
  y `apple-touch-icon.png` (180 px, fondo `#F8F7F3`), aprobados por el desarrollador.
* 0 `<img>` sin `width` y `height` en `_site/**/*.html`; la proporción declarada coincide con la real en Servicios y
  en los 3 planes [código].
* 31 imágenes recomprimidas con calidad 80 (aprobadas por el desarrollador): 8.229.094 B → 4.317.856 B (−47,5 %)
  [medido]. Las 8 de Servicios se conservan porque la recompresión pesaba más. 49 variantes nuevas para `srcset`.
* Servicios: la imagen LCP (`suscripcion.webp`) deja `loading="lazy"` y lleva `fetchpriority="high"`; las 4 tarjetas de
  la primera fila van sin `lazy` [código]. LCP local: `suscripcion-400.webp` [render].
* Carrusel: foto 2 después de `load` y fotos 3 y 4 cuando entra la anterior (LCP local a los 852 ms; fotos 2, 3 y 4 a los
  1.027, 8.028 y 15.035 ms en 1280×800) [render]. ADR-004 sin cambios de comportamiento.
* La URL medida corresponde a un despliegue fijo; el «después» de la iteración se medirá en el despliegue que genere el
  push de esta iteración.

## 2. Línea base (estado previo)

### 2.1 Tarea 0.1: estado inicial [medido]

| Comprobación | Resultado |
|:-------------|:----------|
| Rama y commits | `feat/rendimiento-calidad`, sin cambios pendientes; `git log -3`: `45b6a4e`, `a965e07`, `cd568b8`. `bddc413` (It. 01) queda 4 commits atrás: integrado, pero fuera de `git log -3`. |
| Build | Código 0; 6 páginas; **115 archivos** (la especificación esperaba 114): el commit `cd568b8` agregó `public/logos/la-jardinera-vino-oro-B-crema-y-rubor.png` (273.857 B), que ninguna página usa. |
| Script del tema (ADR-003) | 1 `<script>` sin `src` por página; 717 caracteres; SHA-256 `5b490c26…` en las 6 páginas. |

### 2.2 Tarea 0.2: PageSpeed en la vista previa (línea base de comparación) [medido]

* URL: `https://df62ce5d.la-jardinera.pages.dev` (commit `45b6a4e`: solo planificación sobre el código de `bddc413`). La
  URL corresponde a un despliegue fijo; el «después» de la iteración se medirá en el despliegue que genere el push de
  esta iteración.
* 30 corridas válidas, una por vez, con `node scripts/psi.mjs … 3 15`: 30 JSON, 18.241.104 B; 0 coincidencias de
  `AIza` o `key=` en los JSON.
* **Lighthouse pasó de 13.5.0 (It. 01) a 13.6.0.** Este «antes» reemplaza al de la Iteración 01 como base de
  comparación. En vista previa, SEO y Best Practices no son comparables (DT-28).

| Página | Perf. móvil (c1/c2/c3 → mediana) | Perf. escritorio | LCP mediano móvil / escr. (ms) | Bytes de imagen móvil / escr. (c2) |
|:-------|:------|:------|:------|------:|
| Inicio | 76/88/80 → 80 | 96/98/99 → 98 | 4.763 / 1.131 | 3.429.368 / 5.680.200 |
| Servicios | 90/81/82 → 82 | 98/98/97 → 98 | 4.843 / 1.186 | 1.346.541 / 1.962.416 |
| Suscripción Floral | 76/86/75 → 76 | 88/93/95 → 93 | 7.116 / 1.748 | 2.203.926 / 2.203.922 |
| Galería | 99/97/94 → 97 | 100/100/100 → 100 | 1.706 / 440 | 3.757.830 / 3.757.852 |
| Contacto | 96/99/99 → 99 | 100/100/100 → 100 | 1.517 / 410 | 537.292 / 537.292 |

Accesibilidad: Inicio 91, Servicios 98, las demás 100 (las 30 corridas). Los dos logotipos suman 537.280 a 537.306 B en
las 30 corridas.

### 2.3 Elemento LCP [medido, `lcp-breakdown-insight`]

* **Servicios:** en móvil, `servicios/suscripcion.webp` (3 de 3); en escritorio, `servicios/gift-cards.webp` (3 de 3).
  Las 4 tarjetas de la primera fila miden lo mismo y el LCP alterna entre ellas (en la It. 01 fue `suscripcion` y
  `novias`). Decisión del desarrollador: sin `lazy` en las 4 y `fetchpriority="high"` solo en `suscripcion`, porque es
  el LCP móvil en 3 de 3.
* **Inicio móvil:** `section#titular > picture.hero-slide > img` (`hero-01-mobile.webp`). Retraso de carga / duración de
  carga / retraso de renderizado: c1 130 / 432 / 98 ms; c2 62 / 52 / 136 ms; c3 153 / 105 / 1.099 ms.
* **Suscripción Floral (6 de 6):** `div#banner-carousel > img.absolute` (`suscripcion/hero-1.webp`), no un plan. Móvil:
  c1 198 / 62 / 1.088 ms; c2 193 / 141 / 2.026 ms; c3 98 / 125 / 385 ms. Escritorio: c1 124 / 131 / 2.752 ms;
  c2 212 / 134 / 555 ms; c3 125 / 128 / 602 ms. El alcance se mantiene (decisión del desarrollador): el hero queda
  para la It. 05. En el LCP móvil de Suscripción Floral domina el retraso de renderizado (observado entre 385 y
  2.026 ms, móvil); el desglose es observado y la mediana de 7.116 ms es simulada, por lo que solo sirve como
  proporción [inferido]. Insumo para las Iteraciones 03 y 05.

### 2.4 Tarea 0.4: inventario de imágenes [medido; ancho mostrado: render]

* **Hallazgo:** `servicio-novias`, `servicio-magu` y `galeria-2` estaban en WebP **sin pérdida** (VP8L): de ahí sus
  más de 1 MB.
* Dimensiones reales iguales a las de la It. 01. Las otras 6 del Inicio: `servicio-eventos` 149.630 B,
  `servicio-suscripcion` 115.750, `suscripcion-taller` 144.162, `galeria-1` 127.898, `galeria-3` 171.568 (sobre
  150 KB: se sumó a la recompresión por decisión del desarrollador) y `galeria-4` 113.824.
* Todos los contenedores fijan la proporción: Inicio `aspect-[4/5]` y `aspect-[16/11]`, Servicios `aspect-[4/5]`,
  planes `4/3`, Galería `h-[320px] md:h-[420px]` [código]. Sin propuestas de diseño.

| Imagen | 360 | 768 | 1280 (ancho CSS) |
|:-------|----:|----:|----:|
| Tarjetas 4:5 del Inicio | 320 | 348 | 276 |
| `suscripcion-taller` | 320 | 728 | 576 |
| `galeria-1`, `galeria-4` | 320 | 411 | 687 |
| `galeria-2`, `galeria-3` | 320 | 285 | 481 |
| Tarjetas de Servicios | 318 | 346 | 274 |
| Planes | 318 | 221 | 368 |
| Galería, tarjeta abierta | ≈ 288 × 320 | — | ≈ 592 × 420 |

### 2.5 Tarea 0.5: capturas de referencia

56 capturas de página completa (Inicio, Servicios, Suscripción Floral y Galería × 7 viewports × 2 temas, modo oscuro con
el botón del sitio) en `.playwright-mcp/it02-antes/` (ignorada por Git; el hook solo permite guardar ahí).

## 3. Cambios realizados (por archivo)

* `scripts/optimizar-imagenes.mjs` (nuevo): `sharp` y módulos estándar de Node, sin red; escribe solo en `public/` y
  `referencia/it02-originales/`; respalda antes de reemplazar; parte siempre del original; no amplía; conserva el
  original si la recompresión pesa más; arma `favicon.ico` envolviendo un PNG de 32 px en un contenedor ICO. Uso:
  `node scripts/optimizar-imagenes.mjs <logos|recomprimir [ruta calidad]|variantes|todo>`.
* `src/components/SiteHeader.astro`: los dos `<img>` del logotipo pasan a WebP `-88` con `srcset` 88w/132w y
  `sizes="44px"`; se conservan `width="44"`, `height="44"`, `alt`, clases y la alternancia por clase `dark` (ADR-003).
* `src/layouts/BaseLayout.astro`: el `<link rel="icon">` del PNG de 306 KB se reemplaza por `favicon.ico` (32×32),
  `logos/icono-192.png` (192×192) y `apple-touch-icon` (180×180). El script del tema no se tocó.
* `src/pages/index.astro`: `width`, `height`, `srcset` y `sizes` en las 9 imágenes; comentario del carrusel actualizado.
* `src/pages/servicios.astro`: 2048×2048 (1024×1024 en `gift-cards`), `srcset` y `sizes` en las 8 tarjetas; sin
  `lazy` en las 4 primeras; `fetchpriority="high"` en `suscripcion`.
* `src/pages/suscripcion-floral.astro`: los 3 planes con 2400×1792, `srcset` y `sizes` (el hero no se tocó).
* `src/pages/galeria.astro`: `width` y `height` reales en las 24 tarjetas; `srcset` con `-800` en las 9 de 1080 px o
  más; `lazy` y `data-src` sin cambios.
* `src/js/modules/hero-carousel.js`: carga diferida según D-05 (`reveal`, `whenLoaded`, `isLoaded`); el avance espera a
  que la foto entrante esté descargada y decodificada; con movimiento reducido no se habilita ninguna foto extra. BOM y
  CRLF conservados.
* `public/`: 31 imágenes recomprimidas y 56 archivos nuevos (§3.2).
* Sin clases de Tailwind nuevas.

### 3.1 Recompresión (calidad 80, aprobada) [medido]

| Archivo | Dimensiones | Antes (B) | Después (B) |
|:--------|:------------|----------:|------------:|
| `galeria-2` (Inicio) | 928×1152 | 1.342.888 | 196.624 |
| `servicio-novias` | 928×1152 | 1.051.730 | 92.064 |
| `servicio-magu` | 928×1152 | 1.025.868 | 108.888 |
| `galeria-3` (Inicio) | 928×1152 | 171.568 | 84.632 |
| `galeria/sf1` | 720×1280 | 144.262 | 115.134 |
| `galeria/sf2` | 720×1280 | 114.754 | 92.962 |
| `galeria/sf5` | 720×1280 | 102.552 | 81.238 |
| `galeria/sf7` | 1440×1621 | 126.076 | 94.506 |
| `galeria/gcf1` | 1440×1440 | 167.984 | 134.236 |
| `galeria/ddm1` | 1440×1440 | 392.710 | 327.916 |
| `galeria/ddm3` | 1080×1440 | 337.572 | 284.306 |
| `galeria/ddm4` | 1440×1919 | 521.198 | 439.918 |
| `galeria/ddm5` | 1440×1920 | 321.326 | 262.622 |
| `galeria/rdn1` a `rdn6` | 720×1278/1280 | 430.664 | 347.666 |
| `galeria/flra1` a `flra6` | 720/768 × 1278 a 1363 | 545.580 | 446.980 |
| `galeria/nmg1` | 1440×1800 | 272.848 | 200.360 |
| `galeria/nmg6` | 1440×1715 | 250.258 | 210.182 |
| `galeria/nmg7` | 1440×1440 | 233.112 | 188.774 |
| `suscripcion/plan-esencial` | 2400×1792 | 269.246 | 235.768 |
| `suscripcion/plan-premiere` | 2400×1792 | 210.096 | 197.248 |
| `suscripcion/plan-luxe` | 2400×1792 | 196.802 | 175.832 |
| **Total (31)** | | **8.229.094** | **4.317.856** |
| `servicios/*` (8) | 2048² y 1024² | 1.419.070 | **sin cambio** (la recompresión pesaba 1.721.172) |

Detalle de `rdn` y `flra` por archivo en la salida del script: rdn1 61.526→49.552, rdn2 120.006→99.798,
rdn3 59.508→48.142, rdn4 54.528→45.212, rdn5 71.426→55.724, rdn6 63.670→49.238; flra1 82.804→66.932,
flra2 61.122→49.370, flra3 108.196→85.528, flra4 152.304→129.432, flra5 61.702→51.842, flra6 79.452→63.876.

### 3.2 Archivos de respaldo y archivos nuevos [medido]

**39 originales en `referencia/it02-originales/`** (ignorada por Git): 31 recompresiones (4 del Inicio, 24 de la Galería
y 3 planes) y 8 copias de las tarjetas de Servicios, que el script respalda antes de decidir y que no se reemplazaron
(`public/` conserva el original, byte a byte).

**56 archivos nuevos en `public/`** (115 → 171 archivos en `_site/`). En el reporte previo al desarrollador se
informaron por error «50 variantes»; son 49:

| Categoría | Archivos | Cant. |
|:----------|:---------|------:|
| Variantes del Inicio | 9 imágenes × (`-480` y `-720`, o `-480` y `-800` en `galeria-1` y `galeria-4`) | 18 |
| Variantes de Servicios | 8 × `-400` y `-720` | 16 |
| Variantes de los planes | 3 × `-400` y `-800` | 6 |
| Variantes de la Galería | `sf7`, `gcf1`, `ddm1`, `ddm3`, `ddm4`, `ddm5`, `nmg1`, `nmg6`, `nmg7` × `-800` | 9 |
| Logotipo | `la-jardinera-{original,blanco}-{88,132}.webp` (8.002, 14.722, 6.722 y 12.090 B) | 4 |
| Íconos | `favicon.ico` (2.678 B), `logos/icono-192.png` (38.723 B), `logos/apple-touch-icon.png` (26.759 B) | 3 |
| **Total** | | **56** |

## 4. Verificación de criterios de aceptación

| Criterio | Estado | Evidencia (código / render real) |
|:---------|:-------|:---------------------------------|
| E1. Logotipos < 30 KiB y favicon en tres archivos | ✅ | [medido] 14.724 B (1× y 2×; el reporte previo decía 15.324 por error) y 26.812 B (3×); antes 537.306 B. [código] 3 `<link>` con `sizes`. [render] logotipo en ambos temas en 360×740 y 1280×800 (`it02-comparacion/*-header-logo-*`). Favicon revisado por el desarrollador en su navegador. |
| E2. Dimensiones | ✅ | [código] 0 `<img>` sin `width`/`height` en `_site/**/*.html`; Servicios 2048×2048 y planes 2400×1792, iguales a los archivos. |
| E3. Bytes de imagen bajan en cada página tocada | ✅ con reserva | [render] tabla §4.1 (local); el «después» de PageSpeed queda para la Tarea 0 de la It. 03 (Tarea 5.6). |
| E4. LCP de Servicios sin `lazy` y con `high` | ✅ | [código] `suscripcion.webp` con `fetchpriority="high"`; [render] LCP local `suscripcion-400.webp`. |
| E5. Fotos 2 a 4 no antes del LCP y sin fotos a medio cargar | ✅ con reserva | [render] LCP 852 ms; fotos 2 a 4 a los 1.027, 8.028 y 15.035 ms. Sin fotos a medio cargar: [código] el avance espera a `decode()`; no se probó con red lenta. |
| E6. Sin cambios visibles fuera de lo decidido | 🕒 PENDIENTE parcial | [render] 56 capturas «después» en `.playwright-mcp/it02-despues/`, 0 imágenes pendientes de carga, consola sin errores ni advertencias (111 mensajes, 0 de nivel `warning` o `error`). Comparados visualmente uno a uno: 2 pares (Inicio y Servicios, 1280×800 claro), idénticos salvo la foto del carrusel. Los otros 54 pares: pendientes (el hook impide revisar la carpeta por consola y abrir 112 imágenes con Read no cabe en la sesión). |
| Modal de Servicios y ampliación de la Galería con archivo completo | ✅ | [render] modal `suscripcion.webp` 2048×2048; ampliación `ddm4.webp` 1440 px y tarjeta `ddm4-800.webp`. |
| Recompresiones aprobadas | ✅ | Desarrollador: las 31 con calidad 80 (`.playwright-mcp/it02-comparacion/`, 62 capturas antes/después). |
| Build e invariantes | ✅ | [medido] código 0, 0 advertencias, 6 páginas, 171 archivos; script del tema `5b490c26…` (717) en las 6; 0 `style="`, 0 `onclick`, 0 `<style>`, 0 referencias a los PNG del logotipo. |

### 4.1 Bytes de imagen en la carga inicial

Antes: JSON de PageSpeed de la vista previa (`-c2`, emulación móvil y escritorio) [medido]. Después: navegador del agente
sobre la vista previa local, carga sin desplazamiento, hasta el evento `load`, sin el ícono [render]. **Las dos fuentes
no son la misma medición** (viewport, emulación y CDN distintos); la comparación válida es la de la Tarea 0 de la It. 03.

| Página | Antes móvil | Después 360×740 | Antes escritorio | Después 1280×800 |
|:-------|------------:|----------------:|-----------------:|-----------------:|
| Inicio | 3.429.368 | 268.520 (+ foto 2 tras `load`: 84.726) | 5.680.200 | 335.480 (+ foto 2: 244.562) |
| Servicios | 1.346.541 | 98.068 | 1.962.416 | 225.882 |
| Suscripción Floral | 2.203.926 | 999.164 | 2.203.922 | 1.039.814 |
| Galería | 3.757.830 | 396.924 | 3.757.852 | 396.924 |
| Contacto | 537.292 | 14.724 | 537.292 | 14.724 |

Chromium pide además `logos/icono-192.png` (38.723 B) como ícono de la pestaña en cada página [render]; antes pedía el
PNG de 306 KB (en caché, porque era el mismo archivo del logotipo).

## 5. Desviaciones, hallazgos y deuda detectada fuera de alcance

* **Vista previa local:** `pnpm preview --port 4331` escucha solo en `[::1]`; `127.0.0.1:4331` responde
  `ERR_CONNECTION_REFUSED`. Se usó `http://localhost:4331`, que `.claude/README.md` y el hook permiten (propuesta §6).
* **Hook de comandos, falso positivo:** bloquea como «Playwright por consola» todo comando que contenga
  `.playwright-mcp` o `playwright.config`. Comandos bloqueados:
  `cd "…/la-jardinera" && pnpm preview stop 2>&1 | tail -2; ls .playwright-mcp/it02-antes | wc -l; which jq python3 python 2>&1 | head`
  y `… xxd …; grep -n "ico\|block" .claude/mcp/playwright.config.json`. No se evitó por otra vía: se usaron Glob, Grep y
  Read. Propuesta de ajuste del hook después de la iteración (§6).
* **Hook de comandos, script de lectura:** un script de solo lectura en el *scratchpad* (metadatos con `sharp`) fue
  bloqueado (solo `scripts/*.mjs`). Las dimensiones de la Tarea 0 se leyeron de la cabecera de cada archivo con `xxd`.
* **Respaldo equivocado (corregido):** antes de la iteración no existía `public/favicon.ico`. La segunda pasada de
  `logos` respaldó como «original» el `favicon.ico` recién generado. Se borró esa copia mal rotulada y el script ya no
  respalda `favicon.ico`.
* **Logotipo con pérdida:** la primera versión sin pérdida daba 34.064 B a 3× (sobre el tope de 30 KiB), porque el
  `<img>` oculto también se descarga. Se cambió a calidad 90 con alfa intacto.
* **Reporte previo con dos errores del agente:** un «--fix» que no existió (era el comando de `.playwright-mcp`) y
  «50 variantes» (son 49).
* **`favicon.ico` en `<img>`:** el navegador del agente no lo muestra dentro de un `<img>` ni lo deja leer con `fetch`
  (también el original); el archivo tiene cabecera ICO válida con un PNG de 32 px [medido, `xxd`]. El desarrollador lo
  revisó en su navegador: se ve bien.
* **Hallazgo:** `public/logos/la-jardinera-vino-oro-B-crema-y-rubor.png` (273.857 B, `cd568b8`) sin uso; se publica.
  No se borró (propuesta §6).
* **Hallazgo:** el `alt` de las 4 fotos editoriales del Inicio (`galeria-1` a `galeria-4`) y el de `suscripcion-taller`
  están en inglés. No se corrigió (propuesta §6).
* **Hallazgo:** `icono-192.png` (38.723 B) lo descarga Chromium en cada página como ícono de la pestaña. Se puede
  recomprimir en una iteración posterior [inferido: ahorro no medido].
* **Hallazgo (DESIGN §5.8):** el trazo negro del logotipo sigue poco legible como ícono sobre fondo oscuro.
* **Pendiente:** condición de reversión de Servicios: si la mediana del LCP móvil supera 4.843 ms tras el push, vuelve
  `lazy` a las 4 tarjetas de la primera fila.

## 6. Archivos modificados y propuestas para archivos protegidos

### Propuesta de edición — `DESIGN.md`
**Sección:** §13 Iconografía e imágenes
**Motivo:** registrar variantes adaptables, el logotipo WebP y el juego de favicon de la Épica 10 · Iteración 02.
```diff
- - **Imágenes:** `.webp` en `public/images/<sección>/`, videos `.mp4` en `public/images/galeria/`. Siempre con `width`,
-   `height` y `alt`. `fetchpriority="high"` para la imagen principal sobre el pliegue; `loading="lazy"` para el resto.
+ - **Imágenes:** `.webp` en `public/images/<sección>/`, videos `.mp4` en `public/images/galeria/`. Siempre con `width`,
+   `height` (los del archivo de `src`) y `alt`. `fetchpriority="high"` para la imagen principal sobre el pliegue;
+   `loading="lazy"` para el resto. Variantes adaptables con sufijo de ancho (`-400`, `-480`, `-720`, `-800`) generadas
+   con `scripts/optimizar-imagenes.mjs` (calidad 80, sin ampliar) y servidas con `srcset`/`sizes`; la ampliación de la
+   Galería y la modal de Servicios usan siempre el archivo completo.
+ - **Logotipo y favicon:** header con `la-jardinera-{original,blanco}-88.webp` y `-132.webp` (`srcset`, `sizes="44px"`);
+   favicon `favicon.ico` (32 px), `logos/icono-192.png` y `logos/apple-touch-icon.png` (180 px, fondo `#F8F7F3`).
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §13, carrusel del Hero
**Motivo:** D-05 cambió el momento de descarga de las fotos 2 a 4.
```diff
- `loading="lazy"` y parten con `hidden` hasta después del evento `load`.
+ `loading="lazy"` y parten con `hidden`: la foto 2 se habilita después del evento `load` y las fotos 3 y 4 cuando entra
+ la anterior (D-05, Épica 10 · Iteración 02); el avance espera a que la foto entrante esté decodificada.
```

### Propuesta de edición — `AGENTS.md`
**Sección:** §5, regla 9
**Motivo:** las variantes con `srcset` pasan a ser el estándar de las imágenes de contenido.
```diff
- 9. **Imágenes** en `.webp` bajo `public/images/` (servidas como `/images/...`), con `width`, `height`, `alt` descriptivo y `loading="lazy"` bajo el
-    pliegue. Contenedores con `aspect-*` para CLS = 0.
+ 9. **Imágenes** en `.webp` bajo `public/images/` (servidas como `/images/...`), con `width`, `height` reales, `alt`
+    descriptivo y `loading="lazy"` bajo el pliegue; variantes de ancho con `srcset`/`sizes` generadas con
+    `scripts/optimizar-imagenes.mjs`. Contenedores con `aspect-*` para CLS = 0.
```

### Propuesta de edición — `AGENTS.md`
**Sección:** §3, punto 5 y §4
**Motivo:** `pnpm preview` escucha solo en `[::1]`; `127.0.0.1:4331` rechaza la conexión.
```diff
- 5. **Navegador del agente (Playwright MCP):** solo puede abrir `http://127.0.0.1:4331` (la vista previa local).
+ 5. **Navegador del agente (Playwright MCP):** solo puede abrir `http://localhost:4331` (la vista previa local).
- | `pnpm preview --port 4331` | Vista previa que usa el navegador del agente (solo `127.0.0.1`). Se detiene con `pnpm preview stop`. |
+ | `pnpm preview --port 4331` | Vista previa que usa el navegador del agente (`localhost`, solo local). Se detiene con `pnpm preview stop`. |
```

### Propuesta de edición — `.claude/hooks/bloquear-comandos-riesgosos.mjs`
**Sección:** regla «Playwright por consola»
**Motivo:** falso positivo con rutas que solo nombran la carpeta de salida o la configuración (comandos en §5).
```diff
- (bloquea todo comando que contenga «playwright»)
+ (bloquea la ejecución de Playwright —`playwright`, `@playwright/*`, `npx playwright`— pero no los textos
+  `.playwright-mcp` ni `playwright.config`; agregar a `hooks/pruebas/probar-hooks.mjs` un caso que pase con
+  `ls .playwright-mcp/` y otro con `grep … .claude/mcp/playwright.config.json`)
```

### Propuesta — archivos sin uso en `public/`
**Motivo:** se publica sin referencia (D-06 de la iteración solo cubre los 6 de la It. 01).
```diff
+ public/logos/la-jardinera-vino-oro-B-crema-y-rubor.png (273.857 B, commit cd568b8): sin uso; decidir retiro o uso.
```

### Propuesta — `alt` en inglés del Inicio (`src/pages/index.astro`)
**Motivo:** `AGENTS.md` §0 exige contenido visible en español de Chile; el `alt` lo leen los lectores de pantalla.
```diff
- alt="Editorial close up still life of seasonal stems, delicate buttercup ranunculus, botanical white parrot tulips and olive branches in warm morning shadow."
+ alt="Primer plano de flores de temporada: ranúnculos, tulipanes loro blancos y ramas de olivo con luz de mañana."
- alt="Sculptural floral centerpiece on raw textured gres pottery vase, asymmetrical botanical branches, moody shadows on beige linen table, art museum gallery feel."
+ alt="Centro de mesa escultórico en florero de gres, con ramas asimétricas sobre un mantel de lino beige."
- alt="Unstructured organic wild bridal bouquet with trailing ribbons, garden roses, sweet peas, delicate ferns, soft romantic daylight in Chilean countryside estate."
+ alt="Ramo de novia silvestre con cintas, rosas de jardín, arvejillas y helechos, a la luz del día en el campo."
+ alt="Instalación floral suspendida del techo, con follaje seco y fresco, hortensias, paniculata y eucalipto."
```
(La cuarta línea reemplaza el `alt` de `galeria-4`, que empieza con «Massive suspended aerial floral cloud…». El `alt` de
`suscripcion-taller` también está en inglés y queda en la misma propuesta.)

## 7. Mensaje de commit sugerido

`Épica 10 - Iteración 02: logotipos, dimensiones y recompresión de imágenes.`
