# Iteración 02: Lenguaje Botánico Propio

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §5, `DESIGN.md` §2.8, §11.1 y §13, la
definición de esta épica, la bitácora de la Iteración 01 y la vista previa aprobada (ramita sobre los H2, ilustración del
banner, íconos e isotipo del header). Observa el logotipo original (`public/logos/`): su trazo de tinta redondeado y las
manchas de acuarela rosa y salvia son la fuente de este lenguaje. No inventes decisiones.

**Autorización explícita de esta iteración:** crear `src/components/marca/` y `src/components/secciones/EncabezadoSeccion.astro`;
editar los íconos en línea de `src/pages/*.astro`, `src/components/**/*.astro` y las plantillas de `src/js/modules/*.js`
que generan íconos (`carousel.js`, `gallery.js`, `modal.js`, `subscription.js`); crear en `public/logos/` el isotipo
recortado y editar su `<img>` en `SiteHeader.astro`. El cambio de los encabezados de sección por el componente nuevo se
hace en las Iteraciones 04 y 05, no aquí. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Crear las piezas gráficas que le dan al sitio una firma propia y que usarán las iteraciones siguientes:

1. **Ramita** (`Ramita.astro`): marca de sección en SVG que reemplaza al rombo `✦`, hoy un carácter de texto (9
   instancias al 22-11-2026).
2. **Ilustración de tallos** (`IlustracionTallos.astro`): adorno de línea para los bloques de marca (banner del Inicio y
   `FranjaBeneficios`).
3. **Familia de íconos única** de trazo (estilo Lucide, licencia ISC, ya admitida en `DESIGN.md` §13), en lugar de la
   mezcla actual de íconos rellenos de Material.
4. **Isotipo** para el header: solo el ramo de flores recortado del logotipo, porque a 44 px el texto del logotipo
   completo es ilegible.

### 1.1 Decisiones aplicables

| ID | Decisión | Estado |
|:---|:---------|:-------|
| D-05 | Ornamentos, íconos de trazo e isotipo aprobados por el desarrollador en la vista previa. | Decidido (22-11-2026) |
| D-01-I02 | Confirmación de la clienta del isotipo recortado (no es un rediseño: es un recorte del mismo archivo). | Pendiente; sin ella el header conserva el logotipo completo |

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

`git status`, `pnpm run build:cf` con código 0 y SHA-256 del script del tema [medido].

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
sobretítulo. Clases literales (regla 5 de `AGENTS.md`). Esta iteración solo crea el componente.

### Tarea 3: Familia de íconos [código]

1. Inventario de todos los íconos en línea y generados por JS, con su fuente actual [código].
2. Reemplazo por su equivalente de trazo (24 × 24, `stroke-width` 1,6, `stroke-linecap` y `stroke-linejoin` redondos,
   `fill="none"`, `stroke="currentColor"`), con su comentario de licencia. Conservan `aria-hidden`, tamaño y posición.
3. Excepción: los logotipos de marcas (Instagram, WhatsApp, Facebook, Google) conservan su forma de marca.
4. Retirar las clases `text-[Npx]` heredadas de los SVG que se reemplazan (deuda `DESIGN.md` §5.4).

### Tarea 4: Isotipo [medido] [render]

Solo si D-01-I02 está aprobada.

1. Recortar el ramo de flores (sin el texto ni la línea inferior) del logotipo original y del blanco, ya optimizados por
   la Épica 10, en WebP con transparencia: `public/logos/la-jardinera-isotipo.webp` y
   `public/logos/la-jardinera-isotipo-blanco.webp`, de 160 px de ancho y ≤ 15 KiB cada uno.
2. En `SiteHeader.astro`: el `<img>` de cada tema apunta al isotipo, con `width` y `height` reales (proporción ≈
   160×113) y alto de 38 px; el `alt` sigue siendo «Logotipo La Jardinera» y conserva el patrón `block dark:hidden` /
   `hidden dark:block` (`DESIGN.md` §2.8). El texto «La Jardinera» del header no cambia.
3. El favicon no cambia en esta iteración.

### Tarea 5: Verificación

1. Build sin errores; 0 `✦` en los componentes nuevos [medido].
2. Render real de ornamentos e isotipo en ambos temas y en 320 y 1280 px [render].
3. Íconos reemplazados: misma posición y tamaño (diferencias de geometría ≤ 1 px) [render].
4. Invariantes de `AGENTS.md` §5 y del header (regla 7).

### Tarea 6: Registro

Bitácora, línea en `estado-actual.md`, propuestas -/+ para `DESIGN.md` (§11.1 «Encabezado de sección» reescrito con
`EncabezadoSeccion` y `Ramita`; §13 con la familia de íconos de trazo y los componentes de marca; §2.8 con el isotipo) y
mensaje de commit: `Épica 11 - Iteración 02: ornamentos botánicos, íconos de trazo e isotipo del header.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Header de 80 px, capa tenue hermana y ningún `fixed` dentro del header (regla 7).
* Logotipo dual por tema sin `<picture>` ni `prefers-color-scheme` (`DESIGN.md` §2.8).
* Íconos decorativos con `aria-hidden="true"`; botones de solo ícono con `aria-label` intacto.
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
* **Escenario 4: Sin regresiones**
    * **Entonces** las 6 páginas conservan su estructura y sus interacciones (menú, modales, carruseles, tema).
