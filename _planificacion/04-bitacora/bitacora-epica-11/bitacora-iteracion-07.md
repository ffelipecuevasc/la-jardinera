# Bitácora de Ejecución - Épica 11 - Iteración 07

**Fecha de ejecución:** 09-12-2026 (Fases 1 a 3) y 10-12-2026 (Fase 4, cierre)
**Agente:** Claude Code (Opus 5.5)
**Objetivo:** Verificar el modo oscuro y la accesibilidad de todo lo cambiado en la épica, certificar el rendimiento en producción
y cerrar la Épica 11 (Refinamiento visual).

**Commits de la iteración (del desarrollador):** `18fce1c` (DT-32 y avance de las Tareas 1 y 2), `8800453` (logotipo del header a
44 px, botón de la 404 AA en oscuro, WebP de logotipo retirados y contraste del hero de Suscripción) y `fc23f9d` (PageSpeed de la
vista previa y regresión global, Fase 3). La Iteración 08 (excepcional) se ejecutó entre la Fase 3 y esta Fase 4. **Estado de `main`
[medido, 10-12-2026]:** `main` = `origin/main` = `feat/refinamiento-visual` = `origin/feat/refinamiento-visual` = `c66f1bd`; la rama no
tiene commits ausentes en `origin/main` (`git rev-list --count origin/main..origin/feat/refinamiento-visual` = 0). La fusión y el
despliegue de producción los informó el desarrollador [informado].

Etiquetas de evidencia: [medido] = cifra obtenida por programa; [render] = observado en el navegador del agente (Chrome *headless*,
`http://localhost:4331`); [código] = leído en el repositorio; [informado] = transmitido por el desarrollador; [fuente: clienta] =
aprobación de la clienta transmitida por el desarrollador.

**Nota sobre las fuentes de esta bitácora:** los informes de las Fases 2 y 3 se entregaron en el chat y no quedaron escritos en el
repositorio. Esta bitácora se apoya en lo que sí quedó: los commits, los `*-resultados.md` y las capturas de
`.playwright-mcp/it07-*` (fuera de Git), los 30 JSON `it07-vista-previa-*` y las 30 corridas de producción de esta Fase 4. Lo que
solo consta en esos informes se marca [informado]. **Nombre del archivo:** la Tarea 5 del spec pide `bitacora-cierre-epica-11.md`;
por instrucción del desarrollador para esta Fase 4, la bitácora de cierre es este archivo.

---

## 1. Resumen ejecutivo

* **Producción (`https://lajardinerafloreria.cl`, 30 corridas, Lighthouse 13.7.0):** móvil Inicio 97, Servicios 98, Suscripción
  Floral 99, Galería 100 y Contacto 100; escritorio 100 en las 5 páginas; Accesibilidad, Best Practices y SEO 100 y CLS 0 en las
  30 corridas [medido]. Todas las medianas **suben** frente al cierre de la Épica 10 (Inicio +10, Servicios +5, Suscripción +17).
* **DT-27 resuelta:** Suscripción Floral móvil 99 en producción (antes 82, LCP 4.654 → 2.188 ms) [medido].
* **DT-32 resuelta** en `navigation.js` (`18fce1c`) [código + render]. **DT-35, DT-43, DT-49 y DT-50** certificadas con cifras (§4.3).
* **Hero del Inicio:** la certificación vigente es la de la It. 08 (808 mediciones, 0 fallas con `/60`), con la excepción D-09-I08
  (DT-62). La medición de la Fase 2 de esta iteración (`it07-hero-resultados.md`) corresponde a las fotografías anteriores.
* **Caché de PageSpeed:** solo 13 de las 30 corridas son análisis independientes (§4.2). Es la principal reserva de la medición.
* **Deuda nueva:** DT-57 a DT-61 (Fase 2 y 3) y DT-62 (It. 08). Propuestas -/+ en `propuestas-it07.md`.

## 2. Línea base

| Dato | Valor |
|:--|:--|
| Cierre de la Épica 10 en producción (móvil) | Inicio 87, Servicios 93, Suscripción Floral 82, Galería 100, Contacto 100 |
| Cierre de la Épica 10 en producción (escritorio) | 99 a 100 |
| Vista previa de la It. 07, Fase 3 (`f8fd1180`, móvil / escritorio) | Inicio 96 / 100, Servicios 98 / 100, Suscripción 98 / 100, Galería 99 / 100, Contacto 99 / 100 [medido, JSON `it07-vista-previa-*`] |
| Vista previa de la It. 08 (`1abb2175`, solo Inicio) | 96 / 100, CLS 0 |
| Compilación de esta Fase 4 | `pnpm run build:cf` sin errores, 6 páginas, 201 archivos en `_site/` [medido] |

## 3. Cambios realizados (por archivo)

| Archivo | Cambio | Fase / commit |
|:--|:--|:--|
| `src/js/modules/navigation.js` | DT-32: al cruzar a ≥ 1024 px con el foco en el panel, el foco pasa al enlace equivalente de la barra (el último coincidente, para que «/» no caiga en el logotipo) o, desde la hamburguesa o sin equivalente, al botón de tema. Registra el elemento que perdió el foco en `focusout`, porque Chrome lo lleva a `body` antes o después del `change`. | Fase 2, `18fce1c` [código] |
| `src/components/SiteHeader.astro` | Enlace del logotipo con `min-h-11` (44 px de objetivo táctil). | Fase 2, `8800453` [código] |
| `src/pages/404.astro` | Botón «Volver al inicio» con `dark:text-on-primary` (AA en oscuro). | Fase 2, `8800453` [código] |
| `public/logos/la-jardinera-{blanco,original}-{88,132}.webp` | Retirados por el desarrollador (sin uso desde la It. 02). | Fase 2, `8800453` |
| `pagespeed/it07-vista-previa-*` (30 JSON) | Medición de la vista previa. | Fase 3, `fc23f9d` |
| `pagespeed/it07-produccion-*` (30 JSON) | Medición de producción. | Fase 4 (sin comitear) |
| `bitacora-iteracion-07.md`, `propuestas-it07.md`, `estado-actual.md` | Cierre de la épica. | Fase 4 (sin comitear) |

## 4. Verificación de criterios de aceptación

### 4.1 Escenarios del spec

| Escenario | Estado | Evidencia |
|:--|:--|:--|
| 1. Modo oscuro diseñado | ⚠️ Cumplido con excepción | 6 páginas en oscuro revisadas en la Fase 2 (capturas `.playwright-mcp/it07-oscuro/` y `it07-claro/`) [render, informado]. El banner del Inicio y la `FranjaBeneficios` son `primary-brand` sólido (Patrón B), más claros que `surface-container-high` en oscuro (≈ 1,52× de luminancia [informado, Fase 2]): **excepción D-A, aceptada**. Banner en oscuro medido: 49 mediciones, 0 fallas, mínimo 3,45:1 en texto grande y 4,71:1 en el párrafo (`it07-banner-oscuro-resultados.md`) [medido]. Primera visita con sistema oscuro: 🕒 sin repetir en esta épica (ADR-003 sin cambios; script del tema idéntico en las 6 páginas). |
| 2. Accesibilidad | ⚠️ Cumplido con excepción | 0 fallas AA en lo medido: hero de Suscripción 72 mediciones (`it07-hero-suscripcion-resultados.md`), modal de Servicios 76 (`it07-modal-resultados.md`), rótulo del mapa 6 (`it07-rotulo-mapa-resultados.md`), banner en oscuro 49 y hero del Inicio de la It. 08 808 [medido]. Excepción D-09-I08 (DT-62). Foco: DT-32 y DT-49 (§4.3). 44 px: logotipo `min-h-11` y flechas 48 × 48 (§4.3); footer bajo 44 px registrado como DT-58. Movimiento reducido: efectos preexistentes sin alternativa registrados como DT-60. Contraste forzado: 🕒 solo Inicio y Suscripción, manual (`it07-forced/`). |
| 3. Rendimiento | ✅ | §4.2: todas las metas cumplidas; ninguna página baja de su cifra de la Épica 10 [medido]. |
| 4. Deuda de la épica | ✅ | DT-27, DT-32, DT-35, DT-43, DT-49 y DT-50 con evidencia (§4.3). |
| 5. Cierre | ✅ | Esta bitácora y `propuestas-it07.md` entregadas. |

### 4.2 Rendimiento en producción [medido]

Método de D-07: `node scripts/psi.mjs https://lajardinerafloreria.cl/<página> <movil|escritorio> … 3 15`, ejecutado el 10-12-2026
entre 10:59 y 11:07 UTC, código de salida 0 (ningún 429). Lighthouse 13.7.0. JSON en
`bitacora-epica-11/pagespeed/it07-produccion-<página>-<movil|escritorio>-cN.json`.

| Página · dispositivo | Corrida | Perf | Acc | BP | SEO | CLS | LCP | Elemento LCP | `fetchTime` (UTC) |
|:--|:--|--:|--:|--:|--:|--:|--:|:--|:--|
| Inicio · móvil | c1 | 97 | 100 | 100 | 100 | 0 | 2.425 ms | `img` `hero-01-mobile-828.webp` | 10:59:48.73 |
| Inicio · móvil | c2 | 97 | 100 | 100 | 100 | 0 | 2.425 ms | ídem | 10:59:48.73 (= c1) |
| Inicio · móvil | c3 | 97 | 100 | 100 | 100 | 0 | 2.425 ms | ídem | 10:59:48.73 (= c1) |
| **Inicio · móvil, mediana** | | **97** | **100** | **100** | **100** | **0** | **2.425 ms** | | |
| Inicio · escritorio | c1 | 100 | 100 | 100 | 100 | 0 | 819 ms | `img` `hero-01-desktop.webp` | 11:00:33.66 |
| Inicio · escritorio | c2 | 100 | 100 | 100 | 100 | 0 | 752 ms | ídem | 11:01:00.04 |
| Inicio · escritorio | c3 | 100 | 100 | 100 | 100 | 0 | 752 ms | ídem | 11:01:00.04 (= c2) |
| **Inicio · escritorio, mediana** | | **100** | **100** | **100** | **100** | **0** | **752 ms** | | |
| Servicios · móvil | c1 | 98 | 100 | 100 | 100 | 0 | 2.048 ms | `img` `servicios/suscripcion-720.webp` | 11:01:27.38 |
| Servicios · móvil | c2 | 98 | 100 | 100 | 100 | 0 | 2.048 ms | ídem | 11:01:27.38 (= c1) |
| Servicios · móvil | c3 | 98 | 100 | 100 | 100 | 0 | 2.048 ms | ídem | 11:01:27.38 (= c1) |
| **Servicios · móvil, mediana** | | **98** | **100** | **100** | **100** | **0** | **2.048 ms** | | |
| Servicios · escritorio | c1 | 100 | 100 | 100 | 100 | 0 | 534 ms | `img` `servicios/suscripcion-400.webp` | 11:02:11.58 |
| Servicios · escritorio | c2 | 100 | 100 | 100 | 100 | 0 | 382 ms | ídem | 11:02:39.92 |
| Servicios · escritorio | c3 | 100 | 100 | 100 | 100 | 0 | 382 ms | ídem | 11:02:39.92 (= c2) |
| **Servicios · escritorio, mediana** | | **100** | **100** | **100** | **100** | **0** | **382 ms** | | |
| Suscripción Floral · móvil | c1 | 99 | 100 | 100 | 100 | 0 | 2.188 ms | `img` `suscripcion/hero-1-movil-828.webp` | 11:03:06.89 |
| Suscripción Floral · móvil | c2 | 99 | 100 | 100 | 100 | 0 | 2.188 ms | ídem | 11:03:06.89 (= c1) |
| Suscripción Floral · móvil | c3 | 99 | 100 | 100 | 100 | 0 | 2.188 ms | ídem | 11:03:06.89 (= c1) |
| **Suscripción Floral · móvil, mediana** | | **99** | **100** | **100** | **100** | **0** | **2.188 ms** | | |
| Suscripción Floral · escritorio | c1 | 100 | 100 | 100 | 100 | 0 | 709 ms | `img` `suscripcion/hero-1.webp` | 11:03:49.73 |
| Suscripción Floral · escritorio | c2 | 100 | 100 | 100 | 100 | 0 | 612 ms | ídem | 11:04:16.95 |
| Suscripción Floral · escritorio | c3 | 100 | 100 | 100 | 100 | 0 | 709 ms | ídem | 11:03:49.73 (= c1) |
| **Suscripción Floral · escritorio, mediana** | | **100** | **100** | **100** | **100** | **0** | **709 ms** | | |
| Galería · móvil | c1 | 100 | 100 | 100 | 100 | 0 | 1.053 ms | `p` «Una exposición visual de nuestros trabajos más r…» | 11:04:46.11 |
| Galería · móvil | c2 | 100 | 100 | 100 | 100 | 0 | 1.053 ms | ídem | 11:04:46.11 (= c1) |
| Galería · móvil | c3 | 100 | 100 | 100 | 100 | 0 | 1.053 ms | ídem | 11:04:46.11 (= c1) |
| **Galería · móvil, mediana** | | **100** | **100** | **100** | **100** | **0** | **1.053 ms** | | |
| Galería · escritorio | c1 | 100 | 100 | 100 | 100 | 0 | 302 ms | `p` «Una exposición visual…» | 11:05:34.36 |
| Galería · escritorio | c2 | 100 | 100 | 100 | 100 | 0 | 302 ms | ídem | 11:05:34.36 (= c1) |
| Galería · escritorio | c3 | 100 | 100 | 100 | 100 | 0 | 302 ms | ídem | 11:05:34.36 (= c1) |
| **Galería · escritorio, mediana** | | **100** | **100** | **100** | **100** | **0** | **302 ms** | | |
| Contacto · móvil | c1 | 100 | 100 | 100 | 100 | 0 | 1.052 ms | `p` «Ya sea para agendar una reunión, cotizar tu event…» | 11:06:21.43 |
| Contacto · móvil | c2 | 100 | 100 | 100 | 100 | 0 | 1.052 ms | ídem | 11:06:21.43 (= c1) |
| Contacto · móvil | c3 | 100 | 100 | 100 | 100 | 0 | 1.052 ms | ídem | 11:06:21.43 (= c1) |
| **Contacto · móvil, mediana** | | **100** | **100** | **100** | **100** | **0** | **1.052 ms** | | |
| Contacto · escritorio | c1 | 100 | 100 | 100 | 100 | 0 | 461 ms | `p` «Ya sea para agendar una reunión…» | 11:07:12.75 |
| Contacto · escritorio | c2 | 100 | 100 | 100 | 100 | 0 | 461 ms | ídem | 11:07:12.75 (= c1) |
| Contacto · escritorio | c3 | 100 | 100 | 100 | 100 | 0 | 461 ms | ídem | 11:07:12.75 (= c1) |
| **Contacto · escritorio, mediana** | | **100** | **100** | **100** | **100** | **0** | **461 ms** | | |

**Comparación de medianas de Performance:**

| Página | Móvil Épica 10 | Vista previa It. 07 | Vista previa It. 08 | **Producción It. 07** | Escritorio Épica 10 → producción |
|:--|--:|--:|--:|--:|:--|
| Inicio | 87 | 96 | 96 | **97** (+10) | 99–100 → 100 |
| Servicios | 93 | 98 | — | **98** (+5) | 99–100 → 100 |
| Suscripción Floral | 82 | 98 | — | **99** (+17) | 99–100 → 100 |
| Galería | 100 | 99 | — | **100** (=) | 99–100 → 100 |
| Contacto | 100 | 99 | — | **100** (=) | 99–100 → 100 |

* **Pisos:** móvil ≥ 85 ✅ (mínimo 97), escritorio ≥ 95 ✅ (100), CLS ≤ 0,1 ✅ (0 en las 30), Accesibilidad, BP y SEO 100 ✅ (30 de 30).
  Ninguna mediana baja; ninguna diferencia de 3 puntos o más hacia abajo frente a la Épica 10 ni frente a las vistas previas.
* **Corridas idénticas (caché de PageSpeed):** las 3 corridas móviles de las 5 páginas comparten `fetchTime` (c2 y c3 en caché), y
  en escritorio Galería y Contacto también; Inicio y Servicios tienen 2 análisis (c3 = c2) y Suscripción 2 (c3 = c1). **Análisis
  independientes: 13 de 30** (5 móviles y 8 de escritorio). Las medianas móviles son, en rigor, un solo análisis por página.

### 4.3 Deuda de la épica

| DT | Estado final | Evidencia |
|:--|:--|:--|
| DT-27 | ✅ Resuelta | Suscripción Floral móvil 99 / 99 / 99 en producción (1 análisis independiente), LCP 2.188 ms con `hero-1-movil-828.webp`; antes 82 / 82 / 82 y LCP 4.654 ms (Épica 10) [medido]. Vista previa It. 07: 98. |
| DT-32 | ✅ Resuelta | `navigation.js` (`18fce1c`) [código]. Capturas antes / después en `.playwright-mcp/it07-dt32/`: antes, foco en `body` a 1280 px; después, foco en el enlace de la barra y, desde la hamburguesa, en el botón de tema [render, Fase 2]. Sin reabrir SM-02 ni DT-34 [informado, Fase 2]. Deuda inversa (1280 → 768 px con foco en la barra): DT-57. |
| DT-35 | ✅ Resuelta (certificada) | CLS del Inicio móvil 0 en c1, c2 y c3 de producción (las 3 son el mismo análisis) y 0 en el escritorio (2 análisis); ninguna corrida del Inicio registra «Web font loaded» (búsqueda de texto en los 6 JSON: 0) [medido]. Con la vista previa de la It. 07 (3) y la It. 08 (6), el Inicio suma corridas con CLS 0 sin ningún desplazamiento desde el respaldo métrico de la It. 01. Reserva: pocos análisis independientes; el defecto era intermitente (1 de cada 3 a 6). |
| DT-43 | ✅ Certificada | Lighthouse no pide los íconos del navegador: 0 apariciones de `favicon`, `icono-192` o `apple-touch-icon` en los 30 JSON [medido]. Bytes en disco y en `_site/`: `favicon.ico` 2.823 B, `icono-192.png` 28.893 B y `apple-touch-icon.png` 20.290 B, idénticos a la It. 02 (2.823 / 28.893 / 20.290) [medido]. |
| DT-49 | ✅ Resuelta | Inicio: certificación de la It. 08, 24 de 24 escenas con Tab real, mínimos 4,26:1 contra el botón, 3,82:1 contra el entorno y 10,23:1 contra la separación [medido]. Suscripción Floral: medición oficial con Tab real de la Fase 2 (`it07-dt49-resultados.md`, 24 escenas, `:focus-visible` confirmado en las 24): **3,57:1 contra la corona (entorno) y 4,11:1 contra el botón**, 0 de 24 bajo 3:1 [medido]. Reemplaza el 4,23:1 de la It. 05 (medido sin Tab real). |
| DT-50 | ✅ Resuelta | Flechas de la Galería del Inicio (4 enlaces `a[aria-label$="en la Galería"]`): **48 × 48 px en los 7 viewports** (320×640, 360×800 en lugar de 360×740, 412×915, 768×1024, 740×360, 1024×768 y 1280×800), medido de nuevo en esta Fase 4 en `localhost:4331` [render + medido]. |

**Fuentes frente a la Tarea 0 de la It. 01** (`resourceSize` sumado de los `.woff2` de `network-requests`, c1 de cada página) [medido]:

| Página | It. 01, Tarea 0 (con Noto Serif Display) | Producción It. 07 (`resourceSize`) | `transferSize` | Diferencia |
|:--|--:|--:|--:|--:|
| Inicio | 253.472 B | 253.472 B | 258.074 B (móvil) / 258.116 B (escritorio) | 0 |
| Servicios, Galería, Contacto | 143.152 B | 95.216 B | 97.543 B | −47.936 B (la cursiva de Noto Serif ya no se pide: sin `✦`) |
| Suscripción Floral | 182.784 B | 134.848 B | 137.944 B | −47.936 B |

`transferSize` supera a `resourceSize` en 2.327 a 4.644 B por página (cabeceras HTTP).

**DT-28 (Best Practices en producción):** BP 100 y auditoría `errors-in-console` con puntaje 1 en las 30 corridas [medido]. La
consola local (`localhost:4331`, Inicio, 7 viewports) dio 0 errores y 0 avisos [render].

**DT-52** (re-centrado del carrusel de Servicios con Tab): **no se corrigió** en la It. 07; sigue abierta y se propone «Por decidir».

### 4.4 Definition of Done de la épica (`definicion-epica.md` §7)

| Casilla | Estado | Evidencia |
|:--|:--|:--|
| Propuestas -/+ aplicadas y `DESIGN.md` §15 con el registro | ⚠️ Parcial | Propuestas de las It. 01 a 08 aplicadas por el desarrollador hasta `c66f1bd` [código: `DESIGN.md` §15 llega a la It. 08]. Falta aplicar `propuestas-it07.md` (incluye la entrada de la It. 07 en §15). |
| Defectos vigentes de §2.2 corregidos | ✅ | Bitácoras de las It. 01 a 06 y 08; regresión global de la Fase 3 [render, informado]. |
| DT-27, 32, 35, 43, 49 y 50 | ✅ | §4.3. |
| 0 sobretítulos sobre encabezados, 0 `✦`, 0 `font-light` en cuerpo | ⚠️ | 0 `✦` en `src/` y `_site/` [medido, It. 05b]. La Galería conserva sus sobretítulos (desviación aprobada, It. 05b). |
| Contraste AA en render real, ambos temas, hero (§2.10) y anillos ≥ 3:1 | ⚠️ Con excepción | Hero del Inicio de la It. 08: 808 mediciones y 0 fallas; anillos ≥ 3:1 (§4.3). Excepción **D-09-I08 / DT-62** (enlace activo sobre la foto 4 en claro, 4,17 y 4,39:1). Excepción documentada de los segmentos inactivos (§2.10). |
| Sello de origen legible en ambos temas | ✅ | It. 06: 5,61 / 6,88:1 en el footer y 6,06 / 8,07:1 en Suscripción y la 404 [medido]. |
| Textos con aprobación de la clienta | ✅ | Tabla consolidada en §4.6. |
| Sin regresiones de estructura | ⚠️ | Regresión global de la Fase 3 [render, informado]; reserva DT-61 (5 de 7 viewports sin captura de la It. 01) y capturas del Hero del Inicio desactualizadas por la It. 08. |
| 6 páginas × 7 viewports × 2 temas | ✅ | Fases 2 y 3 (`.playwright-mcp/it07-claro/`, `it07-oscuro/`) [render, informado]. |
| Invariantes de `AGENTS.md` §5 | ✅ | `_site/` de esta Fase 4, 6 páginas: 0 `style="`, 0 `onclick`, 0 `<style`, 1 `<script>` sin `src` y 0 `href="#"` [medido]. |
| Metas de D-07 en producción | ✅ | §4.2. |

### 4.5 Modo oscuro y accesibilidad (resumen)

* **Oscuro:** superficies en su rampa y rosa como acento revisados en la Fase 2 [render, informado]; banner y franja: excepción D-A.
  Botón de la 404 corregido a `dark:text-on-primary` (`8800453`).
* **Teclado y foco:** DT-32 resuelta; DT-49 con Tab real en ambos heros; foco del carrusel de Servicios: DT-52 abierta.
* **44 px:** logotipo del header con `min-h-11` (`8800453`); flechas 48 px (DT-50); enlaces del footer de 20 a 29 px (DT-58) y
  tarjetas colapsadas de la Galería de 33 a 40 px a 320 y 360 px (DT-59), ambos preexistentes.
* **Movimiento reducido:** el hero del Inicio queda fijo (It. 08 §6.2); efectos preexistentes sin alternativa: DT-60.
* **Contraste forzado:** solo Inicio y Suscripción, revisión manual (`it07-forced/suscripcion-1280-forced.jpeg`).

### 4.6 Textos aprobados por la clienta (tabla consolidada)

| Iteración | Texto | Ubicación | Aprobación |
|:--|:--|:--|:--|
| It. 06 | Textos de la §1.3 de la It. 06 (voz del sur) | Inicio, Suscripción y otras | [fuente: clienta, D-01-I06; detalle en `bitacora-iteracion-06.md`] |
| It. 06 | 41 `alt` reescritos (DT-42), con exactamente 3 que nombraban Valdivia o el río | Inicio, Servicios, Suscripción, Galería | [fuente: clienta; detalle en `bitacora-iteracion-06.md`] |
| It. 06 | Sello de origen de Valdivia (texto del sello) | Footer, Suscripción y 404 | [fuente: clienta; It. 06] |
| It. 05b | 404: «Conversemos» retirado; `Ramita` en la 404 | `404.astro`, `contacto.astro` | [informado, It. 05b] |
| It. 08 | Foto 2: «Mesa de evento con arreglo de flores rosadas, lilas y blancas, velas en portavelas blancos y copas moradas» | `index.astro:39` | [fuente: clienta, 10-12-2026, sin cambios] |
| It. 08 | Foto 3: «Ramo de rosas rosadas, alstroemerias amarillas y flores blancas con helechos, frente a otros arreglos florales» | `index.astro:50` | [fuente: clienta, 10-12-2026] |
| It. 08 | Foto 4: «Gato asomado entre ramos de lirios azules, tulipanes fucsia, claveles rosados y hortensias, con follaje verde detrás» (reemplaza el `alt` de la foto 4 aprobado en la It. 06) | `index.astro:61` | [fuente: clienta, 10-12-2026] |

Tras la It. 08, **2** `alt` nombran Valdivia o su río (`index.astro:366` y `galeria.astro:576`) [medido, It. 08].

## 5. Desviaciones, hallazgos y deuda

### 5.1 Excepciones aceptadas

| ID | Excepción | Decisión |
|:--|:--|:--|
| D-A (It. 07) | Banner del Inicio y `FranjaBeneficios` en Patrón B: en oscuro, `primary-brand` sólido queda ≈ 1,52× más claro que `surface-container-high`, contra el Escenario 1. Se conserva por identidad de marca; su texto pasa AA en oscuro (49 mediciones, 0 fallas). | Aceptada [informado, Fase 2] |
| D-09-I08 / DT-62 | Enlace activo del header sobre la foto 4, tema claro, 4,17:1 (1024×768) y 4,39:1 (1280×800). | Aceptada (10-12-2026); destino Épica 12 |

### 5.2 Deuda abierta

| DT | Descripción | Severidad | Destino propuesto |
|:--|:--|:--|:--|
| DT-52 | Carrusel de Servicios bajo 768 px: Tab no re-centra tarjetas parcialmente visibles. | Baja | Por decidir |
| DT-53 | Recorte del hero de Suscripción a 320×640. | Media | Por decidir |
| DT-54 | `alt` de la modal de Servicios. | Baja | Por decidir |
| DT-55 | Foto de Condolencias. | Baja | Por decidir con la clienta |
| DT-56 | Adjetivos de calidad en `alt` (opcional). | Baja | Posterior (opcional) |
| DT-57 | De 1280 a 768 px con el foco en la barra de escritorio, el foco cae en `body` (inverso de DT-32). | Baja | Por decidir |
| DT-58 | Enlaces del footer de 20 a 29 px de alto en móvil (preexistente). | Baja | Por decidir |
| DT-59 | Tarjetas colapsadas del acordeón de la Galería de 33 a 40 px de ancho a 320 y 360 px (preexistente). | Baja | Por decidir |
| DT-60 | Zoom y flecha al pasar el cursor, desplazamiento suave de las reseñas y barrido de la View Transition sin alternativa de movimiento reducido (preexistentes). | Baja | Por decidir |
| DT-61 | Regresión: 5 de los 7 viewports sin captura de referencia de la It. 01. | Baja | Registro (sin acción) |
| DT-62 | Excepción D-09-I08. | Baja | Épica 12 |

### 5.3 Reservas

1. Safari, Firefox y dispositivos Apple sin probar en toda la épica.
2. `forced-colors: active` revisado solo en Inicio y Suscripción, de forma manual.
3. Primera visita con sistema oscuro (sin destello, ADR-003) no repetida en esta épica.
4. Favicon en pestaña oscura: los tallos se ven poco (limitación conocida de la It. 02, `DESIGN.md` §5).
5. Capturas de regresión del Inicio de la Fase 3 desactualizadas en el Hero: solo la foto 1 es comparable con la It. 01; para las
   fotos 2 a 4, la referencia son las capturas «después» de la It. 08.
6. PageSpeed de producción: 13 análisis independientes de 30 (§4.2).
7. Los informes de las Fases 2 y 3 no quedaron en el repositorio; lo que solo consta en ellos se marca [informado].

## 6. Archivos modificados y propuestas para archivos protegidos

* **Creados en la Fase 4:** `bitacora-iteracion-07.md`, `propuestas-it07.md` y 30 JSON `pagespeed/it07-produccion-*`.
* **Modificados:** `estado-actual.md` (1 línea).
* **Propuestas:** `propuestas-it07.md` (`DESIGN.md`, `_planificacion/README.md` y `README.md`), para aplicar de abajo hacia arriba
  en cada archivo.

## 7. Mensaje de commit sugerido

`Épica 11 - Iteración 07: modo oscuro, accesibilidad y cierre del refinamiento visual.`
