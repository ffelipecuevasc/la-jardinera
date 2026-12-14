# Bitácora de Ejecución - Épica 12 - Iteración 02

**Fecha de ejecución:** 14-12-2026
**Agente:** Claude Code
**Objetivo:** construir el interruptor de temporada: una constante que, al compilar, decide si el sitio sale con el diseño permanente o con «Vino y Oro», sin JavaScript en el navegador y sin dejar rastros cuando está apagado.
**Rama y base:** `feat/tema-vino-oro` sobre `e1bb778` [medido: `git log`]. Árbol limpio al iniciar.
**Estado:** ✅ implementada y verificada con la temporada apagada (código y render) y encendida (en una copia fuera del repositorio). 🕒 Pendiente del desarrollador: aplicar las propuestas -/+ de `propuestas-it02.md` (A: `tailwind.config.js`, B: `AGENTS.md`, C: `DESIGN.md`). El repositorio queda con `TEMPORADA_ACTIVA = null`.

Etiquetas: [código] confirmado por lectura o búsqueda en el código; [medido] salida de un comando o de una medición; [render] confirmado en el navegador del agente (Edge sin cabeza, `http://localhost:4331`); [informado] dicho por el desarrollador. Lo no medido va como 🕒 PENDIENTE.

---

## 1. Resumen ejecutivo

* Se crearon `src/data/temporada.js` (`TEMPORADA_ACTIVA = null`, `TEMPORADAS`, `esTemporada()` y error de compilación con los valores válidos), `SoloTemporada.astro` y `SinTemporada.astro`; `BaseLayout.astro` agrega `vino-oro` a `<html>` solo con la temporada encendida; en `SiteHeader.astro` cambian únicamente las clases de los dos íconos de tema (`[.dark_&]:hidden` y `[.dark_&]:inline`) [código].
* **Apagada:** el HTML compilado difiere de la línea base en 3 trozos por página (el `href` del CSS y las clases de los 2 íconos); 0 apariciones de `vino-oro` en HTML y CSS; 84 de 84 combinaciones sin diferencias de estilo calculado; las 84 capturas son idénticas píxel a píxel a la referencia anterior a la Fase B de la It. 01; mismo SHA-256 del script del tema y 1 `<script>` sin `src` por página [medido, render].
* **Encendida (copia fuera del repositorio, con la propuesta de `darkMode`):** las 6 páginas llevan `vino-oro` en `<html>`; con el tema oscuro guardado `<html>` lleva `dark` y `vino-oro` a la vez; las variantes `dark:` están activas en claro y en oscuro; los íconos de tema son los correctos; un valor inválido corta la compilación con el mensaje esperado [medido, render].
* Hallazgo para la It. 03 (§4.6): con la temporada encendida los campos de Contacto, los textos `dark:` y los dos logotipos del header salen con su versión oscura también en modo claro, hasta que `.vino-oro` redefina los tokens `*-dark` y los logotipos pasen a componentes de temporada.

## 2. Línea base (Tarea 0)

| Dato | Valor | Etiqueta |
|:--|:--|:--|
| `pnpm run build:cf` sobre `e1bb778` | Código 0, «6 page(s) built in 2.62s»; CSS `Ramita.BzDh5NGT.css`, 56.923 B | [medido] |
| Copia de `_site/` fuera del repositorio | 201 archivos; **idéntica byte a byte** (0 diferencias de SHA-256 por archivo) al `_site/` que se midió al cerrar la Fase B de la It. 01 | [medido] |
| SHA-256 del script del tema (texto entre `<script>` y `</script>`), 6 páginas | `65A74ED8017D1A2F7C9D3801BCE83298AE616A88AECDD4159233980137958A67`, idéntico en las 6; 1 `<script>` sin `src` por página | [medido] |
| 84 volcados de estilos calculados y 84 capturas de referencia | Se reutilizan los de la Fase B de la It. 01 (14-12-2026), tomados sobre ese mismo `_site/` (prueba de arriba): 6 páginas × 7 viewports (320×640, 360×740, 412×915, 768×1024, 740×360, 1024×768, 1280×800) × claro/oscuro; 21 propiedades de color, 16 variables y geometría por elemento (725 filas en el Inicio a 320 px); movimiento reducido y transiciones terminadas antes de leer | [render] |
| Ruido de la referencia | Heredado de la It. 01 §4.4: volcados 12 de 12 idénticos entre dos cargas; capturas con ruido de decodificación de fotos en Inicio, Servicios y Galería (hasta ≈347.000 px, nivel 83, siempre dentro de fotos) | [render] |

## 3. Cambios realizados (por archivo)

| Archivo | Cambio | Líneas |
|:--|:--|:--|
| `src/data/temporada.js` (nuevo, CRLF sin BOM) | Cabecera en español de Chile; `TEMPORADA_ACTIVA = null`; `TEMPORADAS = ['vino-oro']`; si el valor no es `null` ni de `TEMPORADAS`, `throw new Error(...)` con los valores válidos; `esTemporada(clave)` | +18 |
| `src/components/temporada/SoloTemporada.astro` (nuevo) | Renderiza su `<slot />` solo si hay temporada activa (prop opcional `clave`; sin ella, cualquiera). Sin JS ni clases | +10 |
| `src/components/temporada/SinTemporada.astro` (nuevo) | Al revés: solo si no hay temporada (con `clave`, si esa temporada no está activa) | +10 |
| `src/layouts/BaseLayout.astro` | Import de `esTemporada` y `<html class={esTemporada('vino-oro') ? 'light vino-oro bg-background text-on-surface' : 'light bg-background text-on-surface'} lang="es">`; ambas cadenas son literales | +2 / −1 |
| `src/components/SiteHeader.astro` | Solo las clases de los 2 íconos del botón de tema (abajo) | +2 / −2 |
| `_planificacion/04-bitacora/decisiones-tecnicas.md` | ADR-006 «Temas de temporada por constante de compilación» al final | +52 / −1 |
| `_planificacion/04-bitacora/estado-actual.md` | Una línea al final (BOM + CRLF) | +1 |
| `_planificacion/04-bitacora/bitacora-epica-12/` | Esta bitácora y `propuestas-it02.md` | nuevos |

**Clases cambiadas (único cambio de clases del marcado):**

```diff
-                <svg class="dark:hidden" xmlns=...                 (SiteHeader.astro:86, ícono que se oculta en oscuro)
+                <svg class="[.dark_&]:hidden" xmlns=...
-                <svg class="hidden dark:inline" xmlns=...          (SiteHeader.astro:91, ícono que se muestra en oscuro)
+                <svg class="hidden [.dark_&]:inline" xmlns=...
-<html class="light bg-background text-on-surface" lang="es">
+<html class={esTemporada('vino-oro') ? 'light vino-oro bg-background text-on-surface' : 'light bg-background text-on-surface'} lang="es">
```

Con la temporada apagada el atributo `class` de `<html>` sale idéntico: `light bg-background text-on-surface` en las 6 páginas [medido]. Astro escribe `&` como `&amp;` dentro del atributo de los íconos (`class="[.dark_&amp;]:hidden"`), que el navegador lee como `&`; el CSS generado es `.dark .\[\.dark_\&\]\:hidden` [medido].

**Las clases literales:** `[.dark_&]:hidden` y `[.dark_&]:inline` están escritas completas en el marcado (`AGENTS.md` §5, regla 5).

### 3.1 La clase de temporada no se pierde (Tarea 2)

* El script de arranque (ADR-003) hace `clases.remove(oscuro ? 'light' : 'dark')` y `clases.add(...)`; `theme.js` usa `classList.replace('dark', 'light')`, `classList.remove('light')`, `classList.add('dark')` y `classList.remove('light', 'dark')` [código]. Ninguno toca otra clase ni reemplaza `className`.
* [render, temporada encendida en la copia] Tras cargar con tema claro, `<html class="vino-oro bg-background text-on-surface light">`; tras alternar con el botón real, `… dark`; guardado `dark` y recarga: `<html class="vino-oro bg-background text-on-surface dark">`. En las 6 páginas `vino-oro` sigue en `<html>` en ambos temas (§4.2).
* El script de arranque no cambió: mismo SHA-256 (§4.4).

## 4. Verificación de criterios de aceptación

| Criterio | Estado | Evidencia |
|:--|:--|:--|
| Build apagada | ✅ | [medido] `pnpm run build:cf` código 0, 6 páginas; CSS `Ramita.CZ9tTwev.css`, 56.968 B (+45 B frente a la línea base) |
| Escenario 1: HTML apagado igual a la referencia salvo hashes e íconos | ✅ | [medido] los 201 archivos: solo cambian el CSS (nuevo *hash*) y los 6 HTML. En cada HTML cambian 3 trozos: el `href` del CSS y las clases de los 2 íconos (`dark:hidden` → `[.dark_&]:hidden`; `dark:inline` → `[.dark_&]:inline`); mismo total de trozos en las 6 páginas (1170, 817, 878, 1204, 577 y 424) |
| CSS apagado regla a regla | ✅ | [medido] 730 reglas en la línea base y 731 en el nuevo: sale `.dark\:inline:is(.dark *){display:inline}` (ya sin uso) y entran `.dark .\[\.dark_\&\]\:hidden{display:none}` y `.dark .\[\.dark_\&\]\:inline{display:inline}`; las otras 729 son idénticas. Misma especificidad (0,2,0) que la regla anterior |
| Sin rastro con la temporada apagada | ✅ | [medido] 0 apariciones de `vino-oro` en todos los `.html` y `.css` de `_site/` (el bloque `.vino-oro` vacío de `tokens.css` lo elimina el minificador) |
| Escenario 1: render de las 84 combinaciones | ✅ con matiz | [render] **84 de 84 sin diferencias de estilo calculado** (21 propiedades de color + 16 variables). 78 volcados idénticos; 6 con diferencia solo de geometría en `#carousel-progress-thumb` (Inicio a 768, 740 y 1024 px, claro y oscuro: de 0,1 a 1,4 px; el indicador de §4.2 de la It. 01). La geometría de los 2 íconos (x, y, ancho, alto) es idéntica en las 84 combinaciones, por lo que su visibilidad no cambió; además, §4.2 los comprueba por `display` |
| Escenario 1: 84 capturas | ✅ | [render] contra la referencia anterior a la Fase B (`903581e`): **84 de 84 idénticas píxel a píxel**. Contra las capturas de la Fase B de la It. 01 (la línea base de esta iteración): 76 idénticas y 8 distintas, todas de Galería (412 a 1280 px, claro y oscuro; 311 a 15.793 px, nivel máximo 15 de 255, dentro de una foto), exactamente las mismas 8 que la It. 01 §4.4 midió como ruido de decodificación (la propia referencia recapturada difería 38.810 px, nivel 17). El estado actual coincide con la referencia anterior, no con la de la Fase B |
| Escenario 2: 6 páginas con `vino-oro` en `<html>` | ✅ | [medido] en `_site/*.html` de la copia (`TEMPORADA_ACTIVA = 'vino-oro'`): `<html class="light vino-oro bg-background text-on-surface" lang="es">` en las 6; [render] en las 6 páginas servidas (§4.2) |
| Escenario 2: `dark` y `vino-oro` a la vez con tema oscuro guardado | ✅ | [render] Contacto con `localStorage.theme = 'dark'` y recarga: `class="vino-oro bg-background text-on-surface dark"`, `contains('dark')` y `contains('vino-oro')` verdaderos |
| Escenario 2: variantes `dark:` activas en ambos modos | ✅ | [render] `#contact-name` (`dark:bg-surface-dark dark:text-on-surface-dark`): en claro `background-color rgb(31, 36, 33)` y `color rgb(243, 243, 240)`; en oscuro, los mismos. 404: `h1` (`dark:text-on-surface-dark`) `rgb(243, 243, 240)` en claro y en oscuro. Con la temporada apagada, ese mismo campo en modo claro tiene `background-color rgb(248, 247, 243)` y `color rgb(25, 28, 25)` (línea base y apagada) |
| Escenario 2: ícono de tema correcto | ✅ | [render] en las 6 páginas, `display` de los 2 `<svg>` del botón: claro `block/none`, oscuro `none/block`, con la temporada encendida, al cargar y tras alternar con el botón real |
| Escenario 3: valor inválido | ✅ | [medido] con `'otra'` la compilación falla: `temporada.js: TEMPORADA_ACTIVA vale "otra" y no es válido. Valores válidos: null o 'vino-oro'.` (impreso como `[ERROR] [build] Caught error rendering /404`); `pnpm` termina con código distinto de 0 (en Windows, `-1073740791`). Con `'Vino-Oro'` (mayúsculas) también falla |
| Componentes condicionales | ✅ | [medido] en la copia, con marcadores de prueba (no están en el repositorio): con `'vino-oro'` salen `SoloTemporada` sin clave y con `clave="vino-oro"` y `SinTemporada clave="otra"`, y no salen `SoloTemporada clave="otra"`, `SinTemporada` sin clave ni con `clave="vino-oro"`; con `null` salen los 3 `SinTemporada` y ninguno de `SoloTemporada` |
| Tarea 5.4: 1 `<script>` sin `src` y mismo SHA-256 | ✅ | [medido] apagada (`_site/` del repo) y encendida (copia): 1 por página y `65A74ED8…8A67` en las 6, en ambos estados |
| Tarea 5.5: lista de exclusión (definición §2.6) con `\b…\b` | ✅ | [medido] `_site/` apagada: 21 archivos, 0 coincidencias, 0 nombres de archivo; encendida (copia): 21 archivos, 0 coincidencias; `src/` (35 archivos, con los nuevos): 0 |
| Invariantes de `AGENTS.md` §7 | ✅ | [medido] 0 `style="`, 0 `onclick`, 0 `<style` en `_site/*.html` apagado y encendido; sin `<script is:inline>` nuevo ni `client:*` |
| El repositorio queda con `TEMPORADA_ACTIVA = null` y sin tocar archivos protegidos | ✅ | [medido] `git status`: solo `SiteHeader.astro` y `BaseLayout.astro` modificados, y `src/data/temporada.js` y `src/components/temporada/` nuevos (más los `.md` de `_planificacion/`); `git diff` sobre `tailwind.config.js`, `package.json`, `AGENTS.md`, `README.md`, `DESIGN.md` y `_planificacion/README.md` vacío; `grep` de la constante: `export const TEMPORADA_ACTIVA = null;` |
| Consola del navegador | ✅ | [render] sin errores en la sesión |
| Otros navegadores y dispositivos reales; modales, Lightbox y estados de interacción con la temporada encendida | 🕒 PENDIENTE | Solo Edge sin cabeza; con la temporada encendida solo se leyeron `<html>`, íconos y dos elementos con `dark:` (el resto es de la It. 03 a la 05) |

### 4.1 Cómo se hizo la prueba con la temporada encendida

La constante del repositorio **nunca** valió `'vino-oro'` y `tailwind.config.js` no se editó. En su lugar:

1. Copia del proyecto fuera del repositorio (carpeta de trabajo del agente), sin `.git`, `node_modules` (enlazado por unión de directorios), `_site/` ni `_planificacion/`.
2. En la copia: `TEMPORADA_ACTIVA = 'vino-oro'`; `darkMode: ['variant', '&:is(.dark *, .vino-oro *)']` (la propuesta A); y seis marcadores `<i id="prueba-…">` dentro de `SoloTemporada`/`SinTemporada` en `BaseLayout.astro` (solo para probar los componentes).
3. `pnpm run build:cf` en la copia: código 0, 6 páginas, CSS `Ramita.B6fENkoO.css` de 57.148 B (+180 B frente al apagado).
4. El `_site/` resultante se colocó temporalmente en el `_site/` del repositorio (carpeta ignorada por Git) y se sirvió con `pnpm preview --port 4331`; al terminar se recompiló el repositorio (apagado, código 0) y se detuvo la vista previa.
5. Con `null` y con `'otra'` / `'Vino-Oro'` se repitió la compilación en la copia (componentes e inválido).

### 4.2 Lecturas del render con la temporada encendida (1280 × 800)

| Página | `<html class>` al cargar | Íconos (sol/luna, `display`) | Tras alternar con el botón real |
|:--|:--|:--|:--|
| Contacto | claro: `vino-oro bg-background text-on-surface light`; guardado oscuro: `… dark` | `block/none` y `none/block` | `…dark` con `localStorage.theme = "dark"`, íconos `none/block` |
| Inicio | `… dark` (guardado) | `none/block` | `… light`, `block/none` |
| Servicios | `… light` | `block/none` | `… dark`, `none/block` (guardado `dark`) |
| Suscripción Floral | `… dark` | `none/block` | `… light`, `block/none` |
| Galería | `… light` | `block/none` | `… dark`, `none/block` |
| 404 | `… dark` (guardado); `h1` `rgb(243, 243, 240)` | `none/block` | `… light`, `block/none`; `h1` sigue en `rgb(243, 243, 240)` |

En todas, `vino-oro` permanece en `<html>`; el orden de las clases cambia porque el script y `theme.js` quitan y vuelven a agregar `light`/`dark` (la clase de temporada queda primero).

### 4.3 Valor inválido: salida de la compilación [medido]

```text
[ERROR] Error: temporada.js: TEMPORADA_ACTIVA vale "otra" y no es válido. Valores válidos: null o 'vino-oro'.
[ERROR] [build] Caught error rendering /404: Error: temporada.js: TEMPORADA_ACTIVA vale "otra" y no es válido. Valores válidos: null o 'vino-oro'.
```

### 4.4 Equivalencia de la variante `dark:` con la temporada apagada

`darkMode: ['variant', '&:is(.dark *, .vino-oro *)']` genera `:is(.dark *, .vino-oro *)` donde `darkMode: "class"` generaba `:is(.dark *)`. Sin clase `vino-oro` en el documento, el segundo término nunca coincide, así que las reglas son equivalentes [código]. En la copia, con la temporada **encendida**, el CSS pasó de 56.968 a 57.148 B porque cada regla `dark:` lleva el selector ampliado. Con la temporada **apagada** y la propuesta aplicada, la comparación de HTML y render de la Tarea 5.1 no se pudo repetir sobre el repositorio (no se aplicó la propuesta); queda como comprobación del desarrollador al aplicarla: `pnpm run build:cf` y que `_site/` solo cambie en el *hash* del CSS (la It. 02 de la definición lo da como medido el 10-12-2026) [informado].

### 4.5 Qué no cubre esta verificación

* La temporada encendida no se recorrió en las 84 combinaciones ni en modales, Lightbox, formulario con error o estados de interacción: su paleta es de la It. 03 y las coberturas son de la It. 05.
* La propuesta de `darkMode` solo se compiló en la copia; no se midió el render apagado con ella aplicada (§4.4).

### 4.6 Inventario de las clases `dark:` y de las reglas `.dark` escritas a mano (Tarea 4.3) [código, medido por búsqueda de texto]

**Clases `dark:` en `src/**/*.{astro,js,css}`: 99 clases** (96 de color y 3 que no son color), más 2 selectores `html.dark::view-transition-*` de `input.css` que no son clases. Las 2 del botón de tema ya se cambiaron a `[.dark_&]:…` y no cuentan aquí.

| Clase | Usos | Dónde (archivo línea) | Destino |
|:--|--:|:--|:--|
| `dark:text-on-surface-dark` | 26 | `404.astro` 27; `contacto.astro` 35, 60, 86, 94, 109, 113, 119, 123, 129, 133, 139, 142, 166, 170, 176, 180; `suscripcion-floral.astro` 60, 114, 135, 155, 182, 217, 283, 289, 355 | **Sigue la variante ampliada.** It. 03: `.vino-oro` define el valor de `on-surface-dark` |
| `dark:text-dark-on-surface-variant` | 21 | `404` 32; `contacto` 37, 40, 62, 65, 76, 88, 130, 168, 186, 188; `suscripcion-floral` 62, 66, 116, 137, 157, 221, 223, 287, 359, 361 | Sigue la variante ampliada. It. 03: valor de temporada de `dark-on-surface-variant` (token de un solo rol) |
| `dark:border-dark-surface-variant` | 13 | `contacto` 27, 49, 82; `suscripcion-floral` 58, 105, 124, 145, 169, 176, 206, 219, 344, 357 | Sigue la variante ampliada. It. 03 |
| `dark:bg-dark-surface-container-low` (+ `/85` en `suscripcion-floral` 58) | 10 + 1 | `SiteHeader` 129 (panel móvil); `contacto` 27, 49, 82; `suscripcion-floral` 105, 124, 145, 206, 264, 344 | Sigue la variante ampliada. It. 03; el panel móvil exige además medir contraste (`DESIGN.md` §2.9) |
| `dark:bg-surface-dark` (+ `/90` en `suscripcion-floral` 176) | 6 + 1 | `contacto` 113, 123, 133, 142, 170, 180; `suscripcion-floral` 176 | Sigue la variante ampliada. It. 03: `surface-dark` en `.vino-oro` (hoy los campos salen oscuros en claro con la temporada encendida) |
| `dark:border-outline-dark` | 6 | `contacto` 113, 123, 133, 142, 170, 180 | Sigue la variante ampliada. It. 03 |
| `dark:text-on-primary` | 4 | `404` 38; `contacto` 192; `servicios` 405; `suscripcion-floral` 332 | Sigue la variante ampliada. It. 03: revisar la pareja con `dark:bg-…` de cada botón primario |
| `dark:text-secondary-container` | 4 | `carousel.js` 25, 34; `galeria` 157, 291 | Sigue la variante ampliada. It. 03 (`secondary-container` o `hero-accent`) |
| `dark:text-primary-fixed` | 3 | `suscripcion-floral` 220, 286, 358 | Sigue la variante ampliada. It. 03 |
| `dark:fill-secondary-container` | 1 | `Ramita.astro` 21 | Sigue la variante ampliada; la Ramita de temporada es de la It. 04 |
| `dark:[color-scheme:dark]` | 1 | `contacto` 170 (campo de fecha) | Sigue la variante ampliada: con la temporada el selector de fecha se dibuja oscuro también en claro. Revisar en la It. 05 (Contacto) |
| `dark:hidden` | 1 | `SiteHeader` 20 (isotipo original) | **Logotipo del header: tarea de la It. 03** (ver abajo) |
| `dark:block` | 1 | `SiteHeader` 26 (isotipo blanco) | **Logotipo del header: tarea de la It. 03** |

Total de color: 26 + 21 + 13 + 11 + 7 + 6 + 4 + 4 + 3 + 1 = 96; no color: 3. Coincide con el inventario de la It. 01 §5 (96 de color; `dark:inline` pasó al botón de tema y `dark:hidden` quedó solo en el logotipo).

**Logotipos del header (no se cambian en esta iteración).** `SiteHeader.astro` 20: `block dark:hidden` (isotipo original) y 26: `hidden dark:block` (isotipo blanco). Con la variante ampliada y la temporada encendida, `dark:hidden` oculta el original y `dark:block` muestra el blanco en claro y en oscuro: el header se vería siempre con la versión oscura. **Tarea de la It. 03:** reemplazarlos por el isotipo de temporada con `SoloTemporada`/`SinTemporada` (D-09). El footer **no** tiene logotipo con variante `dark:` (búsqueda en `SiteFooter.astro`: 0 coincidencias) [código].

**Reglas `.dark` escritas a mano y lo que seguirá solo a `.dark`:**

| Dónde | Regla | Sigue | Destino |
|:--|:--|:--|:--|
| `src/css/input.css` 165 | `.dark ::selection { … }` | Solo `.dark` | **It. 03:** valor de temporada por variable (D-15, riesgo de la definición §8); hoy, con la temporada en claro, la selección sería la del claro |
| `src/css/input.css` 213 y 218 | `html.dark::view-transition-old(root)` y `…-new(root)` | Solo `.dark` | No cambian: solo gobiernan la animación al alternar el tema |
| `src/css/tokens.css` 141 y 171 | bloques `.dark { … }` y `.vino-oro.dark { … }` | Solo variables | `.dark` ya está completo; `.vino-oro.dark` lo completa la It. 03 |
| `src/js/modules/theme.js` 30 a 50 y script de arranque de `BaseLayout.astro` | `classList` de `light` y `dark` | Solo `.dark` y `.light` | No se tocan (ADR-003); verificado que no borran `vino-oro` (§3.1) |
| `SiteHeader.astro` 86 y 91 | íconos de sol y luna | **Solo `.dark`** (`[.dark_&]:hidden` y `[.dark_&]:inline`) | Hecho en esta iteración (D-15) |

**Las 96 de color y las 3 de otros usos pueden seguir la variante ampliada** salvo los dos logotipos, que se registran como tarea de la It. 03 porque en temporada deberían depender del modo y no de la variante.

## 5. Desviaciones, hallazgos y deuda detectada fuera de alcance

1. **Capturas y volcados de referencia reutilizados.** La especificación pide guardarlos en la Tarea 0; se reutilizaron los de la Fase B de la It. 01 (§2) porque el `_site/` actual es idéntico byte a byte al medido entonces (201 de 201 archivos) [medido]. Se tomaron de nuevo las 84 combinaciones de la iteración (apagada) para la comparación.
2. **Diferencia de 8 capturas de Galería contra la base, no contra la referencia anterior.** Ver §4: el estado actual coincide píxel a píxel con la referencia anterior a la Fase B y difiere de las capturas de la Fase B en las mismas 8 combinaciones que la It. 01 §4.4 ya midió como ruido. No es un efecto de esta iteración (en Galería no cambió ninguna clase).
3. **Propuesta de `darkMode` solo probada en una copia.** No se midió el render con la temporada **apagada** y la propuesta aplicada (§4.4): hay que repetir `pnpm run build:cf` y comparar `_site/` tras aplicarla.
4. **Primera navegación con `ERR_CONNECTION_REFUSED`.** El servidor de vista previa tardó en abrir el puerto 4331; se reintentó y no afectó a los datos (las 84 combinaciones se compararon con la línea base y salieron iguales).
5. **Bloqueo del hook al excluir una carpeta** (`.wrangler`) en un comando de copia: el hook de comandos bloquea el nombre `wrangler` aunque sea solo una exclusión. Se rehízo el comando sin esa exclusión; sin efecto.
6. **Código de salida de la compilación inválida en Windows** (`-1073740791`): es lo que devuelve `pnpm` tras el error en este equipo; lo que importa es que la compilación falla y que imprime el mensaje de §4.3.
7. **Hallazgo para la It. 03 (no corregido aquí):** con la temporada encendida las variantes `dark:` actúan también en claro (D-15). Mientras `.vino-oro` no redefina los tokens `*-dark` y `dark-*` usados como superficie, esas piezas salen oscuras en claro (medido en los campos de Contacto, §4). Los logotipos del header y `.dark ::selection` están en §4.6.

## 6. Archivos modificados y propuestas para archivos protegidos

* **Creados:** `src/data/temporada.js`, `src/components/temporada/SoloTemporada.astro`, `src/components/temporada/SinTemporada.astro`, `_planificacion/04-bitacora/bitacora-epica-12/bitacora-iteracion-02.md` y `propuestas-it02.md`.
* **Modificados:** `src/layouts/BaseLayout.astro` (import y atributo `class` de `<html>`), `src/components/SiteHeader.astro` (clases de los 2 íconos de tema), `_planificacion/04-bitacora/decisiones-tecnicas.md` (ADR-006) y `_planificacion/04-bitacora/estado-actual.md` (una línea).
* **Propuestas -/+ (sin aplicar), `propuestas-it02.md`:** A. `tailwind.config.js`, `darkMode` (1 línea `-`); B. `AGENTS.md` §5, regla 11 (1 `-`); C. `DESIGN.md` §2.1 y §2.8 (3 `-`). Las 5 líneas `-` se verificaron por programa como idénticas a las de su archivo actual y con una única coincidencia [medido].
* **Orden sugerido:** aplicar la A antes de encender la temporada (con `null` no cambia nada visible); B y C en cualquier momento.

## 7. Mensaje de commit sugerido

`Épica 12 - Iteración 02: interruptor de temporada por constante de compilación.`
