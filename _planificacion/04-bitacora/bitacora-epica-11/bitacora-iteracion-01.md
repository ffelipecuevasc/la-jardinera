# Bitácora de Ejecución - Épica 11 - Iteración 01

**Fecha de ejecución:** 07-12-2026 (Tareas 0 y 1; el resto sigue en curso)
**Agente:** Claude Code
**Objetivo:** Base del sistema: tipografía Display, superficies, botones en píldora y corrección de DT-35.
**Estado:** 🔧 En ejecución. Tareas 0 y 1 hechas; decisiones D-01-I01 a D-05-I01 tomadas el 07-12-2026; la Tarea 2
fue aplicada por el desarrollador y verificada en el repositorio (30 de 30 bloques); Tareas 3 a 5 ejecutadas. 🕒 PENDIENTE:
aprobación visual del desarrollador y decisión sobre el tamaño de `headline-md` (§5.3, hallazgo 1). Este borrador se completa al cerrar la iteración.

Rótulos: **[medido]** = cifra de una medición local (build, archivos, script, fontTools); **[código]** = leído del
código fuente; **[render]** = observado en el navegador del agente sobre `http://localhost:4331`; **[inferido]** =
deducción sin medición directa; **[informado]** = dicho por el desarrollador.

## 1. Resumen ejecutivo (parcial)

* Línea base tomada en la rama `feat/refinamiento-visual` sobre `600356d`, con los 3 archivos de Noto Serif Display aún sin
  versionar.
* El mecanismo de DT-35 se reprodujo en render con el respaldo `serif` de Windows (salto de 2 a 1 línea del titular en
  412 px); la magnitud medida por PageSpeed (0,0625) no se reproduce con ese respaldo. Se corrige con respaldo métrico más
  `preload` de la cursiva en el Inicio (D-02-I01 c) y se verifica con PageSpeed en la Tarea 0 de la It. 02.
* **Las 416 mediciones de contraste del hero NO se hicieron en esta iteración** (§5.1) y la It. 03 no puede omitirlas.
* **El SHA-256 `5b490c26…` (717 caracteres) de las bitácoras de las Épicas 08 a 10 no se reproduce** con el código del
  repositorio (§2.6). **La referencia de la Épica 11 es `65a74ed8…`** (700 caracteres, texto compilado con LF).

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
| Render en 7 viewports × 2 temas × 6 páginas | ✅ numérico; 🕒 visual | [render] 84 combinaciones (6 páginas × 7 viewports × 2 temas) medidas: 0 desbordes horizontales. Capturas solo en 1280×800 y 360×740 (24 parejas, §4.4). 🕒 320×640, 412×915, 768×1024, 740×360 y 1024×768 sin captura: revisión visual manual pendiente. |
| Ningún titular corta palabras ni desborda en 320 px | ✅ | [render] 0 desbordes ni palabras cortadas en 320×640 en las 6 páginas. |
| Ningún titular corta palabras ni desborda en otros anchos | ❌ | [render] regresión nueva con `headline-md` de 27 px en 1024 a 1040 px (Inicio) y 1024 a 1100 px (Servicios): §5.3, hallazgo 1. |
| Texto de marca del header (DT-02) | ✅ | [render] 36 mediciones (6 páginas × 1024, 1100 y 1279 px × 2 temas): marca de 27 px termina en 271,1 px; huecos con la navegación y con las acciones de 26,2 / 64,2 / 153,7 px (sin solapamiento); «Suscripción Floral» de 40 px de alto, una sola línea. |
| Consola sin errores | ✅ | [render] 0 errores en las 5 páginas con contenido; en la 404 solo el `404` del propio documento. |
| Contraste del hero (416 mediciones) | 🕒 PENDIENTE | No se hizo en esta iteración (§5.1). |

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
24/255: 0,4 % a 7,3 % (la mayor, la 404 y la Galería en 360 px, por el cambio de salto de línea de los párrafos con
`text-wrap: pretty` y el botón en píldora). Captura extra del banner: `it01-despues/extra-banner-1280-claro.png`.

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
   salvo «Celebraciones» y «Condolencias» de Servicios, que ya desbordaban en 1024 a ~1090 px (preexistente, fuera de
   alcance). Anchos medidos con la cara correcta: Display de 25 px cumple todos los casos nuevos (por ejemplo «Suscripciones»
   160,4 px en 164 y «Suscripción floral» 204,6 px en 210); 26 px no cumple ninguno de los dos; 27 px ninguno. Propuesta -/+
   de `headline-md` a 25 / 29 px en §6.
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

## 6. Archivos modificados y propuestas para archivos protegidos

Modificados (código): `src/css/input.css`, `src/layouts/BaseLayout.astro`, `src/pages/{index,servicios,suscripcion-floral,galeria,contacto,404}.astro`, `src/components/SiteFooter.astro`, `src/components/secciones/FranjaBeneficios.astro`, `src/js/modules/{carousel,gallery,modal}.js`. Modificados por el desarrollador: `DESIGN.md`, `tailwind.config.js` e `iteracion-01.md`, `03.md` y `05.md`. Nuevos: esta bitácora, `propuestas-it01.md` y los 3 archivos de Noto Serif Display. Capturas en `.playwright-mcp/it01-antes/` y `it01-despues/` (no se
publican). Propuestas -/+ de archivos protegidos en `propuestas-it01.md` (29 bloques: 10 de `tailwind.config.js` y 19 de
`DESIGN.md`, con el número de línea de cada hunk); un script las comprobó contra el repositorio: 29 de 29 bloques
correctos, 40 líneas `-` idénticas y consecutivas, 0 fallos [medido]. Los ajustes de
`iteracion-01.md`, `iteracion-03.md` e `iteracion-05.md` (desviación del Escenario 3, punto 6 de la Tarea 5 y aviso de
las 416 mediciones) los aplica el desarrollador y no se proponen de nuevo.

### 6.1 Propuesta pendiente de decisión: `headline-md` a 25 / 29 px (hallazgo 1 de §5.3)

No se aplica hasta que el desarrollador decida. Los números de línea son los del repositorio al 07-12-2026, ya con los 30
bloques aplicados; cada línea `-` está comprobada idéntica en esa línea.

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

Con 25 px, además, el texto de marca del header (hoy 27 px y terminando en 271,1 px) gana holgura frente a la navegación
(DT-02), y habría que repetir en la Tarea 5 las mediciones de §5.3 (hallazgo 1) y las del header.

## 7. Entrega a la Iteración 02

Pendiente (se completa al cierre).

## 8. Mensaje de commit sugerido

Pendiente.
