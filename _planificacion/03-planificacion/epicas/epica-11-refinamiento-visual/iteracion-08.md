# Iteración 08: Nuevas Fotografías del Hero del Inicio (iteración excepcional)

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §0, §3 y §5 (regla 9), `DESIGN.md` §2.10,
§11.7, §12.2, §13 (Hero del Inicio y `<picture>`), §14.7 y §14.9, las bitácoras de las Iteraciones 03, 05, 06 y 07 (con sus
reservas), `scripts/optimizar-imagenes.mjs` y `scripts/medir-contraste-hero.mjs`, y el ADR-004 de
`_planificacion/04-bitacora/decisiones-tecnicas.md` (carrusel del Hero). Esta iteración es **excepcional**: la clienta
pidió reemplazar las fotografías 2, 3 y 4 del carrusel del Hero del Inicio. **La fotografía 1 se conserva sin tocarla.**
No cambia el diseño, la estructura ni el comportamiento del carrusel: solo las imágenes y lo que depende de ellas
(variantes, dimensiones declaradas, textos alternativos y la medición de contraste). No inventes métricas ni decisiones.

**Autorización explícita de esta iteración:** reemplazar o crear los archivos `public/images/inicio/hero-02-*`,
`hero-03-*` y `hero-04-*` (y solo esos); editar `src/pages/index.astro` únicamente en los 3 bloques `<picture>` de las
fotografías 2 a 4 (`src`, `srcset`, `sizes`, `width`, `height` y `alt`) y, solo si la medición lo exige (D-04-I08), la
opacidad del tinte de `.hero-glass` (`bg-dark-background/60` → `/65`); añadir un modo a `scripts/optimizar-imagenes.mjs` y,
si hace falta, adaptar nombres en `scripts/medir-contraste-hero.mjs`; crear la bitácora y las propuestas -/+. Prohibido:
tocar la fotografía 1 y sus variantes, `hero-carousel.js`, `input.css`, los scrims (el Hero no lleva ninguno) y
cualquier otra sección. Git es de solo lectura: el retiro de archivos sin uso lo hace el desarrollador con `git rm`.

### Relación con la Iteración 07

Esta iteración se ejecuta **antes de la Fase 3 de la Iteración 07** (PageSpeed y regresión global), para que el cierre de
la épica certifique el sitio final. La certificación del Hero de la Fase 2 de la It. 07 (808 mediciones y DT-49 del Inicio)
se hizo con las fotografías anteriores: la de esta iteración la reemplaza, y la bitácora de cierre de la épica la cita.

---

## 1. Objetivo de la Iteración

Reemplazar las fotografías 2, 3 y 4 del carrusel del Hero del Inicio por las 3 nuevas que entregó la clienta (2048 × 1143 px,
WebP), manteniendo CLS 0, contraste AA del Hero, la dirección de arte móvil (`<picture>`), la carga diferida de las fotos
2 a 4 y las metas de rendimiento.

### 1.1 Decisiones aplicables

| ID | Decisión | Estado |
|:---|:---------|:-------|
| D-05 (Épica 10 · It. 02) | Foto 1 con `fetchpriority="high"`; fotos 2 a 4 con `loading="lazy"` y `hidden`: la 2 se habilita tras `load` y la 3 y la 4 cuando entra la anterior. | Vigente; no cambia |
| D-09 (Épica 11 · It. 03) | Las versiones verticales cuyo original no alcanza se generan por recorte central nativo, sin agrandar. | Vigente; se aplica igual |
| D-01-I08 | Qué fotografía nueva ocupa la posición 2, la 3 y la 4. | Pendiente: lo indica el desarrollador al entregar los archivos |
| D-02-I08 | Versión vertical (móvil): las nuevas son horizontales. Opción A (por defecto): recorte vertical de altura completa, 9:16 (≈ 643 × 1143 px, sin agrandar), centrado, con punto focal ajustable por foto. Opción B: el desarrollador entrega versiones verticales (≥ 1080 × 1920 px) y se usan en lugar del recorte. | Por defecto A; el desarrollador decide tras ver las capturas |
| D-03-I08 | Resolución: las fuentes miden 2048 px de ancho (las anteriores, 2752). No se agrandan; en pantallas de más de 2048 px físicos la foto se ve algo menos nítida. | Aceptado salvo objeción del desarrollador |
| D-04-I08 | Contraste: se aplica el protocolo de `DESIGN.md` §2.10. Si una foto no cumple con la tarjeta en `/60`, la única corrección permitida es subir el tinte a `/65` (§11.7, punto 1); si `/65` tampoco basta, el agente se detiene e informa: se cambia la fotografía, no se agregan scrims. | Decidida |
| D-05-I08 | Textos alternativos: describen solo lo visible (§14.9). Valdivia o su río solo con aprobación de la clienta; el máximo sigue siendo 3 en todo el sitio. | Decidida |
| D-06-I08 | Los archivos reemplazados conservan su nombre; los que queden sin uso (p. ej. `hero-03-mobile-828.webp`) los propone el agente y los retira el desarrollador con `git rm`. | Decidida |

### 1.2 Datos de entrada

El desarrollador deja las 3 fotografías originales (WebP, 2048 × 1143 px) en
`_planificacion/03-planificacion/epicas/epica-11-refinamiento-visual/recursos/hero-it08/`, con el nombre de su posición:
`foto-2-original.webp`, `foto-3-original.webp` y `foto-4-original.webp`. Son archivos de entrada: no se editan, se
copian. El desarrollador indica, además, el punto focal horizontal preferido para el recorte vertical de cada una
(izquierda, centro o derecha) si lo tiene.

### 1.3 Estructura actual del Hero que se conserva (`DESIGN.md` §13)

8 archivos base en `public/images/inicio/`: `hero-0N-desktop.webp` (2752 × 1536, ≈ 16:9, ≤ 300 KB) y `hero-0N-mobile.webp`
(1536 × 2752, ≈ 9:16, ≤ 200 KB), con excepción de `hero-02-mobile` y `hero-04-mobile` (864 × 1536, recorte central nativo).
Variantes móviles `-mobile-540` (las cuatro) y `-mobile-828` (solo las fotos 1 y 3), con `srcset`/`sizes` únicamente en el
`<source>` vertical. La composición debe dejar el centro (el que cubre la tarjeta de vidrio) con luminosidad media o baja
y el interés visual en los bordes.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial y verificación de las originales [medido]

1. Rama, árbol limpio y build; número de archivos en `_site/` y SHA-256 del script del tema (`65a74ed8…8a67`).
2. De cada original: formato WebP real (cabecera), ancho × alto reales (deben ser 2048 × 1143), bytes, SHA-256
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

* `hero-0N-desktop.webp` = el original (si ya pesa ≤ 300 KB se copia sin recodificar; si pesa más, se recodifica a
  calidad 80 manteniendo 2048 × 1143).
* `hero-0N-mobile.webp` = recorte vertical 9:16 de altura completa (≈ 643 × 1143) con el punto focal de la §1.2 (centro por
  defecto), sin agrandar (D-02-I08, opción A); o la versión vertical entregada (opción B).
* `hero-0N-mobile-540.webp` = la anterior reducida a 540 px de ancho (≈ 540 × 960).
* No se generan variantes de 828 px (no se puede sin agrandar). Sin filtros, sin oscurecer, sin retocar.
* Reporta bytes y dimensiones de cada archivo. Metas de peso: desktop ≤ 300 KB y móvil ≤ 200 KB; si alguno las supera,
  repórtalo y espera la decisión del desarrollador.

### Tarea 2: `src/pages/index.astro` [código]

Actualiza solo los 3 `<picture>` de las fotos 2 a 4 (`DESIGN.md` §13): `width` y `height` reales de cada archivo (2048 × 1143
en el `<img>` de escritorio), `srcset` y `sizes` del `<source>` vertical con las variantes nuevas (la foto 3 deja de citar
`-mobile-828`) y los `alt` nuevos (D-05-I08). Conservan `loading="lazy"`, `hidden` y el resto de los atributos; la foto 1 no
cambia. Propón el literal de cada `alt` (describe solo lo visible; sin adjetivos de calidad; especies solo si se reconocen
sin duda; ≤ 120 caracteres) y espera la aprobación del desarrollador. El `alt` anterior de la foto 4 nombraba «taller de
Valdivia» por la §1.3 de la It. 06: si la foto nueva no lo muestra, ese texto deja de ser veraz; propón uno nuevo y, si
menciona Valdivia, indícalo para que lo apruebe la clienta. Cuenta cuántos `alt` del sitio nombran Valdivia o su río (máx. 3).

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
   neutros, ≥ 4,5:1) en los 7 viewports y ambos temas. Mediciones [medido], no [calculado].
5. **Composición móvil [render]:** capturas de cada foto a 320 × 640, 360 × 740, 412 × 915 y 740 × 360 (horizontal), junto a las
   «antes». Es aprobación visual del desarrollador (recorte y punto focal).
6. **Movimiento reducido:** foto 1 fija, control oculto y sin descargar las fotos 2 a 4 [render].
7. Consola sin errores.

### Tarea 4: Rendimiento [medido]

Con la URL de la vista previa que entrega el desarrollador: `node scripts/psi.mjs <url> <movil|escritorio> <prefijo> 3 15`,
Inicio móvil y escritorio, 3 corridas, JSON en `bitacora-epica-11/pagespeed/it08-vista-previa-inicio-<movil|escritorio>-cN.json`.
Referencia: la última medición del Inicio (It. 06 final: 97 móvil y 100 escritorio, CLS 0). Metas: Performance móvil ≥ 85,
escritorio ≥ 95, CLS ≤ 0,1, Accesibilidad 100 (BP 96 y SEO 69 en vista previa son DT-28). Detente solo si una métrica cae
bajo su piso o la mediana baja 3 puntos o más. Registra el LCP, el elemento LCP y los bytes totales de imágenes de cada
corrida.

### Tarea 5: Registro

Bitácora `bitacora-epica-11/bitacora-iteracion-08.md` (tabla de archivos antes/después con bytes y dimensiones; tabla de `alt`
actual / propuesto / aprobado; resultados de contraste y de PageSpeed; reservas), línea en `estado-actual.md` (BOM, CRLF,
sin salto final) y propuestas -/+ para `DESIGN.md` (§2.10 con las cifras nuevas del Hero, §11.7 solo si cambió el tinte, §13 con
los archivos del Hero, sus dimensiones y la excepción de las fotos 2 a 4, y §15) y para `_planificacion/README.md` (§13).
«Entrega» a la Iteración 07 (qué debe citar el cierre) y la lista de archivos tras `git status`. Mensaje de commit:
`Épica 11 - Iteración 08: nuevas fotografías 2 a 4 del hero del Inicio.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Fotografía 1 y sus variantes sin cambios (mismo contenido que en `HEAD`, verificado con `git diff` de solo lectura).
* `hero-carousel.js`, `input.css`, el titular (`fx-starlight`) y la estructura de la tarjeta de vidrio sin cambios.
* Sin scrims, sin dependencias nuevas y sin JS ni CSS en línea.
* DT-35 y el CLS del titular del Inicio no empeoran.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Fotografías fieles**
    * **Dado** los 3 originales entregados,
    * **Entonces** cada versión de escritorio es el original (mismo SHA-256) o su recodificación documentada, y la foto 1 no cambió.
* **Escenario 2: Dirección de arte y carga**
    * **Dado** pantallas verticales y horizontales,
    * **Entonces** se pide la variante que corresponde, las fotos 2 a 4 no se descargan antes de `load` y no queda ninguna
      referencia a archivos antiguos.
* **Escenario 3: Contraste**
    * **Dado** el protocolo de `DESIGN.md` §2.10 con las nuevas fotografías,
    * **Entonces** 0 fallas AA en el Hero (texto, botones, control, anillo de foco ≥ 3:1) y en el header sobre las fotos.
* **Escenario 4: Rendimiento**
    * **Entonces** se cumplen los pisos (móvil ≥ 85, escritorio ≥ 95, CLS ≤ 0,1, Accesibilidad 100) y el Inicio no baja 3
      puntos o más de su referencia.
* **Escenario 5: Textos alternativos**
    * **Entonces** cada foto nueva tiene un `alt` que describe lo visible y como máximo 3 `alt` del sitio nombran Valdivia o
      su río.
* **Escenario 6: Registro**
    * **Entonces** la bitácora, las propuestas -/+ y la entrega a la Iteración 07 están completas.
