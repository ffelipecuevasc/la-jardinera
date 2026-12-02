# Bitácora de Ejecución - Épica 10 - Iteración 03

**Fecha de ejecución:** 30-11-2026 a 02-12-2026 (corridas de PageSpeed entre las 16:07 y las 16:20, hora de Chile;
`analysisUTCTimestamp` de 19:07 a 19:20 UTC del 30-11-2026)
**Agente:** Claude Code
**Objetivo:** Fuentes y CSS que bloquean el renderizado: fuentes autoalojadas con `@font-face` y `preload`, sin la hoja
de Google Fonts (D-01 a D-04).
**Estado:** ✅ Completada con reservas (render comparado solo en 360×740 y 1280×800, no en los 7 viewports; el «después»
de PageSpeed y el CLS del Inicio móvil se miden en la Tarea 0 de la It. 04; 40 pares móviles de la It. 02 siguen sin
comparar, §5).

Rótulos: **[medido]** = cifra de un JSON de la API de PageSpeed Insights o de una medición local (build, archivos,
script); **[código]** = leído del HTML compilado o de las fuentes; **[render]** = observado en el navegador del agente
sobre la vista previa local; **[inferido]** = deducción sin medición directa.

## 1. Resumen ejecutivo

* Las fuentes dejan Google Fonts: 6 archivos WOFF2 variables (Montserrat v31 normal y cursiva, latín y latín extendido;
  Noto Serif v33 normal y cursiva, latín) en `public/fonts/`, con su licencia SIL OFL [medido].
* 6 reglas `@font-face` en `src/css/input.css` con rangos de peso idénticos al CSS de Google (Montserrat 300–700 normal,
  400–700 cursiva; Noto Serif 400–600), `font-display: swap` y `unicode-range` copiado tal cual [código].
* `BaseLayout.astro`: sin `preconnect` ni hoja de Google; `preload` de Montserrat normal y Noto Serif normal (latín) en
  las 6 páginas y de Montserrat cursiva solo con `paginaActiva === 'inicio'` [código].
* 0 peticiones a `fonts.googleapis.com` y `fonts.gstatic.com`; cada fuente se descarga una sola vez [render].
* Geometría del Inicio idéntica al centésimo de píxel (h1, párrafo, `<em>`, «Flores frescas»); 14 de 24 capturas
  idénticas byte a byte y las otras 10 explicadas (§4.2). Aprobación visual del desarrollador: 02-12-2026.
* Tarea 2: el CSS propio (46.947 B) no es el cuello de botella; las fuentes sí (§2.3). Sin cambios en el CSS fuera de
  `@font-face`.
* Script del tema `5b490c26…` (717 caracteres) sin cambios en las 6 páginas [medido].

## 2. Línea base (estado previo)

### 2.1 Paso 0 y Tarea 0.1: PageSpeed en la vista previa `5061b4af` [medido]

Lighthouse 13.6.0, API v5, 3 corridas por combinación (30 en total, prefijo `it03-vista-previa-<página>-<estrategia>`).
Es a la vez el «después» de la It. 02 y el «antes» de esta iteración. BP 96 y SEO 69 en todas (vista previa, DT-28).

| Página | Móvil Perf | Móvil LCP (ms) | Móvil FCP (ms) | Escritorio Perf | Escritorio LCP (ms) |
|:--|:--|:--|:--|:--|:--|
| Inicio | 78 / 78 / 81 → 78 | 4.807 | 1.855 | 98 / 98 / 99 → 98 | 1.088 |
| Servicios | 89 / 90 / 90 → 90 | 3.475 | 1.510 | 100 | 758 |
| Suscripción Floral | 76 | 7.248 | — | 95 / 96 / 97 → 96 | 1.433 |
| Galería | 99 | 1.714 | — | 100 | 461 |
| Contacto | 99 | 1.511 | — | 100 | 408 |

* **Condición de reversión de Servicios (Paso 0.1):** LCP móvil 3.650 / 3.475 / 3.475 ms, mediana 3.475 ms < 4.843 ms:
  no se revierte.
* Frente a la línea base de la It. 02 (`df62ce5d`), mediana de Performance móvil: Inicio 80 → 78, Servicios 82 → 90,
  Suscripción Floral 76 → 76, Galería 97 → 99, Contacto 99 → 99. Escritorio: 98 → 98, 98 → 100, 93 → 96, 100, 100.
* CLS móvil: Inicio 0 / 0 / 0,074; Contacto 0,048; Galería 0,02 / 0 / 0,021; Servicios 0,004.

### 2.2 Por qué el Inicio móvil no mejoró en la It. 02

Performance móvil 80 → 78 y LCP 4.763 → 4.807 ms [medido]. Las 3 corridas (78 / 78 / 81) muestran que la diferencia
está dentro del ruido entre corridas. [inferido] El LCP del Inicio móvil lo domina el retraso de renderizado y el
bloqueo (hoja de Google Fonts de 751 a 780 ms en móvil, §2.3), no los bytes de la imagen; los cambios de la It. 02
afectaron sobre todo imágenes posteriores al LCP (logotipo, fotos 2 a 4 del carrusel).

### 2.3 Tareas 0.3 y 2: bloqueo del renderizado [medido, `render-blocking-insight` y `network-requests`]

* Móvil (15 corridas): la hoja de Google Fonts bloquea 751 a 780 ms (2.316 B transferidos); el CSS propio, 151 a 325 ms
  (~10,7 KB transferidos). Ahorro estimado de FCP: 150 a 750 ms. Escritorio: fuentes 201 a 230 ms, CSS ≤ 66 ms.
* **Conclusión de la Tarea 2:** el CSS propio (46.947 B en `_site/_astro/BaseLayout.CkTHFWtT.css`) no es el cuello de
  botella; no se proponen cambios en él.
* Fuentes por página (móvil c1, transferido): Inicio 6 peticiones, 2.316 B de hoja + 229.556 B de WOFF2; Servicios,
  Galería y Contacto 4 peticiones, 2.316 + ~122.588 B; Suscripción Floral 5 peticiones, 2.316 + 160.520 B. Prioridad
  VeryHigh; terminan entre 300 y 600 ms en móvil.
* El Inicio carga además Montserrat de latín extendido (69.036 B) por la «ę» (U+0119) de una reseña.

### 2.4 Tarea 0.2: uso de estilos [código + render]

Los 12 estilos se usan: Montserrat 300/400/500/600/700 normal; cursiva 600 (modales de Servicios, `<strong><em>`) y 700
(Suscripción Floral); el `<em>` del hero se calcula como Montserrat 300 cursiva y lo resuelve la cara cursiva de 400
(Google no declara 300 cursiva). Noto Serif 400/600 normal y cursiva (600 cursiva en los números de la Galería).

### 2.5 CLS del Inicio móvil (DT-35) [medido + inferido]

En la corrida c3 (CLS 0,074) el FCP se observó a los 253 ms, antes de que terminaran las fuentes (199 a 265 ms); en c1 y
c2 el FCP llegó después de las fuentes y no hubo desplazamiento. Es compatible con un desplazamiento por cambio de
fuente [inferido]; la API no informa la causa. Por D-04 c) no se aplica `size-adjust` ahora.

### 2.6 Tarea 0.4: capturas y base numérica

24 capturas de pantalla visible en `.playwright-mcp/it03-antes/` (6 tomas × 360×740 y 1280×800 × claro y oscuro), con
movimiento reducido emulado (carrusel en la foto 1) y tema cambiado con `#theme-toggle-btn`. Base numérica del Inicio en
1280×800 claro con las fuentes listas, en §4.1.

## 3. Cambios realizados (por archivo)

| Archivo | Cambio |
|:--|:--|
| `public/fonts/*.woff2` (6) | Nuevos: descargados por el desarrollador desde las URL del CSS de Google (§3.1). |
| `public/fonts/OFL-montserrat.txt`, `OFL-noto-serif.txt` | Nuevos: licencia SIL Open Font License 1.1. |
| `src/css/input.css` | 6 `@font-face` tras `@tailwind utilities;` (BOM y CRLF conservados). |
| `src/layouts/BaseLayout.astro` | Quita 2 `preconnect` y la hoja de Google; agrega 2 `preload` y 1 condicional al Inicio. |

### 3.1 Archivos de fuente [medido: `sha256sum`; ejes, estilo y versión con fontTools]

Todos son WOFF2 (`wOF2`) variables con un único eje `wght` 100–900, que cubre los rangos declarados.

| Archivo | Bytes | Estilo | Glifos | Versión | SHA-256 |
|:--|--:|:--|--:|:--|:--|
| `montserrat-v31-latin.woff2` | 37.956 | normal | 232 | v31 · 9.000 | `06b16db7a969135d48d38c49183be7fb88d4452e2a3011957c7851941f4e4879` |
| `montserrat-v31-latin-ext.woff2` | 70.688 | normal | 632 | v31 · 9.000 | `54d9a78b7ff60b689ad9f3017ffac8547b5d871afec733f6c1c3ae36577ee504` |
| `montserrat-italic-v31-latin.woff2` | 39.632 | cursiva (−11,3°) | 232 | v31 · 9.000 | `0eb22e3d769a66a92dbd82e3aefa5740e5bc21afa4485f62f92b22656d49182a` |
| `montserrat-italic-v31-latin-ext.woff2` | 74.892 | cursiva (−11,3°) | 632 | v31 · 9.000 | `9f7c3dc0c1fdbc8b09d53d1beb4aca048a5aff376ac5423878e03e83e89a7fe8` |
| `noto-serif-v33-latin.woff2` | 36.756 | normal | 232 | v33 · 2.015 | `46281456234014ceb2a79bff447245de0f76b8d803be0738972ed374c3206c5b` |
| `noto-serif-italic-v33-latin.woff2` | 47.936 | cursiva (−12°) | 232 | v33 · 2.013 | `a1a6ebee6d69b2628ac102f55cb447135643a5401ae92eb77f4e2c6888dfce22` |
| `OFL-montserrat.txt` | 4.400 | — | — | — | `8b7141c03fa4f8d44e6345d5d4931709290f0f67875e452e95ac1fd3a027802e` |
| `OFL-noto-serif.txt` | 4.396 | — | — | — | `cee9892f9f0cc8fe882c9e9537ee6a89621d86ee7ceaf70b02e2b2b1c25c061a` |

* **Versión interna de Noto Serif:** la cursiva declara 2.013 y la normal 2.015, aunque Google sirve ambas como v33. Es
  así en origen; no afecta el render medido (§4.1).
* **Origen:** las URL de `fonts.gstatic.com` son las del CSS que Google entrega a Edge; coinciden con las de
  `referencia/it03-google-fonts.css` (CSS leído por el desarrollador). Chrome (Lighthouse) recibe otros nombres de archivo.
* **Licencia:** Montserrat y Noto Serif se publican bajo SIL OFL 1.1, que permite redistribuirlas e incluirlas en un
  sitio; el texto de la licencia viaja junto a los archivos en `public/fonts/`.

### 3.2 CSS de Google que se reproduce (`referencia/it03-google-fonts.css`, 30.562 B, 72 `@font-face`) [código]

Montserrat v31: normal 300, 400, 500, 600, 700; cursiva 400, 600, 700. Noto Serif v33 (`font-stretch: 100%`): normal y
cursiva 400, 600. Todas con `font-display: swap`. `unicode-range` tal cual:

* **`latin`** (Montserrat normal y cursiva, Noto Serif normal y cursiva):
  `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`
* **`latin-ext`** (Montserrat normal y cursiva):
  `U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF`

Los subconjuntos cirílico, vietnamita y griego de Google no se alojan: el sitio no usa esos caracteres [inferido de la
Tarea 0.3: ninguna página los pidió].

### 3.3 Cómo se reproducen los 12 estilos

Google declara una regla por peso que apunta al mismo archivo variable; aquí se usa una regla por archivo con rango de
peso: Montserrat normal `300 700`, Montserrat cursiva `400 700`, Noto Serif normal y cursiva `400 600`. Como la cursiva
de Montserrat parte en 400, el 300 cursiva sigue resolviéndose con la cara de 400, igual que con Google (D-02 a).

## 4. Verificación de criterios de aceptación

| Criterio | Estado | Evidencia |
|:--|:--|:--|
| Build sin errores ni advertencias nuevas | ✅ | [medido] `pnpm run build:cf`, 6 páginas; CSS 48.856 B con 6 `@font-face`; `_site/fonts/` con 8 archivos. |
| Script del tema intacto | ✅ | [medido] SHA-256 `5b490c26…`, 717 caracteres, en las 6 páginas. |
| Cero JS y CSS en línea | ✅ | [código] 0 `style=`, 0 `<style>`, 1 `<script>` sin `src` por página. |
| 0 peticiones a Google Fonts | ✅ | [código] 0 `fonts.g` en `_site/*.html`; [render] 5 peticiones `/fonts/…` en el Inicio, ninguna externa. |
| `preload` usado y sin descarga doble | ✅ | [render] en el Inicio las 3 precargas llegan por `link` y no se repiten; Noto Serif cursiva y Montserrat latín extendido llegan por `css`. 2 `preload` en las otras 5 páginas [código]. |
| Consola limpia | ✅ | [render] 0 errores y 0 advertencias en las navegaciones posteriores al build. |
| Escenario 2: tipografía igual | ✅ con reserva | [render] geometría idéntica (§4.1) y capturas en 360×740 y 1280×800, ambos temas (§4.2). Los otros 5 viewports quedan 🕒 PENDIENTE (§5). |
| Escenario 1: bloqueo baja respecto de la It. 01 | 🕒 PENDIENTE | Sin puntajes locales (D-03 de la épica): se mide en la Tarea 0 de la It. 04, sobre el despliegue del push. |
| Escenario 3: CLS del Inicio móvil | 🕒 PENDIENTE | DT-35 no concluyente (§2.5); D-04 c): se mide en la Tarea 0 de la It. 04 y, si persiste, se aplica a). |
| `fx-starlight` y transición del tema | ✅ por código | [código] sin cambios en sus clases ni en su CSS; [render] el titular «La Jardinera» del header se ve igual en las 24 capturas. La transición animada no se grabó. |

### 4.1 Base numérica del Inicio (1280×800, claro, `document.fonts.ready`) [render]

| Elemento | Antes (Google) | Después (autoalojadas) | Estilo calculado |
|:--|:--|:--|:--|
| `<h1>` | 622,30 × 72,00 | 622,30 × 72,00 | Noto Serif 600 normal |
| Párrafo del hero | 672,00 × 87,75 | 672,00 × 87,75 | Montserrat 300 normal |
| `<em>` del hero | 663,08 × 80,50 | 663,08 × 80,50 | Montserrat 300 cursiva (cara 400–700) |
| «Flores frescas» | 296,45 × 65,00 | 296,45 × 65,00 | Noto Serif 400 cursiva |

Altura total del Inicio y posición de la sección «Flores frescas» (con las fuentes cargadas), frente a las capturas
completas de `it02-despues/`:

| Viewport (claro) | Alto de página It. 02 | Alto de página It. 03 | Inicio de la sección It. 03 | Borde de la sección en la captura It. 02 |
|:--|--:|--:|--:|:--|
| 1280×800 | 5.982 | 5.982 | 1.823,25 | misma fila (1.823) |
| 360×740 | 9.855 | 9.855 | 3.925,75 | misma fila (3.925) |

[medido] Dentro de la sección, a 1280 no hay ningún píxel con diferencia mayor que 15; a 360 solo difiere la foto, que
en la captura nueva no alcanzó a cargar (carga diferida, la caja mide lo mismo). No hay diferencia real de altura.

### 4.2 Capturas antes/después (`.playwright-mcp/it03-antes/` y `it03-despues/`) [medido con PIL]

| Captura | 360 claro | 360 oscuro | 1280 claro | 1280 oscuro |
|:--|:--|:--|:--|:--|
| Inicio, hero | ≈ ruido | ≈ ruido | idéntica | idéntica |
| Inicio, «Flores frescas» | ≈ desfase 2 px | ≈ desfase 2 px | ≈ desfase 28 px | ≈ desfase 28 px |
| Servicios | idéntica | idéntica | idéntica | idéntica |
| Suscripción Floral | idéntica | idéntica | idéntica | idéntica |
| Galería | idéntica | idéntica | fotograma de video | fotograma de video |
| Contacto | botón de tema | idéntica | idéntica | idéntica |

* **«Flores frescas»:** al corregir el desfase vertical, diferencia máxima de 1 a 6 sobre 255 y 0 píxeles sobre 15. Como
  la altura de la página y la posición de la sección son iguales (§4.1), el desfase es de la posición de desplazamiento
  al tomar la captura [inferido: en el «antes» se desplazó antes de que llegaran las fuentes de Google].
* **Hero 360:** 110 píxeles con diferencia máxima de 39 sobre 255 detrás del panel con desenfoque [inferido: ruido del
  desenfoque].
* **Galería 1280:** solo la franja de videos (y = 690–720), con otro fotograma (igual que en la It. 02).
* **Contacto 360 claro:** solo un área de 18 × 18 px en el botón de tema (estado de foco tras el clic con que se cambió
  el tema).

### 4.3 Bytes de fuentes antes/después (método de la It. 01: bytes por recurso y por página)

* **Antes** [medido, `network-requests`, `inicio-movil-c1`]: hoja de Google 2.316 B + 229.556 B de WOFF2 transferidos
  (6 peticiones, 2 orígenes externos). Servicios, Galería y Contacto: 2.316 + ~122.588 B.
* **Después** [medido en disco, archivos pedidos por el Inicio en el render local]: 37.956 + 36.756 + 39.632 + 47.936 +
  70.688 = 232.968 B en 5 peticiones al mismo origen, sin hoja externa. Los bytes transferidos por Chrome se medirán con
  PageSpeed en la It. 04: Chrome recibía de Google archivos distintos a los de Edge, así que la comparación exacta queda
  para esa medición.
* CSS propio: 46.947 B → 48.856 B (+1.909 B por las 6 reglas `@font-face`) [medido].

## 5. Desviaciones, hallazgos y deuda detectada fuera de alcance

* **Hook (sin otra vía):** `browser_evaluate` con un `fetch` a `fonts.googleapis.com` fue bloqueado por
  `limitar-playwright-a-local.mjs` («URL fuera del servidor local»). Se detuvo el trabajo y el desarrollador entregó el
  CSS en `referencia/it03-google-fonts.css`.
* **Descarga de fuentes:** la hizo el desarrollador (AGENTS.md §3.5); el agente entregó las URL y verificó los archivos.
* **Herramientas fuera del repositorio:** Python de Anaconda con fontTools 4.51.0 (ejes, estilo, glifos y versión de los
  WOFF2) y PIL/Pillow (comparación de capturas píxel a píxel); `sha256sum` de Git Bash; `jq` de Anaconda para los JSON de
  PageSpeed. Se ejecutaron con `python -I -c` sobre archivos del proyecto; no se instaló nada ni se agregaron
  dependencias.
* **Render en 7 viewports:** la Tarea 3.2 pide 7 viewports × 2 temas; se compararon solo 360×740 y 1280×800 (con la
  geometría idéntica como respaldo). 320×640, 412×915, 768×1024, 740×360 y 1024×768 quedan 🕒 PENDIENTE.
* **Reserva heredada de la It. 02:** 40 pares de capturas móviles (`it02-antes/` frente a `it02-despues/`) siguen sin
  comparación uno a uno: `Read` reduce las capturas completas móviles a 73–120 px de ancho. En el Paso 0.2 se revisaron
  los 16 pares de 360×740 y 1280×800, sin diferencias atribuibles a la It. 02 (solo fotos del carrusel, foto del hero de
  Suscripción Floral a 1280, fase del brillo del titular y fotogramas de la Galería).
* **Paso 0.3:** al cierre (02-12-2026), `AGENTS.md` ya nombra `http://localhost:4331` (§3.5 y §4), en un cambio del
  desarrollador sin commit en la rama; `.claude/README.md` (líneas 15, 34 y 35) todavía nombra `127.0.0.1`. Ese archivo
  es del desarrollador y el agente no lo edita. Se usó `localhost:4331` en toda la iteración.
* **Avisos de la vista previa:** la tarea en segundo plano de `pnpm preview` termina con código 1 al detenerla con
  `pnpm preview stop`; es el comportamiento esperado.

## 6. Archivos modificados y propuestas para archivos protegidos

Modificados: `src/css/input.css`, `src/layouts/BaseLayout.astro`. Nuevos: 8 archivos en `public/fonts/`, 30 JSON en
`pagespeed/` y esta bitácora. Línea añadida en `estado-actual.md`.

### Propuesta de edición — `DESIGN.md`
**Sección:** §1.1 Familias
**Motivo:** las fuentes ya no vienen de Google Fonts; los pesos se cargan desde archivos variables propios.
```diff
-| Rol                     | Familia        | Pesos cargados (Google Fonts)                         |
+| Rol                     | Familia        | Pesos cargados (autoalojadas en `public/fonts/`)      |
```
```diff
-`<link>` de Google Fonts del `<head>` de `src/layouts/BaseLayout.astro`, único para las 6 páginas.
+rango de peso del `@font-face` correspondiente en `src/css/input.css` (archivos variables de `public/fonts/`, Montserrat
+v31 y Noto Serif v33, licencia SIL OFL). La cursiva de Montserrat parte en 400: `font-light italic` usa la cara de 400.
```

### Propuesta de edición — `README.md`
**Sección:** tabla del stack (línea 59) y estructura de carpetas (`public/`)
**Motivo:** el origen de las tipografías cambia y `public/` tiene una carpeta nueva.
```diff
-| Tipografías            | Noto Serif y Montserrat                      | Google Fonts                                               |
+| Tipografías            | Noto Serif y Montserrat                      | Autoalojadas en `public/fonts/` (WOFF2 variables, SIL OFL) |
```
```diff
 │   ├── _redirects             # /public/* → /:splat (301, URLs antiguas)
+│   ├── fonts/                 # Montserrat y Noto Serif (WOFF2 variables) y sus licencias OFL
```

### Propuesta de edición — `_planificacion/02-arquitectura/stack-tecnologico.md`
**Sección:** reglas de `BaseLayout.astro` (junto a la línea 32)
**Motivo:** hoy no menciona las fuentes; conviene fijar que no se cargan desde terceros.
```diff
 * ✅ **Obligatorio:** Importar `src/css/input.css` una sola vez, en el *frontmatter* de `BaseLayout.astro`.
+* ✅ **Obligatorio:** Fuentes autoalojadas: `@font-face` en `src/css/input.css` y archivos en `public/fonts/`; `preload`
+  solo de las del texto sobre el pliegue. ❌ Sin hojas ni `preconnect` a Google Fonts.
```

### `AGENTS.md`
Revisado: no menciona Google Fonts ni el origen de las fuentes; no requiere cambios por esta iteración. Ya nombra
`localhost:4331` (cambio del desarrollador sin commit). Queda pendiente, fuera de esta iteración, `.claude/README.md`
(líneas 15, 34 y 35 con `127.0.0.1`).

## 7. Entrega a la Iteración 04

**Pendientes (Tarea 0 de la It. 04):**
1. «Después» de PageSpeed de esta iteración en el despliegue que genere el push (5 páginas × 2 estrategias × 3 corridas,
   prefijo `it04-vista-previa-…`): bloqueo del renderizado, FCP, LCP y bytes de fuentes transferidos (Escenario 1).
2. CLS del Inicio móvil (DT-35, D-04 c): si persiste un desplazamiento compatible con cambio de fuente, aplicar D-04 a)
   (`size-adjust` y métricas de respaldo en `@font-face`).
3. Los 40 pares móviles de la It. 02 sin comparar uno a uno (hace falta un método que no reduzca las capturas completas).
4. Render en 320×640, 412×915, 768×1024, 740×360 y 1024×768, ambos temas.

**Decisiones abiertas:** D-04 a) según el resultado del punto 2; aplicar las propuestas de `DESIGN.md`, `README.md` y
`stack-tecnologico.md` (§6) y las pendientes de la It. 02.

**Cifras base (vista previa `5061b4af`, Lighthouse 13.6.0, medianas):**

| Página | Móvil Perf / LCP (ms) | Escritorio Perf / LCP (ms) |
|:--|:--|:--|
| Inicio | 78 / 4.807 (FCP 1.855; CLS 0 / 0 / 0,074) | 98 / 1.088 |
| Servicios | 90 / 3.475 | 100 / 758 |
| Suscripción Floral | 76 / 7.248 | 96 / 1.433 |
| Galería | 99 / 1.714 | 100 / 461 |
| Contacto | 99 / 1.511 | 100 / 408 |

Bloqueo en móvil: hoja de Google 751–780 ms, CSS propio 151–325 ms. Fuentes del Inicio: 231.872 B transferidos en 6
peticiones. CSS compilado: 48.856 B. Script del tema: `5b490c26…`.

## 8. Mensaje de commit sugerido

`Épica 10 - Iteración 03: fuentes y CSS que bloquean el renderizado.`
