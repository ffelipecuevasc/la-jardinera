# Iteración 01: Tokens Centralizados en `src/css/tokens.css`

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` (completo), `DESIGN.md` §2 a §4, §7.2,
§11.7 y §12.5, la definición de esta épica (§2.1, §2.3, §2.5 y §6, decisiones D-14, D-16 y D-17) y
`_planificacion/04-bitacora/bitacora-epica-11/bitacora-cierre-epica-11.md`. Verifica con `git status` y `git log -3` que
estás en `feat/tema-vino-oro` (D-07), creada desde `main` en `9dd156b`. No inventes decisiones.

**Autorización explícita de esta iteración:** crear `src/css/tokens.css`; editar `src/css/input.css` (importación,
traslado de variables y reemplazo de los `theme()` de color); en `src/pages/*.astro`, `src/components/**/*.astro` y las
plantillas de `src/js/modules/*.js`, reemplazar clases de color fijo por sus equivalentes de variable, aplicar la división
de tokens de D-14 y agregar las clases sin estilo `patron-seccion` y `patron-pie` de D-17, **sin cambiar ningún valor
visible**. `tailwind.config.js` y `DESIGN.md` **solo mediante propuestas -/+**: la Fase B espera a que el desarrollador
aplique la propuesta de `tailwind.config.js`. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Que todo color del sitio salga de una variable CSS declarada en un único archivo, sin que el sitio cambie un solo
píxel. Es la base que permite que la temporada sea un bloque de variables y no una copia de los componentes.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Fase A (sin tocar `tailwind.config.js`)

#### Tarea 0: Estado inicial

1. `pnpm run build:cf` con código 0; número de archivos HTML y SHA-256 del script del tema [medido].
2. **Referencia de render:** capturas de las 6 páginas en los 7 viewports × 2 temas (84 combinaciones), sin red externa
   salvo las fuentes, con movimiento reducido emulado (carruseles fijos en la foto 1), guardadas fuera del repositorio.
   Medir el ruido de la referencia contra sí misma (método de la Épica 08).
3. **Referencia de estilos calculados:** para una muestra de elementos por página (fondo, texto, borde, anillo de foco,
   sombra), el `getComputedStyle` en ambos temas, guardado junto a las capturas.

#### Tarea 1: Inventario de colores [código]

1. Todos los colores de `tailwind.config.js` con su uso real en `src/` (clase, archivo y cantidad), **incluidas las
   variantes `dark:`** (hoy 102 apariciones) y los tokens `dark-*` separados por uso: bloque fotográfico (Hero, Lightbox,
   rótulos, degradados sobre foto) o superficie del modo oscuro (Contacto, Suscripción Floral, panel móvil, 404).
2. Todos los hexadecimales, `rgb()` y `rgba()` literales en `src/css/input.css` (incluidos los 6 `theme('colors.…')`), en
   `src/**/*.astro` (clases arbitrarias, `shadow-[…rgba…]` del header) y en `src/js/**/*.js`; el `boxShadow.glass` de
   `tailwind.config.js`.
3. Clasificación de cada uno: **(a)** ya es variable reactiva; **(b)** fijo que pasa a variable porque la temporada lo
   cambia (marca, superficies fijas, `dark-*`, neutrales usados como texto, tinte del Hero, sombras de color, rellenos de
   ornamentos, tokens del efecto `fx-starlight`); **(c)** fijo que se queda (estados `error`, `success`, `warning`, `info`;
   la textura `.bg-noise`; el rosa fijo de los sellos, D-20); **(d)** token de doble rol que se divide (D-14).
4. Para cada token del grupo (d), los dos roles con sus usos y el nombre propuesto. `primary-brand` /
   `primary-brand-block` ya está decidido; el acento del titular del Hero (`.fx-starlight--accent`) y cualquier `dark-*`
   que la temporada necesite separar (definición §2.3) se proponen aquí.

#### Tarea 2: `src/css/tokens.css` [código]

1. Bloques `:root` y `.dark` con **todas** las variables de los grupos (a), (b) y (d), en el formato de `DESIGN.md` §2.1
   (tres componentes RGB separados por espacios, comentario con el hexadecimal), con los mismos valores actuales.
2. Bloques `.vino-oro` y `.vino-oro.dark` **vacíos**, con un comentario que remite a la Iteración 03.
3. Cabecera que explica los 4 bloques y la regla: un componente nunca declara un color, solo lee una variable.
4. `input.css` lo importa al principio y deja de declarar las variables que se movieron.

#### Tarea 3: División de tokens y marcadores de patrón [código]

1. **D-14:** banner del Inicio (`index.astro`) y `FranjaBeneficios.astro` pasan de `bg-primary-brand` a
   `bg-primary-brand-block`, y los `focus-visible:ring-offset-primary-brand` del banner a `…-primary-brand-block`. El botón
   «Explorar Servicios» y la insignia «Más popular» se quedan con `primary-brand`. La clase nueva no existe aún en
   Tailwind: en la Fase A el cambio se prepara pero **se aplica en la Fase B**, junto con la propuesta.
2. **D-17:** `patron-seccion` en cada `<section>` de contenido de las 6 páginas cuyo fondo visible sea `background` o
   `surface-container-low`, excluidos los heros (Inicio y Suscripción Floral) y los bloques con fotografía de fondo; las
   secciones que contienen el banner o la franja **sí** la llevan (D-19). `patron-pie` en el elemento raíz de
   `SiteFooter.astro`. Ambas sin estilo: Tailwind no genera CSS para ellas. Lista completa por página en el reporte.

#### Tarea 4: Literales [código]

Reemplazar los literales del grupo (b) en el marcado, el JS y `input.css` por variables o clases que lean variables:
sombras `rgba(53,54,58,…)` del header, `theme('colors.…')` de `::selection`, `.bg-brillo`, `.fx-starlight` y el respaldo
de `.hero-glass` por `rgb(var(--…) / …)`. **Sin cambiar ningún valor resultante.** Las reglas escritas a mano con `.dark`
(`.dark ::selection`, `html.dark::view-transition-*`) se conservan.

#### Tarea 5: Verificación de la Fase A

1. Build sin errores y `tokens.css` presente en el CSS compilado [medido].
2. Valores de los `theme()` reemplazados iguales a los anteriores en el CSS compilado [medido].
3. Render de las 84 combinaciones y estilos calculados iguales a la referencia, dentro del ruido medido [render].

### Fase B (después de que el desarrollador aplique la propuesta)

#### Tarea 6: Propuestas -/+ para archivos protegidos (se entregan al cerrar la Fase A)

1. **`tailwind.config.js`:** cada color de los grupos (b) y (d) pasa de hexadecimal a `withOpacity('--color-…')`, con el
   mismo nombre de clase; token nuevo `primary-brand-block`; `boxShadow.glass` con variable. Los del grupo (c) quedan
   como están. `darkMode` **no** cambia en esta iteración (es de la It. 02).
2. **`DESIGN.md`:** §2.1 describe `tokens.css`, los 4 bloques y la regla «un token, un rol»; §2.2 a §2.5 y §3 indican qué
   tokens son ahora variables; §2.4 y §2.7 registran `primary-brand-block`; §3 explica que los tokens de contraste fijo
   siguen iguales en claro y oscuro, pero pueden cambiar por tema de temporada; nota sobre `patron-seccion` y `patron-pie`.

#### Tarea 7: Verificación final

1. Aplicar la Tarea 3.1 y repetir la Tarea 5 completa [medido] [render].
2. Búsqueda: 0 hexadecimales del grupo (b) fuera de `tokens.css` y de `tailwind.config.js` (comentarios y excepciones del
   grupo (c) aparte) [código].
3. Cambio de tema con la View Transitions API y script del tema (ADR-003) sin cambios (mismo SHA-256).
4. Lista de exclusión (definición §2.6): 0 coincidencias en `_site/` y `src/` [medido].

#### Tarea 8: Registro

Bitácora `bitacora-epica-12/bitacora-iteracion-01.md` (la parcial de la Fase A se escribe al cerrarla) con el inventario
de la Tarea 1, línea en `estado-actual.md` y mensaje de commit:
`Épica 12 - Iteración 01: colores centralizados en tokens.css sin cambios visuales.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Ningún valor de color cambia; ninguna clase visible cambia de aspecto.
* Patrones de composición de `DESIGN.md` §2.7 intactos.
* Sin JS ni CSS en línea; sin dependencias nuevas; `TEMPORADA_ACTIVA` todavía no existe.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Fuente única**
    * **Dado** `src/`,
    * **Entonces** todo color de marca, superficie, texto, línea y bloque fijo se declara solo en `src/css/tokens.css`,
      salvo las excepciones del grupo (c).
* **Escenario 2: Sin cambios visibles**
    * **Dado** las 6 páginas × 7 viewports × 2 temas,
    * **Entonces** el render coincide con la referencia dentro del ruido medido.
* **Escenario 3: Preparado para la temporada**
    * **Entonces** existen los bloques `.vino-oro` y `.vino-oro.dark`, vacíos y documentados; `primary-brand-block` y
      los marcadores `patron-seccion` y `patron-pie` están en su lugar.