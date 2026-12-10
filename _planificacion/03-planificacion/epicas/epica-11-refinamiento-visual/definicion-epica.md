# Épica 11: Refinamiento Visual (Perfeccionar el Diseño sin Cambiar su Estructura)

> **Estado:** 🔒 Cerrada (10-12-2026, Completada con reservas; ver `bitacora-cierre-epica-11.md`). Iteraciones 01 a 04
> 🔒 cerradas; 05, 05b y 06 completadas con reservas; 08 (excepcional, D-10) completada con una excepción aceptada; 07
> completada con reservas, con la Fase 4 en producción tras la fusión a `main`. Producción verificada (móvil 97 a 100,
> escritorio 100, Accesibilidad, Best Practices y SEO 100 y CLS 0 en 30 corridas, 13 independientes). Reservas: Safari,
> Firefox y dispositivo Apple sin probar; forced-colors solo en Inicio y Suscripción; primera visita en oscuro sin repetir;
> favicon poco legible en pestaña oscura; capturas de regresión del Hero desactualizadas. Excepciones D-A y D-09-I08
> (DT-62, destino Épica 12); deuda abierta DT-52 a DT-62.
> **Origen:** análisis de diseño del sitio en producción y del repositorio (22-11-2026, skill de diseño `impeccable`),
> con capturas del Inicio actual y refinado en 1280 y 390 px, en claro y oscuro. Revisión del código tras la Épica 10
> (03-12-2026, `main@5a5badf`, [código]), §2.4.
> **Vista previa aprobada:** lienzo «La Jardinera — Inicio refinado (vista previa)»,
> https://claude.ai/artifact/WP9qmWePQ9hoWQTYF31uwm (privado del desarrollador). Contiene el Inicio actual frente al
> refinado (escritorio interactivo y móvil) y las 4 versiones del sello de origen.
> **Prerrequisitos:** Épica 10 (Rendimiento y calidad Lighthouse) cerrada y fusionada a `main` (cumplido: 🔒 cerrada el
> 03-12-2026, «Completada con reservas», `main@5a5badf`).
> **Rama de trabajo:** `feat/refinamiento-visual`, creada desde `main` después del commit de esta replanificación (D-02).
>
> Lo marcado «Pendiente de definir» es un vacío, no una decisión: ninguna iteración lo resuelve por su cuenta.

---

## 1. Objetivo de la Épica

Un sitio más elegante, fino y profesional, de nivel de lujo, **sin cambiar su estilo, su diseño ni su estructura
actuales**: se perfecciona lo que ya existe. Se mantienen las mismas páginas, las mismas secciones en el mismo orden,
los mismos textos y fotografías, y la misma identidad: verde de marca, rosa, Noto Serif con Montserrat, tarjeta de
vidrio del hero y efecto Starlight. Lo que cambia es la calidad de ejecución:

1. Pasar de un sistema armado con piezas genéricas (sobretítulos sobre cada H2, números 01–04, íconos rellenos de
   Material, botones de 4 px, el rombo ✦ como carácter de texto) a uno con criterio editorial y una firma propia.
2. Darle al sitio un lenguaje gráfico tomado del propio logotipo: flores de trazo fino con manchas de acuarela rosa y
   salvia.
3. Corregir defectos medibles que hoy restan profesionalismo (§2.2) y la deuda técnica que la Épica 10 dejó a esta
   épica (§2.3).
4. Incorporar una presencia sutil de Valdivia: un sello de origen discreto y una voz con clima del sur en los
   microtextos, sin destacar la ciudad como mensaje principal (pedido expreso de la clienta).

Todo sin empeorar las metas de rendimiento y calidad que dejó la Épica 10 (§2.5).

---

## 2. Alcance

### 2.1 Cambios de diseño aprobados (vista previa del 22-11-2026)

| Ámbito | Cambio | Iteración |
|:-------|:-------|:---------:|
| Tipografía | Titulares grandes en **Noto Serif Display** (misma familia, corte para tamaños grandes); escala de títulos reordenada; cuerpo de Montserrat 300 a 400; `text-wrap: balance` en títulos y `pretty` en párrafos. | 01 |
| Color y superficies | Superficie de tarjetas cálida (hoy verdosa, `#F8FAF4`); superficies del navegador tematizadas (selección, foco, cursor, barras). | 01 |
| Forma | Botones en píldora y círculos reales: decisión de la deuda `DESIGN.md` §5.1 (`rounded-full` = 0,75 rem). | 01 |
| Lenguaje botánico | Ramita SVG como marca de sección (reemplaza al ✦), ilustración de tallos para banners, íconos de una sola familia de trazo, isotipo recortado del logotipo para el header y, con él, los íconos del navegador (D-09). | 02 |
| Inicio: hero | Tarjeta de vidrio refinada, titular en una línea, jerarquía primario/contorno, control del carrusel con contador y segmentos, franja de beneficios con íconos de línea. | 03 |
| Inicio: secciones | Tarjetas editoriales de servicios (carrusel en móvil), cita en Suscripción, mosaico de Galería sin huecos, reseñas refinadas, banner sólido, footer con barra inferior. | 04 |
| Páginas interiores | El mismo sistema en Servicios, Suscripción Floral, Galería, Contacto y 404; `FranjaBeneficios` corregida en su componente. | 05 |
| Valdivia | Sello de origen (versión B) y voz con clima del sur en textos alternativos y microtextos. | 06 |
| Cierre | Modo oscuro, accesibilidad, rendimiento y documentación. | 07 |
| Hero del Inicio | Nuevas fotografías 2 a 4 del carrusel (pedido de la clienta; la foto 1 no cambia), con variantes, `alt` y contraste remedido. | 08 (excepcional) |

### 2.2 Defectos detectados en el análisis (22-11-2026), con su estado al 03-12-2026

| Defecto | Evidencia | Estado al 03-12-2026 [código] | Iteración |
|:--------|:----------|:------------------------------|:---------:|
| Banner del Inicio y `FranjaBeneficios`: texto `neutral-50` sobre el extremo claro del degradado (`#8CC79A`). | 1,82:1 sobre el degradado y 1,58:1 en el botón «Contactar WhatsApp» (`/20` blanco sobre `#8CC79A`) [cálculo] | Vigente: el banner sigue con `bg-gradient-to-br from-primary to-primary-container dark:to-primary-fixed`. | 04 y 05 |
| En modo oscuro el banner pasa a verde menta claro y destaca como un foco de luz sobre la página oscura. | Captura 1280 px, tema oscuro [render] | Vigente (mismo degradado). | 04 y 05 |
| Mosaico de la Galería del Inicio con huecos: filas de proporción 16/11 y 4/5 que no coinciden en altura. | Captura 1280 px [render] | Vigente (`aspect-[16/11]` y `aspect-[4/5]`). | 04 |
| Leyendas de la Galería en `dark-neutral-100` (`#8A918B`) sobre fotografía clara (Floristería). | Captura 1280 px [render]; `DESIGN.md` §3 ya restringe ese token sobre foto | Vigente. | 04 |
| 5 textos alternativos en inglés en el Inicio que describen otras fotos (heredados de la maqueta). | `index.astro`, secciones Suscripción y Galería [código] | **Resuelto por la Épica 10** (DT-42, It. 06): los 5 en español de Chile; el de `suscripcion-taller` lo aprobó el desarrollador el 02-12-2026. Sale del alcance de la It. 04; la It. 06 parte de estos textos. | — |
| Flechas de la Galería del Inicio sin `aria-label` y de 40 px. | `index.astro` [código]; coincide con DT-24 (Épica 10) | **`aria-label` resuelto por la Épica 10** (DT-24). Queda el tamaño: DT-50 (§2.3). | 04 |
| Logotipo PNG completo a 44 px: el texto del logo es ilegible a ese tamaño. | Captura del header [render] | Vigente en forma: la Épica 10 lo pasó a WebP de 88 y 132 px (DT-22), pero sigue siendo el logotipo completo. | 02 |
| 15 usos de `font-light` en cuerpo gris: contraste y legibilidad débiles. | `src/pages`, `src/components` [código] | Vigente: 15 líneas (`index.astro` 6, `galeria.astro` 7, `FranjaBeneficios.astro` 2). | 01 |
| Sobretítulos sobre los H2 en Inicio, Contacto y Galería, y píldoras de sobretítulo en banners. | `index.astro`, `contacto.astro`, `galeria.astro`, `FranjaBeneficios.astro` [código] | Vigente. | 04 y 05 |
| Inicio móvil de 10.057 px de alto, con 4 tarjetas de servicio verticales a 4/5. | Captura 390 px [render]; la vista previa mide 8.250 px | Sin remedir tras la Épica 10: la It. 04 lo mide en su Tarea 0. | 04 |

### 2.3 Deuda técnica incluida (`_planificacion/README.md` §12, reparto decidido el 03-12-2026)

| ID | Tema | Corrección | Verificación |
|:---|:-----|:----------:|:------------:|
| DT-35 | CLS móvil intermitente del Inicio (0,06253, 1 de cada 3 a 6 corridas) por el cambio de fuente de `noto-serif-italic-v33-latin.woff2` con `font-display: swap`, en `section#titular > div.relative`. Candidata: `size-adjust` (con medición propia). | It. 01 (tipografía) | It. 02, Tarea 0 (PageSpeed del Inicio móvil en la vista previa) y It. 07 |
| DT-43 | `public/logos/icono-192.png` de 38.723 B, descargado en cada página; ahorro no medido. Se rehace con el isotipo junto con `favicon.ico` y `apple-touch-icon.png` (D-09). | It. 02 (logotipos) | It. 02 y 07 |
| DT-27 | Suscripción Floral móvil en 82 (meta 85): `hero-1` de 2752 px sin versión móvil y `hero-2` de 306.831 B pedido en el `load` [inferido]. Candidata: variantes móviles de las 4 fotos del hero. | It. 05 (Suscripción Floral) | It. 07 (PageSpeed) |
| DT-49 | Anillo de foco `ring-primary-fixed` de los botones de pausa del Inicio y de Suscripción Floral: 1,00 a 3,09:1 contra la tarjeta clara o fotos claras. | It. 03 (control del hero del Inicio) e It. 05 (hero de Suscripción Floral), D-08 | It. 07 |
| DT-50 | Enlaces solo de ícono de «Imágenes de nuestros ramos» (Inicio): 30 a 40 px en render, bajo los 44 px de `AGENTS.md` §5, regla 10. | It. 04 (flechas en círculo de 48 px), D-08 | It. 07 |
| DT-32 | Al cruzar a ≥ 1024 px con el foco en un enlace del panel móvil, el foco queda en `body`. | It. 07 | It. 07 |

**Fuera de esta épica:** DT-30 (Node.js 22) sigue en la Épica 13. DT-51 (`email-decode.min.js` de Cloudflare) la decide
el desarrollador en el panel de Cloudflare. DT-46 (marca de agua de `nmg4.mp4`) fue aceptada por la clienta el
03-12-2026. DT-28, DT-31 y DT-34 son limitaciones aceptadas y no se tocan.

### 2.4 Hallazgos de la revisión del 03-12-2026 ([código], `main@5a5badf`)

* **Fuentes autoalojadas y variables.** La Épica 10 (It. 03) reemplazó Google Fonts por 6 archivos `.woff2` en
  `public/fonts/` con `@font-face` en `src/css/input.css`, todos variables con un eje `wght` de 100 a 900. Consecuencias
  para la It. 01:
  * Noto Serif Display no está en el repositorio. Sus archivos y su licencia OFL los descarga el desarrollador (los
    hooks bloquean las descargas del agente), igual que en la Épica 10 · It. 03.
  * Retirar «Montserrat 300» ya no ahorra bytes: es el mismo archivo variable; solo cambia el rango de pesos declarado.
  * Agregar Noto Serif Display sí suma bytes de fuente en las páginas que la usen. Inicio móvil (87) y Suscripción
    Floral móvil (82, DT-27) son las más expuestas a ese aumento.
* **DT-35 depende del titular.** El acento «La Jardinera» del hero usa hoy la cursiva de Noto Serif, que no se precarga
  (solo se precarga la cursiva de Montserrat en el Inicio). La It. 03 lo pasa a Noto Serif Display Italic. La
  corrección de DT-35 en la It. 01 debe aplicarse a la cara que quedará en el hero, no a una que va a desaparecer.
* **Logotipos.** El header usa `la-jardinera-original-88/132.webp` y `la-jardinera-blanco-88/132.webp` (DT-22). Esos
  archivos son demasiado chicos para recortar un isotipo de 160 px: el recorte sale de los PNG originales, que siguen en
  `public/logos/` (3446 × 3504 px, RGBA).
* **Íconos del navegador.** `BaseLayout.astro` enlaza `/favicon.ico` (32 px), `/logos/icono-192.png` y
  `/logos/apple-touch-icon.png` (180 px). Si se conservan nombres y rutas, rehacerlos (D-09) no exige tocar el layout.
* **Inventario al 03-12-2026:** 11 líneas con `✦` en 7 archivos (el análisis del 22-11 contó 9 instancias); 52
  `rounded-full` (antes 50); 30 `rounded-lg`; la calificación de reseñas sigue como «4.9»; el banner conserva la píldora
  «Reserva con antelación» y el botón «Contactar WhatsApp»; `servicios.astro` conserva referencias a Material.
* **Textos alternativos.** El `alt` de `suscripcion-taller` aprobado en la Épica 10 («Manos cerrando un sobre de papel
  kraft con el sello de La Jardinera, junto a flores blancas.») reemplaza al que proponía la It. 04 original. La It. 06
  parte de ese texto.

### 2.5 Restricciones registradas

* **Sin cambio estructural:** ninguna sección se agrega, quita ni reordena, salvo lo listado en §2.1. El orden del DOM de
  cada página se conserva.
* **Textos:** solo cambian los listados en el §1.2 o §1.3 de cada iteración, con aprobación del desarrollador y de la
  clienta. Ninguna afirmación nueva (precios, plazos, cifras).
* **Reglas de `AGENTS.md` §5:** sin JS ni CSS en línea; módulos ES6; solo tokens de `DESIGN.md` y
  `tailwind.config.js`. Todo token nuevo se propone primero (Iteración 01) y se usa después.
* **Archivos protegidos:** `DESIGN.md`, `tailwind.config.js`, `package.json` y `AGENTS.md` solo cambian con propuestas
  -/+ aplicadas por el desarrollador.
* **Hero:** sin scrims (`DESIGN.md` §11.7) y con el tinte `/60` calibrado en la Épica 09 · It. 02. Todo cambio en la
  tarjeta repite la medición de §2.10.
* **Valdivia:** ningún titular ni sección nueva destaca la ciudad (§6, D-04).
* **Rendimiento y calidad (D-07):** la épica no puede empeorar las metas de D-01 de la Épica 10: Performance móvil ≥ 85,
  escritorio ≥ 95, CLS ≤ 0,1, y Accesibilidad, Best Practices y SEO en 100. Referencia de partida: el cierre de la
  Épica 10 en producción (§3). Suscripción Floral móvil parte bajo la meta (DT-27): no puede bajar de su cifra de
  cierre.
* **Navegador del agente:** solo `http://localhost:4331` (`AGENTS.md` §3, punto 5). La medición de PageSpeed la hace
  Google con `node scripts/psi.mjs`.

---

## 3. Herencia de la Épica 10 (cerrada el 03-12-2026)

| Tema | Lo que dejó la Épica 10 | Efecto en la Épica 11 |
|:-----|:------------------------|:----------------------|
| Fuentes | Autoalojadas (It. 03): 6 `.woff2` variables, `font-display: swap`, 2 o 3 `preload` según la página. | It. 01 agrega Noto Serif Display sobre ese mecanismo y corrige DT-35. |
| Logotipo y favicon | WebP de 88 y 132 px con `srcset` (DT-22); `favicon.ico`, `icono-192.png` y `apple-touch-icon.png`. | It. 02 recorta el isotipo desde los PNG originales y rehace los íconos del navegador (DT-43, D-09). |
| Accesibilidad del Inicio | DT-24, DT-25 y DT-48 resueltas; Accesibilidad 100. | It. 03 a 05 no las reabren; la It. 07 lo certifica. |
| Hero de Suscripción Floral | Fundido de 5 s con botón de pausa (DT-36), dimensiones reales (DT-23). | It. 05 conserva ese comportamiento y suma DT-27 y DT-49. |
| Videos de la Galería | DT-26 resuelta. | Fuera de alcance. |
| Cifras de cierre en producción [medido] | Performance móvil: Inicio 87, Servicios 93, Suscripción Floral 82, Galería 100, Contacto 100. Escritorio 99 a 100. Accesibilidad, Best Practices y SEO 100. CLS máximo 0,0018 (30 corridas `it06-produccion-*`, Lighthouse 13.6.0). | Piso de comparación de D-07. |
| Reservas | DT-27, DT-35 y Safari / dispositivo Apple sin probar (aceptada). | DT-27 y DT-35 entran (§2.3); Safari sigue sin probar. |

---

## 4. Fuera de alcance

* Rediseño del logotipo, nuevas fotografías, nuevas páginas o secciones, cambios de precios o de condiciones.
* Datos estructurados `LocalBusiness` (decisión vigente de la Épica 08: sin datos estructurados).
* Migración a Tailwind 4, frameworks de interfaz o nuevas dependencias de `package.json`.
* El contenido de los modales de Servicios (`services.js`), salvo su tipografía (`.modal-prose`).
* DT-30, DT-46 y DT-51 (§2.3).

---

## 5. Plan de Iteraciones

| It. | Entregable | Resultado verificable | DT | Obligatoria |
|:----|:-----------|:----------------------|:---|:-----------:|
| 01 | Base del sistema: tipografía, color y superficies | Propuestas -/+ para `DESIGN.md` y `tailwind.config.js` aplicadas; Noto Serif Display en titulares; 0 `font-light` en cuerpo; botones en píldora; superficies del navegador tematizadas; CLS por fuentes corregido. | DT-35 | Sí |
| 02 | Lenguaje botánico propio | Componentes de ornamento; 0 `✦` en los componentes nuevos; íconos de una sola familia; isotipo en el header y en los íconos del navegador aprobados por la clienta. | DT-43 | Sí |
| 03 | Inicio: hero y franja de beneficios | Hero refinado con contraste remedido (416 mediciones, 0 fallas); control del carrusel con contador y anillo de foco ≥ 3:1. | DT-49 (Inicio) | Sí |
| 04 | Inicio: secciones de contenido y footer | Servicios, Suscripción, Galería, Reseñas, banner y footer refinados; defectos vigentes de §2.2 del Inicio corregidos; flechas de 48 px. | DT-50 | Sí |
| 05 | Propagación a las páginas interiores | Servicios, Suscripción Floral, Galería, Contacto y 404 con el mismo sistema; `FranjaBeneficios` con contraste AA; hero de Suscripción con variantes móviles y anillo de foco ≥ 3:1. | DT-27, DT-49 (Suscripción) | Sí (divisible en 05 y 05b, D-06) |
| 06 | Presencia sutil de Valdivia | Sello de origen en sus ubicaciones; textos alternativos en español y voz del sur aprobados por la clienta. | — | Sí |
| 07 | Modo oscuro, accesibilidad y cierre | 6 páginas × 7 viewports × 2 temas; contraste medido; rendimiento sin regresión (D-07); DT de la épica certificadas; bitácora de cierre. | DT-32; verificación de DT-27, DT-35, DT-43, DT-49 y DT-50 | Sí |
| 08 | Nuevas fotografías 2 a 4 del Hero del Inicio (excepcional) | Archivos nuevos sin agrandar y ≤ 300 KiB (escritorio) / ≤ 200 KB (vertical); `alt` aprobados por la clienta; contraste del Hero remedido (808 mediciones, 0 fallas; excepción D-09-I08 en el header); PageSpeed de la vista previa sin regresión. | DT-49 (remedición); registra DT-62 | Sí (excepcional, D-10) |

La 01 va primero porque todas las demás usan sus tokens. La 02 va antes de las páginas porque sus componentes
(ornamentos, íconos, encabezado de sección) se usan en todas. El Inicio (03 y 04) va antes que las interiores (05)
porque fija los patrones que luego se propagan. La 06 va al final del diseño porque el sello vive en el footer ya
refinado. Cada DT se corrige en la iteración que ya rehace el elemento afectado, para no tocarlo dos veces (D-08).

**Orden de cierre con la It. 08 (D-10):** Fase 3 de la It. 07 (ya ejecutada) → It. 08, en la misma rama → fusión a `main` →
Fase 4 de la It. 07 (producción y cierre). Así el PageSpeed de producción y los documentos de cierre certifican el sitio
final, con las fotografías nuevas.

---

## 6. Decisiones

| ID | Decisión | Opciones | Estado |
|:---|:---------|:---------|:-------|
| D-01 | Orden respecto de la Épica 10 | **a) Después** de cerrar y fusionar la Épica 10. Cumplida: Épica 10 cerrada y fusionada el 03-12-2026 (`main@5a5badf`). | Decidido (03-12-2026) |
| D-02 | Nombre y origen de la rama | **`feat/refinamiento-visual`**, desde `main` después del commit de esta replanificación. | Decidido (03-12-2026) |
| D-03 | Sello de origen | **Versión B, «Óvalo editorial»**: «Hecho a mano en» / *Valdivia* / «Los Ríos · Chile». Archivo maestro en `recursos/sello-valdivia.svg`. | Decidido (22-11-2026) |
| D-04 | Presencia de Valdivia | **Ideas 3 y 4**: sello de origen discreto y clima del sur en la voz y en los textos alternativos. Descartadas: flora del sur como ornamento (1) y línea de río (2). | Decidido (22-11-2026) |
| D-05 | Propuesta visual de la vista previa | Aprobada por el desarrollador: tipografía Display, píldoras, retiro de sobretítulos y números, banner sólido, isotipo. Los cambios de texto y el isotipo requieren además la confirmación de la clienta (se registra en cada iteración). | Decidido (22-11-2026) |
| D-06 | División de la Iteración 05 | Una sola iteración o dos (05: Servicios y Suscripción Floral; 05b: Galería, Contacto y 404). | Decidido: dos iteraciones, 05 y 05b; ambas ejecutadas el 09-12-2026 |
| D-07 | Método de medición de rendimiento | **El de la Épica 10** (D-03 de esa épica y su enmienda del ADR-005): API de PageSpeed Insights v5 solo con `node scripts/psi.mjs`, 4 categorías, 3 corridas secuenciales con pausa ≥ 15 s, mediana. Piso: las metas de D-01 de la Épica 10 (§2.5). Sin Lighthouse local para puntajes. JSON en `_planificacion/04-bitacora/bitacora-epica-11/pagespeed/`. | Decidido (03-12-2026) |
| D-08 | Dónde se corrigen DT-49 y DT-50 | **En la iteración que rehace cada control** (DT-49 en las It. 03 y 05; DT-50 en la It. 04) y **verificación en la It. 07**. | Decidido (03-12-2026) |
| D-09 | Alcance de DT-43 | **Rehacer los íconos del navegador con el isotipo**: `favicon.ico` (32 px), `icono-192.png` y `apple-touch-icon.png` (180 px) salen del isotipo recortado, con los mismos nombres y rutas. Depende de la aprobación de la clienta del isotipo (D-01-I02 de la It. 02). | Decidido (03-12-2026) |
| D-10 | Iteración 08 excepcional | **Abrir la It. 08** para reemplazar las fotografías 2, 3 y 4 del carrusel del Hero del Inicio por las que entregó la clienta, en la misma rama y antes de la Fase 4 de la It. 07 (§5). Excepción al §4 («nuevas fotografías» fuera de alcance), limitada a esas 3 fotos. Fuente: pedido de la clienta y decisión del desarrollador. | Decidido (09-12-2026) |

> **Nota sobre el D-09 de la Épica 12:** «si la clienta no aprueba el isotipo recortado (Épica 11, It. 02), el header
> de temporada usa el logotipo B completo». Se resuelve con D-01-I02 de la It. 02 de esta épica.

---

## 7. Definition of Done

Estado al 10-12-2026; evidencia por casilla en `bitacora-cierre-epica-11.md` §4.

* [x] Propuestas -/+ de `DESIGN.md`, `tailwind.config.js` y, si corresponde, `AGENTS.md` aplicadas por el desarrollador,
  y `DESIGN.md` §15 con el registro de la épica.
* [x] Defectos vigentes de §2.2 corregidos con evidencia [render] o [medido].
* [x] DT-27, DT-32, DT-35, DT-43, DT-49 y DT-50 resueltas con evidencia, o con desviación registrada, causa y decisión
  del desarrollador.
* [x] 0 sobretítulos sobre encabezados, 0 `✦` como carácter y 0 `font-light` en cuerpo en `src/` (desviación aprobada: la
  Galería conserva sus sobretítulos, It. 05b).
* [x] Contraste WCAG 2.1 AA medido en render real en ambos temas, incluido el hero (protocolo de `DESIGN.md` §2.10), y
  anillos de foco ≥ 3:1 contra su entorno (excepciones D-A y D-09-I08 / DT-62).
* [x] Sello de origen en las ubicaciones decididas en la It. 06, legible en ambos temas.
* [x] Textos modificados con aprobación de la clienta registrada (tabla consolidada en `bitacora-iteracion-07.md` §4.6).
* [x] Sin regresiones de estructura: mismo orden de secciones y mismo DOM salvo lo especificado (reserva DT-61).
* [x] 6 páginas × 7 viewports (320×640, 360×740, 412×915, 768×1024, 740×360, 1024×768 y 1280×800) × 2 temas revisados.
* [x] Invariantes de `AGENTS.md` §5 intactos, incluido el script del tema (ADR-003).
* [x] Metas de D-07 en producción tras la fusión (mediana de 3, 5 páginas indexables, móvil y escritorio): Performance
  móvil ≥ 85, escritorio ≥ 95, CLS ≤ 0,1, Accesibilidad, Best Practices y SEO 100; ninguna página por debajo de su
  cifra de cierre de la Épica 10; o brecha registrada con causa y decisión (móvil 97 a 100 y escritorio 100; 13 de 30
  corridas independientes).

---

## 8. Riesgos

| Riesgo | Mitigación |
|:-------|:-----------|
| La nueva familia Display suma peso de fuentes y empeora el rendimiento, sobre todo en Inicio móvil (87) y Suscripción Floral móvil (82). | Solo los estilos usados (400, 500 y 400 itálica), en `.woff2` con subconjunto latino; `preload` solo donde esté sobre el pliegue; bytes de fuente antes y después en la It. 01 y medición de D-07 tras el push. Retirar Montserrat 300 ya no compensa bytes (§2.4). |
| La corrección de DT-35 se aplica a una cara que la It. 03 retira del hero, y el CLS reaparece con la cara nueva. | La It. 01 fija la cara final del acento antes de corregir y mide el CLS del Inicio móvil con la cara nueva. |
| La tarjeta del hero refinada pierde contraste con alguna foto. | Repetir las 416 mediciones; si falla, subir el tinte a `/65` (regla de `DESIGN.md` §11.7), nunca agregar scrims. |
| El cambio de `rounded-full` a círculo real altera elementos no previstos. | Inventario de los 52 usos en la It. 01 antes de aplicar; revisión visual de cada uno. |
| La clienta rechaza textos o el isotipo. | Cada cambio de texto es independiente y reversible; el isotipo tiene como alternativa el logotipo completo actual. Si lo rechaza, DT-43 queda sin el alcance de D-09 y vuelve al desarrollador (It. 02, D-02-I02). |
| Divergencia entre la vista previa y la implementación. | La vista previa es referencia visual, no código: cada iteración cita la sección del lienzo que implementa. |
| Variantes móviles del hero de Suscripción (DT-27) que cambian el encuadre o el contraste del botón de pausa. | Comparación visual por foto y medición de contraste del control en la It. 05, con aprobación del desarrollador. |

---

## 9. Enmienda — 03-12-2026 (restauración y replanificación)

* **Restauración:** el commit `45b6a4e` (30-11-2026, «Épica 10 - Planificación: sharp exacta…») sobrescribió por error
  `definicion-epica.md`, `iteracion-02.md` e `iteracion-04.md` de esta carpeta con versiones de la Épica 10. Los textos
  originales, aprobados el 22-11-2026, se recuperaron del commit `cd568b8` (29-11-2026) y son la base de esta versión.
* **Replanificación:** se actualizaron con el estado del código tras la Épica 10 (§2.2, §2.4 y §3), la deuda repartida
  el 03-12-2026 (§2.3) y las decisiones D-01, D-02, D-07, D-08 y D-09.

### Enmienda — 10-12-2026 (Iteración 08 excepcional)

* La numeración de la épica ya no termina en la 07: se agrega la It. 08 (D-10, §2.1 y §5), ejecutada entre la Fase 3 y la
  Fase 4 de la It. 07. La certificación del Hero del Inicio vigente es la de la It. 08; la de la Fase 2 de la It. 07 (808
  mediciones) corresponde a las fotografías anteriores.
* Excepción al §4 limitada a las fotos 2 a 4 del Hero. La clienta aprobó las 4 fotografías y los 3 `alt` nuevos
  (10-12-2026); entran en la tabla consolidada de textos de la bitácora de cierre (§7).
* Se acepta la excepción D-09-I08 (enlace activo del header sobre la foto 4 en tema claro, 4,17 y 4,39:1) y se registra
  DT-62, con destino propuesto en la Épica 12.

### Enmienda — 10-12-2026 (cierre de la épica)

* Fase 4 de la It. 07 ejecutada en producción tras la fusión (`main` = `c66f1bd` al medir): móvil 97 a 100, escritorio 100,
  Accesibilidad, Best Practices y SEO 100 y CLS 0 en 30 corridas, de ellas 13 independientes [medido]. Las casillas del §7
  quedan marcadas con su evidencia en `bitacora-cierre-epica-11.md`.
* Excepción D-A (banner y franja en Patrón B en tema oscuro) aceptada y registrada en `DESIGN.md` §2.7 y en
  `decisiones-tecnicas.md`. Deuda nueva DT-57 a DT-61.
* La Tarea 5 de la It. 07 pedía la bitácora de cierre en `bitacora-cierre-epica-11.md`; el detalle quedó en
  `bitacora-iteracion-07.md` y el resumen de la épica en `bitacora-cierre-epica-11.md`.
* La épica queda 🔒 Cerrada el 10-12-2026, «Completada con reservas», por declaración del desarrollador. D-06 se actualiza con la
  división ejecutada (05 y 05b).