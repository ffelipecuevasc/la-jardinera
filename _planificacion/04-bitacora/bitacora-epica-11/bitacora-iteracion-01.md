# Bitácora de Ejecución - Épica 11 - Iteración 01

**Fecha de ejecución:** 07-12-2026 · **Fecha de cierre:** 07-12-2026
**Agente:** Claude Code
**Objetivo:** Base del sistema: tipografía Display, superficies, botones en píldora y corrección de DT-35.
**Estado:** 🔒 Cerrada el 07-12-2026 (Completada con reservas; ver §4 y §7). Decisiones D-01-I01 a D-06-I01 tomadas el 07-12-2026; la Tarea 2
fue aplicada por el desarrollador y verificada en el repositorio (30 de 30 bloques); Tareas 3 a 6 ejecutadas. Aprobación visual
del desarrollador: 07-12-2026 [informado] (§4.5). Cierre del desarrollador; el código está en el commit `35f0425` de `feat/refinamiento-visual`.
D-06-I01 (opción A): `headline-md` de 25 / 29 px aplicada (§6.1); las bandas de «Celebraciones» y «Condolencias» de Servicios pasan a la It. 05 (§5.3, hallazgo 1).

Rótulos: **[medido]** = cifra de una medición local (build, archivos, script, fontTools); **[código]** = leído del
código fuente; **[render]** = observado en el navegador del agente sobre `http://localhost:4331`; **[inferido]** =
deducción sin medición directa; **[informado]** = dicho por el desarrollador.

## 1. Resumen ejecutivo

* Línea base tomada en la rama `feat/refinamiento-visual` sobre `600356d`, con los 3 archivos de Noto Serif Display aún sin
  versionar.
* El mecanismo de DT-35 se reprodujo en render con el respaldo `serif` de Windows (salto de 2 a 1 línea del titular en
  412 px); la magnitud medida por PageSpeed (0,0625) no se reproduce con ese respaldo. Se corrige con respaldo métrico más
  `preload` de la cursiva en el Inicio (D-02-I01 c) y se verifica con PageSpeed en la Tarea 0 de la It. 02.
* **Las 416 mediciones de contraste del hero NO se hicieron en esta iteración** (§5.1) y la It. 03 no puede omitirlas.
* **El SHA-256 `5b490c26…` (717 caracteres) de las bitácoras de las Épicas 08 a 10 no se reproduce** con el código del
  repositorio (§2.6). **La referencia de la Épica 11 es `65a74ed8…`** (700 caracteres, texto compilado con LF).
* **Resultado:** titulares en Noto Serif Display (400, 500 y cursiva 400) con respaldo métrico, superficie cálida
  (`#FCFBF8` y `#252B27`), superficies del navegador tematizadas, 0 `font-light`, `rounded-full` real en los 52 usos,
  `rounded-2xl` en tarjetas e imágenes, `min-h-12` en 8 botones y `headline-md` de 25 / 29 px (D-06-I01). El DOM es el mismo
  salvo los `preload` [código]; build de 6 páginas y 199 archivos, CSS 48.514 → 50.672 B [medido].
* **Aprobación visual (07-12-2026) [informado]:** el desarrollador aprobó lo visual sobre las 24 capturas del agente y sobre la
  vista previa de Cloudflare. **5 viewports (320×640, 412×915, 768×1024, 740×360 y 1024×768) los revisó el desarrollador en
  esa vista previa y no por captura**; el agente no abre la vista previa de Cloudflare (`AGENTS.md` §3.5) y de esos 5 solo
  tiene mediciones numéricas.
* **DT-35 queda corregida en código, NO resuelta:** pendiente de confirmar con PageSpeed (It. 02) y con la red limitada.
* **Reservas que pasan a otras iteraciones:** 416 mediciones del hero (It. 03), DT-35 en PageSpeed y +20.504 B de fuentes
  (It. 02), banner del Inicio (It. 04), «Celebraciones» y «Condolencias» (It. 05, D-06-I01) y Safari y dispositivo Apple
  sin probar (§7.1).

## 2. Línea base

### 2.1 Build y revisiones por búsqueda de texto [medido]

* `pnpm run build:cf`: código 0, 6 páginas, 199 archivos en `_site/`, CSS `BaseLayout.Bm1CRM-m.css` de 48.514 B.
* En `_site/*.html`: 0 `style="`, 0 `onclick`, 0 `<style`, exactamente 1 `<script>` sin `src` por página, 0 `href="#"` y 0
  IDs duplicados.

### 2.2 Archivos de fuente nuevos (puestos por el desarrollador) [medido]

| Archivo | Bytes | Firma | Estilo | SHA-256 |
|:--|--:|:--|:--|:--|
| `noto-serif-display-v29-latin.woff2` | 41.232 | `wOF2` | normal, eje `wght` 100–900 en el archivo (se declara 400–500) | `5343443b8fd91607b1b610a5a5a68ed74b682c28825d2c19a9f0ee6f04b36a60` |
| `noto-serif-display-italic-v29-latin.woff2` | 16.028 | `wOF2` | cursiva −12°, estática (sin eje), 400 | `1fff3599e152c3401a0d0672dae1a107546823cf08b91d96404bde50eafc2363` |
| `OFL-noto-serif-display.txt` | 4.350 | — | licencia SIL OFL 1.1 | `5e0da210fb04058a8c0087985d2d456b931c2579811a49655721d3cf0c36b6d6` |

Versión interna 2.003 en ambos `.woff2`; 280 glifos (normal) y 287 (cursiva), unidades por em 1.000.

### 2.3 Fuentes pedidas por página, antes de la iteración [medido, vista previa local, caché vacía]

| Página | Bytes de `.woff2` | Archivos | `preload` |
|:--|--:|:--|:--|
| Inicio | 232.968 | 5 | Montserrat, Noto Serif, Montserrat cursiva |
| Servicios, Galería, Contacto y 404 | 122.648 | 3 | Montserrat, Noto Serif |
| Suscripción Floral | 162.280 | 4 | Montserrat, Noto Serif |

La cursiva de Noto Serif (47.936 B) se descarga en las 6 páginas por el texto de marca del header.

### 2.4 Inventario [código]

* `font-light`: 15 líneas (`index.astro` 6, `galeria.astro` 7, `FranjaBeneficios.astro` 2). Montserrat 300 queda sin uso al
  retirarlas; el archivo es el mismo, solo cambia el rango declarado (`input.css` líneas 11 y 20).
* `rounded-full`: 52 usos. 25 cambian de forma con el radio real (íconos y medallones de 32 a 56 px, 2 botones de pausa,
  el botón «Pausar videos» de la Galería) y 27 no cambian de aspecto (11 checks de 20 px, 14 chips e insignias, 2 barras de
  progreso de 3 px).
* `rounded-lg`: 30 usos: 20 botones, 6 campos de formulario, 1 aviso de Contacto y 3 botones de ícono del visor.
* Altura actual de los botones: 48 px (6), 44 px (3: 2 del hero y 1 del Inicio), 40 px (3 CTAs de planes) y 32 px (8
  «Ver más» de Servicios).
* Familias: `font-headline-md` 30 usos, `font-headline-sm` 15, `font-headline-xl` 11, `font-headline-lg` 13,
  `font-display-hero` 2; `font-headline-xl-mobile` no se usa como clase.
* Pesos de riesgo con Display (400–500): H1 del hero (`font-semibold`) y los 3 precios de Suscripción Floral
  (`font-headline-lg … font-semibold`).

### 2.5 DT-35: diagnóstico

* Cara actual del acento: cursiva de Noto Serif v33, 47.936 B, sin `preload` [medido]. Cara final: Noto Serif Display
  Italic 400.
* Métricas verticales idénticas entre ambas (1069 / −293, `lineGap` 0); ancho de «La Jardinera» 5,888 em frente a 5,885 em
  (−0,05 %, sin kerning). Display respecto de Times (respaldo de este equipo): 112,1 % en cursiva y 118,9 % en normal
  (Display 5,885 em / Times Italic 5,250 em; Display 4,062 em / Times 3,4155 em) [medido, `hmtx`].
* PageSpeed (`it06-cierre-vista-previa-inicio-movil-c3`, Lighthouse 13.6.0, Chrome 157 en Linux, 412 px): CLS 0,06253 en
  `section#titular > div.relative`, causa «Web font loaded» de `noto-serif-italic-v33-latin.woff2`; la tarjeta mide top 37
  y alto 683 [medido].
* Render local en 412×823: con la fuente cargada el titular ocupa 2 líneas y la tarjeta mide top 37,08 y alto 683 (igual
  que PageSpeed); con el respaldo `serif` ocupa 1 línea y la tarjeta mide top 57,08 y alto 643, es decir, un salto de línea
  que desplaza la tarjeta 20 px [render, emulación con `font-family: serif`].
* Reserva: ese desplazamiento da un CLS calculado ≈ 0,02, no 0,0625. El respaldo de PageSpeed en Linux se desconoce
  [inferido]. La corrección se confirma con PageSpeed (It. 02, Tarea 0) y con una verificación determinista en render
  (respaldo ajustado frente a estado final).

### 2.6 Script del tema (ADR-003): hash de referencia [medido]

* El script de `BaseLayout.astro` mide **700 caracteres** con saltos LF, tiene **11 saltos de línea** y mide **711** con
  CRLF (700 + 11, no 717). SHA-256 con LF: `65a74ed8017d1a2f7c9d3801bce83298ae616a88aecdd4159233980137958a67`; con CRLF:
  `5b696463446f7c6daebcb35d77cba3522b84ca5022e44ea80a48b546e7d2054c`. El HTML compilado trae el texto con LF y es idéntico
  en las 6 páginas.
* Se probaron 16 variantes de extracción (LF y CRLF; crudo, con y sin espacios al borde, sin sangría, con salto final):
  ninguna da `5b490c26…` ni 717 caracteres. **No es solo método**: la cifra de las bitácoras de la Épica 08 · It. 07 (717
  caracteres, `5b490c26…`) y las posteriores no se reproduce con el código del repositorio.
* El cuerpo del script no cambió desde `ca37863` (19-10-2026): 700 caracteres y el mismo SHA-256 en `ca37863`, `706f2b4`,
  `9c2fe97` y `0128a70`.
* **Nota para esta épica:** la referencia de la Épica 11 es `65a74ed8…` (LF, texto compilado). La comprobación es de
  igualdad antes y después de cada tarea y entre las 6 páginas. La cifra `5b490c26…` de las Épicas 08 a 10 queda como
  registro histórico sin reproducir; la causa de la diferencia no se determinó.

### 2.7 Capturas de referencia [render]

24 capturas en `.playwright-mcp/it01-antes/` (6 páginas × 1280×800 y 360×740 × claro y oscuro, movimiento reducido
emulado, tema cambiado con `#theme-toggle-btn`). Inicio 360 claro: tarjeta del hero de 360 × 723 px, titular de 80 px (2
líneas).

## 3. Decisiones de la iteración (07-12-2026, desarrollador)

| ID | Decisión |
|:--|:--|
| D-01-I01 | a) Círculo o píldora real en los 52 `rounded-full`. |
| D-02-I01 | c) Respaldo métrico con `size-adjust` más `preload` de la cursiva en el Inicio. |
| D-03-I01 | B) `preload` de Display normal en las 6 páginas e itálica solo en el Inicio (reemplaza el de Noto Serif normal). |
| D-04-I01 | a) `font-medium` en el H1 y en los 3 precios; propuesta -/+ de `DESIGN.md` §7.3 incluida. |
| D-05-I01 | `min-h-12` en los botones que ya miden 44 px o más, salvo los 2 del hero (It. 03). Los 8 «Ver más» de Servicios (32 px) y los 3 CTAs de planes (40 px) solo cambian de forma; su altura se resuelve en la It. 05. |
| D-06-I01 | a) `headline-md` queda en 25 / 29 px (aplicado, §6.1). Las bandas de desborde de «Celebraciones» (1024 a 1084 px) y «Condolencias» (1024 a 1056 px) en el catálogo de Servicios pasan a la It. 05 como defecto preexistente. Decidido el 07-12-2026. |

## 4. Verificación de criterios de aceptación

Rótulos como arriba. «Confirmado por código» = [código]; «confirmado en render real» = [render].

| Criterio | Estado | Evidencia |
|:--|:--|:--|
| Tarea 2 aplicada por el desarrollador (Escenario 6) | ✅ | [código] 30 de 30 bloques (29 de `propuestas-it01.md` más el de `rounded-lg` de §4.3, línea 281): cada línea `+` presente y cada secuencia `-` ausente; `iteracion-01.md`, `03.md` y `05.md` con `D-05-I01`, «No se puede omitir» y el render del header a 1024, 1100 y 1279 px; `node --check` bloqueado por el hook, la sintaxis de `tailwind.config.js` la confirma el build (carga el archivo) y la revisión de comas finales en `fontFamily` y `fontSize`. |
| Build sin errores | ✅ | [medido] `pnpm run build:cf` código 0, 6 páginas, 199 archivos; CSS 48.514 → 50.672 B (+2.158 B). |
| Clases nuevas en el CSS compilado | ✅ | [medido] `.min-h-12`, `.rounded-2xl`, `.rounded-full{9999px}`, `.font-medium`, `.md\:font-medium`, `.lg\:font-medium`, `.lg\:w-8`, `.lg\:h-8`, `@font-face` de Display y de respaldo, `text-wrap`, `::selection`, `accent-color`, `--color-surface` nuevos; 0 `font-weight:300 700`. |
| Invariantes en `_site/*.html` | ✅ | [medido] 0 `style="`, 0 `onclick`, 0 `<style`, 1 `<script>` sin `src` por página, 0 `href="#"`, 0 IDs duplicados. |
| Script del tema (ADR-003) | ✅ | [medido] SHA-256 `65a74ed8017d1a2f…` (700 caracteres), un solo texto en las 6 páginas, igual que antes. |
| Escenario 1: familia Display | ✅ | [render] H1 y H2 resuelven a `"Noto Serif Display"` con 500 (hero y precios) o 400; 0 combinaciones sintetizables (Display > 500 o cursiva ≠ 400, Noto Serif > 600, Montserrat < 400) en 6 páginas × 7 viewports × 2 temas. |
| Escenario 2: cuerpo | ✅ | [código] 0 `font-light` y 0 `font-weight:300` en `src/` y en el CSS compilado. [cálculo] el cuerpo con 400 mide 9,00:1 (claro) y 8,22:1 (oscuro) sobre la nueva `surface`. |
| Escenario 3: formas | ✅ con desviación | [render] todos los botones de texto con `border-radius` 9999 px; íconos del header y footer círculos reales; botones sociales del footer 44 × 44 px en 360 y 32 × 32 en 1280. Alturas en §4.2. Desviación D-05-I01: 13 botones conservan su altura (§5.2). |
| Escenario 4: superficies del navegador | ✅ | [render, estilos calculados] claro: cursor y `accent-color` `rgb(49,105,68)`, barra `rgba(49,105,68,.35)`, selección `rgba(255,194,198,.7)` con texto `rgb(25,28,25)`; oscuro: `rgb(140,199,154)`, `rgba(140,199,154,.35)`, `rgba(128,82,86,.85)` con texto `rgb(248,247,243)`. [cálculo] selección 12,68:1 (claro) y 6,84:1 (oscuro). |
| Escenario 5: DT-35 | ✅ en código y render; 🕒 PageSpeed | [render] prueba determinista (§4.3): con el respaldo ajustado el titular y la tarjeta del Inicio miden exactamente lo mismo que en el estado final en los 7 viewports; sin ajuste (`serif`), el titular salta de 2 a 1 línea en 412 px (el viewport de PageSpeed móvil). 🕒 Confirmación con PageSpeed en la Tarea 0 de la It. 02; 🕒 prueba con la red limitada y la caché vacía (el navegador del agente no la permite). |
| Ninguna sección cambia de orden ni de contenido | ✅ | [código] comparación con `HEAD` sin los valores de `class`: 11 archivos de código idénticos; `BaseLayout.astro` difiere solo en los `preload`. |
| Render en 7 viewports × 2 temas × 6 páginas | ✅ numérico y visual | [render] 84 combinaciones (6 páginas × 7 viewports × 2 temas) medidas: 0 desbordes horizontales. Capturas solo en 1280×800 y 360×740 (24 parejas, §4.4). Visual: 1280×800 y 360×740 por las capturas del agente y por el desarrollador; 320×640, 412×915, 768×1024, 740×360 y 1024×768 **revisados por el desarrollador en la vista previa de Cloudflare y no por captura** [informado, 07-12-2026]; del agente, solo mediciones numéricas en esos 5. |
| Ningún titular corta palabras ni desborda en 320 px | ✅ | [render] 0 desbordes ni palabras cortadas en 320×640 en las 6 páginas. |
| Ningún titular corta palabras ni desborda en otros anchos | ✅ en Inicio; ⚠️ con reserva en Servicios | [render] con `headline-md` de 25 / 29 px (aplicada): Inicio 0 desbordes a 1024 y 1040 px; Servicios 0 a 1280 px y desde 1088 px. Quedan «Celebraciones» (1024 a 1084 px) y «Condolencias» (1024 a 1056 px), sin recorte; 2 bandas nuevas de 1,6 a 3,8 px (1076 a 1084 y 1048 a 1056 px) y el resto preexistente: §5.3, hallazgo 1. |
| Texto de marca del header (DT-02) | ✅ | [render] 36 mediciones (6 páginas × 1024, 1100 y 1279 px × 2 temas), repetidas con `headline-md` de 25 px: marca de 25 px y 29 px de alto termina en 259,6 px; huecos con la navegación y con las acciones de 31,9 / 69,9 / 159,4 px (sin solapamiento); «Suscripción Floral» de 40 px de alto en una sola línea (1 rectángulo de texto), sin desborde horizontal. Valores idénticos en las 6 páginas y los 2 temas. (Con 27 px: 271,1 px y huecos de 26,2 / 64,2 / 153,7 px.) |
| Consola sin errores | ✅ | [render] 0 errores en las 5 páginas con contenido; en la 404 solo el `404` del propio documento. |
| Contraste del hero (416 mediciones) | 🕒 PENDIENTE (It. 03) | No se hizo en esta iteración (§5.1); la It. 03 no puede omitirlo. |
| Aprobación visual del desarrollador | ✅ | [informado] 07-12-2026, sobre las 24 capturas «después» del código vigente y sobre la vista previa de Cloudflare (§4.5). |
| Mensaje de commit y registro (Tarea 6) | ✅ | Bitácora, línea en `estado-actual.md`, `propuestas-cierre-it01.md` (3 de 3 bloques verificados) y mensaje en §8. |

### 4.1 Fuentes por página, antes y después [medido, vista previa local, caché vacía]

| Página | Antes (B) | Después (B) | Diferencia | `preload` después |
|:--|--:|--:|--:|:--|
| Inicio | 232.968 (5 archivos) | 253.472 (6) | +20.504 (+8,8 %) | Montserrat, Display, Montserrat cursiva, Display cursiva |
| Servicios, Galería, Contacto y 404 | 122.648 (3) | 143.152 (4) | +20.504 (+16,7 %) | Montserrat, Display |
| Suscripción Floral | 162.280 (4) | 182.784 (5) | +20.504 (+12,6 %) | Montserrat, Display |

* La cursiva de Noto Serif (47.936 B) se sigue descargando en las 6 páginas aunque su único texto en 5 de ellas sea el `✦`
  decorativo (Suscripción Floral: 2 elementos); desaparecerá cuando la It. 02 reemplace el `✦` por la Ramita [inferido]. Por eso
  la estimación de −27.432 B de la propuesta no se cumple: todas las páginas suben 20.504 B (+41.232 y +16.028 de Display
  menos los 36.756 de Noto Serif normal que ya no se pide).
* CSS compilado: 48.514 → 50.672 B (+2.158 B).

### 4.2 Alturas de los botones de texto, 1280 y 360 px [render]

| Grupo | Altura | Regla |
|:--|:--|:--|
| Botones con `min-h-12` (7 de texto más «Reproducir videos» de la Galería) | 48 px o más (Galería 48; 404 52; Contacto 48; banner y Servicios 48 o más según texto) | D-05-I01 |
| Hero: «Explorar Servicios» (48 px por el ícono de 24 px) y «Suscripción Floral» (44 px) | 44 a 48 px | Excepción: 48 px en la It. 03 |
| «Ver más» de Servicios (8) | 32 px | Excepción: It. 05 |
| «Seleccionar Plan» de Suscripción Floral (3) | 40 a 42 px | Excepción: It. 05 |
| Botones sociales del footer | 44 × 44 px en 360; 32 × 32 px en 1280 | Tarea 4.2 |

### 4.3 DT-35: prueba determinista (estado final frente a respaldo ajustado) [render]

Se fuerza `font-family: "Noto Serif Display Fallback", serif` en el H1 del Inicio y se compara con el estado final (alto del
titular, top y alto de la tarjeta, en px). Respaldo sin ajuste = `serif` del sistema (Times New Roman en este equipo).

| Viewport | Final | Respaldo ajustado | Respaldo `serif` sin ajuste |
|:--|:--|:--|:--|
| 320×640 | 80 / 0 / 791 | igual | igual |
| 360×740 | 80 / 0 / 723 | igual | igual |
| 412×823 | 80 / 37,08 / 683 | igual | 40 / 57,08 / 643 (**salta 2 → 1 línea**) |
| 412×915 | 80 / 79,39 / 683 | igual | 40 / 99,39 / 643 (**salta**) |
| 768×1024 | 52 / 161,66 / 618,75 | igual | igual |
| 740×360 | 40 / 0 / 527 | igual | igual |
| 1024×768 | 72 / 33,89 / 638,75 | igual | igual |
| 1280×800 | 72 / 48,63 / 638,75 | igual | igual |

Valores finales de las caras de respaldo (afinados en render): normal 400 `size-adjust` 118 %, normal 500 121,5 % y cursiva 400
111,9 %; los `ascent-override` y `descent-override` se dividen por el `size-adjust` y dan 107 / 29 en el lienzo, iguales a
Display. Razón medida Display / respaldo: «Florería » (500) 100,0 %; «La Jardinera» (cursiva) 100,2 %; H2 en 400 98,5 %.
Geometría del hero idéntica a la línea base: tarjeta de 896 × 638,75 px y párrafo de 672 × 87,75 px en 1280; tarjeta de
360 × 723 px en 360.

### 4.4 Capturas antes y después [render]

24 parejas en `.playwright-mcp/it01-antes/` y `.playwright-mcp/it01-despues/` (mismos nombres, 6 páginas × 1280×800 y
360×740 × claro y oscuro, movimiento reducido emulado). Todas del mismo tamaño que su par; píxeles con diferencia mayor que
24/255: 0,4 % a 7,5 % (las «después» se **rehicieron el 07-12-2026 con el código vigente**, `headline-md` de 25 / 29 px; la primera serie, tomada con 27 px, quedó aparte en `.playwright-mcp/it01-despues-27px/` (25 archivos) y no se mezcla con esta; frente a ella las nuevas difieren entre 0,0 % y 1,6 %; la mayor, la 404 y la Galería en 360 px, por el cambio de salto de línea de los párrafos con
`text-wrap: pretty` y el botón en píldora). Captura extra del banner (de la serie de 27 px; el banner no usa `headline-md`): `it01-despues-27px/extra-banner-1280-claro.png`.
Revisión visual del agente a simple vista (07-12-2026): Inicio y Servicios a 1280×800, claro y oscuro, y Servicios a 360×740
claro, sin hallazgos nuevos: titular del hero en Display (500 y cursiva 400), botones en píldora, texto de marca del header
más angosto, tarjeta del hero del mismo tamaño que en las «antes», «Suscripción floral» en 1 línea en Servicios, tarjetas
en `rounded-2xl` y el H1 de Servicios en 360 px en 1 línea (ocupa casi todo el ancho útil, sin desborde). Las otras 19
parejas solo se midieron por diferencia de píxeles.

### 4.5 Aprobación visual y estado final de los criterios

* **Aprobación visual del desarrollador: 07-12-2026 [informado].** Revisó la iteración sobre la vista previa de Cloudflare, que
  incluye los viewports sin captura. El agente no abrió esa vista previa (`AGENTS.md` §3.5) y no verificó por su cuenta lo que
  el desarrollador vio en ella.
* **Qué se vio por captura y qué no.** Por captura del agente (24 parejas, código vigente): 6 páginas a 1280×800 y 360×740,
  claro y oscuro; de esas, el agente miró a simple vista Inicio y Servicios a 1280 (ambos temas) y Servicios a 360 (claro).
  **5 viewports quedaron revisados por el desarrollador sobre la vista previa y no por captura: 320×640, 412×915, 768×1024,
  740×360 y 1024×768** [informado]; del agente, en esos 5, solo hay mediciones numéricas (84 combinaciones, 0 desbordes
  horizontales; §4).
* **Estado final por escenario:** 1 (familia Display) ✅; 2 (cuerpo) ✅; 3 (formas) ✅ con desviación D-05-I01; 4 (superficies
  del navegador) ✅; 5 (DT-35) ✅ en código y render, **sin dar DT-35 por resuelta** hasta confirmarla con PageSpeed (It. 02) y
  con la red limitada; 6 (documentos) ✅. Contraste del hero 🕒 (It. 03). Aceptación: **Completada con reservas** (§7.1).

## 5. Desviaciones, hallazgos y deuda detectada fuera de alcance

### 5.1 Las 416 mediciones de contraste del hero no se hicieron en la It. 01

La It. 01 cambia en el hero la familia (Noto Serif → Noto Serif Display), el peso del titular (600 → 500), la escala
(48/64 px → 52/70 px y 32 → 36 px en móvil), el peso del párrafo (300 → 400) y la forma de los botones, pero **no repite
el protocolo de `DESIGN.md` §2.10** (4 fotos × 7 viewports × 2 temas, línea por línea, percentil 95), que se asigna a la
Tarea 5 de la It. 03. En esta iteración solo se comprueban geometría de la tarjeta y texto sin desborde. **La It. 03 no
puede omitir ni reducir esas mediciones**: son la primera medición de contraste del hero desde estos cambios. Hasta
entonces, el contraste del hero en esta rama es 🕒 PENDIENTE de certificación.

### 5.2 Desviación del Escenario 3 (D-05-I01)

El Escenario 3 de `iteracion-01.md` pide «cualquier botón del sitio» con al menos 48 px. Se acepta por decisión del
desarrollador que 13 botones conserven su altura: 2 del hero (48 px en la It. 03), 8 «Ver más» de Servicios (32 px) y 3
CTAs de planes de Suscripción Floral (40 px) (ambos grupos, en la It. 05). El desarrollador informó (07-12-2026) que ya
ajustó `iteracion-01.md`,
`iteracion-03.md` e `iteracion-05.md` [informado]. 🕒 Sin verificar en el repositorio: al 07-12-2026 esos tres archivos
conservan la fecha de modificación 18:31 y 0 menciones de `D-05-I01`, `No se puede omitir` y `Render del texto de marca`.

### 5.3 Hallazgos de las Tareas 3 a 5 (07-12-2026)

1. **`headline-md` de 27 px desborda en anchos intermedios (regresión nueva; decisión pendiente).** Con la escala de la
   Tarea 2, en columnas angostas palabras que antes cabían ahora desbordan [render]: Inicio a 1024 y 1040 px («Suscripciones»
   173,3 px en 164 y 168 px de ancho útil; «Decoraciones» 168,6 en 164) y Servicios de 1024 a 1100 px («Celebraciones» 175,8
   en 165 px a 1100 px; «Condolencias», «Matrimonio» y «Suscripción» a 1024 px). A 1280 px «Suscripción floral» pasa de 1 a
   2 líneas en Servicios (221 px de texto en 210 de ancho útil). Con Noto Serif de 24 px (línea base) esas palabras cabían,
   salvo «Celebraciones» y «Condolencias» de Servicios, que ya desbordaban en 1024 a 1072 px («Celebraciones») y en 1024 a 1044 px («Condolencias») (preexistente, fuera de
   alcance). Anchos medidos con la cara correcta: Display de 25 px cumplía, en las medidas puntuales de entonces, los casos nuevos (por ejemplo «Suscripciones»
   160,4 px en 164 y «Suscripción floral» 204,6 px en 210); 26 px no cumple ninguno de los dos; 27 px ninguno. Propuesta -/+
   de `headline-md` a 25 / 29 px en §6.

   **Medición con 25 / 29 px aplicada (07-12-2026) [render; Inicio y Servicios, claro y oscuro].**
   * **Cumple:** Inicio a 1024 y 1040 px: 0 desbordes («Suscripciones» y «Decoraciones» caben). Servicios a 1280 px: 0
     desbordes y «Suscripción floral» en 1 línea (29 px de alto en 210 px de ancho útil, antes 2 líneas). «Matrimonio» y
     «Suscripción» caben en todos los anchos de 1024 a 1100 px. Sin desborde horizontal de página.
   * **NO cumple del todo:** en Servicios siguen desbordando dos palabras. «Celebraciones» (162,8 px) de 1024 a 1084 px y
     «Condolencias» (155,6 px) de 1024 a 1056 px. Frente a la línea base (Noto Serif de 24 px), «Celebraciones» ya desbordaba de
     1024 a 1072 px y «Condolencias» de 1024 a 1044 px (preexistente); **25 px agrega dos bandas nuevas**: «Celebraciones» de
     1076 a 1084 px (sobra 1,8 a 3,8 px) y «Condolencias» de 1048 a 1056 px (sobra 1,6 a 3,6 px). Desde 1088 px: 0 desbordes.
   * La corrección de la medida anterior: mi afirmación del 07-12-2026 de que 25 px cumplía todos los casos se apoyaba en 3
     anchos puntuales (1024, 1100 y 1280 px) y no vio esas bandas; el barrido cada 4 px (1024 a 1100 px) sí.
   * Las palabras que sobresalen no se recortan: terminan dentro de la tarjeta, a 16,2 px de su borde como mínimo (1024 px),
     invadiendo el relleno derecho de la tarjeta.
   * Con Display de 24 px (ancho siempre menor o igual que el de la línea base) no habría bandas nuevas, pero el token
     volvería al tamaño anterior. **Decidido el 07-12-2026 (D-06-I01, opción A): se mantiene 25 / 29 px y las bandas de
     «Celebraciones» (1024 a 1084 px) y «Condolencias» (1024 a 1056 px) pasan a la It. 05 como defecto preexistente.** La banda preexistente es del catálogo de 4 columnas de Servicios
     y queda para la It. 05, que rehace esa página.
2. **El banner del Inicio ya partía los botones en 2 líneas.** «Agendar Reunión» y «Contactar WhatsApp» miden 205 × 68 y
   227 × 68 px en 1280 px [render]. Con `text-wrap` anulado y el titular con su tipografía anterior siguen midiendo lo mismo:
   no lo causa esta iteración (preexistente, fuera de alcance; lo trata la It. 04).
3. **Cursiva de Noto Serif descargada por el `✦`.** Ver §4.1: +20.504 B en las 6 páginas hasta la It. 02.
4. **Elementos que se dejaron en `rounded-xl`** por ser paneles internos o elementos pequeños (`DESIGN.md` §4.3 aplicado): la
   insignia flotante y la de Google del Inicio (`index.astro` 355 y 570), los medallones `w-14` de `FranjaBeneficios.astro`
   (24 y 47), los 2 enlaces sociales del panel móvil (`SiteHeader.astro` 129 y 136, `rounded-xl`, no figuran en la lista de
   botones de la Tarea 4) y la hoja del modal de Servicios (`servicios.astro` 363). Se convirtieron a `rounded-2xl` los
   banners (Inicio y `FranjaBeneficios`) por ser bloques de tarjeta [inferido]. Quedan en `rounded-lg`: 6 campos del
   formulario, el aviso de Contacto y los 3 botones del visor de la Galería (`DESIGN.md` §4.3 línea 281).
5. **La Tarea 0 solo midió capturas, no alturas de página**, así que no hay cifra «antes» de altura por página; las de
   «después» (6 páginas × 7 viewports) quedan en los datos de esta iteración: Inicio 9.744 / 9.892 / 10.226 / 7.374 / 12.551 /
   5.885 / 5.981 px (320, 360, 412, 768, 740×360, 1024, 1280).
6. **«Reproducir videos» de la Galería** pasó de 44 a 48 px (`min-h-12`) por D-05-I01. No figuraba en los 20 botones de la
   Tarea 4.1 porque ya era `rounded-full`.

### 5.4 Otros hallazgos (Tareas 0 a 2)

* **`rounded-2xl` ya existe:** `borderRadius` está en `extend` y `2xl` vale 1 rem por defecto de Tailwind; la propuesta solo
  quita `"full": "0.75rem"`.
* **Peso 600 sin cara cargada:** con Display declarada en 400–500, `font-semibold` obligaría a sintetizar negrita. Se
  resuelve con D-04-I01. El H1 usa el patrón de DT-19 (`font-medium md:font-medium lg:font-medium`), porque los tokens
  `md:text-headline-xl` y `lg:text-display-hero` fijan su propio peso y pisarían a un `font-medium` sin prefijo.
* **Pila de fuentes:** `"Noto Serif Display", "Noto Serif", serif` haría que el navegador descargara Noto Serif mientras
  llega Display; por eso la propuesta intercala `Noto Serif Display Fallback`.
* **Botones sociales del footer:** hoy `w-8 h-8` (32 px) y siempre visibles; la Tarea 4.2 exige 44 px en móvil, así que
  pasan a `w-11 h-11 lg:w-8 lg:h-8` (`DESIGN.md` §10).
* **Texto de marca del header:** `font-headline-md` pasa de 24 a 27 px; se vuelve a medir DT-02 en 1024, 1100 y 1279 px
  (Tarea 5, punto 6).
* **Red limitada:** el navegador del agente no permite limitar la red; la Tarea 3.5 se verifica de forma determinista y el
  desarrollador puede confirmar con la red limitada en DevTools.
* **Herramientas fuera del repositorio:** Python 3.12.3 con fontTools 4.51.0 (`python -I`, sobre archivos del proyecto y
  fuentes de Windows en solo lectura); scripts de apoyo en el directorio temporal de la sesión. Nada instalado.
* Los hooks y permisos no bloquearon ninguna acción.

### 5.5 Estado de la deuda técnica al cierre

| DT | Estado al cierre de la It. 01 |
|:--|:--|
| DT-35 | **Corregida en código, pendiente de confirmar con PageSpeed (It. 02) y con red limitada. No resuelta.** Respaldo métrico `Noto Serif Display Fallback` más `preload` de la cursiva en el Inicio; prueba determinista en 7 viewports [render]. Verificación en la It. 02 (Tarea 0) y la It. 07. |
| DT-02 | Sin regresión con `headline-md` de 25 / 29 px: 36 mediciones en 1024, 1100 y 1279 px [render] (no es deuda abierta). |
| DT-27, DT-32, DT-43, DT-49, DT-50 | Sin cambios; siguen en sus iteraciones (05, 07, 02, 03 y 05, 04). |

## 6. Archivos modificados y propuestas para archivos protegidos

Modificados (código): `src/css/input.css`, `src/layouts/BaseLayout.astro`, `src/pages/{index,servicios,suscripcion-floral,galeria,contacto,404}.astro`, `src/components/SiteFooter.astro`, `src/components/secciones/FranjaBeneficios.astro`, `src/js/modules/{carousel,gallery,modal}.js`. Modificados por el desarrollador: `DESIGN.md`, `tailwind.config.js` e `iteracion-01.md`, `03.md` y `05.md`. Nuevos: esta bitácora, `propuestas-it01.md` y los 3 archivos de Noto Serif Display. Del cierre: `propuestas-cierre-it01.md` (3 bloques: 2 de `README.md` y 1 de `_planificacion/README.md`, línea `-` y número de línea comprobados con un script: 3 de 3, 0 fallos) y una línea nueva en `estado-actual.md`. Capturas en `.playwright-mcp/it01-antes/` y `it01-despues/` (no se
publican). Propuestas -/+ de archivos protegidos en `propuestas-it01.md` (29 bloques: 10 de `tailwind.config.js` y 19 de
`DESIGN.md`, con el número de línea de cada hunk); un script las comprobó contra el repositorio: 29 de 29 bloques
correctos, 40 líneas `-` idénticas y consecutivas, 0 fallos [medido]. Los ajustes de
`iteracion-01.md`, `iteracion-03.md` e `iteracion-05.md` (desviación del Escenario 3, punto 6 de la Tarea 5 y aviso de
las 416 mediciones) los aplica el desarrollador y no se proponen de nuevo.

### 6.1 Propuesta APLICADA por el desarrollador (07-12-2026): `headline-md` a 25 / 29 px (hallazgo 1 de §5.3)

Aplicada y verificada en el repositorio [código]: `tailwind.config.js` línea 201, `DESIGN.md` línea 62 e `iteracion-01.md`
líneas 74 y 120; el CSS compilado trae `.text-headline-md{font-size:25px;line-height:29px;letter-spacing:-.01em}`. Se
conserva el texto de la propuesta como registro; los números de línea son los del repositorio antes de aplicarla.

### Propuesta de edición — `tailwind.config.js`
**Sección:** `theme.extend.fontSize` (`headline-md`)
**Motivo:** con 27 px desbordan «Suscripciones», «Decoraciones», «Celebraciones», «Condolencias», «Matrimonio» y
«Suscripción» en las tarjetas de 4 columnas a 1024 a 1100 px, y «Suscripción floral» pasa a 2 líneas a 1280 px. 25 px es
el mayor tamaño entero que conserva todos los anchos y líneas de la línea base (§5.3, hallazgo 1). Se mantiene el tracking
y se escala la altura de línea (31 / 27 = 1,15).
```diff
@@ -201,1 +201,1 @@
-                "headline-md": ["27px", {"lineHeight": "31px", "letterSpacing": "-0.01em", "fontWeight": "400"}],
+                "headline-md": ["25px", {"lineHeight": "29px", "letterSpacing": "-0.01em", "fontWeight": "400"}],
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §1.2 Escala (`headline-md`)
**Motivo:** mismo cambio de tamaño.
```diff
@@ -62,1 +62,1 @@
-| `headline-md`         | 27 / 31 px            | -0.01em    | 400  | `font-headline-md`    |
+| `headline-md`         | 25 / 29 px            | -0.01em    | 400  | `font-headline-md`    |
```

Resultado de la nueva medición (07-12-2026, build con 25 / 29 px): §5.3, hallazgo 1, y §4. El texto de marca del header
termina en 259,6 px (antes 271,1 px) con más holgura frente a la navegación.

## 7. Entrega a la Iteración 02 y pendientes para otras iteraciones

### 7.1 Pendientes por iteración

| Pendiente | Destino | Detalle |
|:--|:--|:--|
| Las 416 mediciones de contraste del hero (4 fotos × 7 viewports × 2 temas, línea por línea, percentil 95, `DESIGN.md` §2.10) | **It. 03**, Tarea 5 | No se hicieron en la It. 01 (§5.1) y la It. 03 no puede omitirlas ni reducirlas (ya está en su especificación). El hero cambió de familia, peso del titular (600 → 500), escala y peso del párrafo (300 → 400). |
| DT-35: confirmar con PageSpeed el CLS del Inicio móvil (D-07: mediana de 3, 4 categorías) y con la red limitada | **It. 02**, Tarea 0 (y It. 07) | Corregida en código, **no resuelta**. Registrar CLS por corrida y el elemento desplazado; la causa «Web font loaded» de la cursiva no debe reaparecer. La magnitud de 0,0625 no se reprodujo con el respaldo de Windows (§2.5). |
| +20.504 B de fuentes en las 6 páginas (Inicio 253.472 B; Servicios, Galería, Contacto y 404 143.152 B; Suscripción Floral 182.784 B) | **It. 02** | La cursiva de Noto Serif (47.936 B) se descarga por el `✦` decorativo; la Ramita lo reemplaza. Remedir bytes por página y PageSpeed; Inicio móvil (87) y Suscripción Floral móvil (82, DT-27) son las más expuestas y no pueden bajar (D-07). |
| Botones «Agendar Reunión» y «Contactar WhatsApp» del banner del Inicio en 2 líneas (205 × 68 y 227 × 68 px a 1280 px) | **It. 04** | Preexistente (§5.3, hallazgo 2). |
| «Celebraciones» y «Condolencias» desbordan en el catálogo de Servicios (1024 a 1084 px y 1024 a 1056 px) | **It. 05** (D-06-I01) | Defecto preexistente; ver el detalle al final de §7.1 y §5.3, hallazgo 1. |
| Altura de los botones: «Ver más» de Servicios (32 px) y CTAs de planes (40 a 42 px) a 48 px; hero (44 px) a 48 px | **It. 05** y **It. 03** | D-05-I01; los 2 del hero se resuelven en la It. 03. |
| Elementos que quedaron en `rounded-xl` (insignias del Inicio, medallones de `FranjaBeneficios`, enlaces del panel móvil, hoja del modal) | It. 02 a 05, según el componente | §5.3, hallazgo 4; decisión al rehacer cada componente. |
| Safari y dispositivo Apple sin probar | Reserva aceptada (desde la Épica 10) | Se retoma si el desarrollador consigue acceso. |

«Celebraciones» y «Condolencias» (D-06-I01, 07-12-2026): corregir en el catálogo de 4 columnas
de Servicios el desborde de «Celebraciones» (162,8 px; 1024 a 1084 px) y «Condolencias» (155,6 px; 1024 a 1056 px) con
`headline-md` de 25 / 29 px (ancho útil de 146 px a 1024 px y de 161 px a 1084 px); las palabras no se recortan y terminan
dentro de la tarjeta, a 16,2 px de su borde como mínimo.

### 7.2 Datos de partida para la It. 02 [medido, salvo indicación]

* Fuentes por página (vista previa local, caché vacía): Inicio 253.472 B en 6 archivos; Servicios, Galería, Contacto y 404
  143.152 B en 4; Suscripción Floral 182.784 B en 5. `preload`: Montserrat y Display normal en las 6 páginas; Montserrat
  cursiva y Display cursiva solo en el Inicio.
* CSS compilado: 50.672 B. Script del tema: SHA-256 `65a74ed8017d1a2f…` (700 caracteres), igual en las 6 páginas.
* Tokens vigentes: `headline-md` 25 / 29 px, `headline-xl` 52 / 56 px, `headline-xl-mobile` 36 / 40 px, `display-hero` 70 / 72 px
  (peso 500), `--color-surface` `#FCFBF8` (claro) y `#252B27` (oscuro).
* Respaldo métrico (DT-35): `size-adjust` de 118 % (400), 121,5 % (500) y 111,9 % (cursiva).
* Capturas de referencia para comparar: `.playwright-mcp/it01-despues/` (24, código vigente; `it01-despues-27px/` es la serie
  descartada de 27 px).
* La `Ramita` de la It. 02 reemplaza el `✦` y debe quitar la descarga de `noto-serif-italic-v33-latin.woff2` en las páginas
  donde el `✦` era su único uso [inferido]; medir antes y después.

## 8. Mensaje de commit sugerido

El código de la iteración ya está en el commit `35f0425` (hecho por el desarrollador). Mensaje sugerido para el cierre
documental (183 caracteres; no se ejecutó ningún comando de Git):

`Épica 11 - Iteración 01: cierre documental, bitácora cerrada, estado actual y propuestas para README.md y _planificacion/README.md (DT-35 corregida en código, pendiente de PageSpeed).`

Archivos del cierre: `_planificacion/04-bitacora/bitacora-epica-11/bitacora-iteracion-01.md` (modificado),
`_planificacion/04-bitacora/bitacora-epica-11/propuestas-cierre-it01.md` (nuevo) y
`_planificacion/04-bitacora/estado-actual.md` (modificado). Sin `referencia/`, `.playwright-mcp/` ni `_site/`.
