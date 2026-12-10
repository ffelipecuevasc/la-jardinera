# Iteración 08: Nuevas Fotografías del Hero del Inicio (iteración excepcional)

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §0, §2, §3 y §5 (regla 9), `DESIGN.md` §2.10,
§11.7, §12.2, §13 (Hero del Inicio y `<picture>`), §14.7 y §14.9, las bitácoras de las Iteraciones 03, 05 y 06 (con sus
reservas), los informes de las Fases 2 y 3 de la Iteración 07 (la bitácora de la 07 se escribe en su Fase 4 y aún no
existe), `definicion-epica.md`, `scripts/optimizar-imagenes.mjs`, `scripts/medir-contraste-hero.mjs`,
`scripts/medir-contraste-it04.mjs` y el ADR-004 de `_planificacion/04-bitacora/decisiones-tecnicas.md` (carrusel del Hero).
Esta iteración es **excepcional**: la clienta pidió reemplazar las fotografías 2, 3 y 4 del carrusel del Hero del Inicio.
**La fotografía 1 se conserva sin tocarla.** No cambia el diseño, la estructura ni el comportamiento del carrusel: solo las
imágenes y lo que depende de ellas (variantes, dimensiones declaradas, textos alternativos y la medición de contraste).
No inventes métricas ni decisiones.

**Autorización explícita de esta iteración:**

* Reemplazar o crear los archivos `public/images/inicio/hero-02-*`, `hero-03-*` y `hero-04-*` (y solo esos).
* Editar `src/pages/index.astro` únicamente en los 3 bloques `<picture>` de las fotografías 2 a 4 (`src`, `srcset`, `sizes`,
  `width`, `height` y `alt`) y, solo si la medición lo exige (D-04-I08), en la línea del `div` de la tarjeta de vidrio
  (`.hero-glass`) la opacidad del tinte `bg-dark-background/60` → `/65`.
* Añadir un modo a `scripts/optimizar-imagenes.mjs` y corregir su mapa de variantes del Hero (líneas 81 a 84) para que
  ninguna corrida futura regenere variantes sin uso. En `scripts/medir-contraste-hero.mjs` solo se pueden adaptar nombres de archivos.
* Editar, solo en los puntos listados en la Tarea 5: `definicion-epica.md` e `iteracion-07.md` (numeración, orden y
  referencias), `decisiones-tecnicas.md` (nota fechada en el ADR-004) y `estado-actual.md` (agregar una línea).
* Crear la bitácora y las propuestas -/+.

Prohibido: tocar la fotografía 1 y sus variantes, `hero-carousel.js`, `input.css`, `scripts/psi.mjs`, los scrims (el Hero no
lleva ninguno), `.claude/**`, los archivos protegidos (`DESIGN.md`, `README.md`, `_planificacion/README.md`, `AGENTS.md`:
solo propuestas -/+), las bitácoras y propuestas de iteraciones cerradas (registro histórico) y cualquier otra sección.
Git es de solo lectura: el retiro de archivos sin uso lo hace el desarrollador con `git rm`.

### Relación con la Iteración 07

El orden definitivo es: Fase 3 de la It. 07 (ya ejecutada) → **Iteración 08, en esta misma rama** → fusión → Fase 4 de la It. 07
(producción y cierre de la épica). Así el PageSpeed de producción y los documentos de cierre certifican el sitio final.
La certificación del Hero de la Fase 2 de la It. 07 (808 mediciones y DT-49 del Inicio) se hizo con las fotografías anteriores:
la de esta iteración la reemplaza y la bitácora de cierre de la épica cita la de la 08 como vigente.

---

## 1. Objetivo de la Iteración

Reemplazar las fotografías 2, 3 y 4 del carrusel del Hero del Inicio por las 3 nuevas que entregó la clienta (WebP; la clienta informó 2048 × 1143 px, pero miden 4096 × 2286 px [medido el 09-12-2026],
manteniendo CLS 0, contraste AA del Hero, la dirección de arte móvil (`<picture>`), la carga diferida de las fotos
2 a 4 y las metas de rendimiento.

### 1.1 Decisiones aplicables

| ID | Decisión | Estado |
|:---|:---------|:-------|
| D-05 (Épica 10 · It. 02) | Foto 1 con `fetchpriority="high"`; fotos 2 a 4 con `loading="lazy"` y `hidden`: la 2 se habilita tras `load` y la 3 y la 4 cuando entra la anterior. | Vigente; no cambia |
| D-09 (Épica 09 · It. 02; `DESIGN.md` §13 «Excepción (D-09)») | Las versiones verticales cuyo original no alcanza se generan por recorte central nativo, sin agrandar. | Vigente; se aplica igual |
| D-01-I08 | Qué fotografía nueva ocupa la posición 2, la 3 y la 4. | Pendiente: lo indica el desarrollador al entregar los archivos |
| D-02-I08 | Versión vertical (móvil): las nuevas son horizontales. Recorte vertical de altura completa, 9:16 (≈ 1286 × 2286 px en la fuente), centrado (punto focal: el centro, indicado por el desarrollador), reducido a 1080 × 1920 px. Sin versiones verticales entregadas por la clienta. | Decidida (09-12-2026) |
| D-03-I08 | Resolución. Las fuentes miden 4096 × 2286 px: no se agrandan. Escritorio: 2752 × 1536 (igual que las fotos actuales). Vertical: 1080 × 1920 y variante de 540 px de ancho (sin variante de 828 px). Metas de peso 300 KB (escritorio) y 200 KB (vertical); si alguno las supera, el agente lo reporta y espera la decisión del desarrollador. | Decidida (09-12-2026) |
| D-04-I08 | Contraste: se aplica el protocolo de `DESIGN.md` §2.10. Si una foto no cumple con la tarjeta en `/60`, la única corrección permitida es subir el tinte a `/65` (§11.7, punto 1); si `/65` tampoco basta, el agente se detiene e informa: se cambia la fotografía, no se agregan scrims. El desarrollador decidió (09-12-2026) medir primero y decidir con datos: **no se autoriza `/70` ni `/75`**. Estimación del desarrollador (calculada, no oficial, con desenfoque): foto 2 ≈ 4,25:1 en `/60` y ≈ 4,70:1 en `/65` (justa); foto 3 ≈ 3,41:1 y ≈ 3,79:1 (probablemente falla); foto 4 ≈ 5,14:1 (pasa). | Decidida |
| D-05-I08 | Textos alternativos: describen solo lo visible (§14.9). Valdivia o su río solo con aprobación de la clienta; el máximo sigue siendo 3 en todo el sitio (hoy: `index.astro:61`, `index.astro:366` y `galeria.astro:576`). Si el alt nuevo de la foto 4 no nombra Valdivia, la lista pasa a 2. | Decidida |
| D-06-I08 | Los archivos reemplazados conservan su nombre; los que queden sin uso (`hero-03-mobile-828.webp`) los propone el agente y los retira el desarrollador con `git rm`. | Decidida |
| D-07-I08 | Los documentos de la épica que dan por cerrada la numeración en la 07 (`definicion-epica.md`, `iteracion-07.md`) se actualizan en esta iteración, antes de la Fase 4 de la 07. Las bitácoras y propuestas de iteraciones cerradas no se reescriben. | Decidida |
| D-08-I08 | En la foto 4 el gato queda detrás de la tarjeta de vidrio en escritorio (solo asoman las orejas). Decisión del desarrollador: no importa; lo que importa son las flores. No se reencuadra ni se cambia el punto focal por el gato. | Decidida (09-12-2026) |

### 1.2 Datos de entrada

El desarrollador deja las 3 fotografías originales (WebP, 4096 × 2286 px) en
`_planificacion/03-planificacion/epicas/epica-11-refinamiento-visual/recursos/hero-it08/`, con el nombre de su posición:
`foto-2-original.webp`, `foto-3-original.webp` y `foto-4-original.webp`. Son archivos de entrada: no se editan, se
copian. El desarrollador indica, además, el punto focal horizontal preferido para el recorte vertical de cada una
(izquierda, centro o derecha) si lo tiene (en esta iteración: el centro). Los nombres originales de los archivos no se conocen (eran cadenas alfanuméricas ilegibles); se registran su SHA-256 y sus bytes.

### 1.3 Estructura actual del Hero que se conserva (`DESIGN.md` §13)

8 archivos base en `public/images/inicio/`: `hero-0N-desktop.webp` (2752 × 1536, ≈ 16:9, ≤ 300 KB) y `hero-0N-mobile.webp`
(1536 × 2752, ≈ 9:16, ≤ 200 KB), con excepción de `hero-02-mobile` y `hero-04-mobile` (864 × 1536, recorte central nativo).
Variantes móviles `-mobile-540` (las cuatro) y `-mobile-828` (solo las fotos 1 y 3), con `srcset`/`sizes` únicamente en el
`<source>` vertical. La composición debe dejar el centro (el que cubre la tarjeta de vidrio) con luminosidad media o baja
y el interés visual en los bordes.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial y verificación de las originales [medido]

1. Rama, árbol limpio y build; **mide** el número de archivos de `_site/` (se esperan 202 tras el retiro de los 4 WebP de logos;
   no lo supongas) y el SHA-256 del script del tema (`65a74ed8…8a67`).
2. De cada original: formato WebP real (cabecera), ancho × alto reales (deben ser 4096 × 2286; el desarrollador midió 530, 398 y 541 KB para las fotos 2, 3 y 4), bytes, SHA-256
   (`Get-FileHash`) y relación de aspecto frente a las actuales (2752 × 1536 = 1,7917). Si una no mide lo esperado,
   detente y avisa. Confirma que no trae metadatos (EXIF) que conservar.
3. Inventario del código actual: los 4 `<picture>` de `src/pages/index.astro` (líneas, `src`, `srcset`, `sizes`,
   `width`, `height`, `alt`, `loading`, `hidden`, `fetchpriority`) y los archivos de `public/images/inicio/` con sus
   dimensiones y bytes.
4. Capturas «antes» del Hero, con cada una de las 4 fotografías visibles, a 360 × 740 y a 1280 × 800 (en la Tarea 0, antes
   de la primera edición).
5. **Prevuelo de contraste** [calculado, no sustituye la medición de la Tarea 3]: luminosidad (percentil 95) de la zona
   central de cada original (la que cubrirá la tarjeta) y de la franja superior (bajo el header), para anticipar fallas.
   Repórtalo antes de procesar.

### Tarea 1: Modo nuevo en `scripts/optimizar-imagenes.mjs` [código]

Modo `hero-inicio-it08` (o equivalente), determinista y sin ampliar, calidad 80. Por cada posición N = 2, 3 y 4:

* `hero-0N-desktop.webp` = el original reducido a 2752 × 1536 (calidad 80; meta ≤ 300 KB).
* `hero-0N-mobile.webp` = recorte vertical 9:16 de altura completa (≈ 1286 × 2286 en la fuente), centrado (§1.2), reducido a
  1080 × 1920 (D-02-I08; meta ≤ 200 KB).
* `hero-0N-mobile-540.webp` = la anterior reducida a 540 px de ancho (≈ 540 × 960).
* No se generan variantes de 828 px (decisión D-03-I08; el `srcset` del `<source>` vertical queda en `540w` y `1080w`). Sin filtros, sin oscurecer, sin retocar.
* Corrige el mapa de variantes del modo del Hero (líneas 81 a 84: `hero-03-mobile` con `[540, 828]`) para que las fotos 2 a 4 solo
  generen `[540]` o queden excluidas de ese modo.
* Reporta bytes y dimensiones de cada archivo. Metas de peso: desktop ≤ 300 KB y móvil ≤ 200 KB; si alguno las supera,
  repórtalo y espera la decisión del desarrollador.

### Tarea 2: `src/pages/index.astro` [código]

Actualiza solo los 3 `<picture>` de las fotos 2 a 4 (`DESIGN.md` §13): `width` y `height` reales de cada archivo (2752 × 1536
en el `<img>` de escritorio), `srcset` y `sizes` del `<source>` vertical con las variantes nuevas (la foto 3 deja de citar
`-mobile-828`) y los `alt` nuevos (D-05-I08). Conservan `loading="lazy"`, `hidden` y el resto de los atributos; la foto 1 no
cambia. Propón el literal de cada `alt` (describe solo lo visible; sin adjetivos de calidad; especies solo si se reconocen
sin duda; ≤ 120 caracteres) y espera la aprobación del desarrollador. El `alt` anterior de la foto 4 («…su taller de
Valdivia…», `index.astro:61`, texto aprobado en la It. 06) deja de ser veraz si la foto nueva no lo muestra: propón uno nuevo y,
si menciona Valdivia, indícalo para que lo apruebe la clienta. Cuenta cuántos `alt` del sitio nombran Valdivia o su río (máx. 3).

### Tarea 3: Verificación [medido] [render]

1. **Compilación e HTML:** build sin errores; los archivos citados existen en `_site/`; **0 referencias** a archivos
   antiguos o inexistentes; `width`/`height` declarados = dimensiones reales del archivo; lista de archivos de
   `public/images/inicio/` sin uso. Invariantes de `AGENTS.md` §5 (0 `style=`, `onclick` y `<style>`, 1 `<script>` sin `src`,
   IDs únicos) y SHA del script del tema.
2. **Carrusel:** las 4 fotos rotan; la foto 2 se habilita tras `load` y la 3 y la 4 al entrar la anterior; no se piden las
   fotos 2 a 4 antes del evento `load`; la foto 1 sigue con `fetchpriority="high"` y es el LCP; en vertical se pide solo la
   variante vertical y en horizontal solo la de escritorio (pestaña de red) [medido]; fotos inactivas siguen ocultas.
3. **CLS 0** al cargar y al rotar, midiendo navegando a la página (no en iframes) [medido].
4. **Contraste (protocolo de `DESIGN.md` §2.10, `scripts/medir-contraste-hero.mjs`):** línea por línea, percentil 95, 7
   viewports × 4 fotos × ambos temas, con la tarjeta en `/60` (o `/65` si D-04-I08): titular, párrafo, botones, ubicación,
   «Descubrir más», contador, control del carrusel y el **anillo de foco del botón de pausa** (DT-49: ≥ 3:1 contra el botón
   y contra su entorno, con Tab real). Además, el **header sobre las fotos** (texto de marca, enlace activo y enlaces
   neutros, ≥ 4,5:1) en los 7 viewports y ambos temas, medido con `scripts/medir-contraste-it04.mjs` (el script del Hero no
   tiene esos elementos; no se le agregan). Mediciones [medido], no [calculado].
5. **Composición móvil [render]:** capturas de cada foto a 320 × 640, 360 × 740, 412 × 915 y 740 × 360 (horizontal), junto a las
   «antes». Es aprobación visual del desarrollador (recorte y nitidez, D-02-I08 y D-03-I08).
6. **Movimiento reducido:** foto 1 fija, control oculto y sin descargar las fotos 2 a 4 [render].
7. Consola sin errores.

### Tarea 4: Rendimiento [medido]

Con la URL de la vista previa que entrega el desarrollador: `node scripts/psi.mjs <url> <movil|escritorio> <prefijo> 3 15`,
Inicio móvil y escritorio, 3 corridas, JSON en `bitacora-epica-11/pagespeed/it08-vista-previa-inicio-<movil|escritorio>-cN.json`.
Referencia: la Fase 3 de la It. 07 (`it07-vista-previa-inicio-*`: 96 móvil y 100 escritorio, CLS 0). Metas: Performance móvil ≥ 85,
escritorio ≥ 95, CLS ≤ 0,1, Accesibilidad 100 (BP 96 y SEO 69 en vista previa son DT-28). Detente solo si una métrica cae
bajo su piso o la mediana baja 3 puntos o más. Registra el LCP, el elemento LCP y los bytes totales de imágenes de cada
corrida; si las 3 corridas salen idénticas al dígito, anótalo como posible caché de PageSpeed.

### Tarea 5: Registro y documentos de la épica

1. Bitácora `bitacora-epica-11/bitacora-iteracion-08.md`: tabla de archivos antes/después con bytes y dimensiones; tabla de `alt`
   actual / propuesto / aprobado (los alt nuevos entran en la tabla consolidada de textos del cierre, `definicion-epica.md` §2.5);
   resultados de contraste y de PageSpeed; reservas; y que el `alt` de la foto 4 de la bitácora de la It. 06 queda reemplazado.
2. `estado-actual.md`: agrega una línea para la It. 08 (BOM, CRLF, sin salto final; sin reescribir las anteriores). La línea de
   la It. 07 la agrega la Fase 4.
3. `definicion-epica.md` (editable, solo estos puntos): Estado (líneas 3 a 5), §2.1 (fila «Hero del Inicio · Nuevas fotografías 2 a 4 · 08
   (excepcional)»), §5 (fila 08 y el párrafo de orden: Fase 3 de la 07 → 08 → fusión → Fase 4 de la 07), §6 (decisión de abrir la 08, con
   la fecha, fuente: desarrollador y clienta) y §9 (enmienda con fecha).
4. `iteracion-07.md` (editable, solo estos puntos): directiva (bitácoras: agregar la 08 para la Fase 4), Tarea 2.1 (la certificación
   final del Hero es la de la 08), Tarea 4 (en la foto 1 la comparación con la It. 01 vale; las fotos 2 a 4 cambian por la 08) y Tarea 5
   (la bitácora de cierre y §15 incluyen la 08).
5. `decisiones-tecnicas.md`: nota fechada en el ADR-004 (fotos 2 a 4 reemplazadas; dimensiones nuevas; retiro de `-mobile-828` de la foto 3).
6. Propuestas -/+ en `propuestas-it08.md` para `DESIGN.md` (§2.10 con las cifras nuevas del Hero y el enlace activo del header,
   §11.7 puntos 1 y 11, §13, §14.9 y §15) y para `_planificacion/README.md` (§12: fila DT-49 y la referencia de DT-56
   a `index.astro:61`; DT-35, la frase sobre el peso de las fotos 2 a 4; y §13). `README.md` §15 va en la Fase 4.
7. «Entrega a la Fase 4 de la Iteración 07» (qué debe citar el cierre) y la lista de archivos tras `git status`. Mensaje de commit:
   `Épica 11 - Iteración 08: nuevas fotografías 2 a 4 del hero del Inicio.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Fotografía 1 y sus variantes sin cambios (mismo contenido que en `HEAD`, verificado con `git diff` de solo lectura).
* `hero-carousel.js`, `input.css`, el titular (`fx-starlight`) y la estructura de la tarjeta de vidrio sin cambios.
* Sin scrims, sin dependencias nuevas y sin JS ni CSS en línea.
* DT-35 y el CLS del titular del Inicio no empeoran.
* Las bitácoras y propuestas de iteraciones cerradas no se modifican.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Fotografías fieles**
    * **Dado** los 3 originales entregados,
    * **Entonces** cada versión de escritorio y vertical es la reducción determinista del original (cuyo SHA-256 queda registrado), sin agrandar, y la foto 1 no cambió.
* **Escenario 2: Dirección de arte y carga**
    * **Dado** pantallas verticales y horizontales,
    * **Entonces** se pide la variante que corresponde, las fotos 2 a 4 no se descargan antes de `load` y no queda ninguna
      referencia a archivos antiguos.
* **Escenario 3: Contraste**
    * **Dado** el protocolo de `DESIGN.md` §2.10 con las nuevas fotografías,
    * **Entonces** 0 fallas AA en el Hero (texto, botones, control, anillo de foco ≥ 3:1) y en el header sobre las fotos.
* **Escenario 4: Rendimiento**
    * **Entonces** se cumplen los pisos (móvil ≥ 85, escritorio ≥ 95, CLS ≤ 0,1, Accesibilidad 100) y el Inicio no baja 3
      puntos o más de la referencia de la Fase 3 de la It. 07 (96 móvil y 100 escritorio).
* **Escenario 5: Textos alternativos**
    * **Entonces** cada foto nueva tiene un `alt` que describe lo visible y como máximo 3 `alt` del sitio nombran Valdivia o
      su río.
* **Escenario 6: Registro y documentos de la épica**
    * **Entonces** la bitácora, las propuestas -/+, la entrega a la Fase 4 de la It. 07 y la actualización de `definicion-epica.md`,
      `iteracion-07.md`, `decisiones-tecnicas.md` y `estado-actual.md` están completas, sin tocar registros históricos.