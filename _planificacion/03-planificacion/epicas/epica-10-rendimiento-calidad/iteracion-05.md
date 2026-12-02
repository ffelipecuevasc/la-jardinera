# Iteración 05: Suscripción Floral (Hero, LCP y Código Muerto) y Brecha Móvil del Inicio

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de editar, lee `AGENTS.md` completo (en especial §3, §5 reglas 2,
3, 5, 9 y 10, y §7), `DESIGN.md` §11.7, §12.4, §13 y §14, `decisiones-tecnicas.md` (ADR-003, ADR-004 y ADR-005), la
definición de la épica (§2, §6 y §6.1), las bitácoras de las Iteraciones 01 a 04 de esta épica (con sus «Entrega a la
Iteración NN»), `src/pages/suscripcion-floral.astro`, `src/js/modules/subscription.js`,
`src/js/modules/hero-carousel.js`, `src/js/main.js` y `scripts/optimizar-imagenes.mjs`. Verifica con `git status` y
`git log -1` que estás en `feat/rendimiento-calidad` con la Iteración 04 integrada (`36a665a` o posterior) y sin cambios
pendientes. No inventes decisiones: lo marcado «Pendiente de definir» espera al desarrollador.

**Autorización explícita de esta iteración:** se completa al aprobar la iteración. Previsto: `suscripcion-floral.astro`,
`subscription.js`, `src/css/input.css` (solo si una clase del botón o del fundido no existe), `public/images/suscripcion/`
(variantes nuevas), `scripts/optimizar-imagenes.mjs` (modo nuevo para las variantes), la bitácora de la iteración,
`estado-actual.md` y `decisiones-tecnicas.md` si se registra una decisión. Solo si el desarrollador elige D-08 a):
`src/pages/index.astro` y `public/images/inicio/`. Protegidos (`AGENTS.md` §2): solo propuestas -/+. Git es de solo
lectura. `scripts/psi.mjs` solo se ejecuta.

**Rótulos:** **[medido]** = cifra de un JSON de PageSpeed o de una medición local; **[código]** = leído de las fuentes o
del HTML compilado; **[render]** = observado en el navegador del agente sobre `http://localhost:4331`;
**[inferido]** = deducción sin medición directa; **[informado]** = dato del desarrollador.

---

## 1. Objetivo de la Iteración

### 1.1 Punto de partida (revisión del 02-12-2026)

Cifras de la Tarea 0 de la It. 04 sobre la vista previa `4752c326` (It. 03 desplegada), Lighthouse 13.6.0, medianas de
3 corridas (`it04-vista-previa-*`) [medido]:

| Página | Móvil Perf / LCP (ms) | Escritorio Perf / LCP (ms) | Meta D-01 de la épica (móvil ≥ 85 · escritorio ≥ 95) |
|:--|:--|:--|:--|
| Inicio | 83 / 4.354 | 99 / 963 | **Móvil no cumple (−2)** |
| Servicios | 93 / 3.152 | 100 / 540 | Cumple |
| Suscripción Floral | 88 (89 / 76 / 88) / 3.478 | 96 / 1.401 | Cumple, con una corrida de 76 |
| Galería | 98 / 1.545 | 100 / 443 | Cumple |
| Contacto | 99 / 1.557 | 100 / 468 | Cumple |

Hallazgos que ajustan el alcance original [medido salvo indicación]:

1. **DT-27 cambió de naturaleza.** Suscripción Floral ya cumple D-01 por mediana (móvil 76 → 88, escritorio 96), pero
   la corrida móvil c2 cae a 76 con LCP de 6.757 ms. En esa corrida `hero-2`, `hero-3` y `hero-4` (692.527 B) salen con
   prioridad **High a los 308 ms**; en c1 y c3 salen con Low después de la carga (1.290 a 1.348 ms). En escritorio salen
   con High a los 251 ms en las 3 corridas (`it04-vista-previa-suscripcion-floral-*`). Es la misma causa que la It. 01
   registró en `it01-produccion-suscripcion-floral-movil-c2`: `loading="lazy"` no basta en capas apiladas dentro del
   área visible. El ADR-004 ya resolvió lo mismo en el Inicio con `hidden` hasta `load`.
2. **El LCP de Suscripción Floral no lo domina la descarga.** `hero-1.webp` termina de bajar entre 232 y 285 ms; el
   retraso de renderizado observado es de 2.086 ms (c1) y 2.102 ms (c3) (`lcp-breakdown-insight`). Una variante vertical
   ahorraría como máximo 71.697 B en `hero-1` (`image-delivery-insight`, móvil c1). Por eso D-04 recomienda corregir la
   carga antes que recortar fotos [inferido].
3. **DT-29 es mayor que lo registrado.** `#planes` no es un acordeón: se muestra siempre, no usa `.accordion-grid` ni
   `aria-hidden`, y `initPlansAccordion()` completo no hace nada porque los dos botones no existen. La regla
   `.accordion-grid` de `input.css` (L621 a L635) no la usa ningún `.astro` ni módulo [código].
4. **El único incumplimiento de D-01 es el Inicio móvil (83).** `hero-01-mobile.webp` (1536×2752) desperdicia 145.316 B
   en móvil (`image-delivery-insight`, `it04-vista-previa-inicio-movil-c1`). La It. 06 no tiene tareas de rendimiento:
   si no se ataca aquí, la épica cierra con esa brecha (D-08).
5. **`mapa.webp` de Suscripción Floral** (1069×1072, sin `srcset`) desperdicia 119.520 B en móvil; es el segundo mayor
   ahorro de la página tras `hero-2` (D-09).
6. **Fuera de alcance, para la It. 06:** el Inicio falla además `label-content-name-mismatch` («Descubrir más» con
   `aria-label="Desplazarse a servicios"`, `it04-vista-previa-inicio-movil-c1`), que DT-24 no registra.

### 1.2 Objetivos

1. **DT-36:** hero de Suscripción Floral con cambio cada **5 s**, botón de pausa/reproducción de 44×44 px con el patrón
   del ADR-004, foto fija y sin botón con movimiento reducido, y solo la foto visible expuesta a lectores de pantalla.
2. **DT-27:** que `hero-2` a `hero-4` no se pidan antes del evento `load` en ninguna corrida (patrón `hidden` del
   ADR-004), con `width`/`height` reales (2752×1536) y prioridad alta solo en `hero-1`.
3. **DT-29:** retirar el código muerto de `subscription.js` según D-07, sin cambio visible.
4. **Cierre de reservas de la It. 04** (Tarea 0) y, según D-08 y D-09, reducción de bytes en el Inicio móvil y en
   `mapa.webp`.

### 1.3 Decisiones del desarrollador

| ID | Decisión | Estado |
|:---|:---------|:-------|
| DT-36 | Intervalo de 5 s, botón de pausa de 44×44 px, movimiento reducido con foto fija, solo la foto visible para lectores de pantalla (25-10-2026). | Resuelta |
| D-01 de la épica | Metas por dispositivo: móvil ≥ 85, escritorio ≥ 95, Accesibilidad 100, CLS ≤ 0,1 (25-10-2026). Esta iteración se evalúa contra esas metas. | Resuelta |

| ID | Decisión pendiente | Opciones y efecto | Recomendación | Estado |
|:---|:---|:---|:---|:---|
| D-01 | Efecto del hero | **a) Mantener el fundido (`opacity`, 1.000 ms) con intervalo de 5 s (Recomendada):** sin cambio de diseño, diff mínimo. b) Desplazamiento horizontal del Inicio: unifica el sitio, pero cambia el aspecto y exige clases nuevas. | a) | Pendiente de definir |
| D-02 | Botón de pausa | **a) Igual que el Inicio (Recomendada):** esquina inferior derecha del hero, fuera de la tarjeta, mismos íconos, `bg-dark-background/45`, `aria-label` alternante, oculto hasta que el módulo confirme rotación. b) Otra ubicación o aspecto, a definir. | a) | Pendiente de definir |
| D-03 | Pausas automáticas | **a) Las de hoy (pestaña oculta y hero fuera de pantalla) más la pausa del usuario, que prevalece (ADR-004) (Recomendada).** b) Además pausar con foco o puntero dentro del hero (patrón APG): se aparta del Inicio. | a) | Pendiente de definir |
| D-04 | Imágenes del hero | **a) Corregir `width`/`height` a 2752×1536 y aplicar `hidden` hasta `load` a `hero-2` a `hero-4`, sin recortes ni recompresión (Recomendada):** ataca la causa medida (§1.1, punto 1), sin cambio visual ni medición de contraste nueva por foto. b) Lo anterior más `<picture>` con recorte vertical por foto para móvil (recortes aprobados uno a uno): hasta 71.697 B menos en `hero-1`, más trabajo y repetir contraste. | a) | Pendiente de definir |
| D-05 | Textos alternativos | **a) Descripciones reales de cada foto, propuestas por el agente en la Tarea 0 y aprobadas por el desarrollador (Recomendada),** como en el ADR-004. b) `alt=""` en las 4 por ser decorativas respecto del texto: menos información para lectores de pantalla. | a) | Pendiente de definir |
| D-06 | Módulo | **a) Mantener la lógica en `subscription.js`, replicando el comportamiento del ADR-004 (Recomendada):** cero riesgo para el Inicio. b) Parametrizar `hero-carousel.js`: una sola lógica, pero toca el carrusel del Inicio (ADR-004) y obliga a repetir sus pruebas. c) Módulo nuevo `hero-fundido.js`: separa responsabilidades a costa de un archivo más en `main.js`. | a) | Pendiente de definir |
| D-07 | Alcance de DT-29 | **a) Retirar `initPlansAccordion()` completo y su llamada (Recomendada):** todo su cuerpo depende de botones inexistentes (§1.1, punto 3). b) Además retirar `.accordion-grid` de `input.css`: CSS más liviano, pero sale del archivo de DT-29. c) Solo las líneas de `#show-plans-btn` y `#hide-plans-btn`, como dice DT-29: deja variables y guardas sin uso. Con a), `.accordion-grid` se registra como deuda nueva. | a) | Pendiente de definir |
| D-08 | Inicio móvil (único incumplimiento de D-01) | **a) Incluir en esta iteración, solo si la Tarea 0 confirma la mediana móvil del Inicio < 85: variantes de ancho de `hero-01` a `hero-04-mobile` con `srcset`/`sizes`, mismo recorte, generadas con `scripts/optimizar-imagenes.mjs` (Recomendada):** ataca 145.316 B medidos; exige repetir el contraste de la tarjeta (`/60`) por foto en los 7 viewports. b) Agregarlo a la It. 06. c) No tocarlo y registrar la brecha en el cierre. | a) | Pendiente de definir |
| D-09 | `mapa.webp` | **a) Variantes 400 y 800 con `srcset`/`sizes`, mismo patrón de los planes en la It. 02 (Recomendada):** hasta 119.520 B menos en móvil, sin cambio visual. b) Dejarlo. | a) | Pendiente de definir |
| D-10 | DT-45 (4 px de desborde del Inicio en 768×1024) | **a) Identificar el elemento en la Tarea 0 (solo lectura) y proponer la corrección a la It. 06 (Recomendada).** b) Corregirlo en esta iteración. c) Dejarlo por decidir. | a) | Pendiente de definir |

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: «Después» de la It. 04, cierre de reservas y línea base (solo lectura)

1. **Estado:** `git status`, `git log -3 --oneline`, `pnpm run build:cf` (6 páginas; 189 archivos esperados) y SHA-256
   del script del tema (`5b490c26…`) en las 6 páginas [medido].
2. **PageSpeed (30 corridas):** vista previa de la It. 04, `https://64426e65.la-jardinera.pages.dev` [informado]. Antes
   de medir, confirma con el desarrollador que esa URL corresponde a `36a665a`. Uno por vez, en este orden, sin
   paralelismo:
   `node scripts/psi.mjs https://64426e65.la-jardinera.pages.dev<ruta> <movil|escritorio> _planificacion/04-bitacora/bitacora-epica-10/pagespeed/it05-vista-previa-<pagina>-<movil|escritorio> 3 15`
   con `<ruta>` = `/`, `/servicios`, `/suscripcion-floral`, `/galeria`, `/contacto` y `<pagina>` = `inicio`,
   `servicios`, `suscripcion-floral`, `galeria`, `contacto`. Si el script termina con código distinto de 0, registra el
   error y repite esa combinación; si es HTTP 429, detente y pide al desarrollador que defina la clave en su sesión.
   Registra por página y estrategia: Performance, Accesibilidad, FCP, LCP, TBT, CLS y Speed Index (c1 / c2 / c3 →
   mediana), elemento LCP y desglose (`lcp-breakdown-insight`), y comparación con `it04-vista-previa-*`.
3. **Reservas de la It. 04:**
   1. **Bytes de video de la Galería [medido]:** suma de `transferSize` de las peticiones `.mp4` en `network-requests`
      de las 6 corridas `it05-vista-previa-galeria-*`, frente a 48.766.823 B (`it04-vista-previa-galeria-*`), más el
      total de pósteres. Registra si aparece `ERR_CONNECTION_FAILED` (DT-40).
   2. **CLS del Inicio móvil (DT-35):** CLS de las 3 corridas `it05-vista-previa-inicio-movil-*` y el nodo de
      `layout-shifts` si existe. Si alguna corrida da ≥ 0,074, detente y entrega la propuesta de `size-adjust` (D-04 a de
      la It. 03) como decisión; no la apliques.
   3. **Galería con desplazamiento gradual:** los 12 pares de `.playwright-mcp/it02-despues/` → `it04-despues/` sin
      revisar a la vista, uno a uno, con veredicto por par.
   4. **Visor de la Galería:** los 32 elementos restantes (34 en total: 24 imágenes y 10 videos), en 360×740 y
      1280×800: abre, flechas, `Escape` y foco de vuelta en la tarjeta [render].
   5. **Contraste de `#gallery-videos-toggle`:** texto y anillo de foco en claro y oscuro, en cifras, con el método del
      percentil 95 [medido].
   6. **Imagen sin cargar en Servicios:** identifícala por ruta y selector con `browser_snapshot` y la lista de
      peticiones; indica si es un `lazy` fuera de vista o una falla [render].
4. **Línea base del hero de Suscripción Floral** en 360×740 y 1280×800, claro y oscuro [render]: intervalo real,
   pausas, árbol de accesibilidad (cuántas imágenes expone), comportamiento con movimiento reducido emulado y orden y
   prioridad de las peticiones de `hero-1` a `hero-4`.
5. **Insumos para las decisiones:** propuesta de `alt` para las 4 fotos (D-05); si D-08 aplica, mediana móvil del Inicio
   de la Tarea 0.2 y ancho en pantalla de `hero-0X-mobile`; si D-10 a), elemento que desborda en 768×1024 [render].
6. **Condiciones de reversión de la It. 04** (se evalúan con la Tarea 0.2 y 0.3; si una se cumple, detente y reporta;
   revertir lo decide y lo ejecuta el desarrollador):
   * Galería móvil o escritorio con Performance mediana < 95 o Best Practices menor que en `it04-vista-previa-galeria-*`.
   * Algún `.mp4` con error de red en las corridas de la Galería, o más de 3 videos descargados en alguna corrida.
   * CLS mediano de la Galería > 0,02 en cualquier estrategia.

### Tarea 1: Hero de Suscripción Floral (DT-36, D-01 a D-03, D-05 y D-06)

1. Intervalo de 5.000 ms entre el inicio de dos transiciones; nunca dos transiciones a la vez.
2. Botón según D-02: `<button type="button">` de 44×44 px, `aria-label` alternante («Pausar presentación de imágenes» /
   «Reanudar presentación de imágenes»), íconos con `aria-hidden="true"`, sin `aria-pressed`, foco visible, oculto
   (`hidden`) hasta que el módulo confirme que hay rotación. Clases literales y existentes en el proyecto (regla 5);
   si falta alguna, se declara en el plan de impacto.
3. Pausas según D-03; la pausa del usuario no se reanuda al volver a la pestaña ni al hero.
4. Movimiento reducido: solo `hero-1`, sin rotación, sin botón y sin descargar `hero-2` a `hero-4`; escucha el cambio de
   la preferencia en caliente.
5. Lectores de pantalla: `hero-2` a `hero-4` con `aria-hidden="true"` mientras no son la visible; sin `aria-live` ni
   `aria-roledescription`. `alt` según D-05.
6. Lógica según D-06, con `initX()` y cláusula de guarda; nada en `window`; sin JS ni CSS en línea.

### Tarea 2: Carga del hero (DT-27 y D-04)

1. `width="2752" height="1536"` en las 4 fotos.
2. `fetchpriority="high"` solo en `hero-1`, sin `loading="lazy"`.
3. `hero-2` a `hero-4` con `hidden` hasta el evento `load` (patrón del ADR-004); el avance espera a que la foto entrante
   esté cargada y decodificada. Sin JS quedan con `hidden`.
4. Si D-04 b): `<picture>` con `<source media="(orientation: portrait)">` y recortes aprobados; repetir el contraste de
   la tarjeta sobre cada foto nueva en 7 viewports × 2 temas.

### Tarea 3: Código muerto (DT-29 y D-07)

Retira lo que defina D-07. `subscription.js` conserva su codificación (UTF-8 sin BOM) y sus saltos de línea (LF). Si
D-07 b), retira `.accordion-grid` de `input.css` (conserva su BOM, DT-11) y confirma con búsqueda que no queda uso.

### Tarea 4: Bytes adicionales (D-08 y D-09, solo si se aprueban)

1. **D-09:** `mapa-400.webp` y `mapa-800.webp` con calidad 80 desde `mapa.webp`, `srcset`/`sizes` según su ancho en
   pantalla en los 7 viewports y `loading="lazy"`; el `src` sigue siendo el original.
2. **D-08 a):** solo si la mediana móvil del Inicio de la Tarea 0.2 es < 85. Variantes de ancho de `hero-01` a
   `hero-04-mobile` (mismo recorte) con `srcset`/`sizes` en el `<source>` vertical; `hero-01` conserva
   `fetchpriority="high"`; el comportamiento del ADR-004 no cambia. Repite el contraste de la tarjeta `/60` (método del
   percentil 95 de la Épica 09 · It. 02) por foto en los 7 viewports × 2 temas; si alguna línea baja de 4,5:1 (texto) o
   3:1 (texto grande e íconos), detente y reporta.
3. Comparación visual de cada variante frente al original y aprobación del desarrollador antes de cablearla.

### Tarea 5: Verificación

1. `pnpm run build:cf` sin errores; clases nuevas encontradas por texto en el CSS de `_site/_astro/`.
2. Invariantes en `_site/**/*.html` (`AGENTS.md` §7): 0 `style="`, 0 `onclick`, 0 `<style>`, 1 `<script>` sin `src` por
   página con SHA-256 `5b490c26…`, IDs únicos, 0 `href="#"` en navegación y footer.
3. Hero: intervalo medido con 2 cambios consecutivos, pausa del usuario, pausas automáticas, movimiento reducido, árbol
   de accesibilidad y teclado (Tab, Enter, Espacio) [render].
4. Peticiones de Suscripción Floral en 360×740 y 1280×800: `hero-2` a `hero-4` después de `load`; 0 con movimiento
   reducido [render].
5. Contraste del botón de pausa (ícono y anillo de foco) sobre las 4 fotos con la capa `bg-black/30`, claro y oscuro
   [medido].
6. Render de Suscripción Floral (y del Inicio si D-08 a) en los 7 viewports × 2 temas; consola sin errores.
7. Sin puntajes locales (D-03 de la épica): Performance, LCP y CLS se miden en la Tarea 0 de la It. 06.

### Tarea 6: Registro

Bitácora `bitacora-epica-10/bitacora-iteracion-05.md` (incluida «Entrega a la Iteración 06» con cifras base y las
condiciones de reversión de §4, Escenario 7), línea en `estado-actual.md`, decisiones en `decisiones-tecnicas.md` si
D-06 o D-04 fijan un patrón, y propuestas -/+: `DESIGN.md` §12.4 y §13 (hero de Suscripción Floral), `_planificacion/README.md`
§12 (DT-27, DT-29, DT-36 y deuda nueva). Mensaje de commit:
`Épica 10 - Iteración 05: hero de Suscripción Floral, LCP y código muerto.` (si D-08 a o D-09 a se ejecutan, se
ajusta la descripción sin pasar de 200 caracteres).

---

## 3. Auditoría de No-Regresión e Invariantes

* Carrusel del Inicio (ADR-004) idéntico: intervalo de 7 s, botón, carga diferida y movimiento reducido. Si D-08 a), solo
  cambian las fuentes del `<source>` vertical.
* Script del tema (ADR-003) intacto: SHA-256 `5b490c26…` en las 6 páginas.
* Header (regla 7), footer y franja de beneficios sin cambios.
* Planes, sección de condiciones y zonas de envío y demás secciones de Suscripción Floral sin cambios visibles.
* Galería (It. 04) y Servicios sin cambios de código.
* Sin JS ni CSS en línea, sin `client:*`, sin dependencias nuevas, sin tokens inventados (regla 4).
* Codificación y saltos de línea de cada archivo tocado sin cambios (DT-11); ediciones con Edit, no con `sed -i`.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Intervalo y pausa**
    * **Dado** el hero de Suscripción Floral en 360×740 y 1280×800, sin movimiento reducido,
    * **Cuando** se observan 2 cambios consecutivos y luego se pulsa el botón con clic, Enter y Espacio,
    * **Entonces** el intervalo medido es 5 s ± 0,2 s, el `aria-label` alterna entre «Pausar…» y «Reanudar…», el foco es
      visible en claro y oscuro, y tras pausar dos capturas con 6 s de diferencia muestran la misma foto, también después
      de cambiar de pestaña y volver [render].
* **Escenario 2: Movimiento reducido**
    * **Dado** `prefers-reduced-motion: reduce` emulado,
    * **Cuando** se carga la página y se esperan 12 s,
    * **Entonces** se ve solo `hero-1`, el botón no es visible ni enfocable y la lista de peticiones no contiene
      `hero-2`, `hero-3` ni `hero-4` [render].
* **Escenario 3: Lector de pantalla**
    * **Dado** el árbol de accesibilidad (`browser_snapshot`) en cualquier momento de la rotación,
    * **Entonces** expone exactamente 1 imagen del hero, con el `alt` aprobado en D-05, y ningún `aria-live` [render].
* **Escenario 4: Carga del hero**
    * **Dado** el HTML compilado y la carga en 360×740 y 1280×800,
    * **Entonces** las 4 fotos declaran 2752×1536, solo `hero-1` tiene `fetchpriority="high"` [código], y `hero-2` a
      `hero-4` se piden después del evento `load` en ambos viewports [render]. La confirmación con PageSpeed (0 de 6
      corridas con `hero-2` a `hero-4` en High antes de `load`) queda para la Tarea 0 de la It. 06 [medido].
* **Escenario 5: Código muerto**
    * **Dado** `subscription.js` tras la Tarea 3,
    * **Entonces** no contiene `show-plans-btn`, `hide-plans-btn` ni lo demás que retire D-07 [código], y la sección de
      planes se ve igual en 7 viewports × 2 temas [render].
* **Escenario 6: Reservas de la It. 04**
    * **Dado** la Tarea 0,
    * **Entonces** existen los 30 JSON `it05-vista-previa-*`, la bitácora registra los bytes de video de la Galería
      frente a 48.766.823 B, el CLS del Inicio móvil por corrida, 12 de 12 pares de la Galería revisados, 34 de 34
      elementos del visor probados, el contraste en cifras de `#gallery-videos-toggle` y la imagen de Servicios
      identificada; o, para cada ítem que falte, `🕒 PENDIENTE` con motivo.
* **Escenario 7: Rendimiento y reversión (se evalúa en la Tarea 0 de la It. 06)**
    * **Dado** 3 corridas por estrategia de Suscripción Floral (y del Inicio si D-08 a) sobre el despliegue de esta
      iteración,
    * **Entonces** Suscripción Floral queda con Performance mediana móvil ≥ 85 y escritorio ≥ 95, ninguna corrida móvil
      bajo 85 y CLS ≤ 0,1 [medido];
    * **Y** si la mediana del LCP móvil supera en más de un 10 % a la de `it05-vista-previa-suscripcion-floral-movil-*`, o
      Performance mediana baja en cualquier estrategia más de 3 puntos frente a esa referencia, o (con D-08 a) la mediana
      móvil del Inicio baja frente a `it05-vista-previa-inicio-movil-*`, la It. 06 se detiene, reporta y el desarrollador
      decide revertir el cambio que corresponda.
* **Escenario 8: Variantes (solo si D-08 a o D-09 a)**
    * **Dado** cada variante nueva,
    * **Entonces** pesa menos que el original, se ve igual a simple vista (aprobación del desarrollador), el navegador
      elige la variante esperada en 360×740 y el original o la mayor en 1280×800 [render], y el contraste de la tarjeta
      del Inicio se mantiene ≥ 4,5:1 en texto normal en los 7 viewports × 2 temas [medido].
* **Escenario 9: Invariantes**
    * **Entonces** se cumplen las búsquedas de `AGENTS.md` §7 y la auditoría de §3, con el comando y el resultado
      registrados en la bitácora [medido].
