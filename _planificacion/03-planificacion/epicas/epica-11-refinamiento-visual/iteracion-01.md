# Iteración 01: Base del Sistema — Tipografía, Color y Superficies

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` (completo), `DESIGN.md` §0 a §5, §11.3
y §12, la definición de esta épica (en especial §2, §3 y §6) y la vista previa aprobada (lienzo, panel «Refinado ·
escritorio»). Verifica con `git status` y `git log -1` que estás en la rama de D-02, sin cambios pendientes, y que la
Épica 10 está cerrada (D-01). No inventes decisiones.

**Autorización explícita de esta iteración:** `src/css/input.css`, `src/layouts/BaseLayout.astro` (solo el `<link>` o la
declaración de fuentes), las clases de `src/pages/*.astro` y `src/components/**/*.astro` necesarias para retirar
`font-light` del cuerpo y aplicar las nuevas formas de botón, y `src/js/modules/carousel.js` solo si genera clases
afectadas. `DESIGN.md` y `tailwind.config.js` **solo mediante propuestas -/+**: la Tarea 2 no empieza hasta que el
desarrollador las aplique. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Ajustar los cimientos que heredan todas las páginas: familias y escala tipográfica, superficie de tarjetas, forma de
botones y superficies del navegador. Al terminar, el sitio debe verse más fino en todas partes sin que ninguna sección
haya cambiado de lugar.

### 1.1 Decisiones aplicables

| ID | Decisión | Estado |
|:---|:---------|:-------|
| D-05 | Tipografía Display, píldoras y círculos reales aprobados en la vista previa. | Decidido (22-11-2026) |
| D-01-I01 | Destino de los `rounded-full` que hoy no son botones (chips, insignias): círculo o píldora real en todos, o excepciones puntuales. | Pendiente; se decide con el inventario de la Tarea 1 |

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

1. `git status`, `git log -3 --oneline`; confirmar la fusión de la Épica 10.
2. `pnpm run build:cf`: código 0 y número de archivos en `_site/` [medido].
3. SHA-256 del script del tema (ADR-003) [medido].
4. Capturas de referencia de las 6 páginas en 1280×800 y 360×740, ambos temas, para la comparación de la Tarea 5.

### Tarea 1: Inventario [código]

1. Usos de `font-light` (15 al 22-11-2026), `rounded-full` (50), `rounded-lg` en botones y enlaces-botón, y clases
   `font-display-hero`, `font-headline-xl`, `font-headline-lg`, `font-headline-md` y `font-headline-sm` por archivo.
2. Para cada `rounded-full`: qué elemento es (ícono, botón, chip, insignia, barra) y cómo cambia con un radio real.
3. Estado de la carga de fuentes que dejó la Épica 10 (Google Fonts o alojamiento propio).

### Tarea 2: Propuestas -/+ para archivos protegidos

Entregar en la respuesta, con el formato de `AGENTS.md` §2, y esperar su aplicación:

1. **`tailwind.config.js` · `fontFamily`:** `display-hero`, `display-hero-mobile`, `headline-xl`, `headline-xl-mobile`,
   `headline-lg` y `headline-md` pasan a `["Noto Serif Display", "Noto Serif", "serif"]`. `headline-sm` se queda en
   Noto Serif (texto de 18 px, como las reseñas).
2. **`tailwind.config.js` · `fontSize`** (valores de la vista previa; se afinan en render):

   | Token | Actual | Propuesto |
   |:------|:-------|:----------|
   | `display-hero` | 64 / 72, -0.02em | 70 / 72, -0.025em, peso 500 |
   | `display-hero-mobile` | 40 / 48 | 44 / 48, -0.02em |
   | `headline-xl` | 48 / 56, -0.015em | 52 / 56, -0.02em |
   | `headline-xl-mobile` | 32 / 40 | 36 / 40, -0.015em |
   | `headline-md` | 24 / 32 | 27 / 31, -0.01em |

3. **`tailwind.config.js` · `borderRadius`:** `full` vuelve al valor por defecto de Tailwind (`9999px`), con el
   resultado de D-01-I01. Se agrega `2xl` (1 rem) como radio de tarjetas e imágenes (hoy `xl`, 0,5 rem).
4. **`src/css/input.css` (no protegido, se aplica en la Tarea 3), anunciado aquí:** `--color-surface` claro
   `248 250 244` → `252 251 248` (`#FCFBF8`) y oscuro `33 38 35` → `37 43 39` (`#252B27`).
5. **`DESIGN.md`:** §1.1 (familias y pesos cargados: Noto Serif Display 400, 500 y 400 itálica; Montserrat sin 300),
   §1.2 (escala), §1.3 (mapa de uso con `text-wrap`), §2.2 (`surface`), §4.3 (radios, cierra la deuda §5.1), §11.3
   (botones en píldora: `rounded-full`, alto mínimo de 48 px, `px-space-4`), nueva subsección de superficies del
   navegador en §12 y regla nueva en §1.3: **prohibido el sobretítulo (kicker) sobre un encabezado**.

### Tarea 3: Tipografía y superficies [código]

1. Carga de fuentes: agregar Noto Serif Display (400, 500, 400 itálica) y retirar Montserrat 300 y 300 itálica si la
   Tarea 1 confirma que quedan sin uso, sobre el mecanismo que dejó la Épica 10.
2. Reemplazar `font-light` / `md:font-light` del cuerpo por el peso normal (400). En el párrafo del hero, mantener la
   itálica en 400.
3. En `input.css` (`@layer base`): `text-wrap: balance` en `h1, h2, h3`; `text-wrap: pretty` en `p`; nuevos valores de
   `--color-surface`.
4. Superficies del navegador en `@layer base`, con tokens: `::selection` (fondo `secondary-container` al 70 % con texto
   `on-surface`; en `.dark`, `secondary` al 85 % con texto `neutral-50`), `caret-color` y `accent-color` en `primary`,
   y `scrollbar-color` del documento con `primary` al 35 %.

### Tarea 4: Botones y radios [código]

1. Los botones de `DESIGN.md` §11.3 (primario, marca, secundario, contorno, tonal y vidrio) pasan de `rounded-lg` a
   `rounded-full`, con alto mínimo de 48 px. Mismo texto, colores y foco.
2. Botones de ícono del header y footer: círculo real; mínimo 44 px en móvil (`w-11 h-11`).
3. Tarjetas e imágenes con `rounded-xl` pasan a `rounded-2xl`, salvo la tarjeta del hero (`rounded-3xl`, que se ajusta
   en la It. 03).

### Tarea 5: Verificación

1. `pnpm run build:cf` sin errores; clases nuevas presentes en `_site/_astro/*.css` [medido].
2. Render real en los 7 viewports × 2 temas de las 6 páginas: sin cambio de orden de secciones; diferencias solo de
   tipografía, radio, peso y superficie [render].
3. Contraste del cuerpo con peso 400 y de los textos sobre la nueva `surface` en ambos temas [medido].
4. Ningún titular corta palabras ni desborda en 320 px con la nueva escala [render].
5. Invariantes de `AGENTS.md` §5 y SHA-256 del script del tema.

### Tarea 6: Registro

Bitácora `bitacora-epica-11/bitacora-iteracion-01.md`, línea en `estado-actual.md` y mensaje de commit:
`Épica 11 - Iteración 01: base tipográfica, superficies y botones en píldora.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Header de 80 px (regla 7) y script del tema (ADR-003) intactos.
* Efecto Starlight (`DESIGN.md` §7) sin cambios de lógica; solo hereda la familia Display.
* Ninguna sección cambia de orden ni de contenido.
* Sin JS ni CSS en línea; sin dependencias nuevas.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Familia Display**
    * **Dado** cualquier H1 o H2 del sitio,
    * **Cuando** se inspecciona su estilo calculado,
    * **Entonces** su `font-family` resuelve a Noto Serif Display y el texto se renderiza con esa fuente, sin síntesis.
* **Escenario 2: Cuerpo legible**
    * **Dado** `src/`,
    * **Entonces** hay 0 `font-light` en párrafos de cuerpo y el contraste del cuerpo es ≥ 4,5:1 en ambos temas.
* **Escenario 3: Formas**
    * **Dado** cualquier botón del sitio,
    * **Entonces** es una píldora de al menos 48 px de alto (44 px los de ícono en móvil) con foco visible.
* **Escenario 4: Superficies del navegador**
    * **Cuando** se selecciona texto o se enfoca un campo,
    * **Entonces** la selección, el cursor y el foco usan los colores de la marca en ambos temas.
* **Escenario 5: Documentos**
    * **Entonces** las propuestas -/+ de la Tarea 2 están aplicadas por el desarrollador y verificadas en el repositorio.
