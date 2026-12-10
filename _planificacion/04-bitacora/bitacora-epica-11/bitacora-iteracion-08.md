# Bitácora — Épica 11 · Iteración 08 (excepcional): Nuevas fotografías 2 a 4 del Hero del Inicio

**Fechas:** 09-12-2026 a 10-12-2026 · **Agente:** Claude Code (Opus 5.5) · **Rama:** `feat/refinamiento-visual`
**Commits del desarrollador:** `d7ebe69` (especificación), `1e73654` y `bc9da67` (Fase 1; el segundo retira `hero-03-mobile-828.webp`),
`23764bc` (Fase 2). Esta Fase 3 no está comiteada al escribir esta bitácora.
**Estado:** Completada con una excepción aceptada (D-09-I08 / DT-62).

Etiquetas de evidencia: [medido] = cifra obtenida por programa; [render] = observado en el navegador del agente (Chrome *headless*,
`http://localhost:4331`); [código] = leído en el repositorio; [calculado] = modelo, no medición; [manual, desarrollador] = verificación
hecha por el desarrollador; [fuente: clienta] = aprobación de la clienta transmitida por el desarrollador.

---

## 1. Resumen

* Las fotos 2, 3 y 4 del carrusel del Hero del Inicio se reemplazaron por las 3 que entregó la clienta. La foto 1 no cambió
  (`git diff` sin cambios en sus 3 archivos) [medido].
* Escritorio 2752 × 1536; verticales de 1080 × 1920 y 540 × 960 (recorte 9:16 centrado, sin agrandar); `-mobile-828` retirado de la
  foto 3. `srcset` vertical `540w, 1080w` [código + medido].
* Contraste del Hero con la tarjeta en `/60`: 56 escenas, **808 mediciones, 0 fallas** (no hizo falta `/65`); anillo real (DT-49)
  en 24 escenas con 0 valores bajo 3:1 [medido].
* Header sobre las fotos: 0 fallas salvo el enlace activo sobre la foto 4 en tema claro (4,17 y 4,39:1): **excepción D-09-I08,
  aceptada; DT-62** [medido].
* PageSpeed de la vista previa `1abb2175`: Inicio móvil 96 y escritorio 100, CLS 0 y Accesibilidad 100 en las 6 corridas, igual que la
  referencia de la It. 07 [medido].

## 2. Decisiones

| ID | Decisión | Estado |
|:---|:---------|:-------|
| D-01-I08 | Posiciones: `foto-2-original.webp` → posición 2, `foto-3-original.webp` → 3 y `foto-4-original.webp` → 4 (el número del archivo es la posición). | Decidida (desarrollador, 09-12-2026) |
| D-02-I08 | Vertical: recorte 9:16 de altura completa, centrado (1286 × 2286 en la fuente, x = 1405), reducido a 1080 × 1920. | Decidida (09-12-2026) |
| D-03-I08 | Resolución: escritorio 2752 × 1536; vertical 1080 × 1920 y 540 px; sin 828; sin agrandar. **Enmienda de la Fase 2 (10-12-2026):** meta de escritorio ≤ 300 KiB (307.200 B); solo las fotos 2 y 4 bajan de calidad por pasos (78, 75, 72, 70) y se elige la más alta que cumple: foto 2 → 70, foto 4 → 75; la foto 3 queda en 80. | Decidida |
| D-04-I08 | Contraste: medir primero; solo `/65` autorizado. Resultado: `/60` cumple; el tinte no cambia. | Decidida y aplicada |
| D-05-I08 | `alt` solo de lo visible; máximo 3 con Valdivia o su río. Resultado: 2. Los 3 `alt` nuevos, aprobados por la clienta sin cambios [fuente: clienta, 10-12-2026]. | Decidida y aprobada |
| D-06-I08 | Archivos reemplazados con el mismo nombre; `hero-03-mobile-828.webp` lo retiró el desarrollador con `git rm` (`bc9da67`). | Cumplida |
| D-07-I08 | `definicion-epica.md` e `iteracion-07.md` se actualizan en esta iteración, antes de la Fase 4 de la 07 (hecho en la Fase 3). | Cumplida |
| D-08-I08 | El gato de la foto 4 queda detrás de la tarjeta; no se reencuadra. Aceptado también por la clienta (10-12-2026). | Decidida |
| D-09-I08 | **Excepción al Escenario 3:** enlace activo «Inicio» del header sobre la foto 4 en tema claro, 4,17:1 a 1024 × 768 y 4,39:1 a 1280 × 800 (mínimo 4,5). Sin cambios en `SiteHeader.astro`; se registra DT-62 (severidad baja) con destino propuesto en la Épica 12. En oscuro pasa (mínimo 4,54:1). | Aceptada (desarrollador, 10-12-2026) |

## 3. Originales [medido]

Ubicación: `_planificacion/03-planificacion/epicas/epica-11-refinamiento-visual/recursos/hero-it08/`. WebP con pérdida (un solo bloque
`VP8`, sin `VP8X`: sin EXIF, ICC ni XMP), 4096 × 2286 px (aspecto 1,7918 frente a 1,7917 de 2752 × 1536). La clienta había informado
2048 × 1143. Los nombres originales no se conocen.

| Posición | Bytes | SHA-256 |
|:--|--:|:--|
| 2 | 543.586 | `385aa25c78f9c3aa65edb33a4bb3a7b4365d4db6212f16b4261d077f2bbfa818` |
| 3 | 408.034 | `e9533ffde44ef1085f35894607ee408a40443027bc9ad028ac7674c2395162c6` |
| 4 | 554.164 | `b1fbe66e0fa71e6aaba272884825e8b5ab03bfdff7f10dae84b9ee524261739a` |

## 4. Archivos antes / después [medido]

Generados con `node scripts/optimizar-imagenes.mjs hero-inicio-it08`. Es determinista: dos corridas seguidas dieron hashes
idénticos en la Fase 1 y en la Fase 2. Las verticales están en calidad 80.

| Archivo | Antes | Después | Calidad |
|:--|:--|:--|:--|
| hero-02-desktop | 2752×1536 · 244.562 B | 2752×1536 · 302.478 B | 70 |
| hero-02-mobile | 864×1536 · 84.726 B | 1080×1920 · 185.872 B | 80 |
| hero-02-mobile-540 | 540×960 · 69.928 B | 540×960 · 86.268 B | 80 |
| hero-03-desktop | 2752×1536 · 248.724 B | 2752×1536 · 262.560 B | 80 |
| hero-03-mobile | 1536×2752 · 189.450 B | 1080×1920 · 138.796 B | 80 |
| hero-03-mobile-540 | 540×968 · 70.954 B | 540×960 · 65.926 B | 80 |
| hero-03-mobile-828 | 828×1484 · 113.140 B | retirado (`bc9da67`) | — |
| hero-04-desktop | 2752×1536 · 237.402 B | 2752×1536 · 298.796 B | 75 |
| hero-04-mobile | 864×1536 · 78.314 B | 1080×1920 · 169.616 B | 80 |
| hero-04-mobile-540 | 540×960 · 36.940 B | 540×960 · 77.352 B | 80 |

**Escala de calidad de la Fase 2** (escritorio):

| Foto | Calidad 80 | 78 | 75 | 72 | 70 |
|:--|--:|--:|--:|--:|--:|
| 2 | 377.072 | 354.594 | 321.008 | 308.194 | **302.478** |
| 4 | 354.774 | 329.570 | **298.796** | — | — |

**Script:**
* Agrega los modos `hero-inicio-it08` (generación; calidad por foto en `HERO_IT08_CALIDAD_DESKTOP`) y `hero-inicio-it08-prevuelo`
  (solo lectura).
* El mapa `variantesIt05` deja solo `hero-01-mobile` con `[540, 828]`; las fotos 2 a 4 salen de él.

**Verificaciones manuales del desarrollador:**
* Nitidez de `hero-02-desktop.webp` (calidad 70) a 100 %, comparada con la original: aprobada [manual, desarrollador].
* Chrome en modo dispositivo con DPR 3: se pide `hero-0N-mobile.webp` (1080 px) y no la de 540 [manual, desarrollador].

## 5. `index.astro` [código]

Solo cambiaron los 3 `<picture>` de las fotos 2 a 4, en 9 líneas:
* `srcset` del `<source>` vertical: `540w, 1080w`.
* `width`/`height` del `<source>`: 1080 × 1920.
* Los 3 `alt` nuevos.

El `<img>` de escritorio (2752 × 1536), `hidden`, `loading="lazy"` y `sizes` no cambiaron. La foto 1 tampoco.

| Foto | `alt` anterior | `alt` nuevo | Estado |
|:--|:--|:--|:--|
| 2 (`:39`) | Salón de eventos ambientado con faroles, lámparas de mimbre colgantes y arreglos de paniculata y follaje sobre una mesa de madera | Mesa de evento con arreglo de flores rosadas, lilas y blancas, velas en portavelas blancos y copas moradas | Aprobado por la clienta sin cambios (10-12-2026) |
| 3 (`:50`) | Mesa de madera blanca con arreglos de gerberas, rosas, alstroemerias y claveles de colores vivos en un salón con luces cálidas | Ramo de rosas rosadas, alstroemerias amarillas y flores blancas con helechos, frente a otros arreglos florales | Aprobado por la clienta sin cambios (10-12-2026) |
| 4 (`:61`) | Florista sonriente armando un ramo en su taller de Valdivia, rodeada de flores frescas | Gato asomado entre ramos de lirios azules, tulipanes fucsia, claveles rosados y hortensias, con follaje verde detrás | Aprobado por la clienta sin cambios (10-12-2026) |

* **Valdivia o su río:** después del cambio, 2 `alt` lo nombran (`index.astro:366`, `suscripcion-taller`, y `galeria.astro:576`,
  `nmg6`) [medido]. El `alt` de la foto 4 aprobado en la It. 06 queda reemplazado por el de esta iteración (la bitácora de la
  It. 06 es registro histórico y no se edita).
* Estos 3 textos entran en la tabla consolidada de textos de la bitácora de cierre de la épica (Fase 4 de la It. 07).

## 6. Verificación

### 6.1 Compilación e invariantes [medido]

* **Build:** sin errores. `_site/` tiene 202 archivos al inicio y 201 al final, por el retiro del `-828`.
* **Invariantes en las 6 páginas:**
  * 0 `style="`, 0 `onclick` y 0 `<style`.
  * 1 `<script>` sin `src`, con SHA-256 `65a74ed8…8a67`.
  * 0 IDs duplicados y 0 `href="#"`.
* **Imágenes:** las 13 que cita el Inicio existen, y su `width`/`height` coincide con las dimensiones reales.
* **Referencias antiguas:** 0 (ni `hero-0[234]-mobile-828` ni `864w`).
* **Archivos sin uso en `public/images/inicio/`:** 0.

### 6.2 Carrusel, red y CLS [medido]

Medido navegando a la página, no en iframes, durante 23 s.

| | 1280 × 800 | 360 × 740 (DPR 1) |
|:--|:--|:--|
| Variantes pedidas | solo `-desktop` | solo `-mobile-540` |
| Foto 2 pedida a los… | 354 ms (= `loadEventEnd`) | 367 ms (= `loadEventEnd`) |
| Fotos 3 y 4 pedidas a los… | 7.362 / 14.378 ms, al entrar la anterior | 7.378 / 14.387 ms |
| Rotación | 1 → 2 → 3 → 4 → 1 | 1 → 2 → 3 → 4 |
| LCP | `hero-01-desktop.webp` (316 ms), `fetchpriority="high"` | `hero-01-mobile-540.webp` (332 ms) |
| CLS | 0 (0 desplazamientos) | 0 |

* **Movimiento reducido** (emulado, 16 s): la foto 1 queda fija, las 3 restantes con `hidden`, el control oculto (`display: none`) y
  solo se descarga `hero-01-mobile-540.webp` [render + medido].
* **Consola de la carga:** 0 errores y 0 avisos [medido].

### 6.3 Contraste del Hero [medido]

Protocolo de `DESIGN.md` §2.10 con `scripts/medir-contraste-hero.mjs` (sin modificarlo): 7 viewports × 4 fotos × 2 temas = 56 escenas,
**808 mediciones (1.120 líneas), 0 fallas** con la tarjeta en `/60`. Tinte final: **`/60`**. Claro y oscuro dan igual (bloque de
contraste fijo). Evidencia en `.playwright-mcp/it08-t3/hero-60-resultados.md`, fuera de Git.

**Peor caso por foto** (valor, viewport · escenas):

| Elemento (umbral) | Foto 1 | Foto 2 | Foto 3 | Foto 4 | Fallas |
|:--|:--|:--|:--|:--|--:|
| Florería (3) | 5,70 (740×360) · 14 | 5,96 (1280×800) · 14 | 4,73 (768×1024) · 14 | 4,99 (768×1024) · 14 | 0 |
| La Jardinera (3) | 4,56 (320×640) · 14 | 4,07 (768×1024) · 14 | 3,84 (412×915) · 14 | 4,08 (768×1024) · 14 | 0 |
| Párrafo (4,5) | 6,18 (768×1024) · 14 | 5,87 (320×640) · 14 | 4,62 (768×1024) · 14 | 5,92 (412×915) · 14 | 0 |
| Explorar Servicios (4,5) | 6,06 · 14 | 6,06 · 14 | 6,06 · 14 | 6,06 · 14 | 0 |
| Suscripción Floral (4,5) | 7,14 (740×360) · 14 | 6,09 (740×360) · 14 | 6,11 (768×1024) · 14 | 8,40 (412×915) · 14 | 0 |
| Borde contorno (3) | 4,37 (320×640) · 14 | 3,91 (1024×768) · 14 | 3,92 (768×1024) · 14 | 5,10 (412×915) · 14 | 0 |
| Ubicación (4,5; ≥ 768 px) | 6,20 (768×1024) · 6 | 11,01 (768×1024) · 6 | 5,10 (768×1024) · 6 | 8,09 (1280×800) · 6 | 0 |
| Descubrir más (4,5) | 6,55 (768×1024) · 14 | 6,27 (1280×800) · 14 | 6,00 (768×1024) · 14 | 8,54 (768×1024) · 14 | 0 |
| Contador (4,5) | 7,43 (740×360) · 14 | 6,66 (1024×768) · 14 | 6,75 (768×1024) · 14 | 6,24 (740×360) · 14 | 0 |
| Ícono pausa (3) | 7,32 (740×360) · 14 | 5,41 (768×1024) · 14 | 4,73 (740×360) · 14 | 4,22 (412×915) · 14 | 0 |
| Segmento activo (3) | 5,42 (412×915) · 14 | 4,62 (412×915) · 14 | 7,50 (740×360) · 14 | 3,83 (1024×768) · 14 | 0 |
| Anillo vs botón (3) | 6,85 (740×360) · 14 | 5,47 (768×1024) · 14 | 4,42 (768×1024) · 14 | 4,31 (412×915) · 14 | 0 |
| Anillo vs entorno (3) | 6,73 (740×360) · 14 | 5,45 (412×915) · 14 | 4,57 (768×1024) · 14 | 5,47 (320×640) · 14 | 0 |
| Anillo vs separación (3) | 14,70 · 14 | 14,70 · 14 | 14,70 · 14 | 14,70 · 14 | 0 |
| Segmentos inactivos (excepción §2.10) | 2,57 · 14 | 2,39 · 14 | 2,72 · 14 | 2,34 · 14 | 30 de 56 (excepción) |

* **La foto 3 es la más justa:** párrafo 4,62 y titular 3,84. El prevuelo calculado la anticipaba (≈ 4,2 a 4,6 en el párrafo, con la
  corrección del 7 %).
* **Anillo de foco real (DT-49):** 24 escenas (360 × 740, 768 × 1024 y 1280 × 800 × 4 fotos × 2 temas), con Tab real y
  `:focus-visible` confirmado en las 24. Mínimos: **4,26:1** contra el botón (foto 4, 360 × 740), **3,82:1** contra el entorno
  (foto 3, 768 × 1024) y **10,23:1** contra la separación. **0 de 24 escenas bajo 3:1.**
* **Banda de 2 px (dato adicional):** 2,51 a 2,82 en las 8 escenas de 360 × 740 (borde suavizado, igual que en la It. 03); medida
  1 px más afuera da ≥ 5,39.

**Header sobre las fotos** (`scripts/medir-contraste-it04.mjs` sin modificarlo; 14 escenas por foto; los enlaces de la barra solo
existen desde 1024 px):

| Elemento (4,5) | Foto 1 | Foto 2 | Foto 3 | Foto 4 |
|:--|:--|:--|:--|:--|
| Texto de marca | 8,18 (768×1024 · oscuro) | 8,96 (1280×800 · oscuro) | 7,38 (1280×800 · oscuro) | 10,45 (1280×800 · oscuro) |
| Enlace activo | 4,92 (1280×800 · claro) | 5,01 (1280×800 · claro) | 4,54 (1280×800 · oscuro) | **4,17 (1024×768 · claro) y 4,39 (1280×800 · claro)** |
| Enlaces neutros | 5,89 (1024×768 · oscuro) | 5,10 (1024×768 · oscuro) | 5,38 (1280×800 · oscuro) | 5,89 (1280×800 · claro) |
| Fallas | 0 | 0 | 0 | 2 → **excepción D-09-I08 (DT-62)** |

### 6.4 Composición [render]

* **Capturas:** «antes» en `.playwright-mcp/it08-antes/` (4 fotos a 360 × 740 y 1280 × 800) y «después» en
  `.playwright-mcp/it08-despues/` (40 capturas: 320, 360, 412, 740 × 360 y 1280 × 800, en claro y oscuro). Ambas carpetas están
  fuera de Git.
* **Gato de la foto 4:** su cara queda bajo la tarjeta en los 7 viewports; solo asoman las puntas de las orejas a 768 × 1024,
  1024 × 768 y 1280 × 800 (D-08-I08).
* **Aprobación:** la clienta aprobó las 4 fotografías (10-12-2026).

### 6.5 Prevuelo de contraste [calculado]

* **Qué es:** el modo `hero-inicio-it08-prevuelo` modela el desenfoque de 24 px, `saturate(1.5)` y el tinte mezclado en sRGB.
* **Calibración:** frente a la medición de la It. 03 sobreestima ≈ 7 % (mide el bloque y no línea por línea).
* **Uso:** reemplazó a la estimación del desarrollador, que mezclaba en luz lineal. No sustituye la medición oficial.

## 7. PageSpeed de la vista previa [medido]

* **Vista previa:** `https://1abb2175.la-jardinera.pages.dev/`. El commit servido lo confirmó el desarrollador en el panel de
  Cloudflare [manual, desarrollador]. `HEAD` = `origin/feat/refinamiento-visual` = `23764bc` [medido].
* **Método:** `node scripts/psi.mjs … 3 15`, Lighthouse 13.7.0.
* **Archivos:** `bitacora-epica-11/pagespeed/it08-vista-previa-inicio-<movil|escritorio>-cN.json`.

| Corrida | Perf | Acc | BP | SEO | CLS | LCP | Elemento LCP | Imágenes | `fetchTime` |
|:--|--:|--:|--:|--:|--:|--:|:--|--:|:--|
| Móvil c1 | 96 | 100 | 96 | 69 | 0 | 2.570 ms | `img` `hero-01-mobile-828.webp` | 9 · 548.965 B | 03:27:49 |
| Móvil c2 | 96 | 100 | 96 | 69 | 0 | 2.582 ms | ídem | 9 · 548.949 B | 03:28:14 |
| Móvil c3 | 96 | 100 | 96 | 69 | 0 | 2.582 ms | ídem | 9 · 548.949 B | 03:28:14 (= c2) |
| **Móvil, mediana** | **96** | **100** | 96 | 69 | **0** | **2.582 ms** | | 548.949 B | |
| Escritorio c1 | 100 | 100 | 96 | 69 | 0 | 654 ms | `img` `hero-01-desktop.webp` | 13 · 885.187 B | 03:28:44 |
| Escritorio c2 | 100 | 100 | 96 | 69 | 0 | 668 ms | ídem | 13 · 885.159 B | 03:29:10 |
| Escritorio c3 | 100 | 100 | 96 | 69 | 0 | 654 ms | ídem | 13 · 885.187 B | 03:28:44 (= c1) |
| **Escritorio, mediana** | **100** | **100** | 96 | 69 | **0** | **654 ms** | | 885.187 B | |

* **Frente a la referencia de la It. 07 (Fase 3):**
  * Móvil 96 → 96. Imágenes 447.806 → 548.949 B (+101.143 B, por `hero-02-mobile.webp` de 1080 px, 186.629 B, pedido tras `load`).
  * Escritorio 100 → 100. Imágenes 827.231 → 885.187 B.
  * LCP prácticamente igual.
* **Metas:** todas cumplidas (móvil ≥ 85, escritorio ≥ 95, CLS ≤ 0,1, Accesibilidad 100); ninguna mediana baja 3 puntos o más.
  BP 96 y SEO 69 son DT-28.
* **Caché de PageSpeed:** la c3 móvil repite la `fetchTime` de la c2 y la c3 de escritorio la de la c1. Hay **2 análisis
  independientes por formato**; las c3 son resultados en caché. Lo mismo pasó en la referencia de la It. 07.
* **Variante del LCP móvil:** PageSpeed usa 412 px con DPR 1,75, por eso pide `-mobile-828` para la foto 1 y `-mobile.webp`
  (1080 px) para la foto 2.

## 8. Reservas

1. Safari, Firefox y dispositivos Apple sin probar (igual que el resto de la épica).
2. El prevuelo es [calculado]; la certificación vigente es la medición de §6.3.
3. **Rutinas de escenas reconstruidas:** la It. 03 no guardó la rutina que captura las escenas, así que se reconstruyó en el
   navegador del agente: foto fija, primer plano oculto con CSS inyectado, rectángulos por línea y tema cambiado con el botón del
   sitio esperando su View Transition. La rutina del header sobre las fotos (marca, enlace activo y neutros, con sus colores
   computados) es nueva. No quedan en el repositorio.
4. **PageSpeed:** solo 2 análisis independientes por formato (las c3 vienen de la caché).
5. **Documentación:** `definicion-epica.md` no tiene una «tabla consolidada de textos» en §2.5 (esa sección es «Restricciones
   registradas»). Según su §7 y la Tarea 5 de la It. 07, la tabla consolidada va en la bitácora de cierre; los 3 `alt` quedan
   registrados en §5 de esta bitácora para que la Fase 4 los incluya.
6. **DT-62:** abierta, con destino en la Épica 12.

## 9. Entrega a la Fase 4 de la It. 07

* **Certificación del Hero del Inicio:** la vigente es la de esta iteración (§6.3: 808 mediciones, 0 fallas, `/60`; DT-49 con 4,26 /
  3,82 / 10,23). La de la Fase 2 de la It. 07 corresponde a las fotografías anteriores y no debe citarse como vigente.
* **Excepción:** citar D-09-I08 y DT-62 en el DoD de contraste de la épica.
* **Textos:** incluir los 3 `alt` de §5 (aprobados por la clienta el 10-12-2026) en la tabla consolidada de textos de la bitácora
  de cierre.
* **Regresión:** las capturas de regresión del Inicio de la It. 07 quedan desactualizadas en el Hero (fotos 2 a 4). Solo la foto 1
  es comparable con la It. 01; para las fotos 2 a 4, la referencia son las capturas «después» de esta iteración.
* **Rendimiento:** el PageSpeed de producción tras la fusión ya incluye las fotos nuevas. Referencia de vista previa: §7 (96 / 100,
  CLS 0).
* **Propuestas:** `propuestas-it08.md` (6 bloques para `DESIGN.md` y 5 para `_planificacion/README.md`). `README.md` §15 y
  `DESIGN.md` §15 de cierre van en la Fase 4.
* **Pendiente del desarrollador:** aplicar `propuestas-it08.md` en orden (de abajo hacia arriba en cada archivo).

## 10. Archivos de la Fase 3

* **Creados:** `bitacora-iteracion-08.md`, `propuestas-it08.md` y 6 JSON `pagespeed/it08-vista-previa-inicio-*`.
* **Modificados:** `definicion-epica.md` (Estado, §2.1, §5, §6 con D-10, §9 con la enmienda), `iteracion-07.md` (directiva y
  Tareas 2.1, 4 y 5), `decisiones-tecnicas.md` (nota en el ADR-004) y `estado-actual.md` (1 línea).

Mensaje de commit sugerido: `Épica 11 - Iteración 08: PageSpeed de la vista previa, bitácora, propuestas y documentos de la épica.`
