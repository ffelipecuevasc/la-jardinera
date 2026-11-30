# Épica 11: Refinamiento Visual (Perfeccionar el Diseño sin Cambiar su Estructura)

> **Estado:** ⏳ Planificada. Propuesta conceptual y vista previa del Inicio aprobadas por el desarrollador el
> 22-11-2026; decisiones D-01, D-02 y D-07 pendientes (§6).
> **Origen:** análisis de diseño del sitio en producción y del repositorio (22-11-2026, skill de diseño `impeccable`),
> con capturas del Inicio actual y refinado en 1280 y 390 px, en claro y oscuro.
> **Vista previa aprobada:** lienzo «La Jardinera — Inicio refinado (vista previa)»,
> https://claude.ai/artifact/WP9qmWePQ9hoWQTYF31uwm (privado del desarrollador). Contiene el Inicio actual frente al
> refinado (escritorio interactivo y móvil) y las 4 versiones del sello de origen.
> **Prerrequisitos:** Épica 10 (Rendimiento y calidad Lighthouse) cerrada y fusionada a `main`, salvo que D-01 decida
> otra cosa.
> **Rama de trabajo:** pendiente (D-02).
>
> Lo marcado «Pendiente de definir» es un vacío, no una decisión: ninguna iteración lo resuelve por su cuenta.

---

## 1. Objetivo de la Épica

Perfeccionar el diseño actual sin cambiar su estructura. Se mantienen las mismas páginas, las mismas secciones en el
mismo orden, los mismos textos y fotografías, y la misma identidad: verde de marca, rosa, Noto Serif con Montserrat,
tarjeta de vidrio del hero y efecto Starlight. Lo que cambia es la calidad de ejecución:

1. Pasar de un sistema armado con piezas genéricas (sobretítulos sobre cada H2, números 01–04, íconos rellenos de
   Material, botones de 4 px, el rombo ✦ como carácter de texto) a uno con criterio editorial y una firma propia.
2. Darle al sitio un lenguaje gráfico tomado del propio logotipo: flores de trazo fino con manchas de acuarela rosa y
   salvia.
3. Corregir defectos medibles que hoy restan profesionalismo (§2.2).
4. Incorporar una presencia sutil de Valdivia: un sello de origen discreto y una voz con clima del sur en los
   microtextos, sin destacar la ciudad como mensaje principal (pedido expreso de la clienta).

---

## 2. Alcance

### 2.1 Cambios de diseño aprobados (vista previa del 22-11-2026)

| Ámbito | Cambio | Iteración |
|:-------|:-------|:---------:|
| Tipografía | Titulares grandes en **Noto Serif Display** (misma familia, corte para tamaños grandes); escala de títulos reordenada; cuerpo de Montserrat 300 a 400; `text-wrap: balance` en títulos y `pretty` en párrafos. | 01 |
| Color y superficies | Superficie de tarjetas cálida (hoy verdosa, `#F8FAF4`); superficies del navegador tematizadas (selección, foco, cursor, barras). | 01 |
| Forma | Botones en píldora y círculos reales: decisión de la deuda `DESIGN.md` §5.1 (`rounded-full` = 0,75 rem). | 01 |
| Lenguaje botánico | Ramita SVG como marca de sección (reemplaza al ✦), ilustración de tallos para banners, íconos de una sola familia de trazo, isotipo recortado del logotipo para el header. | 02 |
| Inicio: hero | Tarjeta de vidrio refinada, titular en una línea, jerarquía primario/contorno, control del carrusel con contador y segmentos, franja de beneficios con íconos de línea. | 03 |
| Inicio: secciones | Tarjetas editoriales de servicios (carrusel en móvil), cita en Suscripción, mosaico de Galería sin huecos, reseñas refinadas, banner sólido, footer con barra inferior. | 04 |
| Páginas interiores | El mismo sistema en Servicios, Suscripción Floral, Galería, Contacto y 404; `FranjaBeneficios` corregida en su componente. | 05 |
| Valdivia | Sello de origen (versión B) y voz con clima del sur en textos alternativos y microtextos. | 06 |
| Cierre | Modo oscuro, accesibilidad, rendimiento y documentación. | 07 |

### 2.2 Defectos detectados en el análisis (22-11-2026)

| Defecto | Evidencia | Iteración |
|:--------|:----------|:---------:|
| Banner del Inicio y `FranjaBeneficios`: texto `neutral-50` sobre el extremo claro del degradado (`#8CC79A`). | 1,82:1 sobre el degradado y 1,58:1 en el botón «Contactar WhatsApp» (`/20` blanco sobre `#8CC79A`) [cálculo] | 04 y 05 |
| En modo oscuro el banner pasa a verde menta claro y destaca como un foco de luz sobre la página oscura. | Captura 1280 px, tema oscuro [render] | 04 y 05 |
| Mosaico de la Galería del Inicio con huecos: filas de proporción 16/11 y 4/5 que no coinciden en altura. | Captura 1280 px [render] | 04 |
| Leyendas de la Galería en `dark-neutral-100` (`#8A918B`) sobre fotografía clara (Floristería). | Captura 1280 px [render]; `DESIGN.md` §3 ya restringe ese token sobre foto | 04 |
| 5 textos alternativos en inglés en el Inicio que describen otras fotos (heredados de la maqueta). | `index.astro`, secciones Suscripción y Galería [código] | 04 y 06 |
| Flechas de la Galería del Inicio sin `aria-label` y de 40 px. | `index.astro` [código]; coincide con DT-24 (Épica 10) | 04 |
| Logotipo PNG completo a 44 px: el texto del logo es ilegible a ese tamaño. | Captura del header [render] | 02 |
| 15 usos de `font-light` en cuerpo gris: contraste y legibilidad débiles. | `src/pages`, `src/components` [código] | 01 |
| Sobretítulos sobre los H2 en Inicio, Contacto y Galería, y píldoras de sobretítulo en banners. | `index.astro`, `contacto.astro`, `galeria.astro`, `FranjaBeneficios.astro` [código] | 04 y 05 |
| Inicio móvil de 10.057 px de alto, con 4 tarjetas de servicio verticales a 4/5. | Captura 390 px [render]; la vista previa mide 8.250 px | 04 |

### 2.3 Restricciones registradas

* **Sin cambio estructural:** ninguna sección se agrega, quita ni reordena, salvo lo listado en §2.1. El orden del DOM de
  cada página se conserva.
* **Textos:** solo cambian los listados en el §7 de cada iteración, con aprobación del desarrollador y de la clienta.
  Ninguna afirmación nueva (precios, plazos, cifras).
* **Reglas de `AGENTS.md` §5:** sin JS ni CSS en línea; módulos ES6; solo tokens de `DESIGN.md` y
  `tailwind.config.js`. Todo token nuevo se propone primero (Iteración 01) y se usa después.
* **Archivos protegidos:** `DESIGN.md`, `tailwind.config.js`, `package.json` y `AGENTS.md` solo cambian con propuestas
  -/+ aplicadas por el desarrollador.
* **Hero:** sin scrims (`DESIGN.md` §11.7) y con el tinte `/60` calibrado en la Épica 09 · It. 02. Todo cambio en la
  tarjeta repite la medición de §2.10.
* **Valdivia:** ningún titular ni sección nueva destaca la ciudad (§6, D-04).
* **Rendimiento:** la épica no puede empeorar las cifras con que cierre la Épica 10 (mismo método de medición, D-07).

---

## 3. Relación con la Épica 10

| Tema | Épica 10 | Épica 11 |
|:-----|:---------|:---------|
| Fuentes | It. 03: fuentes bloqueantes (posible alojamiento propio). | It. 01 agrega Noto Serif Display y retira Montserrat 300 sobre la solución que deje la Épica 10. |
| Logotipo | It. 02: DT-22 (logotipos de 3446 px y doble descarga). | It. 02 recorta el isotipo desde el archivo ya optimizado. |
| Accesibilidad del Inicio | It. 06: DT-24 y DT-25 (ARIA, encabezados). | It. 04 verifica que sigan resueltas y no las reabre. |
| Videos de la Galería | It. 04: DT-26. | Fuera de alcance. |

Si D-01 decide ejecutar ambas épicas en paralelo, cada iteración de esta épica que toque un archivo de la tabla parte
por revisar el estado de la iteración correspondiente de la Épica 10.

---

## 4. Fuera de alcance

* Rediseño del logotipo, nuevas fotografías, nuevas páginas o secciones, cambios de precios o de condiciones.
* Datos estructurados `LocalBusiness` (decisión vigente de la Épica 08: sin datos estructurados).
* Migración a Tailwind 4, frameworks de interfaz o nuevas dependencias de `package.json`.
* El contenido de los modales de Servicios (`services.js`), salvo su tipografía (`.modal-prose`).

---

## 5. Plan de Iteraciones

| It. | Entregable | Resultado verificable | Obligatoria |
|:----|:-----------|:----------------------|:-----------:|
| 01 | Base del sistema: tipografía, color y superficies | Propuestas -/+ para `DESIGN.md` y `tailwind.config.js` aplicadas; Noto Serif Display en titulares; 0 `font-light` en cuerpo; botones en píldora; superficies del navegador tematizadas. | Sí |
| 02 | Lenguaje botánico propio | Componentes de ornamento; 0 `✦` en `src/`; íconos de una sola familia; isotipo en el header aprobado por la clienta. | Sí |
| 03 | Inicio: hero y franja de beneficios | Hero refinado con contraste remedido (416 mediciones, 0 fallas); control del carrusel con contador. | Sí |
| 04 | Inicio: secciones de contenido y footer | Servicios, Suscripción, Galería, Reseñas, banner y footer refinados; defectos de §2.2 del Inicio corregidos. | Sí |
| 05 | Propagación a las páginas interiores | Servicios, Suscripción Floral, Galería, Contacto y 404 con el mismo sistema; `FranjaBeneficios` con contraste AA. | Sí (divisible en 05 y 05b, D-06) |
| 06 | Presencia sutil de Valdivia | Sello de origen en sus ubicaciones; textos alternativos en español y voz del sur aprobados por la clienta. | Sí |
| 07 | Modo oscuro, accesibilidad y cierre | 6 páginas × 7 viewports × 2 temas; contraste medido; rendimiento sin regresión; bitácora de cierre. | Sí |

La 01 va primero porque todas las demás usan sus tokens. La 02 va antes de las páginas porque sus componentes
(ornamentos, íconos, encabezado de sección) se usan en todas. El Inicio (03 y 04) va antes que las interiores (05)
porque fija los patrones que luego se propagan. La 06 va al final del diseño porque el sello vive en el footer ya
refinado.

---

## 6. Decisiones

| ID | Decisión | Opciones | Estado |
|:---|:---------|:---------|:-------|
| D-01 | Orden respecto de la Épica 10 | **a) Después** de cerrar y fusionar la Épica 10 (recomendado: las mediciones de rendimiento quedan limpias y no se pisan archivos). b) En paralelo, con la coordinación del §3. | Pendiente de definir |
| D-02 | Nombre y origen de la rama | Propuesta: `feat/refinamiento-visual`, desde `main` tras la fusión de la Épica 10. | Pendiente de definir |
| D-03 | Sello de origen | **Versión B, «Óvalo editorial»**: «Hecho a mano en» / *Valdivia* / «Los Ríos · Chile». Archivo maestro en `recursos/sello-valdivia.svg`. | Decidido (22-11-2026) |
| D-04 | Presencia de Valdivia | **Ideas 3 y 4**: sello de origen discreto y clima del sur en la voz y en los textos alternativos. Descartadas: flora del sur como ornamento (1) y línea de río (2). | Decidido (22-11-2026) |
| D-05 | Propuesta visual de la vista previa | Aprobada por el desarrollador: tipografía Display, píldoras, retiro de sobretítulos y números, banner sólido, isotipo. Los cambios de texto y el isotipo requieren además la confirmación de la clienta (se registra en cada iteración). | Decidido (22-11-2026) |
| D-06 | División de la Iteración 05 | Una sola iteración o dos (05: Servicios y Suscripción Floral; 05b: Galería, Contacto y 404). | Pendiente; se decide antes de la It. 05 |
| D-07 | Método de medición de rendimiento | El mismo de la Épica 10 (D-03 de esa épica: PageSpeed Insights vía API, 3 corridas, mediana), para comparar con su cierre. | Pendiente de definir |

---

## 7. Definition of Done

* [ ] Propuestas -/+ de `DESIGN.md`, `tailwind.config.js` y, si corresponde, `AGENTS.md` aplicadas por el desarrollador,
  y `DESIGN.md` §15 con el registro de la épica.
* [ ] Defectos de §2.2 corregidos con evidencia [render] o [medido].
* [ ] 0 sobretítulos sobre encabezados, 0 `✦` como carácter y 0 `font-light` en cuerpo en `src/`.
* [ ] Contraste WCAG 2.1 AA medido en render real en ambos temas, incluido el hero (protocolo de `DESIGN.md` §2.10).
* [ ] Sello de origen en las ubicaciones decididas en la It. 06, legible en ambos temas.
* [ ] Textos modificados con aprobación de la clienta registrada (tabla consolidada en la bitácora de cierre).
* [ ] Sin regresiones de estructura: mismo orden de secciones y mismo DOM salvo lo especificado.
* [ ] 6 páginas × 7 viewports (320×640, 360×740, 412×915, 768×1024, 740×360, 1024×768 y 1280×800) × 2 temas revisados.
* [ ] Invariantes de `AGENTS.md` §5 intactos, incluido el script del tema (ADR-003).
* [ ] Rendimiento igual o mejor que el cierre de la Épica 10 (D-07), o brecha registrada con causa y decisión.

---

## 8. Riesgos

| Riesgo | Mitigación |
|:-------|:-----------|
| La nueva familia Display suma peso de fuentes y empeora el rendimiento. | Solo los estilos usados (400, 500 y 400 itálica); retiro de Montserrat 300; medición con D-07. |
| La tarjeta del hero refinada pierde contraste con alguna foto. | Repetir las 416 mediciones; si falla, subir el tinte a `/65` (regla de `DESIGN.md` §11.7), nunca agregar scrims. |
| El cambio de `rounded-full` a círculo real altera elementos no previstos. | Inventario de los 50 usos en la It. 01 antes de aplicar; revisión visual de cada uno. |
| La clienta rechaza textos o el isotipo. | Cada cambio de texto es independiente y reversible; el isotipo tiene como alternativa el logotipo completo actual. |
| Divergencia entre la vista previa y la implementación. | La vista previa es referencia visual, no código: cada iteración cita la sección del lienzo que implementa. |
| Conflictos con la Épica 10 si corren en paralelo. | D-01 y la tabla del §3. |
