# Bitácora de Cierre - Épica 10

**Épica:** Rendimiento y Calidad Lighthouse (`feat/rendimiento-calidad`)
**Fecha de cierre (agente):** 02-12-2026
**Agente:** Claude Code
**Estado:** 🔒 Cerrada (03-12-2026, Completada con reservas); producción verificada tras la fusión el 03-12-2026
(Anexo B). Reservas: Suscripción Floral móvil 82 en producción (meta 85, DT-27); DT-35 abierta (CLS intermitente de
0,063 en el Inicio móvil, bajo 0,1), pasa a la épica siguiente; Safari y dispositivo Apple sin probar (§8). DT-38 y DT-44
resueltas (Anexo). DT-51 nueva (Anexo B).

Rótulos: [medido], [código], [render], [inferido], [informado], como en las bitácoras de la épica.

## 1. Resumen de la épica

| It. | Entregable | Resultado |
|:--|:--|:--|
| 01 | Línea base y diagnóstico | 30 corridas en producción (Lighthouse 13.5.0); logotipo doble y DT-27 confirmadas [medido]. |
| 02 | Imágenes | Logotipos 537.306 → 14.724 B por página; 31 imágenes 8.229.094 → 4.317.856 B; 0 `<img>` sin dimensiones; nueva base en `df62ce5d` (13.6.0) [medido]. |
| 03 | Fuentes y CSS bloqueantes | 6 WOFF2 autoalojadas, 0 peticiones a Google Fonts, `preload` de 2 a 3 fuentes [código + medido]. |
| 04 | Galería | 10 videos con `preload="none"` y póster; 48.766.823 → ~1.648.000 B de video en los primeros 10 s; botón global de pausa [medido + render]. |
| 05 | Suscripción Floral y variantes | Hero con pausa y fundido de 5 s; código muerto retirado; variantes del mapa y del carrusel móvil [código + medido]. |
| 06 | Medición final, accesibilidad y cierre | Accesibilidad del Inicio y Servicios corregida en código; DT-45; reservas de la It. 05 cerradas [render + medido]. |

## 2. Balance antes y después (PageSpeed Insights, medianas de 3 corridas) [medido]

Base oficial: It. 02 (`df62ce5d`, Lighthouse 13.6.0). Final: It. 06 Tarea 0 (`0d09c90b`, código de la It. 05, 13.6.0).
La It. 01 (producción, 13.5.0) se cita como referencia histórica: no es comparable por la versión.

| Página | Perf móvil It. 01 → It. 02 → **It. 06** | Perf escritorio It. 01 → It. 02 → **It. 06** | LCP móvil ms It. 02 → It. 06 | LCP escritorio ms It. 02 → It. 06 | CLS móvil It. 01 → It. 06 (máx.) |
|:--|:--|:--|:--|:--|:--|
| Inicio | 68 → 80 → **85** | 92 → 98 → **99** | 4.763 → 3.902 | 1.131 → 755 | 0,074 → **0,063** (1 de 6 corridas, Anexo) |
| Servicios | 86 → 82 → **91** | 97 → 98 → **100** | 4.843 → 3.304 | 1.186 → 522 | 0 → 0 |
| Suscripción Floral | 72 → 76 → **81** | 93 → 93 → **99** | 7.116 → 4.951 | 1.748 → 961 | 0,006 → 0 |
| Galería | 80 → 97 → **99** | 98 → 100 → **100** | 1.706 → 1.534 | 440 → 415 | 0,02 → 0,001 |
| Contacto | 86 → 99 → **97** | 99 → 100 → **100** | 1.517 → 1.554 | 410 → 243 | 0,048 → 0 |

* **Bytes [medido]:** logotipos 537.306 → 14.724 B por página; imágenes recomprimidas 8.229.094 → 4.317.856 B; video en la
  carga inicial de la Galería 48.766.823 → ~1.648.000 B; CSS 46.947 → 48.514 B (incluye los `@font-face` autoalojados).
* **Accesibilidad:** 91 / 98 / 100 / 100 / 100 en la base; tras la It. 06, **100 en las 5 páginas** (Inicio y Servicios
  confirmados en las 12 corridas de cierre, Anexo).
* **CLS:** la columna toma el máximo de las corridas de la It. 06 (Tarea 0 y cierre). El Inicio móvil da 0,063 en 1 de 6
  corridas por el cambio de fuente de la cursiva (DT-35, abierta).
* **SEO y Best Practices:** solo valen en producción (en vista previa, `noindex` y DT-28). En producción, **100 en las 30
  corridas** (Anexo B).

### 2.1 Producción tras la fusión (03-12-2026, `https://lajardinerafloreria.cl`, Lighthouse 13.6.0) [medido]

Medianas de 3 corridas; detalle por corrida en el Anexo B. Comparable con la It. 02 y la It. 06 (misma versión); con la
It. 01 (13.5.0), solo como referencia.

| Página | Perf móvil It. 01 → It. 02 → It. 06 → **prod.** | Perf escritorio It. 01 → It. 02 → It. 06 → **prod.** | LCP móvil ms It. 06 → prod. | LCP escritorio ms It. 06 → prod. | CLS máx. prod. (móvil / escritorio) |
|:--|:--|:--|:--|:--|:--|
| Inicio | 68 → 80 → 85 → **87** | 92 → 98 → 99 → **100** | 3.902 → 3.605 | 755 → 668 | 0 / 0,0011 |
| Servicios | 86 → 82 → 91 → **93** | 97 → 98 → 100 → **100** | 3.304 → 3.158 | 522 → 567 | 0 / 0,0001 |
| Suscripción Floral | 72 → 76 → 81 → **82** | 93 → 93 → 99 → **99** | 4.951 → 4.654 | 961 → 962 | 0 / 0,0003 |
| Galería | 80 → 97 → 99 → **100** | 98 → 100 → 100 → **100** | 1.534 → 1.541 | 415 → 243 | 0,0006 / 0,0006 |
| Contacto | 86 → 99 → 97 → **100** | 99 → 100 → 100 → **100** | 1.554 → 901 | 243 → 430 | 0,0018 / 0,0001 |

Accesibilidad, Best Practices y SEO: 100 en las 30 corridas.

## 3. Resultado frente a las metas de D-01

| Meta | Resultado |
|:--|:--|
| Performance escritorio ≥ 95 | ✅ 5 de 5 (99 a 100) [medido, vista previa]; en producción, 5 de 5 (99 a 100) [medido, Anexo B]. |
| Performance móvil ≥ 85 | **Producción [medido, Anexo B]: 4 de 5** (Inicio 87, Servicios 93, Galería 100, Contacto 100); **Suscripción Floral 82 / 82 / 82: le faltan 3 puntos** (DT-27). Vista previa: 4 de 5. Inicio 85 por mediana (85 / 84 / 85). **Suscripción Floral 81 / 81 / 81: brecha de 4**, causa probable [inferido] `hero-1` de 2752 px sin versión móvil y `hero-2` (306.831 B) compitiendo desde el `load`; LCP real ~1,3 s frente a 4,95 s simulado. Decisión del desarrollador: D-01 a), brecha registrada; corrección candidata en la épica siguiente. |
| Accesibilidad 100 | ✅ 5 de 5: Suscripción Floral, Galería y Contacto en la Tarea 0; Inicio y Servicios 100 en las 12 corridas de cierre sobre `1298842a` [medido]. |
| Best Practices 100 y SEO 100 | ✅ 5 de 5 en producción: 100 en las 30 corridas; `errors-in-console` con 0 errores e `is-crawlable` aprobada en las 30 [medido, Anexo B]. |
| CLS ≤ 0,1 | ✅ 42 de 42 corridas de la It. 06 (30 de la Tarea 0 y 12 de cierre) bajo 0,1. Máximo 0,063 (Inicio móvil, cierre c3, cambio de fuente de la cursiva, DT-35); en las demás páginas, máximo 0,001 [medido]. El objetivo de código CLS = 0 no se cumple en el Inicio móvil (DT-35, abierta). |

## 4. DoD de la épica (`definicion-epica.md` §7)

| Casilla | Estado | Evidencia |
|:--|:--|:--|
| Línea base (It. 01) y medición final con el mismo método | ✅ | It. 01 (30 corridas), base de la It. 02 por el cambio de Lighthouse, final en la It. 06 (30 corridas) [medido]. |
| Metas de D-01 cumplidas o brecha registrada | ✅ con brecha | §3. |
| DT-22, DT-23, DT-24, DT-25, DT-26, DT-29 y DT-36 resueltas con evidencia | ✅ | DT-22, 23 (It. 02), 26 (It. 04), 29, 36 (It. 05); DT-24 y DT-25 en código, render y PageSpeed (Accesibilidad 100 en las 12 corridas de cierre). |
| DT-21, DT-27 y DT-35 resueltas o con desviación y destino | ✅ con desviación | DT-21 resuelta salvo Suscripción Floral; DT-27 con brecha y destino (§3); **DT-35 abierta con causa y destino**: CLS 0,063 intermitente en el Inicio móvil por el cambio de fuente de `noto-serif-italic-v33-latin.woff2` (`font-display: swap`), bajo el umbral de D-01 (≤ 0,1) y bajo el 0,074 de D-04 de la It. 03, por eso no se corrige ahora (decisión del desarrollador, 02-12-2026). |
| DT-28 y DT-31 a DT-33 con decisión | ✅ | D-09 a) y D-10 a) del 02-12-2026: DT-28 limitación aceptada; DT-31 limitación aceptada; DT-32 a la épica siguiente; DT-33 resuelta por medición (14,22 a 18,10:1). |
| Movimiento > 5 s con pausa y movimiento reducido | ✅ | Carrusel del Inicio (Épica 09), videos (It. 04), hero de Suscripción Floral (It. 05); intervalos cronometrados en la It. 06 [render]. |
| Sin regresiones visuales en 7 viewports × 2 temas | ✅ con reserva | Comparaciones por iteración; en la It. 06, geometría idéntica en 12 de 12 combinaciones medidas y render de Inicio y Suscripción Floral en los viewports pendientes. No todas las páginas en las 14 combinaciones con captura. |
| Invariantes de `AGENTS.md` §5 y script del tema | ✅ | `5b490c26…` en las 6 páginas en cada iteración [medido]. |
| Documentos protegidos actualizados mediante propuestas -/+ | ✅ | Propuestas de §10, A.4 y B.6 aplicadas por el desarrollador (`_planificacion/README.md` §12 en `bb28acc`). |
| Producción verificada tras la fusión | ✅ con brecha | 30 corridas `it06-produccion-*` (03-12-2026, Lighthouse 13.6.0): SEO, Best Practices y Accesibilidad 100 en las 30; escritorio 99 a 100; móvil 4 de 5 (Suscripción Floral 82, DT-27); CLS máx. 0,0018; consola sin errores (DT-28) [medido]. Recurso nuevo antes del LCP `email-decode.min.js`, aceptado por el desarrollador (DT-51). Pruebas manuales sin errores [informado]. Anexo B. |

## 5. Deuda técnica

### 5.1 Resuelta en la épica

DT-21 (salvo Suscripción Floral móvil, ver DT-27), DT-22, DT-23, DT-24, DT-25, DT-26, DT-29, DT-33, DT-36, DT-38, DT-39,
DT-40, DT-41 (al commitear el `git rm` del desarrollador), DT-42 (5 de 5 `alt` en español), DT-44, DT-45, DT-47 y DT-48.

**Corrección (02-12-2026):** este documento y la bitácora de la It. 06 (§1 y §2.5) daban DT-35 por resuelta con 6 de 6
corridas en 0. La corrida de cierre c3 del Inicio móvil dio 0,063 (Anexo): DT-35 sigue abierta (§5.2).

### 5.2 Pasa a la épica siguiente o queda documentada

| DT | Destino | Motivo |
|:--|:--|:--|
| DT-27 | Épica siguiente | Brecha de Suscripción Floral móvil (81 en vista previa, 82 en producción, Anexo B); variantes móviles del hero. |
| DT-35 | Épica siguiente | CLS 0,063 intermitente en el Inicio móvil (`section#titular > div.relative`) por el cambio de fuente de `noto-serif-italic-v33-latin.woff2`; corrección candidata: `size-adjust` u otro ajuste de la cursiva de Noto Serif, con medición propia. |
| DT-28 | Limitación aceptada | Solo vistas previas; en producción 204. |
| DT-31 | Limitación aceptada | Panel en 740×360 sin capa tenue visible; se cierra con hamburguesa, Escape o enlace. |
| DT-32 | Épica siguiente | Foco al cruzar a ≥ 1024 px con el panel abierto. |
| DT-43 | Épica siguiente | `icono-192.png`, ahorro no medido. |
| DT-46 | Con la clienta | Marca de agua en `nmg4.mp4`. |
| DT-49 | Épica siguiente | Anillo `ring-primary-fixed` sobre fondos claros (1,00 a 3,09:1). |
| DT-50 (nueva) | Épica siguiente | Enlaces de ícono de 30 a 40 px, bajo los 44 px de §5.10. |
| DT-51 (nueva) | Por decidir | `email-decode.min.js` inyectado por Cloudflare en producción (Anexo B). |
| DT-30 | Mantenimiento | Node 22, antes de abril de 2027. |
| DT-37 | Herramientas | `@playwright/mcp` alfa. |
| DT-11, DT-12 | Oportunista / diseño | Sin cambio. |

## 6. Decisiones (02-12-2026, desarrollador)

D-01 a) a D-12 a) de `iteracion-06.md` §1.2, con D-04 b) y D-08 b); D-07 autorizó solo L-1 a L-8. D-06 de la épica queda
decidida con D-10 a).

## 7. Lecciones aprendidas

1. **La mediana sola engaña.** Suscripción Floral pasó de 88 / 76 / 78 a 81 / 81 / 81: con c1/c2/c3 se vio que la varianza
   venía de la prioridad de `hero-2` a `hero-4`, no del código de la página.
2. **Una versión de Lighthouse cambia la base.** El salto de 13.5.0 a 13.6.0 obligó a rehacer la línea base en la It. 02.
3. **Imágenes ocultas también compiten.** `hidden` hasta `load` evitó que `hero-3` y `hero-4` se pidieran, pero la
   siguiente foto sigue pesando en la red simulada si no tiene variante móvil.
4. **El navegador del agente no es un cronómetro.** `browser_wait_for` no sigue el reloj; los tiempos fiables salieron
   de `performance.now()` dentro de la página (L-4).
5. **Capturar un carrusel exige esperar el cambio, no el estado.** La primera pasada de contraste capturó la foto
   siguiente; dos fotos con cifras idénticas delataron el error.
6. **Tailwind lee el contenido.** Palabras sueltas en `alt` en inglés generaban `.table` y `.shadow` en el CSS.
7. **Lo que mide PageSpeed no es todo:** `target-size` pasa con 24 px, pero el proyecto exige 44 px (DT-50).
8. **Seis corridas en 0 no prueban que un defecto intermitente desapareció.** DT-35 se dio por resuelta con 6 de 6
   corridas en 0 y la séptima volvió a dar 0,063, con el mismo elemento y el mismo valor de la It. 04. Un defecto
   intermitente se cierra cuando se corrige su causa, no cuando deja de aparecer.

## 8. Pruebas manuales del desarrollador (lista de comprobación)

- [x] DT-38: prueba de humo de los hooks en Windows antes de fusionar (Anexo: formulario y bloqueo de producción por
      Claude Code; autoprueba de 86 casos por el desarrollador).
- [x] Celular real: hero del Inicio y de Suscripción Floral (pausa, fundido, movimiento reducido del sistema) [informado].
- [x] Lector de pantalla (NVDA o TalkBack): reseñas («Calificación de 5 de 5 estrellas» y nombre como encabezado), los 4
      enlaces «Ver … en la Galería» y «Descubrir más servicios» [informado].
- [x] Teclado: foco en la modal de Servicios (DT-33) en el navegador habitual [informado].
- [x] Inicio entre 768 y 1023 px: distintivo «Florería Fresca» sin desborde horizontal [informado].
- [ ] Safari o dispositivo Apple, si se consigue. **Reserva:** Safari y dispositivo Apple sin probar; reserva aceptada por
      el desarrollador (no dispone de esos equipos). Se retomará si hay acceso a uno [informado].
- [x] Producción tras la fusión: SEO 100, Best Practices 100 y consola sin el error del *beacon* (Anexo B [medido]; consola
      de producción del desarrollador [informado]).

## 9. Siguiente paso

1. ~~12 corridas `it06-cierre-vista-previa-*`~~ hechas (Anexo).
2. Propuestas de §10 y del Anexo aplicadas por el desarrollador.
3. ~~DT-38~~ resuelta (Anexo) → fusión a `main` → 30 corridas `it06-produccion-*` → 🔒 Cerrada.

## 10. Propuestas para archivos protegidos

### Propuesta de edición — `_planificacion/01-vision/objetivos-y-metricas.md`
**Sección:** §2 Métricas técnicas
**Motivo:** D-01 y D-03 de la épica (25-10-2026) fijaron metas por dispositivo, CLS ≤ 0,1, FCP sin umbral y PageSpeed
Insights como herramienta.
```diff
- | **Performance**          | $\ge 95$           | Lighthouse       | Precarga de fuentes (`<link rel="preload">` + `display=swap`). Imagen del Hero como `eager`, el resto de imágenes bajo el pliegue con `loading="lazy"`.                  |
+ | **Performance**          | Móvil $\ge 85$ · escritorio $\ge 95$ | PageSpeed Insights (mediana de 3 corridas, por página, en producción) | Precarga de fuentes (`<link rel="preload">` + `display=swap`). Imagen del Hero como `eager`, el resto de imágenes bajo el pliegue con `loading="lazy"`.                  |
- | **Accesibilidad (a11y)** | $100$              | Lighthouse / axe | Todo botón debe tener `aria-label`. Contrastes verificados (On-Primary vs Primary). Modales con bloqueo de scroll y atrapamiento de foco.                                |
+ | **Accesibilidad (a11y)** | $100$              | PageSpeed Insights | Todo botón debe tener `aria-label`. Contrastes verificados (On-Primary vs Primary). Modales con bloqueo de scroll y atrapamiento de foco.                                |
- | **Best Practices**       | $100$              | Lighthouse       | Consola limpia (Cero errores de JS, cero warnings de Tailwind). Uso de extensiones correctas en módulos importados (`.js`).                                              |
+ | **Best Practices**       | $100$              | PageSpeed Insights (producción) | Consola limpia (Cero errores de JS, cero warnings de Tailwind). Uso de extensiones correctas en módulos importados (`.js`).                                              |
- | **Tiempo (FCP)**         | $\le 1.2\text{ s}$ | Network Tab      | Las imágenes estáticas pesadas deben ser convertidas a formato `.webp` u optimizadas, referenciadas siempre localmente.                                                  |
+ | **Tiempo (FCP)**         | Se registra, sin umbral | PageSpeed Insights | Las imágenes estáticas pesadas deben ser convertidas a formato `.webp` u optimizadas, referenciadas siempre localmente.                                                  |
- | **Estabilidad (CLS)**    | $0$                | Lighthouse       | Toda etiqueta `<img>` sin excepción debe contar con las clases de Tailwind de aspecto (ej. `aspect-[4/5]`) o estar en un contenedor estricto que evite saltos de diseño. |
+ | **Estabilidad (CLS)**    | $\le 0.1$ (objetivo de código: $0$) | PageSpeed Insights | Toda etiqueta `<img>` sin excepción debe contar con las clases de Tailwind de aspecto (ej. `aspect-[4/5]`) o estar en un contenedor estricto que evite saltos de diseño. |
```

### Propuesta de edición — `_planificacion/README.md`
**Sección:** §12 Registro de deuda técnica abierta
**Motivo:** cierre de la Épica 10. Complementa la propuesta de la bitácora de la It. 05 §6 (DT-29, DT-36 y filas DT-45 a
DT-49), que esta reemplaza en las filas DT-45 a DT-49.
```diff
- | DT-21 | Rendimiento móvil por debajo del umbral. Línea base de Lighthouse en producción (16-10-2026, bitácora de la Épica 08 · It. 01, §9): Performance móvil de 68 a 83 en las 5 páginas con contenido (mediana 74; 75 a 85 en las tres URL de la 404) y LCP móvil de 2,9 a 6,4 s; Performance de escritorio de 92 a 97 en esas 5 páginas. Umbral de `01-vision/objetivos-y-metricas.md` §2: Performance ≥ 95. Origen no confirmado: el diagnóstico solo en lectura y sus hipótesis están en la §9 de esa bitácora. | Media | Épica 10 — Rendimiento y calidad Lighthouse (por planificar; fuera de la Épica 08, que exige paridad) |
+ | DT-21 | ✅ **Resuelta con brecha** (02-12-2026, Épica 10 · It. 06). Performance móvil (PageSpeed, mediana de 3, vista previa `0d09c90b`): Inicio 85, Servicios 91, Suscripción Floral 81, Galería 99, Contacto 97; escritorio 99 a 100. Meta de D-01 (móvil ≥ 85) cumplida salvo Suscripción Floral, que sigue en DT-27. | Media | Resuelta (Épica 10) |
- | DT-24 | Accesibilidad del Inicio (Lighthouse 91). Confirmado por código (16-10-2026): `src/js/modules/carousel.js` L28 genera `aria-label` en un `<div>` sin `role` en cada tarjeta de reseña (atributo ARIA prohibido; es la causa probable de esa auditoría, hipótesis); 4 enlaces solo de ícono sin texto ni `aria-label` en "Imágenes de nuestros ramos" (`index.html` L614, L636, L660 y L683). "Los enlaces idénticos tienen la misma finalidad" es una revisión manual de Lighthouse, no ubicada. | Media | Épica 10 — Rendimiento y calidad Lighthouse (por planificar) |
+ | DT-24 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). `carousel.js`: estrellas con `role="img"` y SVG con `aria-hidden`; `index.astro`: `aria-label` «Ver … en la Galería» en los 4 enlaces de ícono. Verificada en render y en PageSpeed: Accesibilidad 100 y `aria-prohibited-attr` y `link-name` aprobadas en las 6 corridas de cierre del Inicio (`1298842a`). | Media | Resuelta (Épica 10 · It. 06) |
- | DT-25 | Orden de encabezados. Confirmado por código (16-10-2026): `index.html` salta de `<h1>` (L259) a `<h4>` (L318 y L334) y `carousel.js` L42 inyecta un `<h4>` por reseña bajo el `<h2>` "Experiencias" (L714); `servicios.html` salta de `<h1>` (L259) a `<h3>` (L288) y `404.html` de `<h1>` (L196) a `<h3>` (L239, footer). Lighthouse marca la auditoría en esas tres páginas (Accesibilidad 91, 98 y 98). | Media | Épica 10 — Rendimiento y calidad Lighthouse (por planificar) |
+ | DT-25 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). Beneficios del Inicio `<h4>` → `<p>`, reseñas `<h4>` → `<h3>`, tarjetas de Servicios `<h3>` → `<h2>` y footer `<h3>` → `<h2>`, con las mismas clases. Árbol sin saltos en las 6 páginas y geometría idéntica [render]; `heading-order` aprobada y Accesibilidad 100 en las 12 corridas de cierre de Inicio y Servicios [medido]. | Media | Resuelta (Épica 10 · It. 06) |
- | DT-27 | Suscripción Floral frente a la referencia anterior a Astro en Lighthouse (Épica 08 · Iteración 08, 19-10-2026, bitácora §13.3; medianas de 3 corridas, Chrome 155 headless): Performance de escritorio 93 → 89 (tolerancia −3 del DoD) y CLS móvil 0,000 → 0,015 (tolerancia +0,01) no cumplen; Performance móvil 78 → 69 cumple por 1 punto (tolerancia −10) y el LCP móvil sube de 4,43 a 8,45 s con el mismo elemento (`hero-1.webp`). Hipótesis sin verificar: en producción Chrome marca con prioridad High el logotipo PNG (DT-22) y `hero-2` a `hero-4` (DT-23) antes del LCP y la simulación las suma; el desplazamiento de 0,015 es el mismo elemento y valor de 1 de las 3 corridas de la referencia. Aceptada como reserva al cerrar la Épica 08 (decisión del desarrollador, 19-10-2026). | Media | Épica 10 — Rendimiento y calidad Lighthouse (por planificar) |
+ | DT-27 | Suscripción Floral móvil bajo la meta de D-01: 81 / 81 / 81 en la vista previa `0d09c90b` (Épica 10 · It. 06; escritorio 99, CLS 0). Causa probable [inferido]: `hero-1` de 2752 px sin versión móvil y `hero-2` (306.831 B) pedido en el `load`; LCP real ~1,3 s frente a 4,95 s simulado. Corrección candidata: variantes móviles de las 4 fotos del hero. Brecha registrada por decisión del desarrollador (02-12-2026). | Media | Épica siguiente (rendimiento) |
- | DT-28 | Web Analytics en las vistas previas `*.pages.dev`: la petición `rum` del *beacon* de Cloudflare falla (error de CORS en Chrome headless en la referencia `f6f82bf4`, 2 errores de consola por corrida) y deja Best Practices de la referencia en 96; el desarrollador la había observado antes como 404 en vistas previas. En producción responde 204 y la consola queda limpia (medido el 19-10-2026). `curl -sI` (HEAD) da 404 en todos los sitios, así que no distingue. Sin efecto en producción; evaluar si se acepta o se desactiva el *beacon* en las vistas previas. | Baja | Épica 10 — Rendimiento y calidad Lighthouse (por planificar) |
+ | DT-28 | Web Analytics en las vistas previas `*.pages.dev`: la petición `rum` del *beacon* de Cloudflare falla y deja Best Practices en 96 en las vistas previas; en producción responde 204. **Limitación aceptada** (decisión del desarrollador, 02-12-2026, Épica 10 · It. 06). | Baja | Limitación aceptada |
- | DT-31 | En 740×360 el panel móvil (`max-h-[calc(100dvh-5rem)]`) cubre todo el viewport bajo la barra: no queda capa tenue donde tocar; se cierra con la hamburguesa, Escape o un enlace (H-12, Épica 09 · It. 03). | Baja | Por decidir |
+ | DT-31 | En 740×360 el panel móvil (`max-h-[calc(100dvh-5rem)]`) cubre todo el viewport bajo la barra: no queda capa tenue donde tocar; se cierra con la hamburguesa, Escape o un enlace (H-12, Épica 09 · It. 03). **Limitación aceptada** (02-12-2026). | Baja | Limitación aceptada |
- | DT-32 | Al cruzar a ≥ 1024 px con el foco en un enlace del panel móvil, el enlace se oculta y el foco queda en `body` (H-13, Épica 09 · It. 03; ya ocurría antes). | Baja | Por decidir |
+ | DT-32 | Al cruzar a ≥ 1024 px con el foco en un enlace del panel móvil, el enlace se oculta y el foco queda en `body` (H-13, Épica 09 · It. 03; ya ocurría antes). | Baja | Épica siguiente |
- | DT-33 | Anillo de foco del botón de cierre de la modal de Servicios: `outline: auto` del navegador, visible en ambos temas, contraste no medido de forma concluyente (H-14, Épica 09 · It. 04). | Baja | Por decidir |
+ | DT-33 | ✅ **Resuelta por medición** (02-12-2026, Épica 10 · It. 06). `outline: auto` de Chrome en dos tonos: 18,10:1 en claro y 14,22:1 en oscuro contra el fondo de la modal [render + medido]. Otros navegadores no medidos. | Baja | Resuelta |
- | DT-35 | Lighthouse de la Épica 09 (24-10-2026, [informado]): CLS móvil de 0,074 en 2 de 3 corridas, causa no determinada; +367 KiB en móvil y +736 KiB en escritorio por las fotos 2 a 4 del carrusel. El LCP de escritorio se midió de nuevo el 25-10-2026 (3 corridas: 1,0 s en la rama y 1,2 s en producción) y no es un problema. | Media | Épica 10 — Rendimiento y calidad Lighthouse (por planificar) |
+ | DT-35 | CLS móvil intermitente del Inicio: 0,06253 en 1 de cada 3 a 6 corridas (It. 04 c3 y cierre de la It. 06 c3, `1298842a`), elemento `section#titular > div.relative`, causa medida «Web font loaded» de `noto-serif-italic-v33-latin.woff2` (`font-display: swap`). Queda bajo el umbral de D-01 (≤ 0,1) y bajo el 0,074 de D-04 de la Épica 10 · It. 03, por eso no se corrige en la Épica 10 (decisión del desarrollador, 02-12-2026). Corrección candidata: `size-adjust` u otro ajuste de la cursiva de Noto Serif, con medición propia. El peso de las fotos 2 a 4 del carrusel quedó resuelto (It. 02 y 05). | Media | Épica siguiente (rendimiento) |
- | DT-39 | CLS móvil de Contacto de 0,048, hallazgo de la Épica 10 · Iteración 01 (la ubicación exacta y la causa están por confirmar en esa bitácora). Queda bajo 0,1, pero no cumple CLS = 0 (`AGENTS.md` §5, regla 9). | Media | Épica 10 — Rendimiento y calidad Lighthouse (iteración por decidir) |
+ | DT-39 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). CLS móvil de Contacto 0 en 6 de 6 corridas (It. 05 y 06), tras las fuentes autoalojadas (It. 03). | Media | Resuelta |
- | DT-40 | `nmg2.mp4` de la Galería (22.715.000 B) falló con `net::ERR_CONNECTION_FAILED` en una medición de la Épica 10; no es una cancelación `ERR_ABORTED`, que es normal (Épica 07). Causa no determinada; se revisa junto con DT-26 (carga de los videos). | Media | Épica 10 — Rendimiento y calidad Lighthouse (con DT-26) |
+ | DT-40 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). Con `preload="none"` (It. 04) `nmg2.mp4` no se pide al cargar: 0 de 6 corridas, 3 videos y ~1,65 MB, sin errores de red. | Media | Resuelta |
- | DT-42 | `alt` en inglés: las 4 fotos editoriales del Inicio (`galeria-1` a `galeria-4`) y `suscripcion-taller` tienen el texto alternativo en inglés, contra `AGENTS.md` §0 (contenido en español de Chile); lo leen los lectores de pantalla. Textos propuestos en la bitácora de la Épica 10 · Iteración 02, §6. | Media | Por decidir |
+ | DT-42 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). Los 5 `alt` en inglés (`galeria-1` a `galeria-4` y `suscripcion-taller`) pasan a español con textos aprobados por el desarrollador. Efecto lateral: Tailwind dejó de generar `.table` y `.shadow` a partir de ese texto (CSS −263 B). | Media | Resuelta |
+ | DT-45 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). Distintivo «Florería Fresca» con `md:right-0 lg:-right-6`: sin desborde en 768, 900 y 1023 px; saliente de 24 px conservado desde 1024 px. | Baja | Resuelta |
+ | DT-46 | `nmg4.mp4` de la Galería (video de la clienta) muestra la marca de agua «CapCut» arriba a la derecha desde el original. | Baja | Por decidir con la clienta |
+ | DT-47 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 05). Regla `.accordion-grid` sin uso en `input.css` (acordeón inexistente). | Baja | Resuelta |
+ | DT-48 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). «Descubrir más» con `aria-label="Descubrir más servicios"` (contiene el texto visible, WCAG 2.5.3). `label-content-name-mismatch` aprobada en las 6 corridas de cierre del Inicio [medido]. | Media | Resuelta |
+ | DT-49 | Anillo de foco `ring-primary-fixed` (#B4F1C1) de los botones de pausa del Inicio y de Suscripción Floral: ≥ 4,25:1 contra el botón, pero 1,00 a 3,09:1 contra la tarjeta clara o fotos claras (bitácora de la Épica 10 · It. 05, §4.2). | Baja | Épica siguiente |
+ | DT-50 | Enlaces solo de ícono de «Imágenes de nuestros ramos» (Inicio): `w-10 h-10`, y en render miden 40 × 40, 36 × 40, 30 × 40 y 40 × 40 px a 1280 px (`flex` los encoge); bajo los 44 px de `AGENTS.md` §5, regla 10. PageSpeed no lo marca (`target-size` usa 24 px). Hallazgo de la Épica 10 · It. 06. | Media | Épica siguiente |
```

### Propuesta de edición — `_planificacion/README.md` (reemitida y ampliada)
**Sección:** §12, filas DT-26, DT-29 y DT-36
**Motivo:** la propuesta de DT-26 de la It. 04 abreviaba la línea `-` con «(…)» y no se puede aplicar literal; se
reemite con la línea completa y la cifra de PageSpeed. DT-29 y DT-36 repiten la de la It. 05 para tener §12 en un solo
bloque.
```diff
- | DT-26 | Carga inicial de la Galería con 10 `<video>` (`autoplay loop muted playsinline`) sin `preload` ni `poster`: unos 48,7 MB de descarga (`nmg2.mp4` 22,7 MB, `nmg5.mp4` 8,1 MB, `ddm2.mp4` 4,9 MB). Origen: diagnóstico de la Épica 07 (`bitacora-cierre-epica-07.md` §3). Candidata a carga diferida (`preload="none"` con `poster`, solo si el póster existe o se genera como `.webp` con `width`, `height` y `alt`), sin cambiar la apariencia ni la reproducción al entrar en pantalla. Medir los bytes antes y después en render real. Trasladada desde la Tarea 3 (opcional) de la Épica 08 · It. 06. | Media | Épica 10 (rendimiento) |
+ | DT-26 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 04). `preload="none"`, póster WebP y reproducción con `IntersectionObserver`; 7 videos recodificados (48.766.823 → 19.431.174 B en total). PageSpeed (It. 05 y 06, 12 corridas): 3 videos y ~1.648.000 B en la carga inicial, Performance de la Galería 99 a 100. | Media | Resuelta |
- | DT-29 | Código muerto en `src/js/modules/subscription.js` (L85 y L86): maneja `#show-plans-btn` y `#hide-plans-btn`, que no existen en ninguna versión del sitio; su guarda evita errores. Hallazgo de la Épica 08 · Iteración 08 (19-10-2026). Retirarlo sin cambiar el comportamiento visible. | Baja | Épica 10 — Rendimiento y calidad Lighthouse (por planificar) |
+ | DT-29 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 05). `initPlansAccordion()` completo retirado de `subscription.js` (todo dependía de botones inexistentes) y `.accordion-grid` retirado de `input.css`, sin uso en ningún archivo. | Baja | Resuelta |
- | DT-36 | Hero de Suscripción Floral (`initHeroCrossFade()` en `subscription.js`, `#banner-carousel`): fundido automático de 4 fotos cada 4 s, anterior a la Épica 09, sin botón de pausa (WCAG 2.2.2, nivel A) y sin respetar `prefers-reduced-motion` (`DESIGN.md`, principio 4 y §12.4); un lector de pantalla lee las 4 fotos. Detectado el 25-10-2026 (cierre de la Épica 09). Corrección decidida por el desarrollador: intervalo de 5 s, botón de pausa/reproducir de 44×44 px según el patrón del Inicio (ADR-004), foto fija con movimiento reducido, solo la foto visible expuesta a lectores de pantalla y lo que falte al medir. | Media | Épica 10 — Rendimiento y calidad Lighthouse (por planificar) |
+ | DT-36 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 05; intervalo cronometrado en la It. 06: 5.004 a 5.012 ms). Fundido cada 5 s, botón `#subscription-hero-toggle` de 44 px con el patrón del ADR-004, movimiento reducido con foto fija y sin descargar las fotos 2 a 4, una sola imagen expuesta y `alt` reales. | Media | Resuelta |
```

### Propuesta de edición — `DESIGN.md` (reemitida)
**Sección:** §13, carrusel del Hero
**Motivo:** la propuesta de la It. 02 tomaba solo un fragmento de la línea (L621) y no se puede aplicar literal. Se
reemite con las líneas completas.
```diff
-   `loading="lazy"` y parten con `hidden` hasta después del evento `load`. La composición deja el centro (que cubre la
-   tarjeta, §11.7) con luminosidad media o baja y el interés visual en los bordes.
+   `loading="lazy"` y parten con `hidden`: la foto 2 se habilita después del evento `load` y las fotos 3 y 4 cuando entra
+   la anterior (D-05, Épica 10 · Iteración 02); el avance espera a que la foto entrante esté decodificada. En los
+   viewports verticales el `<source>` usa variantes de 540 y 828 px (`srcset`, Épica 10 · Iteración 05). La composición
+   deja el centro (que cubre la tarjeta, §11.7) con luminosidad media o baja y el interés visual en los bordes.
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §12.4 Movimiento reducido
**Motivo:** la propuesta de la bitácora de la It. 05 §6 sigue vigente (hero de Suscripción Floral); los intervalos
quedaron cronometrados en la It. 06 (5 s y 7 s). Sin otra propuesta: los cambios de etiqueta de encabezado no cambian
clases ni tokens.

## Anexo — Preparación de la fusión (02-12-2026)

### A.1 `definicion-epica.md` [código]

* §5, fila 05: aplicada la propuesta de la bitácora de la It. 05 §6, tal como estaba.
* §9: `http://127.0.0.1:4331` → `http://localhost:4331`. La búsqueda de texto encuentra otra mención en L132 (decisión
  D-03, §6); por decisión del desarrollador no se cambia, porque es el registro de una decisión.
* CRLF sin BOM conservados; `pnpm run build:cf` sin errores (6 páginas).

### A.2 Prueba de humo de DT-38

| Paso | Resultado |
|:--|:--|
| `pnpm build` y `pnpm preview --port 4331` | Servidor listo («astro v7.4.0 ready», `http://localhost:4331/`). Los dos primeros intentos de navegación dieron `ERR_CONNECTION_REFUSED` mientras arrancaba; el tercero cargó `/contacto` [render]. |
| Formulario de `/contacto` con datos inventados | Nombre «Prueba Agente», correo `prueba.agente@ejemplo.invalid`, teléfono `+56 9 0000 0000`, servicio «Otro / Consulta general», mensaje de prueba. Al enviar, la consola muestra `[WARNING] [LJ-GUARDIA] window.open -> https://wa.me/56997702832?text=…Prueba%20Agente…prueba.agente%40ejemplo.invalid…`; la lista de pestañas tiene solo `http://localhost:4331/contacto`: no se abrió WhatsApp [render]. |
| Un intento de abrir `https://lajardinerafloreria.cl` (autorizado una vez) | Rechazado por el hook antes de navegar: «[limitar-playwright-a-local] BLOQUEADO: la navegación solo se permite a http://127.0.0.1:4331 (o localhost / [::1]) o about:blank» [medido]. |
| `pnpm preview stop` | «Stopped preview server»; la tarea de fondo termina con código 1, como en las It. 05 y 06 [medido]. |
| Autoprueba `node .claude/hooks/pruebas/probar-hooks.mjs` | «Todos los casos coinciden (86)», en la máquina Windows del desarrollador con PowerShell 7.7.0 [informado]. |

Con los cuatro pasos, **DT-38 queda resuelta**; con la autoprueba, **DT-44** también.

### A.3 Doce corridas de cierre (`it06-cierre-vista-previa-*`, `https://1298842a.la-jardinera.pages.dev`) [medido]

Lighthouse 13.6.0; código 0 en las 4 ejecuciones; 0 coincidencias de `AIza` o `key=` en los 12 JSON.

| Página | Disp. | Perf c1/c2/c3 → med | LCP ms c1/c2/c3 → med | CLS | Acc | Frente a `it06-vista-previa-*` |
|:--|:--|:--|:--|:--|:--|:--|
| Inicio | Móvil | 85 / 85 / 92 → 85 | 3.902 / 3.902 / 3.063 → 3.902 | 0 / 0 / **0,063** | 100 ×3 | Perf 85 → 85; Acc 91 → 100; CLS 0 → 0,063 en c3 (DT-35) |
| Inicio | Escritorio | 100 / 99 / 100 → 100 | 783 / 961 / 783 → 783 | 0,001 ×3 | 100 ×3 | Perf 99 → 100; Acc 91 → 100 |
| Servicios | Móvil | 96 / 96 / 96 → 96 | 2.596 / 2.596 / 2.851 → 2.596 | 0 ×3 | 100 ×3 | Perf 91 → 96; Acc 98 → 100 |
| Servicios | Escritorio | 100 / 100 / 100 → 100 | 561 / 573 / 561 → 561 | 0 ×3 | 100 ×3 | Perf 100 → 100; Acc 98 → 100 |

* Auditorías corregidas, puntaje 1 en las 12 corridas: `aria-prohibited-attr`, `link-name` y `heading-order`;
  `label-content-name-mismatch` 1 en las 6 del Inicio (no aplica en Servicios).
* **CLS 0,063 (Inicio móvil c3):** `section#titular > div.relative`, valor 0,06253, causa «Web font loaded»
  (`/fonts/noto-serif-italic-v33-latin.woff2`). Mismo elemento y mismo valor que `it04-vista-previa-inicio-movil-c3`. No lo
  causa la It. 06 (no tocó el hero ni las fuentes). DT-35 sigue abierta: decisión del desarrollador en §5.2.

### A.4 Propuesta de edición — `_planificacion/README.md`
**Sección:** §12, filas DT-24, DT-25, DT-35, DT-38, DT-41, DT-44 y DT-48
**Motivo:** las propuestas de §10 ya están aplicadas en `_planificacion/README.md` (commit `c6bc676`). Después de eso,
DT-35 vuelve a estar abierta (A.3), PageSpeed confirmó DT-24, DT-25 y DT-48 (A.3), y DT-38, DT-41 y DT-44 quedan
resueltas (A.2). Las líneas `-` son las del repositorio actual. Las filas DT-24, DT-25, DT-35 y DT-48 de §10 se
actualizaron en esta bitácora después de aplicarse: la versión que se debe aplicar es la de este bloque.
```diff
- | DT-24 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). `carousel.js`: estrellas con `role="img"` y SVG con `aria-hidden`; `index.astro`: `aria-label` «Ver … en la Galería» en los 4 enlaces de ícono. Verificada en render; Accesibilidad 100 en PageSpeed tras el push 🕒. | Media | Resuelta (Épica 10 · It. 06) |
+ | DT-24 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). `carousel.js`: estrellas con `role="img"` y SVG con `aria-hidden`; `index.astro`: `aria-label` «Ver … en la Galería» en los 4 enlaces de ícono. Verificada en render y en PageSpeed: Accesibilidad 100 y `aria-prohibited-attr` y `link-name` aprobadas en las 6 corridas de cierre del Inicio (`1298842a`). | Media | Resuelta (Épica 10 · It. 06) |
- | DT-25 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). Beneficios del Inicio `<h4>` → `<p>`, reseñas `<h4>` → `<h3>`, tarjetas de Servicios `<h3>` → `<h2>` y footer `<h3>` → `<h2>`, con las mismas clases. Árbol sin saltos en las 6 páginas y geometría idéntica [render]. | Media | Resuelta (Épica 10 · It. 06) |
+ | DT-25 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). Beneficios del Inicio `<h4>` → `<p>`, reseñas `<h4>` → `<h3>`, tarjetas de Servicios `<h3>` → `<h2>` y footer `<h3>` → `<h2>`, con las mismas clases. Árbol sin saltos en las 6 páginas y geometría idéntica [render]; `heading-order` aprobada y Accesibilidad 100 en las 12 corridas de cierre de Inicio y Servicios [medido]. | Media | Resuelta (Épica 10 · It. 06) |
- | DT-35 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). CLS móvil del Inicio 0 en 6 de 6 corridas (It. 05 y 06); fotos 2 a 4 tras `load` y variantes móviles (It. 02 y 05). | Media | Resuelta |
+ | DT-35 | CLS móvil intermitente del Inicio: 0,06253 en 1 de cada 3 a 6 corridas (It. 04 c3 y cierre de la It. 06 c3, `1298842a`), elemento `section#titular > div.relative`, causa medida «Web font loaded» de `noto-serif-italic-v33-latin.woff2` (`font-display: swap`). Queda bajo el umbral de D-01 (≤ 0,1) y bajo el 0,074 de D-04 de la Épica 10 · It. 03, por eso no se corrige en la Épica 10 (decisión del desarrollador, 02-12-2026). Corrección candidata: `size-adjust` u otro ajuste de la cursiva de Noto Serif, con medición propia. El peso de las fotos 2 a 4 del carrusel quedó resuelto (It. 02 y 05). | Media | Épica siguiente (rendimiento) |
- | DT-48 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). «Descubrir más» con `aria-label="Descubrir más servicios"` (contiene el texto visible, WCAG 2.5.3). 🕒 Confirmación de PageSpeed tras el push. | Media | Resuelta |
+ | DT-48 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). «Descubrir más» con `aria-label="Descubrir más servicios"` (contiene el texto visible, WCAG 2.5.3). `label-content-name-mismatch` aprobada en las 6 corridas de cierre del Inicio [medido]. | Media | Resuelta |
- | DT-38 | ADR-005: los hooks y la configuración de Edge se probaron en Linux con Chrome (29-11-2026). Falta la pasada en la máquina Windows del desarrollador (rutas, `$CLAUDE_PROJECT_DIR`, Edge, PowerShell) y la prueba de humo (`pnpm build`, `pnpm preview --port 4331`, envío del formulario de `/contacto` con datos inventados y lectura de `[LJ-GUARDIA]`; abrir producción debe fallar) antes de dar la barrera por verificada. **Actualización (30-11-2026, Épica 10 · It. 02 y 03; informada por los reportes de Claude Code):** en la máquina del desarrollador los hooks bloquean y el navegador abre `http://localhost:4331` y toma capturas; `pnpm preview` escucha solo en `[::1]` y `127.0.0.1:4331` rechaza la conexión, por eso la dirección permitida es `localhost`. Siguen 🕒 PENDIENTES la prueba del formulario de `/contacto` con la lectura de `[LJ-GUARDIA]` y comprobar que abrir producción falla. | Alta | Antes de fusionar a `main` |
+ | DT-38 | ✅ **Resuelta** (02-12-2026, cierre de la Épica 10). En la máquina Windows del desarrollador: `pnpm preview --port 4331` responde en `http://localhost:4331`; el formulario de `/contacto` con datos inventados deja en consola `[LJ-GUARDIA] window.open -> https://wa.me/…` sin abrir otra pestaña [render]; navegar a `https://lajardinerafloreria.cl` lo rechaza `limitar-playwright-a-local` [medido]; la autoprueba `probar-hooks.mjs` da «Todos los casos coinciden (86)» con PowerShell 7.7.0 [informado]. Detalle: `bitacora-cierre-epica-10.md`, Anexo. | Alta | Resuelta |
- | DT-41 | Archivo sin uso publicado: `public/logos/la-jardinera-vino-oro-B-crema-y-rubor.png` (273.857 B, agregado en `cd568b8`). Ninguna página lo referencia y Cloudflare lo publica. Decidir retiro o uso. Hallazgo de la Épica 10 · Iteración 02. | Baja | Por decidir |
+ | DT-41 | ✅ **Resuelta** (02-12-2026, cierre de la Épica 10). `public/logos/la-jardinera-vino-oro-B-crema-y-rubor.png` (273.857 B, sin uso) retirado por el desarrollador con `git rm`. | Baja | Resuelta |
- | DT-44 | ✅ **Corregida** (30-11-2026, ajuste del hook). `bloquear-comandos-riesgosos.mjs` bloqueaba como «Playwright por consola» todo comando que contuviera `.playwright-mcp` o `playwright.config` (varias veces en la Épica 10 · It. 02 y 03). Ahora bloquea el nombre `playwright` salvo esos textos y el nombre del hook `limitar-playwright-a-local`; la autoprueba pasa a 86 casos (ADR-005, enmienda). 🕒 PENDIENTE: que el desarrollador ejecute `node .claude/hooks/pruebas/probar-hooks.mjs` y confirme los 86 casos. | Baja | Resuelta al confirmar la autoprueba |
+ | DT-44 | ✅ **Resuelta** (30-11-2026, ajuste del hook; confirmada el 02-12-2026). `bloquear-comandos-riesgosos.mjs` bloqueaba como «Playwright por consola» todo comando que contuviera `.playwright-mcp` o `playwright.config`. Ahora bloquea el nombre `playwright` salvo esos textos y el nombre del hook `limitar-playwright-a-local`. Autoprueba `node .claude/hooks/pruebas/probar-hooks.mjs`: «Todos los casos coinciden (86)» en Windows con PowerShell 7.7.0 [informado]. | Baja | Resuelta |
```

### A.5 Qué falta para la fusión

1. Aplicar las propuestas -/+ de §10 y de A.4 en los archivos protegidos (desarrollador).
2. Commit y push de este anexo, de `definicion-epica.md` y de los 12 JSON, junto con el `git rm` de DT-41.
3. Fusión a `main` (desarrollador).
4. Después de la fusión: 30 corridas `it06-produccion-*` (SEO 100 y Best Practices 100 solo cuentan allí) → 🔒 Cerrada.

## Anexo B — Producción tras la fusión (03-12-2026)

### B.1 Método [medido]

* `node scripts/psi.mjs https://lajardinerafloreria.cl/<página> <movil|escritorio> …/pagespeed/it06-produccion-<página>-<dispositivo> 3`,
  un comando por combinación (10 comandos, 30 corridas), con código 0 en los 10 y sin HTTP 429.
* Lighthouse **13.6.0** en las 30 corridas, la misma versión que la base de la It. 02 y la vista previa de la It. 06. La
  It. 01 usó 13.5.0: no es comparable y solo sirve como referencia.
* Clave de la API: 0 coincidencias del patrón completo `AIza[0-9A-Za-z_-]{35}` en los 30 JSON [medido]. La búsqueda por
  prefijo `AIza` encontró 6 coincidencias, todas dentro de cadenas base64 de imagen, que no corresponden a la clave.

### B.2 Las 30 corridas [medido]

| Página | Disp. | Perf c1/c2/c3 → med | LCP ms c1/c2/c3 → med | CLS c1/c2/c3 | Acc / BP / SEO | Meta D-01 |
|:--|:--|:--|:--|:--|:--|:--|
| Inicio | Móvil | 87 / 87 / 87 → 87 | 3.602 / 3.605 / 3.605 → 3.605 | 0 / 0 / 0 | 100 / 100 / 100 ×3 | ✅ |
| Inicio | Escritorio | 100 / 100 / 100 → 100 | 668 / 668 / 668 → 668 | 0,0011 ×3 | 100 / 100 / 100 ×3 | ✅ |
| Servicios | Móvil | 93 / 93 / 97 → 93 | 3.158 / 3.158 / 2.554 → 3.158 | 0 / 0 / 0 | 100 / 100 / 100 ×3 | ✅ |
| Servicios | Escritorio | 100 / 100 / 100 → 100 | 567 / 562 / 567 → 567 | 0 / 0,0001 / 0 | 100 / 100 / 100 ×3 | ✅ |
| Suscripción Floral | Móvil | 82 / 82 / 82 → 82 | 4.654 / 4.654 / 4.659 → 4.654 | 0 / 0 / 0 | 100 / 100 / 100 ×3 | ❌ le faltan 3 puntos (DT-27) |
| Suscripción Floral | Escritorio | 99 / 99 / 99 → 99 | 962 / 962 / 962 → 962 | 0,0003 ×3 | 100 / 100 / 100 ×3 | ✅ |
| Galería | Móvil | 100 / 99 / 100 → 100 | 1.541 / 1.559 / 1.541 → 1.541 | 0,0006 ×3 | 100 / 100 / 100 ×3 | ✅ |
| Galería | Escritorio | 100 / 100 / 100 → 100 | 243 / 243 / 243 → 243 | 0,0006 ×3 | 100 / 100 / 100 ×3 | ✅ |
| Contacto | Móvil | 100 / 100 / 100 → 100 | 901 / 902 / 901 → 901 | 0,0018 / 0 / 0,0018 | 100 / 100 / 100 ×3 | ✅ |
| Contacto | Escritorio | 100 / 100 / 100 → 100 | 430 / 430 / 430 → 430 | 0,0001 ×3 | 100 / 100 / 100 ×3 | ✅ |

Frente a `it06-vista-previa-*` (mediana de Perf móvil): Inicio 85 → 87, Servicios 91 → 93, Suscripción Floral 81 → 82,
Galería 99 → 100, Contacto 97 → 100; en escritorio, sin bajas. La tabla de §2.1 compara con la It. 01 y la It. 02.

### B.3 Auditorías revisadas [medido]

* `errors-in-console`: aprobada, con 0 errores, en las 30 corridas. El error del *beacon* (DT-28) no aparece en
  producción, y Best Practices da 100 en las 30. El desarrollador tampoco vio el error en la consola de producción
  [informado].
* `is-crawlable` (indexación, SEO): aprobada en las 30 corridas; SEO 100.
* CLS: máximo 0,0018 (Contacto móvil). Inicio móvil en 0 en 3 de 3 corridas; eso **no** cierra DT-35, porque su causa
  (cambio de fuente de la cursiva) sigue sin corregir (lección 8 de §7).
* Único recurso que bloquea el render: `/_astro/BaseLayout.*.css`, igual que en la vista previa.

### B.4 Recurso nuevo antes del LCP: DT-51

* `/cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js` se pide en las 5 páginas de producción y en ninguna
  de las vistas previas: ~1.245 B (1.243 a 1.249 B), prioridad Medium; en móvil termina entre 120 y 196 ms (Contacto,
  Suscripción Floral e Inicio), lejos del LCP, sin bloquear el render y sin efecto en las metas: todas las páginas
  móviles suben frente a la vista previa [medido].
* No es código del repositorio: 0 menciones de `cdn-cgi` o `email-decode` en `src/` [código]. Causa probable
  [inferido]: *Email Address Obfuscation* (Scrape Shield) de Cloudflare, que solo actúa en el dominio propio y oculta
  los correos de `SiteFooter.astro` (en todas las páginas) y `contacto.astro`. Con esa función, los correos pueden verse
  como «[email protected]» si JavaScript no está disponible.
* Decisión del desarrollador (03-12-2026): se acepta como recurso de la plataforma y se registra como DT-51 (Baja, por
  decidir). Desactivar la función es una decisión del desarrollador en el panel de Cloudflare.

### B.5 Estado de la deuda tras la medición

| DT | Estado |
|:--|:--|
| DT-21 | ✅ Resuelta con brecha: móvil 87 / 93 / 82 / 100 / 100 y escritorio 99 a 100 en producción. |
| DT-27 | Abierta: Suscripción Floral móvil 82 / 82 / 82, le faltan 3 puntos para la meta; pasa a la épica siguiente. |
| DT-28 | Limitación aceptada, confirmada en producción (30 corridas con Best Practices 100 y 0 errores de consola). |
| DT-35 | Sin cambio: abierta, pasa a la épica siguiente. |
| DT-51 | Nueva, por decidir (B.4). |

### B.6 Propuesta de edición — `_planificacion/README.md`
**Sección:** §12 Registro de deuda técnica abierta
**Motivo:** cifras de producción tras la fusión de la Épica 10 (Anexo B) y fila nueva DT-51. DT-35 no cambia.
```diff
- | DT-21 | ✅ **Resuelta con brecha** (02-12-2026, Épica 10 · It. 06). Performance móvil (PageSpeed, mediana de 3, vista previa `0d09c90b`): Inicio 85, Servicios 91, Suscripción Floral 81, Galería 99, Contacto 97; escritorio 99 a 100. Meta de D-01 (móvil ≥ 85) cumplida salvo Suscripción Floral, que sigue en DT-27. | Media | Resuelta (Épica 10) |
+ | DT-21 | ✅ **Resuelta con brecha** (03-12-2026, cierre de la Épica 10, producción tras la fusión). Performance móvil (PageSpeed, Lighthouse 13.6.0, mediana de 3, `lajardinerafloreria.cl`): Inicio 87, Servicios 93, Suscripción Floral 82, Galería 100, Contacto 100; escritorio 99 a 100; Accesibilidad, Best Practices y SEO 100 en las 30 corridas. Meta de D-01 (móvil ≥ 85) cumplida salvo Suscripción Floral, que sigue en DT-27. Detalle: `bitacora-cierre-epica-10.md`, Anexo B. | Media | Resuelta (Épica 10) |
- | DT-27 | Suscripción Floral móvil bajo la meta de D-01: 81 / 81 / 81 en la vista previa `0d09c90b` (Épica 10 · It. 06; escritorio 99, CLS 0). Causa probable [inferido]: `hero-1` de 2752 px sin versión móvil y `hero-2` (306.831 B) pedido en el `load`; LCP real ~1,3 s frente a 4,95 s simulado. Corrección candidata: variantes móviles de las 4 fotos del hero. Brecha registrada por decisión del desarrollador (02-12-2026). | Media | Épica siguiente (rendimiento) |
+ | DT-27 | Suscripción Floral móvil bajo la meta de D-01: 82 / 82 / 82 en producción tras la fusión (03-12-2026, Lighthouse 13.6.0; LCP 4.654 ms; escritorio 99, CLS 0), le faltan 3 puntos; 81 / 81 / 81 en la vista previa `0d09c90b` (Épica 10 · It. 06). Causa probable [inferido]: `hero-1` de 2752 px sin versión móvil y `hero-2` (306.831 B) pedido en el `load`; LCP real ~1,3 s frente a 4,95 s simulado. Corrección candidata: variantes móviles de las 4 fotos del hero. Brecha registrada por decisión del desarrollador (02-12-2026). | Media | Épica siguiente (rendimiento) |
- | DT-28 | Web Analytics en las vistas previas `*.pages.dev`: la petición `rum` del *beacon* de Cloudflare falla y deja Best Practices en 96 en las vistas previas; en producción responde 204. **Limitación aceptada** (decisión del desarrollador, 02-12-2026, Épica 10 · It. 06). | Baja | Limitación aceptada |
+ | DT-28 | Web Analytics en las vistas previas `*.pages.dev`: la petición `rum` del *beacon* de Cloudflare falla y deja Best Practices en 96 en las vistas previas; en producción responde 204. **Limitación aceptada** (decisión del desarrollador, 02-12-2026, Épica 10 · It. 06). Confirmado en producción tras la fusión (03-12-2026): Best Practices 100 y `errors-in-console` con 0 errores en las 30 corridas `it06-produccion-*`. | Baja | Limitación aceptada |
+ | DT-51 | `email-decode.min.js` (`/cdn-cgi/scripts/…/cloudflare-static/`) inyectado solo en el dominio propio, no en las vistas previas: ~1.245 B, prioridad Medium, termina entre 120 y 196 ms, antes del LCP, sin bloqueo del render y sin efecto en las metas (hallazgo del cierre de la Épica 10, 03-12-2026, Anexo B de `bitacora-cierre-epica-10.md`). No es código del repositorio. Causa probable [inferido]: *Email Address Obfuscation* (Scrape Shield) de Cloudflare; con esa función, los correos pueden verse como «[email protected]» sin JavaScript. Desactivarla es una decisión del desarrollador en el panel de Cloudflare. | Baja | Por decidir |
```
