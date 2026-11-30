# Iteración 01: Tokens Centralizados en `src/css/tokens.css`

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` (completo), `DESIGN.md` §2 a §4 (ya
actualizado por la Épica 11), la definición de esta épica (§2.1 y §6) y la bitácora de cierre de la Épica 11. Verifica
con `git status` y `git log -3` que estás en la rama de D-07, creada desde `main` después de la fusión de la Épica 11.
No inventes decisiones.

**Autorización explícita de esta iteración:** crear `src/css/tokens.css`; editar `src/css/input.css` (importación y
traslado de variables); reemplazar en `src/pages/*.astro`, `src/components/**/*.astro` y las plantillas de
`src/js/modules/*.js` las clases que usan colores fijos por sus equivalentes de variable, **sin cambiar ningún valor**.
`tailwind.config.js` y `DESIGN.md` **solo mediante propuestas -/+**; la Tarea 3 espera su aplicación. Git es de solo
lectura.

---

## 1. Objetivo de la Iteración

Que todo color del sitio salga de una variable CSS declarada en un único archivo, sin que el sitio cambie un solo
píxel. Es la base que permite que la temporada sea un bloque de variables y no una copia de los componentes.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

1. `pnpm run build:cf` con código 0; número de archivos y SHA-256 del script del tema [medido].
2. **Referencia de render:** capturas de las 6 páginas en los 7 viewports × 2 temas, sin red externa salvo las
   fuentes, guardadas fuera del repositorio. Medir el ruido de la referencia contra sí misma (método de la Épica 08).

### Tarea 1: Inventario de colores [código]

1. Todos los colores de `tailwind.config.js` con su uso real en `src/` (clase, archivo y cantidad).
2. Todos los hexadecimales, `rgb()` y `rgba()` literales en `src/css/input.css`, en `src/**/*.astro` (clases
   arbitrarias `[#…]`, `shadow-[…rgba…]`) y en `src/js/**/*.js`.
3. Clasificación de cada uno: **(a)** ya es variable reactiva; **(b)** fijo que debe pasar a variable porque la temporada
   lo cambia (marca, superficies fijas, bloques de contraste fijo, tinte del hero, sombras de color, rellenos de
   ornamentos y del sello); **(c)** fijo que se queda (estados `error`, `success`, `warning`, `info`; `on-secondary`
   blanco si no cambia).

### Tarea 2: `src/css/tokens.css` [código]

1. Bloques `:root` y `.dark` con **todas** las variables de los grupos (a) y (b), en el formato de `DESIGN.md` §2.1 (tres
   componentes RGB separados por espacios), con los mismos valores actuales.
2. Bloques `.vino-oro` y `.vino-oro.dark` **vacíos**, con un comentario que remite a la Iteración 03.
3. Cabecera que explica los 4 bloques y la regla: un componente nunca declara un color, solo lee una variable.
4. `input.css` lo importa al principio y deja de declarar las variables que se movieron.

### Tarea 3: Propuestas -/+ para archivos protegidos

1. **`tailwind.config.js`:** cada color del grupo (b) pasa de hexadecimal a `withOpacity('--color-…')`, con el mismo
   nombre de clase, para no tocar el marcado donde no hace falta. Los del grupo (c) quedan como están.
2. **`DESIGN.md` §2:** §2.1 describe `tokens.css` y los 4 bloques; las tablas §2.2 a §2.5 indican qué tokens son ahora
   reactivos; §3 (tokens de contraste fijo) explica que siguen siendo iguales en claro y oscuro, pero pueden cambiar por
   tema de temporada.

### Tarea 4: Clases y literales [código]

Reemplazar los literales del grupo (b) en el marcado y en el JS (sombras `rgba(53,54,58,…)`, rellenos fijos de SVG,
`theme()` en `input.css`) por variables o clases que lean variables. **Sin cambiar ningún valor resultante.**

### Tarea 5: Verificación

1. Build sin errores y `tokens.css` presente en el CSS compilado [medido].
2. Búsqueda: 0 hexadecimales del grupo (b) fuera de `tokens.css` y de `tailwind.config.js` (comentarios aparte) [código].
3. **Render idéntico:** las mismas 84 combinaciones de la Tarea 0, con diferencias de píxel dentro del ruido medido
   [render]. Estilos calculados de una muestra de elementos por página iguales a la referencia [render].
4. Cambio de tema con la View Transitions API y script del tema (ADR-003) sin cambios.

### Tarea 6: Registro

Bitácora `bitacora-epica-12/bitacora-iteracion-01.md` con el inventario de la Tarea 1, línea en `estado-actual.md` y
mensaje de commit: `Épica 12 - Iteración 01: colores centralizados en tokens.css sin cambios visuales.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Ningún valor de color cambia; ninguna clase visible cambia de aspecto.
* Patrones de composición de `DESIGN.md` §2.7 intactos.
* Sin JS ni CSS en línea; sin dependencias nuevas.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Fuente única**
    * **Dado** `src/`,
    * **Entonces** todo color de marca, superficie, texto, línea y bloque fijo se declara solo en `src/css/tokens.css`.
* **Escenario 2: Sin cambios visibles**
    * **Dado** las 6 páginas × 7 viewports × 2 temas,
    * **Entonces** el render coincide con la referencia dentro del ruido medido.
* **Escenario 3: Preparado para la temporada**
    * **Entonces** existen los bloques `.vino-oro` y `.vino-oro.dark`, vacíos y documentados.
