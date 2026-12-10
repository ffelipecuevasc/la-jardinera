# Bitácora de Cierre - Épica 11

**Épica:** Refinamiento Visual (`feat/refinamiento-visual`, fusionada a `main`)
**Fecha de cierre (agente):** 10-12-2026
**Agente:** Claude Code
**Estado:** ✅ Certificada, lista para cierre (el «🔒 Cerrada» lo declara el desarrollador)

Este documento resume la épica. El detalle de la certificación (PageSpeed por corrida, DT de la épica, tabla consolidada de textos)
está en [`bitacora-iteracion-07.md`](bitacora-iteracion-07.md) y no se repite aquí. Etiquetas: [medido], [render], [código],
[informado] (transmitido por el desarrollador), [inferido].

---

## 1. Resumen ejecutivo

* El sitio pasó de la base de la Épica 10 a un sistema visual refinado (tipografía Display, isotipo, íconos de trazo, Hero con
  tarjeta de vidrio, banner y franja en Patrón B, sello de origen de Valdivia y fotos nuevas del Hero) **sin cambiar la estructura**
  de las 6 páginas.
* **Producción (10-12-2026):** móvil Inicio 97, Servicios 98, Suscripción Floral 99, Galería 100 y Contacto 100; escritorio 100 en
  las 5; Accesibilidad, Best Practices y SEO 100 y CLS 0 en las 30 corridas [medido]. Ninguna página bajó; la brecha de DT-27
  (Suscripción móvil 82) quedó cerrada.
* Deuda de la épica resuelta: DT-27, DT-32, DT-35, DT-42, DT-43, DT-49 y DT-50. Deuda nueva registrada: DT-52 a DT-62.
* Dos excepciones aceptadas (D-A y D-09-I08 / DT-62) y dos desviaciones aprobadas (sobretítulos de la Galería y segmentos del
  contador), §5.

## 2. Resultado de cada iteración

| It. | Título | Estado (`estado-actual.md`) | Resultado principal |
|:--|:--|:--|:--|
| 01 | Base del sistema: tipografía, color y superficies | 🔒 Cerrada (07-12-2026, con reservas) | Noto Serif Display autoalojada (41.232 + 16.028 B), respaldo métrico para DT-35, 0 `font-light`, `rounded-full` y `min-h-12` [medido, código]. |
| 02 | Lenguaje botánico propio | 🔒 Cerrada (08-12-2026, con reservas) | `Ramita`, `IlustracionTallos` y `EncabezadoSeccion`; 135 SVG revisados (Lucide de trazo 1,6); isotipo e íconos del navegador (DT-43) [código, medido]. |
| 03 | Inicio: hero y franja de beneficios | 🔒 Cerrada (08-12-2026, con reservas) | Tarjeta de vidrio, control del carrusel con contador y anillo de foco (DT-49 Inicio); 808 mediciones de contraste, 0 fallas [medido]. |
| 04 | Inicio: secciones de contenido y footer | 🔒 Cerrada (09-12-2026, con reservas) | Carrusel de Servicios, nueva `Ramita`, mosaico de la Galería con flechas de 48 px (DT-50), reseñas, banner en Patrón B y footer [código, render]. |
| 05 | Servicios, Suscripción Floral y franja de beneficios | Completada con reservas (09-12-2026) | `FranjaBeneficios` en Patrón B, variantes móviles del hero de Suscripción (DT-27) y botón de pausa de 56 px (DT-49) [código, medido]. |
| 05b | Galería, Contacto y 404 | Completada con reservas (09-12-2026) | Sistema propagado; 0 `✦` en `src/` y `_site/`; 308 mediciones de contraste, 0 fallas [medido]. |
| 06 | Sello de origen y textos con voz del sur | Completada con reservas (09-12-2026) | `SelloOrigen` en footer, Suscripción y 404; 41 `alt` reescritos (DT-42); textos aprobados por la clienta [código, informado]. |
| 08 (excepcional) | Nuevas fotografías 2 a 4 del Hero del Inicio | Completada con una excepción aceptada (10-12-2026) | Fotos ≤ 300 KiB; contraste del Hero remedido (808 mediciones, 0 fallas con `/60`); excepción D-09-I08 (DT-62) [medido]. |
| 07 | Modo oscuro, accesibilidad y cierre | Completada con reservas (10-12-2026) | DT-32 resuelta; DT-27, 35, 43, 49 y 50 certificadas; PageSpeed de producción (§3) [código, medido]. |

La It. 08 se ejecutó entre la Fase 3 y la Fase 4 de la It. 07 (D-10), para que la certificación de producción incluyera las fotos
nuevas.

## 3. PageSpeed antes y después (medianas de 3) [medido]

| Página | Móvil Épica 10 (03-12-2026) | Móvil producción (10-12-2026) | Escritorio Épica 10 | Escritorio producción |
|:--|--:|--:|:--|--:|
| Inicio | 87 | **97** (+10) | 99 a 100 | 100 |
| Servicios | 93 | **98** (+5) | 99 a 100 | 100 |
| Suscripción Floral | 82 | **99** (+17) | 99 a 100 | 100 |
| Galería | 100 | **100** | 99 a 100 | 100 |
| Contacto | 100 | **100** | 99 a 100 | 100 |

* Épica 10: Lighthouse 13.6.0 (`bitacora-cierre-epica-10.md` §2.1). Épica 11: Lighthouse 13.7.0, 30 JSON
  `pagespeed/it07-produccion-*`.
* Accesibilidad, Best Practices y SEO 100 y CLS 0 en las 30 corridas de producción; LCP móvil máximo 2.425 ms (Inicio).
* **Reserva:** solo **13 de las 30 corridas son análisis independientes**. Las otras 17 salieron de la caché de PageSpeed (misma
  `fetchTime`). En móvil, cada página tiene un solo análisis.

## 4. DoD de la épica (`definicion-epica.md` §7)

| Casilla | Estado | Evidencia |
|:--|:--|:--|
| Propuestas -/+ aplicadas y `DESIGN.md` §15 con el registro | ✅ | Aplicadas por el desarrollador (commits `77cb0d4` y `ed784a8`); `DESIGN.md` §15 tiene las entradas de las It. 01 a 08 y la de cierre de la 07 [código]. |
| Defectos vigentes de §2.2 corregidos | ✅ | Bitácoras de las It. 01 a 06 y 08; regresión global de la It. 07 [render, informado]. |
| DT-27, 32, 35, 43, 49 y 50 | ✅ | `bitacora-iteracion-07.md` §4.3 [medido, código, render]. |
| 0 sobretítulos, 0 `✦`, 0 `font-light` en cuerpo | ✅ con desviación aprobada | 0 `✦` (It. 05b) y 0 `font-light` (It. 01) [medido]; la Galería conserva sus sobretítulos (desviación aprobada, It. 05b). |
| Contraste AA en ambos temas, hero y anillos ≥ 3:1 | ✅ con excepción | Hero del Inicio: 808 mediciones, 0 fallas (It. 08); anillos con Tab real ≥ 3,57:1 [medido]. Excepciones D-09-I08 y segmentos del contador (§5). |
| Sello de origen legible en ambos temas | ✅ | 5,61 / 6,88:1 en el footer y 6,06 / 8,07:1 en Suscripción y 404 [medido, It. 06]. |
| Textos con aprobación de la clienta | ✅ | Tabla consolidada en `bitacora-iteracion-07.md` §4.6. |
| Sin regresiones de estructura | ✅ con reserva | Regresión global de la It. 07 [render, informado]; reservas DT-61 y capturas del Hero (§7). |
| 6 páginas × 7 viewports × 2 temas | ✅ | It. 07, Fases 2 y 3 [render, informado]. |
| Invariantes de `AGENTS.md` §5 | ✅ | `_site/` del 10-12-2026: 0 `style="`, 0 `onclick`, 0 `<style`, 1 `<script>` sin `src` y 0 `href="#"` en las 6 páginas [medido]. |
| Metas de D-07 en producción | ✅ | §3. |

## 5. Excepciones y desviaciones aceptadas

| ID | Qué | Decisión |
|:--|:--|:--|
| D-A (It. 07) | Banner del Inicio y `FranjaBeneficios` en `primary-brand` sólido: en oscuro quedan ≈ 1,52× más claros que `surface-container-high` (Escenario 1 de la It. 07); su texto pasa AA (49 mediciones, 0 fallas) [medido; 1,52× informado]. | Aceptada; en `DESIGN.md` §2.7 |
| D-09-I08 / DT-62 | Enlace activo del header sobre la foto 4 del Hero, tema claro: 4,17:1 (1024×768) y 4,39:1 (1280×800) [medido]. | Aceptada (10-12-2026); destino Épica 12 |
| Sobretítulos de la Galería | La Galería conserva sus sobretítulos y el marcado de sus capítulos (D-01-I05 resuelta en parte). | Desviación aprobada (It. 05b) |
| Segmentos del contador | Segmentos inactivos `bg-neutral-50/40` bajo 3:1 (mínimo 2,34:1 en la It. 08); son decorativos (`aria-hidden`) y el contador de texto da el estado. | Excepción documentada (`DESIGN.md` §2.10) |

## 6. Deuda técnica

### 6.1 Resuelta en la épica

DT-27 (Suscripción móvil 82 → 99), DT-32 (foco al cruzar a escritorio), DT-35 (CLS del Inicio, certificado en producción), DT-42
(`alt` de la Galería del Inicio), DT-43 (íconos del navegador), DT-49 (anillos de foco) y DT-50 (flechas de 48 px). Detalle:
`_planificacion/README.md` §12 y `bitacora-iteracion-07.md` §4.3.

### 6.2 Abierta

| DT | Tema | Severidad | Destino |
|:--|:--|:--|:--|
| DT-30 | Node.js 22 sin soporte hacia abril de 2027 | Baja | Mantenimiento |
| DT-37 | `@playwright/mcp` sobre una versión pre-publicada de `playwright` | Media | Por decidir |
| DT-46 | Marca de agua «CapCut» en `nmg4.mp4` | Baja | Por decidir con la clienta |
| DT-51 | `email-decode.min.js` de Cloudflare en el dominio propio | Baja | Por decidir |
| DT-52 | Tab no re-centra tarjetas parcialmente visibles del carrusel de Servicios | Baja | Por decidir |
| DT-53 | Recorte del hero de Suscripción a 320×640 | Media | Por decidir |
| DT-54 | `alt` de la modal de Servicios | Baja | Por decidir |
| DT-55 | Foto de Condolencias | Baja | Por decidir con la clienta |
| DT-56 | Adjetivos de calidad en `alt` (opcional) | Baja | Opcional |
| DT-57 | Foco en `body` al pasar de 1280 a 768 px | Baja | Por decidir |
| DT-58 | Enlaces del footer de 20 a 29 px en móvil | Baja | Por decidir |
| DT-59 | Tarjetas colapsadas de la Galería de 33 a 40 px | Baja | Por decidir |
| DT-60 | Efectos sin alternativa de movimiento reducido | Baja | Por decidir |
| DT-61 | Capturas de referencia de la It. 01 incompletas | Baja | Registro |
| DT-62 | Excepción D-09-I08 | Baja | Épica 12 |

## 7. Reservas

1. Safari, Firefox y dispositivos Apple sin probar en toda la épica.
2. `forced-colors: active` revisado solo en Inicio y Suscripción, de forma manual.
3. Primera visita con sistema oscuro (sin destello, ADR-003) no repetida en la épica; el script del tema no cambió.
4. Favicon poco legible en pestaña oscura (`DESIGN.md` §5, nota 8).
5. Capturas de regresión del Hero del Inicio desactualizadas: las fotos 2 a 4 tienen como referencia las capturas «después» de la It. 08.
6. PageSpeed de producción: 13 análisis independientes de 30 (§3).
7. Los informes de las Fases 2 y 3 de la It. 07 no quedaron en el repositorio; lo que solo consta en ellos va como [informado].

## 8. Lecciones del método

1. **La caché de PageSpeed reduce las corridas reales:** con 15 s de pausa, 17 de 30 corridas repitieron la `fetchTime` de otra; la
   «mediana de 3» debe informar cuántos análisis son independientes (It. 07 y 08).
2. **Medir el anillo con Tab real cambia la cifra:** en Suscripción la corona bajó de 4,23:1 (sin Tab, It. 05) a 3,57:1 con
   `:focus-visible` real (It. 07).
3. **Una foto nueva obliga a remedir todo el Hero:** la It. 08 rehízo las 808 mediciones y encontró una falla nueva en el header
   (D-09-I08) que no estaba en la medición de la It. 07.
4. **Los informes que quedan solo en el chat se pierden:** las Fases 2 y 3 de la It. 07 debieron reconstruirse desde los commits y
   los `*-resultados.md`. Conviene escribir la bitácora parcial al cerrar cada fase.

## 9. Siguiente paso

El desarrollador declara la épica «🔒 Cerrada» en `estado-actual.md` y en `definicion-epica.md` si está de acuerdo, y decide si
aplica `propuestas-cierre-epica-11.md`.
