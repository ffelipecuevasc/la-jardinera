# Iteración 02: Lenguaje Botánico Propio

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §5, `DESIGN.md` §2.8, §11.1 y §13, la
definición de esta épica (en especial §2.3, §2.4 y D-09), la bitácora de la Iteración 01, la bitácora de la Épica 10 ·
It. 02 (logotipos WebP y favicon, DT-22 y DT-43) y la vista previa aprobada (ramita sobre los H2, ilustración del
banner, íconos e isotipo del header). Observa el logotipo original (`public/logos/la-jardinera-original.png`): su trazo
de tinta redondeado y las manchas de acuarela rosa y salvia son la fuente de este lenguaje. No inventes decisiones.

**Autorización explícita de esta iteración:** crear `src/components/marca/` y `src/components/secciones/EncabezadoSeccion.astro`;
editar los íconos en línea de `src/pages/*.astro`, `src/components/**/*.astro` y las plantillas de `src/js/modules/*.js`
que generan íconos (`carousel.js`, `gallery.js`, `modal.js`, `subscription.js`); crear en `public/logos/` el isotipo
recortado y editar su `<img>` en `SiteHeader.astro`; con D-01-I02 aprobada, reemplazar `public/favicon.ico`,
`public/logos/icono-192.png` y `public/logos/apple-touch-icon.png` conservando nombres y rutas (sin tocar
`BaseLayout.astro`). El cambio de los encabezados de sección por el componente nuevo se hace en las Iteraciones 04 y
05, no aquí. Las imágenes se generan con `node scripts/optimizar-imagenes.mjs` (`sharp` 0.35.5, ADR-005); si el script
no tiene un modo de recorte, se propone el cambio y se espera la aprobación del desarrollador. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Crear las piezas gráficas que le dan al sitio una firma propia y que usarán las iteraciones siguientes:

1. **Ramita** (`Ramita.astro`): marca de sección en SVG que reemplaza al rombo `✦`, hoy un carácter de texto (11
   líneas en 7 archivos al 03-12-2026).
2. **Ilustración de tallos** (`IlustracionTallos.astro`): adorno de línea para los bloques de marca (banner del Inicio y
   `FranjaBeneficios`).
3. **Familia de íconos única** de trazo (estilo Lucide, licencia ISC, ya admitida en `DESIGN.md` §13), en lugar de la
   mezcla actual de íconos rellenos de Material.
4. **Isotipo** para el header: solo el ramo de flores recortado del logotipo, porque a 44 px el texto del logotipo
   completo es ilegible.
5. **Íconos del navegador con el isotipo (DT-43, D-09):** `favicon.ico`, `icono-192.png` y `apple-touch-icon.png`
   rehechos desde el isotipo, con su peso medido antes y después.

### 1.1 Decisiones aplicables

| ID | Decisión | Estado |
|:---|:---------|:-------|
| D-05 | Ornamentos, íconos de trazo e isotipo aprobados por el desarrollador en la vista previa. | Decidido (22-11-2026) |
| D-09 | DT-43: los íconos del navegador se rehacen con el isotipo, con los mismos nombres y rutas. Depende de D-01-I02. | Decidido (03-12-2026) |
| D-01-I02 | Confirmación de la clienta del isotipo recortado (no es un rediseño: es un recorte del mismo archivo), para el header y para los íconos del navegador. | Pendiente; sin ella el header conserva el logotipo completo y los íconos del navegador no cambian |
| D-02-I02 | Qué pasa con DT-43 si la clienta rechaza el isotipo. | Pendiente de definir; solo se pregunta si D-01-I02 sale rechazada |

> Con D-01-I02 resuelta, avisar que la decisión D-09 de la Épica 12 (header de temporada con isotipo o con logotipo
> completo) queda determinada por ella.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

1. `git status`, `pnpm run build:cf` con código 0 y SHA-256 del script del tema [medido].
2. Bytes, dimensiones y SHA-256 de `public/favicon.ico`, `public/logos/icono-192.png` (38.723 B al 03-12-2026) y
   `public/logos/apple-touch-icon.png` [medido].
3. Capturas del header en 320 y 1280 px en ambos temas, y de la pestaña con su ícono en la vista previa local
   (`http://localhost:4331`) [render].
4. «Después» de la It. 01 (DT-35 y peso de Noto Serif Display): PageSpeed con el método de D-07 en la vista previa de
   la rama (URL que entrega el desarrollador), al menos en el Inicio móvil, con el CLS y el elemento que se desplaza en
   cada corrida. JSON en `bitacora-epica-11/pagespeed/it02-vista-previa-<pagina>-<movil|escritorio>-cN.json`. Número
   de corridas y páginas: pendiente de definir por el desarrollador antes de empezar (DT-35 apareció en 1 de cada 3 a
   6 corridas) [medido].

### Tarea 1: Componentes de ornamento [código]

1. `src/components/marca/Ramita.astro`: SVG en línea, `viewBox="0 0 96 28"`, tallo y dos trazos laterales con
   `stroke="currentColor"` (1,25, extremos redondeados), 3 hojas con relleno `primary-container` al 45 % y una flor de 5
   pétalos con relleno `secondary-container` al 60 %. Siempre `aria-hidden="true"`. Propiedad `class` para tamaño y
   color (por defecto `w-[116px] h-auto text-primary`). La geometría de referencia está en la vista previa.
2. `src/components/marca/IlustracionTallos.astro`: SVG de 5 tallos con hojas y 3 flores, trazo `currentColor` de 1,6 y
   rellenos translúcidos; `aria-hidden="true"`; pensado para ir en posición absoluta detrás del contenido, con color
   `neutral-50` al 20–26 %.
3. Los rellenos se expresan con tokens del proyecto (clases `fill-*` de Tailwind o `theme()` en una clase de
   `input.css`), nunca con hexadecimales en el marcado.
4. Validación de la geometría: ningún pétalo ni hoja se corta en el `viewBox` [render a 4×].

### Tarea 2: Encabezado de sección [código]

`src/components/secciones/EncabezadoSeccion.astro` con propiedades `alineacion` (`centro` | `izquierda`), `nivel` (`h1`
| `h2`) e `id` opcional, y ranuras para el título y el párrafo de entrada. Estructura: `Ramita` + título + párrafo, sin
sobretítulo. Clases literales (regla 5 de `AGENTS.md`). Esta iteración solo crea el componente. Los niveles de
encabezado que fijó la Épica 10 (DT-25) no cambian al adoptarlo en las Iteraciones 04 y 05.

### Tarea 3: Familia de íconos [código]

1. Inventario de todos los íconos en línea y generados por JS, con su fuente actual [código].
2. Reemplazo por su equivalente de trazo (24 × 24, `stroke-width` 1,6, `stroke-linecap` y `stroke-linejoin` redondos,
   `fill="none"`, `stroke="currentColor"`), con su comentario de licencia. Conservan `aria-hidden`, tamaño y posición.
3. Excepción: los logotipos de marcas (Instagram, WhatsApp, Facebook, Google) conservan su forma de marca.
4. Retirar las clases `text-[Npx]` heredadas de los SVG que se reemplazan (deuda `DESIGN.md` §5.4).
5. Los `aria-label` y los `role="img"` que agregó la Épica 10 (DT-24, DT-48) se conservan tal cual.

### Tarea 4: Isotipo [medido] [render]

Solo si D-01-I02 está aprobada.

1. Recortar el ramo de flores (sin el texto ni la línea inferior) de los PNG originales
   `public/logos/la-jardinera-original.png` y `public/logos/la-jardinera-blanco.png` (3446 × 3504 px): los WebP de 88 y
   132 px que dejó la Épica 10 son más chicos que el isotipo pedido. Salida en WebP con transparencia:
   `public/logos/la-jardinera-isotipo.webp` y `public/logos/la-jardinera-isotipo-blanco.webp`, de 160 px de ancho y
   ≤ 15 KiB cada uno. Registrar en la bitácora la caja de recorte exacta (x, y, ancho, alto sobre el PNG original):
   la Épica 12 (It. 03, Tarea 2) repite el mismo recorte.
2. En `SiteHeader.astro`: el `<img>` de cada tema apunta al isotipo, con `width` y `height` reales (proporción ≈
   160×113) y alto de 38 px; el `alt` sigue siendo «Logotipo La Jardinera» y conserva el patrón `block dark:hidden` /
   `hidden dark:block` (`DESIGN.md` §2.8). El texto «La Jardinera» del header no cambia. El `srcset` de 88/132 px de la
   Épica 10 se reemplaza; si el desarrollador prefiere conservar el patrón de 2× y 3×, se registra como desviación.
3. Los WebP del logotipo completo (`la-jardinera-*-88/132.webp`) y los PNG originales no se borran: se informa si
   quedan sin uso para que el desarrollador decida.

### Tarea 5: Íconos del navegador con el isotipo (DT-43, D-09) [medido] [render]

Solo si D-01-I02 está aprobada. Si sale rechazada, se detiene esta tarea y se pregunta D-02-I02.

1. Desde el mismo recorte de la Tarea 4 (variante original, sobre fondo transparente o el fondo `#F8F7F3` que la Épica
   10 fijó para `apple-touch-icon.png`), generar con los mismos nombres y rutas: `public/favicon.ico` (32 px),
   `public/logos/icono-192.png` (192 px) y `public/logos/apple-touch-icon.png` (180 px). El modo `logos` de
   `scripts/optimizar-imagenes.mjs` ya arma `favicon.ico` envolviendo un PNG de 32 px (Épica 10 · It. 02): se reutiliza
   o se adapta a la fuente nueva.
2. Bytes antes y después de los 3 archivos; el ahorro de `icono-192.png` (38.723 B antes) queda registrado como cifra
   [medido], que es lo que DT-43 pedía.
3. Legibilidad a 16 y 32 px en pestaña clara y oscura del navegador [render]. Si a 16 px el ramo se empasta, se propone
   un recorte más cerrado solo para `favicon.ico` y se espera la aprobación del desarrollador.
4. `BaseLayout.astro` no cambia: mismas etiquetas `<link>` y mismos `sizes`.

### Tarea 6: Verificación

1. Build sin errores; 0 `✦` en los componentes nuevos [medido].
2. Render real de ornamentos e isotipo en ambos temas y en 320 y 1280 px [render].
3. Íconos reemplazados: misma posición y tamaño (diferencias de geometría ≤ 1 px) [render].
4. Íconos del navegador: los 3 archivos responden 200 en la vista previa local y el ícono de la pestaña es el isotipo
   [render].
5. Invariantes de `AGENTS.md` §5 y del header (regla 7).

### Tarea 7: Registro

Bitácora (con la caja de recorte del isotipo y los bytes de DT-43), línea en `estado-actual.md`, propuestas -/+ para
`DESIGN.md` (§11.1 «Encabezado de sección» reescrito con `EncabezadoSeccion` y `Ramita`; §13 con la familia de íconos de
trazo y los componentes de marca; §2.8 con el isotipo y los íconos del navegador) y para `_planificacion/README.md`
§12 (fila de DT-43), y mensaje de commit:
`Épica 11 - Iteración 02: ornamentos botánicos, íconos de trazo, isotipo del header e íconos del navegador.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Header de 80 px, capa tenue hermana y ningún `fixed` dentro del header (regla 7).
* Logotipo dual por tema sin `<picture>` ni `prefers-color-scheme` (`DESIGN.md` §2.8).
* Íconos decorativos con `aria-hidden="true"`; botones de solo ícono con `aria-label` intacto.
* `BaseLayout.astro` sin cambios; script del tema con el mismo SHA-256 (ADR-003).
* Sin JS ni CSS en línea; sin dependencias nuevas.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Ornamentos**
    * **Dado** `Ramita` e `IlustracionTallos` renderizados en claro y oscuro,
    * **Entonces** se ven completos y son invisibles para los lectores de pantalla.
* **Escenario 2: Íconos coherentes**
    * **Dado** cualquier página,
    * **Entonces** todos los íconos no de marca son de trazo, con el mismo grosor.
* **Escenario 3: Isotipo**
    * **Dado** el header en 320 y 1280 px y en ambos temas, con D-01-I02 aprobada,
    * **Entonces** se ve el ramo de flores nítido a 38 px de alto y el archivo pesa ≤ 15 KiB.
* **Escenario 4: Íconos del navegador (DT-43)**
    * **Dado** D-01-I02 aprobada,
    * **Entonces** `favicon.ico`, `icono-192.png` y `apple-touch-icon.png` muestran el isotipo, conservan nombre y ruta, y
      la bitácora registra sus bytes antes y después.
* **Escenario 5: Sin regresiones**
    * **Entonces** las 6 páginas conservan su estructura y sus interacciones (menú, modales, carruseles, tema).