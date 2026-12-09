# Bitácora de Ejecución - Épica 11 - Iteración 05

**Fecha de ejecución:** 09-12-2026
**Agente:** Claude Code
**Objetivo:** Alcance de la **05** según D-06 (dividir): `FranjaBeneficios`, Servicios y Suscripción Floral con el sistema del
Inicio, DT-27 (hero móvil de Suscripción) y DT-49 (anillo de foco del botón de pausa). Galería, Contacto y 404 pasan a la 05b.
**Estado:** **Completada con reservas (09-12-2026).** Aprobación visual del desarrollador en la vista previa
`https://a33e5698.la-jardinera.pages.dev/` [informado]. Después de esa vista previa se aplicaron dos cambios que ella no muestra: el
retiro de «Recomendado» y el botón de pausa de 56 px (§3). Reservas en §7.2.

Rótulos: **[medido]** = medición local (build, archivos, script de contraste, navegador del agente sobre `http://localhost:4331`) o
de la API de PageSpeed; **[código]** = leído del código fuente; **[render]** = observado en el navegador del agente; **[calculado]** =
cálculo sin render nuevo; **[inferido]** = deducción sin medición directa; **[informado]** = dicho por el desarrollador.

## 1. Resumen ejecutivo

* **`FranjaBeneficios`** pasa al Patrón B del banner del Inicio (`bg-primary-brand` + `.bg-brillo` + `.bg-noise`, sin variantes `dark:`),
  con íconos de trazo sin medallón y sin píldoras. Contraste en modo claro: de 1,86:1 [calculado] a un mínimo de **4,58:1**, con 252
  mediciones y 0 fallas en las 3 páginas [medido].
* **Servicios:** `EncabezadoSeccion` con nivel `h1`, tarjetas en `bg-surface` con imagen `rounded-2xl`, «Ver más» de 48 px y 0 desbordes
  de título en 178 mediciones (D-04-I05) [medido]. Modal con subtítulos en Display y sin el rótulo «Servicio».
* **Suscripción Floral:** `Ramita` y `EncabezadoSeccion`, precios con `tabular-nums`, botones de 48 px, sin «Plan» ni «Recomendado».
  **DT-27:** bytes del hero en móvil −61,6 % y PageSpeed móvil **100** (antes 91, con LCP de 1,9 s frente a 3,5 s). **DT-49:** botón de
  56 px, con 168 mediciones y 0 fallas [medido].
* **PageSpeed de la vista previa `a33e5698`** (mediana de 3): Servicios 99 / 100, Suscripción 100 / 100 y Galería 100 / 100 (móvil /
  escritorio); CLS 0 y Accesibilidad 100 en las 18 corridas [medido].
* El script del tema mantiene `65a74ed8…8a67` en las 6 páginas y los invariantes de `AGENTS.md` §5 están en 0 [medido].

## 2. Decisiones de la iteración

| ID | Decisión | Estado |
|:--|:--|:--|
| D-06 | Dividir la iteración: **05** = `FranjaBeneficios`, Servicios y Suscripción Floral; **05b** = Galería, Contacto y 404. | Decidida [informado] |
| D-01-I05 | Sobretítulos y píldoras. **Resuelta parcialmente por la clienta el 09-12-2026** [informado]. **Aprobado retirar:** los textos pequeños sobre los títulos de sección de Suscripción, «Plan» (×2), «Recomendado», «Valdivia Urbano» y «Compra Segura» (`FranjaBeneficios`) y el rótulo «Servicio» de la modal de Servicios. Contacto «Conversemos»: **aprobado, pero se retira en la 05b**. Galería: **no se aprobó retirar nada**; sus sobretítulos y el del encabezado de página se conservan tal cual. La insignia «Más popular» se conserva porque es un estado. Aplicación en §2.1. | Resuelta parcialmente (09-12-2026) |
| D-02-I05 | DT-27, opción (b): recorte vertical centrado de 828 × 1366 entregado con `<picture>`. **Desviación aprobada por el desarrollador** (09-12-2026): el `<source>` usa `media="(max-width: 767px) and (orientation: portrait)"` y no solo «bajo 768 px», porque en horizontal (740×360) la variante vertical recortaría el 76 % del alto de la foto. 828 px frente a 960 px: el recorte central a todo el alto mide 931 × 1536, así que la de 960 px se ampliaba desde 931 px (+15 % de bytes sin detalle real); se eligió 828 px [medido]. | Decidida, con desviación aprobada [informado] |
| D-03-I05 | DT-49: **botón de 56 px** (`w-14 h-14`) con el anillo del Inicio sobre un círculo de 36 px. La opción de 44 px con halo de 4 px no cumplía el criterio de corona de `DESIGN.md` §2.10 (1,03 a 2,98:1) y, según la regla del desarrollador, «si falla alguna, 56 px» (§3). | Decidida (09-12-2026) [informado] |
| D-04-I05 | Desborde de títulos del catálogo: opción (a), relleno y espacio entre columnas menores entre 1024 y 1107 px (`lg:px-space-3 min-[1108px]:px-space-4` y `lg:gap-space-3 min-[1108px]:gap-space-4`). El corte pasó de 1092 a 1108 px para tener holgura ≥ 4 px en todo el rango. | Decidida [informado] |
| — | La `Ramita` **no** se lleva a la modal de Servicios: un fleurón de 176 px en cada subtítulo de una columna de lectura no aporta; se conserva el rombo hecho con CSS. | Aplicada |
| — | Botón destacado de planes: `text-white dark:text-neutral-950` pasa a `text-neutral-50 dark:text-on-primary` (tokens del proyecto, `DESIGN.md` §11.3). | Aplicada |
| — | Tallos de `FranjaBeneficios` **omitidos**: solapan el texto entre 1024 y 1040 px (−9,3 px) y, sin píldoras, también entre 1160 y 1200 px [medido]. | Aplicada |

### 2.1 Aplicación de D-01-I05 [código]

| Archivo:línea (antes) | Texto | ¿Aporta información que el título o el párrafo no dicen? | Resultado |
|:--|:--|:--|:--|
| `src/pages/suscripcion-floral.astro:214` | «Plan» (sobre «Esencial») | No: la sección es «Elige tu Plan de Suscripción» y el botón dice «Seleccionar Plan» | Retirado |
| `src/pages/suscripcion-floral.astro:354` | «Plan» (sobre «Luxe») | No, por lo mismo | Retirado |
| `src/pages/suscripcion-floral.astro:281` | «Recomendado» (sobre «Premiere») | Sí (se consultó al desarrollador); la clienta lo aprobó: «Más popular» y el anillo `primary` bastan | Retirado tras la consulta |
| Títulos de sección de Suscripción | — | Ya no quedaban textos pequeños: eran rombos `✦`, reemplazados por la `Ramita` | — |
| `src/components/secciones/FranjaBeneficios.astro:36` y `:61` | «Valdivia Urbano», «Compra Segura» | «Valdivia» no aparece en el párrafo; el retiro se indicó explícitamente | Retirados, junto con el relleno `bg-primary-brand` que se les había dado |
| `src/pages/servicios.astro:387` | «Servicio» (rótulo de la modal) | No | Retirado |

## 3. Ejecución y mediciones

### 3.1 Tarea 0: estado inicial [medido]

* Rama `feat/refinamiento-visual`, árbol limpio, HEAD `1429e03`. Build con 6 páginas y CSS de 53.756 B. Script del tema `65a74ed8…8a67`
  en las 6 páginas.
* Capturas «antes» de Servicios y Suscripción, 7 viewports × 2 temas: `.playwright-mcp/it05-tarea0/` (tablero de iframes con el ancho y
  alto real de cada viewport; vista inicial, no página completa). Galería sin captura «antes»: la franja es el mismo componente.
* **Cifras de la especificación que no coincidían** (aceptadas por el desarrollador):
    * «Celebraciones» (162,81 px) desborda de **1024 a 1088 px** y «Condolencias» (155,58 px) de **1024 a 1060 px**; la especificación
      decía 1084 y 1056. Confirmado con el ancho útil fraccionario, en claro y oscuro.
    * `hero-2.webp` pesa **306.074 B**; los 306.831 B de DT-27 son bytes transferidos (306.847 B en los JSON de producción).
    * Los JSON de producción se llaman `it06-produccion-suscripcion-floral-movil-c*`, no `…-suscripcion-movil-*`.

### 3.2 Tarea 1: inventario [código + medido]

* Rombos ✦: 1 en Servicios y 2 en Suscripción. Sobretítulos: «Plan» ×2, «Recomendado», las 2 píldoras de la franja y el rótulo de la
  modal. Sin `font-light`. «Ver más» medía 32 px y los botones de planes 40 px.
* **Hero de Suscripción:** las 4 fotos miden 2752 × 1536, con 151.330, 306.074, 150.522 y 234.114 B. A 360 px la caja es de 360 × 592 y
  la foto se dibuja a 1061 px de ancho (solo se ve el 34 % central); a 768 px, a 1075 px; a 1280 px, a 1280 px. Sin movimiento reducido,
  `hero-2` se pedía en el `load` (256 ms), antes del LCP (316 ms); con movimiento reducido solo se pedía `hero-1`.
* **Elemento LCP móvil en producción:** el `<img>` de `hero-1` (412 × 658), con LCP simulado de 4,65 s. El retraso de renderizado de
  1.095 ms no espera red: la red observada termina a los 446 ms y el LCP observado es de 1.327 ms (igual al FCP). El LCP simulado lo
  explican los ~859 KB pedidos antes del LCP observado, de los que `hero-2` es el 36 %. Estimación previa: ~1 s menos de LCP simulado
  [inferido].

### 3.3 Tarea 2: `FranjaBeneficios`

* **Contraste final, sin píldoras:** 252 mediciones en Servicios, Suscripción y Galería (7 viewports × 2 temas), **0 fallas**. Mínimo de
  **4,58:1** en el título 2 a 768 px; párrafos ≥ 4,89:1; íconos ≥ 5,13:1 [medido, `scripts/medir-contraste-it04.mjs`,
  `.playwright-mcp/it05-franja-v3/`]. Con las píldoras solo con borde, «Compra Segura» medía 4,38:1 bajo el brillo.
* **Alto de la franja:** idéntico en las 3 páginas y en ambos temas. 524 / 501 / 384 / 286 / 293 / 229 / 207 px en 320 / 360 / 412 / 768 /
  740 / 1024 / 1280 px [medido].
* **CLS con navegación real:** Servicios 0; Galería 0 (360 px) y 0,0001 (1280 px); Suscripción 0,0012 (360 px) y 0,0002 (1280 px). En
  Suscripción lo produce un texto de la tarjeta del hero que sube 1 px, no la franja [medido].

### 3.4 Tarea 3: Servicios

* **Barrido final** (cada 1 px de 1024 a 1112 px, claro y oscuro): **178 mediciones, 0 desbordes y ninguna holgura bajo 4 px**. Mínimo de
  4,19 px a 1108 px; 5,19 px a 1024 px [medido]. Con el corte en 1092 px la holgura bajaba a 0,19 px entre 1092 y 1107 px.
* «Ver más» mide 133 × 48 px [medido].
* **Fondos de tarjeta:** las variantes `bg-primary/10` y `bg-secondary/10` de `DESIGN.md` §11.2 se reemplazan por `bg-surface` en las 8
  tarjetas, como pide la Tarea 3 (sistema del Inicio).
* **Modal:**
    * `aria-labelledby="modal-title"` apunta a un `H3`; foco inicial en el botón de cierre; trampa de foco; `Escape` cierra y devuelve
      el foco a «Ver más».
    * El título queda a 24 px del borde de la foto y la consola no tiene errores [render, 360×740].
    * Subtítulos de `.modal-prose` en Display (`theme('fontFamily.headline-md')`).

### 3.5 Tarea 4: Suscripción Floral

* **DT-27** [medido, 360×740]:
    * Bytes del hero en la primera vista: 457.404 → **175.830 B** (−61,6 %). Las 4 fotos: 842.040 → **331.514 B** (−60,6 %).
    * Sin movimiento reducido solo se piden variantes móviles: `hero-2` en el `load` y las siguientes un turno después (5,0 s). Con
      movimiento reducido solo se pide `hero-1-movil-828.webp` (86.144 B). El LCP es la variante de `hero-1`.
    * Encuadre: diferencia ≤ 0,5 % a 360 px y nula a 412 px [calculado]; comparación visual por foto en
      `.playwright-mcp/it05-hero/comparacion-encuadre.png` [render].
* **DT-49, botón de 56 px** (anillo del Inicio sobre un círculo de 36 px):
    * 168 mediciones (7 viewports × 4 fotos con sus variantes × 2 temas), **0 fallas**.
    * Mínimos: anillo contra la capa interior 5,03:1, contra la corona de 22 a 27 px 4,23:1 e ícono 4,11:1 (los tres a 320, 360 y 740 px,
      donde el botón queda sobre la tarjeta clara) [medido, `.playwright-mcp/it05-foco-56/`].
    * El estilo de foco se tomó de un Tab real: botón de 56 × 56, círculo de 36 × 36 y `box-shadow` de 2 px oscuro + 2 px `neutral-50`
      [render]. En los iframes el arnés copia ese estilo, porque sin foco real no se activa `:focus-visible`.

  | Variante probada | Anillo vs capa interior | Anillo vs halo | Anillo vs corona 22–27 px (§2.10) | Ícono | Resultado |
  |:--|--:|--:|--:|--:|:--|
  | 44 px con halo de 2 px (círculo de 32 px) | 10,94 | 1,77 a 3,05 | 1,03 a 2,98 | 10,93 | Falla |
  | 44 px con halo de 4 px (círculo de 28 px) | 10,93 | 14,16 | 1,03 a 2,98 | 10,93 | Falla la corona |
  | **56 px (círculo de 36 px)** | **5,03** | — | **4,23** | **4,11** | **0 fallas en 168** |

  Por qué con 56 px el entorno pasa de ~2:1 a ≥ 4,23:1: el botón llega a 28 px de radio, así que la corona de 22 a 27 px queda dentro de
  su fondo `dark-background/65`, que oscurece cualquier foto o la tarjeta. Con 44 px la corona cae fuera del botón.
* **Botón destacado de planes:** 6,06:1 (claro) y 8,07:1 (oscuro); los 3 botones miden 48 px [medido].
* **Títulos «Condiciones del Servicio» y «Zonas de Envío»** (`EncabezadoSeccion`, `headline-xl`) a 320 px: sin desborde (32 px; holgura de
  la palabra más larga, 94,7 y 138,5 px) [medido].

### 3.6 Tarea 7 acotada a la 05 [medido]

* `pnpm run build:cf`: 6 páginas sin errores; CSS 53.756 → **52.415 B**. Clases nuevas presentes por texto: `min-[1108px]`,
  `lg:gap-space-3`, `lg:px-space-3`, `tabular-nums`, `divide-neutral-50/20` y `group-focus-visible:ring-neutral-50`.
* En `_site/*.html` de las 6 páginas: 0 `style="`, 0 `onclick`, 0 `<style>`, 1 `<script>` sin `src` (`65a74ed8…8a67` en las 6), 0
  `href="#"` y 0 IDs duplicados.
* **0 `✦`** en Servicios, Suscripción y `FranjaBeneficios`. Quedan en Galería (1), Contacto (1) y 404 (2), que son de la 05b.
* **Interacciones:** modal de Servicios comprobada (§3.4). **No hay acordeón de planes** en Suscripción Floral: la sección es «siempre
  visible» y DT-47 ya lo registra como inexistente [código]. No aplica.
* **Red de Suscripción**, con y sin movimiento reducido: §3.5.

### 3.7 PageSpeed de la vista previa `a33e5698` [medido]

`node scripts/psi.mjs … 3 15`, un comando por vez, 4 categorías; archivos en
`_planificacion/04-bitacora/bitacora-epica-11/pagespeed/it05-vista-previa-*` (18 JSON). Ninguna corrida terminó con código 3.

| Página | Estrategia | Corridas (Perf) | Mediana | LCP (mediana) | CLS | Acc | It. 04 (1 corrida) |
|:--|:--|:--|--:|--:|--:|--:|:--|
| Servicios | Móvil | 99, 99, 99 | **99** | 1,9 s | 0 | 100 | 98 · LCP 2,3 s |
| Servicios | Escritorio | 100, 100, 100 | **100** | 0,5 s | 0 | 100 | 100 |
| Suscripción Floral | Móvil | 100, 98, 100 | **100** | 1,9 s | 0 | 100 | 91 · LCP 3,5 s |
| Suscripción Floral | Escritorio | 100, 100, 100 | **100** | 0,6 s | 0 | 100 | 100 |
| Galería | Móvil | 100, 100, 100 | **100** | 0,9 s | 0 | 100 | 99 · LCP 1,6 s |
| Galería | Escritorio | 100, 100, 100 | **100** | 0,2 s | 0 | 100 | 100 |

* Ningún valor empeora frente a la It. 04. Metas: móvil ≥ 85 ✅, escritorio ≥ 95 ✅, CLS ≤ 0,1 ✅ y Accesibilidad 100 ✅. BP 96 y SEO 69 son de
  DT-28 en las vistas previas y no se analizan.
* **Suscripción móvil frente a la estimación:** el LCP simulado baja de 3,5 s (It. 04, una corrida) a **1,9 s (−1,6 s)**, más que el ~1 s
  estimado. Frente a producción tras la Épica 10 (4,65 s), −2,75 s. La It. 04 es una sola corrida y no una mediana [medido].
* **Lo que esta vista previa no incluye:** el retiro de «Recomendado» y el botón de pausa de 56 px se hicieron después de medir (en la
  vista previa el botón era de 44 px con halo). Ninguno de los dos afecta la carga: no cambian imágenes ni recursos [inferido].

## 4. Verificación de criterios de aceptación

| Escenario | Resultado | Evidencia |
|:--|:--|:--|
| 1. Franja ≥ 4,5:1 e igual en ambos temas | ✅ | 252 mediciones, mínimo 4,58:1, sin variantes `dark:` [medido + código] |
| 2. Coherencia (`EncabezadoSeccion`, sin `✦` ni sobretítulos no aprobados) | ✅ en el alcance de la 05 | Servicios y Suscripción con `EncabezadoSeccion` o `Ramita`, 0 `✦`, sobretítulos retirados según D-01-I05 [código + medido]. Las páginas de la 05b siguen pendientes |
| 3. Interacciones | ✅ modal / no aplica acordeón | §3.4 y §3.6 [render] |
| 4. Hero móvil (DT-27) | ✅ | Variante de `hero-1` y ninguna foto de escritorio a 360×740, bytes −61,6 % y encuadre aprobado [medido + render + informado] |
| 5. Foco del botón de pausa (DT-49) | ✅ | 168 mediciones, 0 fallas (56 px) [medido] |

## 5. Desviaciones, hallazgos y deuda fuera de alcance

* **Desviaciones:** `<picture>` limitado a vertical (D-02-I05, aprobada). Botón de pausa de 56 px y no 44 px (D-03-I05). Corte de Servicios en
  1108 px (D-04-I05). Rombo de la modal conservado. Botón destacado con tokens del proyecto.
* **DT-53 (nueva, propuesta):** a 320×640 la tarjeta del hero de Suscripción (668 px) supera al hero (`h-[80vh]` = 512 px) y el
  `overflow-hidden` recorta 25 px de texto abajo y la `Ramita` arriba (29 px). Da lo mismo con la variante, con la foto original y con el
  rombo ✦ anterior, así que es **preexistente** [medido]. En 360, 412, 740 y 768 px no recorta. Candidata: `min-h-[80vh]`.
* **Botón de pausa sobre la tarjeta** (56 px): a 320, 360 y 740 px se superpone 56 × 56 px al **relleno** de la tarjeta, sin tapar texto ni
  controles; a 412 y 768 px queda separado (25 y 44 px) [medido]. Con 44 px el solape era de 44 × 44 px. Queda registrado en DT-53.
* **Errores de método corregidos:**
    * El primer cálculo de la franja en Suscripción y Galería dio 1,00:1 porque Chrome no pinta los iframes de más de ~6.000 px fuera
      de la ventana; se repitió desplazando cada iframe hasta la franja.
    * El CLS medido dentro de iframes daba 1,0 (artefacto del arnés); se midió con navegación real.
    * El primer barrido de holgura de los tallos se hizo con píldoras; se repitió sin ellas.
* **Hook:** bloqueó la comprobación de `node_modules/playwright` por consola y el borrado de `.playwright-mcp/it05-foco/*`. No se buscó otra
  vía: se usaron carpetas nuevas.
* **Archivos de medición:** las carpetas `.playwright-mcp/it05-*` no están en el repositorio.

## 6. Archivos y propuestas

| Archivo | Cambio |
|:--|:--|
| `src/components/secciones/FranjaBeneficios.astro` | Patrón B, íconos sin medallón, sin píldoras |
| `src/pages/servicios.astro` | `EncabezadoSeccion` `h1`, tarjetas `bg-surface`, imagen `rounded-2xl`, «Ver más» de 48 px, D-04-I05, modal sin rótulo |
| `src/pages/suscripcion-floral.astro` | `<picture>` del hero, `Ramita`, `EncabezadoSeccion`, botón de pausa de 56 px, precios `tabular-nums`, botones de 48 px, sin «Plan» ni «Recomendado» |
| `src/css/input.css` | Subtítulos de `.modal-prose` en Display |
| `scripts/optimizar-imagenes.mjs` | Modo `hero-suscripcion [ancho]`; los demás modos no cambian |
| `public/images/suscripcion/hero-1-movil-828.webp` a `hero-4-movil-828.webp` | Nuevos (originales intactos) |
| `_planificacion/04-bitacora/bitacora-epica-11/bitacora-iteracion-05.md` | Nuevo (esta bitácora) |
| `_planificacion/04-bitacora/bitacora-epica-11/propuestas-it05.md` | Nuevo (sin aplicar) |
| `_planificacion/04-bitacora/bitacora-epica-11/pagespeed/it05-vista-previa-*.json` | Nuevos (18) |
| `_planificacion/04-bitacora/estado-actual.md` | Línea de la It. 05 |

**`propuestas-it05.md`** tiene 10 bloques: 7 para `DESIGN.md` (§2.7, §8.1, §8.2, §11.2, §11.3, §11.5 con los sobretítulos de la Galería y
§11.6) y 3 para `_planificacion/README.md` §12 (DT-27 y DT-49 «corregida en código, verificación en la It. 07», y DT-53 nueva). Las 13
líneas `-` y de contexto se comprobaron por programa contra los archivos [medido]. §11.4 (Formularios) no cambia en la 05.

## 7. Entrega

### 7.1 Entrega a la Iteración 05b

* **Galería: los sobretítulos se conservan** (D-01-I05; la clienta no aprobó retirarlos): «Colección Residencial», «Gestos & Recuerdos»,
  «Escenografía Botánica», «Línea Nupcial», «El Oficio Diario», «Experiencia Fluvial» y el del encabezado de página. Esos textos no se
  tocan.
* **`EncabezadoSeccion` no tiene ranura de sobretítulo** (se retiró en la It. 04). Propuesta, sin aplicar:
    * **(a, recomendada)** una ranura opcional `antetitulo` que se pinte entre la `Ramita` y el título como `<p>`, fuera del `<h*>` para no
      alterar el nombre accesible del encabezado, con clases literales `font-label-sm text-label-sm uppercase tracking-widest
      text-on-surface-variant mb-space-1`. Solo la usaría la Galería. Requiere actualizar `DESIGN.md` §11.1, que hoy dice «sin
      sobretítulo».
    * (b) componer a mano `Ramita` + sobretítulo + título en los capítulos de la Galería, sin el componente (duplica marcado).
* **Contacto «Conversemos»:** retiro aprobado por la clienta; se aplica en la 05b.
* Quedan `✦` en Galería (1), Contacto (1) y 404 (2).
* **Herramientas:** `scripts/medir-contraste-it04.mjs` es reutilizable. Para secciones bajo el primer pantallazo, desplazar cada iframe
  hasta la sección; medir el CLS con navegación real, no en iframes.
* La franja ya está corregida para la Galería, con la misma medición; no hay que repetirla salvo cambios.

### 7.2 Reservas y pendientes

1. La vista previa aprobada (`a33e5698`) no incluye el retiro de «Recomendado» ni el botón de pausa de 56 px: revisarlos en la siguiente
   vista previa.
2. DT-53 (recorte del hero a 320×640 y botón sobre el relleno de la tarjeta), por decidir.
3. PageSpeed de producción y verificación formal de DT-27 y DT-49 en la It. 07.
4. Safari y dispositivo Apple sin probar.
5. El contraste de la franja (4,58:1) queda con poco margen sobre 4,5:1 en el título 2 a 768 px.

## 8. Mensaje de commit sugerido

`Épica 11 - Iteración 05: páginas interiores con el sistema refinado, franja de beneficios AA y hero móvil de Suscripción (DT-27, DT-49).`
