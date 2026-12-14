# Bitácora de Ejecución - Épica 12 - Iteración 01 (Fases A, A.2 y B)

**Fecha de ejecución:** 14-12-2026 (Fases A, A.2 y B)
**Agente:** Claude Code
**Objetivo:** que todo color del sitio salga de una variable CSS declarada en `src/css/tokens.css`, sin cambiar un solo píxel.
**Estado:** ✅ Fases A, A.2 y B ejecutadas y verificadas por código y en render (Edge sin cabeza, `localhost:4331`); `tailwind.config.js` lo aplicó el desarrollador en `903581e`. 🕒 Quedan pendientes el envío válido del formulario, el menú móvil, los modales y el Lightbox en navegador, y otros navegadores (§4.4 y §7). **Pendiente del desarrollador:** aplicar las propuestas B a E de `propuestas-it01.md` (`DESIGN.md`, `README.md`, `AGENTS.md` y `_planificacion/README.md`).

Etiquetas: [código] confirmado por lectura o búsqueda en el código; [medido] salida de un comando o de una medición; [render] confirmado en el
navegador del agente (Edge sin cabeza, `http://localhost:4331`); [informado] dicho por el desarrollador. Lo no medido va como 🕒 PENDIENTE.

---

## 1. Resumen ejecutivo

* Se creó `src/css/tokens.css` con **60 variables en `:root`** (64 desde la Fase A.2) y **10 en `.dark`**, más los bloques `.vino-oro` y `.vino-oro.dark` vacíos [código, medido].
  Los 20 valores que ya existían en `input.css` se movieron sin cambios (20 de 20 iguales, comprobado por programa) [medido].
* **Fase A.2 (decisiones del desarrollador, 10 a 14-12-2026) [informado]:** se agregan 4 variables al grupo (d), con el mismo valor actual: `hero-accent` (`255 194 198`), `surface-dark` (`31 36 33`),
  `on-surface-dark` (`243 243 240`) y `outline-dark` (`138 145 139`). `.fx-starlight` y `.fx-starlight--accent` las leen (`--color-hero-accent`). `.dark` no las repite. Los 27 tokens sin uso se quedan como variables (DT-63 propuesta) y `white` y `black` de Tailwind sobre fotos quedan fijos (grupo c). Ninguna clase del marcado cambió [medido: `git diff` vacío sobre `src/**/*.astro` y `src/js`].
* `input.css` importa `tokens.css` al inicio, ya no declara variables de color y sus 6 reglas con `theme('colors.…')` leen variables [código].
* Se agregaron los marcadores sin estilo `patron-seccion` (15 `<section>` en el código: 14 en 4 páginas y la de `FranjaBeneficios`, que se repite en 3 páginas; 17 apariciones en `_site/`) y `patron-pie` (footer) [código, medido].
* Las dos sombras del header leen `--color-neutral-900` [código].
* **Verificación [render] de las 84 combinaciones** (6 páginas × 7 viewports × 2 temas): 0 diferencias de estilo calculado; la única diferencia de
  geometría es el ancho de un indicador decorativo del carrusel de reseñas (≤ 0,4 px con la página asentada); 67 de 84 capturas idénticas píxel a píxel
  y las otras 17 dentro del ruido medido de la propia referencia (§4).
* **Fase B (14-12-2026):** con `tailwind.config.js` ya aplicado por el desarrollador (`903581e`), se cambiaron **43 clases en 5 archivos `.astro`** y nada más: `bg-primary-brand` → `bg-primary-brand-block` (banner del Inicio y `FranjaBeneficios`, 2) y `focus-visible:ring-offset-primary-brand` → `…-block` (2), y las **39 clases del grupo (d)**: `dark:bg-dark-background` → `dark:bg-surface-dark` (6) y su variante `/90` (1), `dark:text-dark-on-background` → `dark:text-on-surface-dark` (26) y `dark:border-dark-neutral-100` → `dark:border-outline-dark` (6) [medido: 43 de 43 dentro del mapa, 0 fuera]. El bloque fotográfico conserva `dark-*` (§4.4, tabla de usos intactos).
  Resultado [render]: 84 de 84 combinaciones con 0 diferencias de estilo calculado (solo cambia, ≤ 0,7 px, el ancho del indicador del carrusel), 76 capturas idénticas y 8 dentro del ruido medido; CSS compilado regla a regla igual salvo el renombre de 11 reglas (§4.4).
* Hasta la Fase A.2 no se tocó `tailwind.config.js` ni ningún archivo protegido. Las propuestas `-/+` están en `propuestas-it01.md`: la sección A ya está aplicada y las secciones B a E (34 líneas `-`) se re-verificaron por programa contra sus archivos tras la Fase B.

## 2. Línea base (estado inicial, Tarea 0)

| Dato | Valor | Etiqueta |
|:--|:--|:--|
| Rama y commit | `feat/tema-vino-oro` sobre `9dd156b` (creada por el desarrollador a pedido del agente; no existía al iniciar) | [medido] `git status`, `git log -3` |
| `pnpm run build:cf` | Código 0, «6 page(s) built in 12.96s» | [medido] |
| Archivos HTML en `_site/` | 6 (`404`, `contacto`, `galeria`, `index`, `servicios`, `suscripcion-floral`) más `sitemap.xml` | [medido] |
| SHA-256 del script del tema (texto entre `<script>` y `</script>`, 700 caracteres) | `65A74ED8017D1A2F7C9D3801BCE83298AE616A88AECDD4159233980137958A67`, idéntico en las 6 páginas | [medido] |
| CSS compilado | `Ramita.8aG1aIVT.css`, 52.587 B | [medido] |

**Referencia de render** (guardada fuera del repositorio, en la carpeta de trabajo del agente; copia temporal en `.playwright-mcp/`, ignorada por Git):

* **84 volcados de estilos calculados** (42 archivos × 2 temas): por cada elemento del `<body>` y de `<html>` (y sus `::before`/`::after` con contenido), 21 propiedades de color
  (`color`, `background-color`, `background-image`, 4 bordes, `outline-color`, `box-shadow`, `text-shadow`, `fill`, `stroke`, `caret-color`, `accent-color`,
  `scrollbar-color`, `color-scheme`, `filter`, `backdrop-filter`, `opacity`, `text-decoration-color`, `mask-image`), 15 variables (`--tw-ring-*`, `--tw-shadow*`,
  `--tw-gradient-*`, `--ink`, `--ink-3`, `--star`, `--spotlight-*`) y la geometría (`getBoundingClientRect`). 725 filas en el Inicio a 320 px (por página varía).
* **84 capturas** del viewport visible (`browser_take_screenshot`, escala CSS), una por combinación.
* Movimiento reducido emulado (`prefers-reduced-motion: reduce`) y transiciones de color terminadas antes de leer cada tema.
* Red: solo `http://localhost:4331`; sin fuentes externas (están autoalojadas).
* **Ruido de la referencia contra sí misma** (segunda carga independiente): volcados, 12 combinaciones: 10 idénticas y 2 con 0,8 px de ancho en el indicador de progreso del carrusel de reseñas
  (0 diferencias de estilo calculado). Capturas, 6 pares: 4 idénticos y 2 (Galería a 1280 px) con 5.079 y 5.085 píxeles distintos, máximo 5 niveles de 255.

> **Desvío del arnés (corregido durante la fase):** la primera referencia se tomó mientras las transiciones de color seguían a medias tras cambiar de tema, y dio diferencias
> falsas entre dos cargas del mismo código (6.518 propiedades). Se descartó, se agregó el cierre de las transiciones CSS (`getAnimations().finish()`) y se rehízo completa.
> Solo la segunda referencia vale.

## 3. Cambios realizados (por archivo)

| Archivo | Cambio | Líneas (+/-) |
|:--|:--|:--|
| `src/css/tokens.css` (nuevo, CRLF sin BOM) | Cabecera con la regla «un componente nunca declara un color» y «un token, un rol»; `:root`, `.dark` (10), `.vino-oro` y `.vino-oro.dark` vacíos y remitidos a la It. 03. Fase A: 155 líneas y 60 variables en `:root`. **Fase A.2:** +17 líneas (172 en total), 64 variables en `:root`: `hero-accent` (después de la familia `secondary`) y `surface-dark`, `on-surface-dark` y `outline-dark` (antes del contraste fijo), con el hexadecimal comentado; `white` y `black` de Tailwind agregados a la lista «fuera de este archivo» | +155 (Fase A) y +17 (Fase A.2) |
| `src/css/input.css` | `@import './tokens.css';` al inicio; se quitan las 20 variables de color de `@layer base` (queda `--expo-out`); `::selection`, `.dark ::selection`, `.bg-brillo`, `.fx-starlight`, `.fx-starlight--accent` y el respaldo de `.hero-glass` pasan de `theme('colors.…')` a `rgb(var(--color-…))`. **Fase A.2:** `.fx-starlight` (`--ink-3`) y `.fx-starlight--accent` (`--ink`) leen `--color-hero-accent` en lugar de `--color-secondary-container` | +19 / −55 (Fase A) y +2 / −2 (Fase A.2) |
| `src/components/SiteHeader.astro` | `shadow-[0_1px_8px_rgba(53,54,58,0.06)]` y `shadow-[0_8px_24px_rgba(53,54,58,0.12)]` pasan a `rgb(var(--color-neutral-900)/0.06)` y `/0.12` | +2 / −2 |
| `src/components/SiteFooter.astro` | `patron-pie` en la raíz `<footer>` | +1 / −1 |
| `src/components/secciones/FranjaBeneficios.astro` | `patron-seccion` en su `<section>` | +1 / −1 |
| `src/pages/index.astro` | `patron-seccion` en 6 secciones | +6 / −6 |
| `src/pages/galeria.astro` | `patron-seccion` en 5 secciones | +5 / −5 |
| `src/pages/servicios.astro` | `patron-seccion` en 1 sección | +1 / −1 |
| `src/pages/suscripcion-floral.astro` | `patron-seccion` en 2 secciones | +2 / −2 |
| `_planificacion/04-bitacora/bitacora-epica-12/` | Esta bitácora y `propuestas-it01.md` | nuevos |
| `src/components/secciones/FranjaBeneficios.astro` (Fase B) | `bg-primary-brand` → `bg-primary-brand-block` (línea 13) | +1 / −1 |
| `src/pages/index.astro` (Fase B) | `bg-primary-brand-block` en el banner (679) y `focus-visible:ring-offset-primary-brand-block` en sus 2 botones (718, 728) | +3 / −3 |
| `src/pages/contacto.astro` (Fase B) | 28 clases del grupo (d) en 16 líneas: 6 `dark:bg-surface-dark`, 6 `dark:border-outline-dark`, 16 `dark:text-on-surface-dark` | +16 / −16 |
| `src/pages/suscripcion-floral.astro` (Fase B) | 10 clases en 10 líneas: 9 `dark:text-on-surface-dark` y 1 `dark:bg-surface-dark/90` | +10 / −10 |
| `src/pages/404.astro` (Fase B) | 1 `dark:text-on-surface-dark` | +1 / −1 |

Detalles que difieren del texto literal de la especificación:

* `.bg-brillo` se escribe `at 100% 0` (no `0%`): el CSS anterior, ya resuelto por Tailwind, serializaba `0` y el valor calculado cambiaba de `0px` a `0%` (misma posición). Con `0` el valor calculado es idéntico [render].
* Las reglas de `.dark ::selection` y `html.dark::view-transition-*` escritas a mano se conservan tal cual, como pide la iteración.
* Los bloques `.vino-oro` y `.vino-oro.dark` **no sobreviven en el CSS compilado**: el minificador elimina las reglas vacías (0 coincidencias de `vino-oro` en `_site/`) [medido]. Existen en el código fuente, que es lo que la iteración exige, y no cuestan nada con la temporada apagada.

## 4. Verificación de criterios de aceptación (Fase A)

| Criterio | Estado | Evidencia |
|:--|:--|:--|
| Build sin errores | ✅ | [medido] `pnpm run build:cf` código 0 y 6 páginas, en las 4 compilaciones de la fase |
| `tokens.css` en el CSS compilado | ✅ | [medido] 60 variables `--color-*` distintas en `Ramita.DHN8_ZYp.css` (55.004 B; +2.417 B frente a la base); incluye `--color-primary-brand-block:49 105 68` |
| Variables = valores anteriores | ✅ | [medido] 20 de 20 variables movidas iguales; los 49 hexadecimales de `tailwind.config.js` que no son estados coinciden con su variable (RGB y comentario hexadecimal verificados por programa); `withOpacity` sin variable: 0 |
| Valores de los `theme()` reemplazados iguales | ✅ con 2 matices | [medido] ver tabla 4.1 |
| 84 combinaciones, estilos calculados | ✅ | [render] 84 de 84 sin diferencias de estilo calculado; 76 idénticas y 8 con diferencia **solo** en la geometría de `#carousel-progress-thumb` (ver 4.2) |
| 84 capturas contra la referencia | ✅ dentro del ruido | [render] 67 idénticas; 17 con diferencia: 1 píxel de 1 nivel (404 a 740 oscuro), 5 a 24 píxeles de 1 nivel (Inicio 740, Suscripción 320 a 412: píxeles sueltos dentro de las fotos), Galería (8 pares, hasta 17.000 píxeles de ≤ 8 niveles) y 5 píxeles de hasta 64 niveles en `galeria-1280-claro` (fila 0, x 644 a 650; no se repite en otra carga del mismo código). La Galería contra sí misma (código nuevo, dos cargas) difiere hasta 35.000 píxeles y 15 niveles |
| Invariantes de `AGENTS.md` §7 en `_site/**/*.html` | ✅ | [medido] 0 `style="`, 0 `onclick`, 0 `<style`, 0 `href="#"`, 1 `<script>` sin `src` por página, 0 IDs duplicados |
| Script del tema (ADR-003) | ✅ | [medido] mismo SHA-256 `65A74ED8…8A67` en las 6 páginas |
| Lista de exclusión (definición §2.6) | ✅ | [medido] 0 coincidencias en `_site/` y `src/` con límites de palabra (`\b…\b`) |
| Consola del navegador | ✅ | [render] 0 errores y 0 advertencias en toda la sesión (28 mensajes informativos) |
| Hexadecimales (b) fuera de `tokens.css` y `tailwind.config.js` | ✅ en `src/` | [medido] en `src/**/*.{astro,js,css}` solo queda un comentario de `SelloOrigen.astro` que cita `#FFC2C6` (grupo c); el hexadecimal de `sello-valdivia.svg` es del grupo (c) |
| `::selection` y respaldo de `.hero-glass` | 🕒 PENDIENTE | [código] Los valores son los mismos, pero ninguno se puede leer con `getComputedStyle` (`::selection`) ni se activa en Edge (`@supports not (backdrop-filter)`). Comprobación manual: seleccionar texto en ambos temas |
| Estados de interacción (hover, foco, modales, Lightbox, menú móvil) | 🕒 PENDIENTE | En la Fase A no cambia ninguna clase de color (la config sigue con hexadecimales), así que no hay riesgo directo. La Fase B sí los cambia: se verificarán por comparación regla a regla del CSS compilado y con estados forzados |
| Otros navegadores y dispositivos reales | 🕒 PENDIENTE | Solo Edge sin cabeza |

### 4.1 Valores de las reglas reescritas (CSS compilado, antes → ahora)

| Regla | Antes (resuelto por Tailwind) | Ahora | Variable y valor | Igual |
|:--|:--|:--|:--|:--|
| `::selection` fondo | `#ffc2c6b3` | `color-mix(in srgb, rgb(var(--color-secondary-container)) 70%, transparent)` | `255 194 198` = `#FFC2C6` | Mismo color; alfa `b3` = 70,2 % antes, 70 % ahora (diferencia ≤ 1/255; no medible con `getComputedStyle`) |
| `.dark ::selection` fondo y texto | `#805256d9` y `#f8f7f3` | `color-mix(… rgb(var(--color-secondary)) 85% …)` y `rgb(var(--color-neutral-50))` | `128 82 86` = `#805256`; `248 247 243` = `#F8F7F3` | Mismo color; alfa `d9` = 85,1 % antes, 85 % ahora (ídem) |
| `.bg-brillo` | `#8cc79a47` | `rgb(var(--color-primary-container) / .28)` | `140 199 154` = `#8CC79A` | Sí; alfa `47` = 27,8 % antes, 28 % ahora (valor calculado en el render: igual) |
| `.fx-starlight` (`--ink`, `--ink-3`, `--star`) | `#f8f7f3`, `#ffc2c6`, `#fff` | `rgb(var(--color-neutral-50))`, `…secondary-container…`, `…surface-container-lowest…` | `#F8F7F3`, `#FFC2C6`, `#FFFFFF` | Sí [render]: el valor calculado pasa de `#f8f7f3` a `rgb(248 247 243)` (mismo color) |
| `.fx-starlight--accent` | `--ink:#ffc2c6; --ink-3:#f8f7f3` | `rgb(var(--color-secondary-container))`, `rgb(var(--color-neutral-50))` | ídem | Sí [render] |
| `.hero-glass` (respaldo) | `#1f2421d9` | `color-mix(… rgb(var(--color-dark-background)) 85% …)` | `31 36 33` = `#1F2421` | Mismo color; 🕒 no se activa en Edge |
| Sombra del header | `--tw-shadow: 0 1px 8px #35363a0f` | `0 1px 8px rgb(var(--color-neutral-900)/.06)` | `53 54 58` = `#35363A` | Sí [render]: `box-shadow` calculado idéntico en las 84 combinaciones |
| Sombra del panel móvil | `0 8px 24px #35363a1f` | `0 8px 24px rgb(var(--color-neutral-900)/.12)` | ídem | Sí [render] (ídem) |

### 4.2 Única diferencia de geometría: `#carousel-progress-thumb`

Es el indicador decorativo de progreso del carrusel de reseñas (Inicio). Su ancho lo calcula `carousel.js` (`clientWidth / scrollWidth`) y se actualiza con un `resize` con retardo.
Con el arnés leyendo justo después de `browser_resize`, la misma base dio 48,7 y 51,8 px a 1024 px en dos cargas; el código nuevo dio 55,4 px. Repetida la lectura **esperando 700 ms**,
la base y el código nuevo coinciden en 1024 px y difieren 0,2 px (412 px) y 0,4 px (768 px). Conclusión [render]: lectura atrasada del arnés más ruido de subpíxel; no hay cambio de maquetación.

### 4.3 Verificación de la Fase A.2 (14-12-2026)

| Comprobación | Resultado | Etiqueta |
|:--|:--|:--|
| `pnpm run build:cf` | Código 0; «6 page(s) built in 5.59s»; CSS `Ramita.D-gzaqsG.css`, 55.119 B (+115 B frente a los 55.004 B de la Fase A) | [medido] |
| 4 variables nuevas en el CSS compilado | `--color-hero-accent:255 194 198`, `--color-surface-dark:31 36 33`, `--color-on-surface-dark:243 243 240`, `--color-outline-dark:138 145 139`; 74 declaraciones `--color-*` en total (70 + 4) | [medido] |
| `.fx-starlight` y `.fx-starlight--accent` compilados | 6 reglas `.fx-starlight*` antes y después: 4 idénticas y 2 que solo cambian el nombre de la variable (`--ink-3` y `--ink`: de `rgb(var(--color-secondary-container))` a `rgb(var(--color-hero-accent))`). Las dos variables valen `255 194 198`, así que el valor calculado es el mismo | [medido] la comparación de reglas; el valor calculado es por construcción, no se repitió el render |
| Script del tema (ADR-003) | Mismo SHA-256 `65A74ED8…8A67` en las 6 páginas; 1 `<script>` sin `src` por página | [medido] |
| Lista de exclusión (definición §2.6), con `\b…\b` | `_site/`: 21 archivos de texto, 0 coincidencias; `src/`: 32 archivos, 0 coincidencias; 0 nombres de archivo o carpeta con coincidencia | [medido] |
| Invariantes en `_site/*.html` | 0 `style="`, 0 `onclick`, 0 `<style` | [medido] |
| Clases del marcado cambiadas | 0: `git diff` sobre `src/**/*.astro` y `src/js` vacío; el único cambio de la fase en `src/` son `tokens.css` (+17) e `input.css` (+2 / −2) | [medido] |
| Propuestas `-/+` | 29 bloques, 91 líneas `-` (57 de `tailwind.config.js`, 30 de `DESIGN.md`, 1 de `README.md`, 1 de `AGENTS.md`, 2 de `_planificacion/README.md`), todas idénticas a una línea del archivo original y con una única coincidencia | [medido] por programa |
| `tailwind.config.js` con la propuesta aplicada (copia fuera del repositorio) | 64 colores leen variable y 7 siguen en hexadecimal (los estados); el nombre de la clase es el de su variable en 64 de 64; 0 variables de `:root` sin clase; los 49 hexadecimales actuales que pasan a variable valen igual que su variable (0 diferencias); el hexadecimal comentado coincide con el RGB en las 74 variables; llaves y paréntesis balanceados; `boxShadow.glass` usa `--color-neutral-900` | [medido] por lectura del texto; 🕒 **no se ejecutó** como JavaScript (el hook del repositorio solo deja correr `node scripts/*.mjs`) |
| Render en navegador, estados de interacción, otros navegadores | No se repitieron: ninguna clase del marcado cambió y las dos reglas modificadas leen el mismo triplete | 🕒 PENDIENTE (Fase B) |

### 4.4 Verificación de la Fase B (14-12-2026)

**Referencia:** el código de `903581e` (con `tailwind.config.js` ya leyendo variables), compilado antes de editar: `Ramita.Dve883qQ.css` de 56.815 B y una copia de `_site/` fuera del repositorio. La referencia de render de la Fase A no se conservó (quedó en la sesión del navegador), así que se rehízo: 84 volcados de estilos calculados (6 páginas × 7 viewports × 2 temas; mismas 21 propiedades de color, 16 variables y geometría de la Fase A; 725 filas en el Inicio a 320 px, igual que entonces) y 84 capturas, con movimiento reducido, transiciones terminadas y 700 ms de espera.

**Recuento previo de las clases del grupo (d)** [medido, por programa, antes de editar]: 39 = 7 `dark:bg-dark-background` (6 + 1 con `/90`) + 26 `dark:text-dark-on-background` + 6 `dark:border-dark-neutral-100`, igual que §5.4. Reparto: `404.astro` 1 (línea 27), `contacto.astro` 28 (líneas 35, 60, 86, 94, 109, 113, 119, 123, 129, 133, 139, 142, 166, 170, 176, 180) y `suscripcion-floral.astro` 10 (líneas 60, 114, 135, 155, 176, 182, 217, 283, 289, 355).

| Comprobación | Resultado | Etiqueta |
|:--|:--|:--|
| `pnpm run build:cf` | Código 0, «6 page(s) built in 2.14s»; CSS `Ramita.BzDh5NGT.css`, 56.923 B (+108 B frente a la referencia) | [medido] |
| Diff de las clases | 43 clases cambiadas en 31 líneas de 5 `.astro`: 2 `bg-primary-brand-block`, 2 `ring-offset-primary-brand-block`, 6 + 1 `dark:bg-surface-dark`, 6 `dark:border-outline-dark`, 26 `dark:text-on-surface-dark`; 0 cambios fuera de ese mapa; `git diff` sobre `src/js` vacío | [medido] |
| HTML de `_site/` contra la referencia | Por página solo cambian las clases anteriores y el `href` del CSS (index 4 trozos, servicios 2, suscripción 12, galería 2, contacto 17, 404 2) | [medido] |
| CSS compilado regla a regla | 729 reglas en la referencia y 730 en el nuevo. 5 solo en la referencia (los 4 `dark:…` renombrados y `ring-offset-primary-brand`, ya sin uso) y 6 solo en el nuevo (los 4 renombrados, `bg-primary-brand-block` y `ring-offset-primary-brand-block`). Las 11 coinciden con su equivalente renombrado, con el mismo cuerpo salvo el nombre de la variable; **0 reglas sin explicar** | [medido] |
| Orden de las reglas | 9 posiciones cambian de lugar: Tailwind ordena por nombre dentro de cada utilidad y `dark:border-outline-dark`, `dark:bg-surface-dark` y su `/90` ahora quedan después de `dark:border-dark-surface-variant` y `dark:bg-dark-surface-container-low`. Solo importaría si un mismo elemento llevara ambas clases: 0 casos en `src/` | [medido] |
| 84 volcados de estilos calculados | **84 de 84 sin diferencias de estilo** (80 idénticos). Los otros 4 (Inicio a 768 y 740 px, claro y oscuro) cambian solo el ancho de `#carousel-progress-thumb` en 0,3 a 0,7 px (el mismo indicador de §4.2) | [render] |
| 84 capturas | 76 idénticas píxel a píxel. 8 con diferencias, todas en Galería (412, 768, 1024 y 1280 px, claro y oscuro): de 311 a 15.793 píxeles, nivel máximo 15 de 255, dentro de la tercera miniatura de la franja de fotos, en un primer pliegue donde no cambió ninguna clase | [render] |
| Ruido medido | Referencia contra una segunda carga (6 páginas × 2 temas a 1280 px): volcados 12 de 12 idénticos; capturas 9 idénticas y 3 distintas (Inicio claro 368.941 px y nivel 41; Servicios claro y oscuro ≈347.400 px y nivel 83), siempre en fotos. Además, la propia referencia de Galería a 768 px claro, recapturada con su misma compilación, difiere 38.810 píxeles (nivel 17) de su primera captura, más que los 15.793 del código nuevo. El código nuevo, en 3 cargas, da capturas idénticas entre sí. Conclusión: las 8 diferencias son ruido de decodificación de fotos, no de color | [render] |
| Estado de foco con Tab real (Contacto, oscuro, ancho 1280) | Botón de tema del sitio, clic en el título del formulario y Tab: `#contact-name` con `:focus-visible`; fondo `rgb(31,36,33)`, borde `rgb(138,145,139)`, texto `rgb(243,243,240)` y anillo `rgb(140,199,154)`: los valores de `surface-dark`, `outline-dark` y `on-surface-dark` | [render] |
| Formulario con error | Envío vacío: lo detiene la validación nativa del navegador; sin `aria-invalid` ni mensaje propio; los 6 campos conservan fondo, borde y texto | [render] |
| Foco del banner del Inicio | Tras un Tab real, foco programático en «Agendar Reunión» y «Contactar por WhatsApp»: `:focus-visible`, `ring-offset-color` `rgb(49 105 68)` (el de `primary-brand-block`), anillo `rgb(248 247 243)`; fondo del bloque `rgb(49,105,68)`; «Explorar Servicios» sigue en `primary-brand` (`rgb(49,105,68)`) | [render] |
| `::selection` en ambos temas | Un párrafo de Contacto seleccionado: claro `253,210,211` (esperado, 70 % de `#FFC2C6` sobre `#F8F7F3`: `253,210,212`); oscuro `114,75,78` (esperado `113,75,78`); texto seleccionado en oscuro `248,247,243`. Diferencia de 1/255 por redondeo del navegador | [render] por muestreo de píxeles de la captura |
| Respaldo de `.hero-glass` | La regla `@supports not (backdrop-filter: blur(1px))` leída del CSSOM da `color-mix(… rgb(var(--color-dark-background)) 85%, transparent)` y se resuelve a `color(srgb 0.1216 0.1412 0.1294 / 0.85)` = `rgb(31 36 33 / .85)`. El respaldo no se activa en Edge; se evaluó el valor | [render] del valor resuelto; 🕒 el respaldo activo en un navegador sin `backdrop-filter` |
| Hexadecimales de los grupos (a), (b) y (d) fuera de `tokens.css` y `tailwind.config.js` | 0, salvo el comentario de `SelloOrigen.astro` y `sello-valdivia.svg` (`#FFC2C6`, grupo c). Sobre 100 valores de token (hexadecimales y tripletes `rgb()`). `tailwind.config.js` conserva solo los 7 estados en hexadecimal | [medido] |
| Script del tema (ADR-003) | Mismo SHA-256 `65A74ED8…8A67` en las 6 páginas; 1 `<script>` sin `src` por página | [medido] |
| Invariantes y lista de exclusión | `_site/*.html`: 0 `style="`, 0 `onclick`, 0 `<style`, 0 `href="#"`, 0 IDs duplicados; lista de exclusión con `\b…\b`: 0 coincidencias en `_site/` (21 archivos) y `src/` (32), 0 nombres de archivo | [medido] |
| Consola del navegador | 17 mensajes en la sesión, 0 errores y 0 advertencias | [render] |
| Menú móvil, modales de Servicios, Lightbox, hover de botones, envío válido del formulario | No se recorrieron en el navegador. Ninguna de las clases renombradas está en ellos (el panel móvil usa `dark-surface-container-low`; el modal y el Lightbox usan `dark-background` sin `dark:`, que no cambió); el envío válido abre `wa.me`, fuera de `localhost:4331` | 🕒 PENDIENTE (comprobación manual) |
| Otros navegadores y dispositivos reales | Solo Edge sin cabeza | 🕒 PENDIENTE |

**Usos de `dark-background`, `dark-on-background` y `dark-neutral-100` que se dejaron intactos (bloque fotográfico o capa sobre foto; conservan `dark-*`)** [código]:

| Dónde | Clases | Por qué se quedan |
|:--|:--|:--|
| `index.astro` 17 | `bg-dark-background text-dark-on-background` | Fondo y texto del Hero (foto) |
| `index.astro` 69, 124, 483, 509, 535, 563 | `bg-dark-background/60`, `/65` | Tarjeta de vidrio, control del carrusel y etiquetas sobre fotos |
| `index.astro` 82, 135, 488, 514, 542, 569 | `ring-offset-dark-background` | Separación del anillo de foco sobre fotos |
| `index.astro` 480, 506, 532, 560 y `servicios.astro` 380 | `from-/via-/to-dark-background/…` | Degradados sobre foto |
| `servicios.astro` 369 | `bg-dark-background/70` | Velo del modal de servicio |
| `galeria.astro` 492, 494, 508, 606 | `bg-dark-background text-dark-on-background`, `from-/via-dark-background`, `text-dark-neutral-100`, `bg-dark-background/95` | Capítulo «Novias MaGu» (foto) y Lightbox |
| `suscripcion-floral.astro` 23, 80, 81 | `bg-dark-background`, `/65`, `ring-offset-dark-background` | Hero de Suscripción (foto) y su control |
| `input.css` 509, 517 | `.hero-glass`: comentario y respaldo `rgb(var(--color-dark-background))` | Vidrio sobre la foto del Hero |

**Nota sobre `suscripcion-floral.astro:176`:** la etiqueta flotante sobre una foto de las tarjetas (`bg-surface/90 dark:bg-dark-background/90`) se contó como superficie porque su par claro es `surface` (se adapta al tema, a diferencia del Hero); pasa a `dark:bg-surface-dark/90`. Si el desarrollador la considera bloque fotográfico, basta revertir esa línea: el valor es el mismo.

## 5. Inventario de colores (Tarea 1) [código]

Conteos por coincidencia de texto en `src/**/*.{astro,js,css}` (clase con o sin variante y opacidad). Incluyen 3 menciones en comentarios de `input.css`. Las **102** apariciones de `dark:` se reparten así: **96**
variantes de color (9 tokens), 5 que no son color (`dark:hidden` ×2, `dark:block`, `dark:inline`, `dark:[color-scheme:dark]`) y 1 mención en un comentario de `FranjaBeneficios.astro`.

### 5.1 Grupo (a): ya eran variables reactivas (10 tokens, 524 usos)

| Token | Usos | Archivos principales |
|:--|--:|:--|
| `background` | 27 | contacto 8, index 7, galeria 5 |
| `surface` | 37 | index 12, servicios 12, suscripción 5 |
| `surface-container-low` | 17 | suscripción 7, index 6, galeria 3, footer 1 |
| `surface-container` | 29 | index 9, servicios 9, header 5, footer 4 |
| `surface-container-high` | 5 | header 2, index 2, servicios 1 |
| `on-surface` | 78 | index 21, contacto 17, servicios 10, suscripción 10 |
| `on-surface-variant` | 84 | index 18, contacto 14, footer 11, galeria 11 |
| `on-background` | 0 | sin uso en clases |
| `primary` | 247 | suscripción 48, servicios 43, galeria 37, index 37 |
| `on-primary-container` | 0 | sin uso en clases |

Además, `input.css` ya leía `rgb(var(--color-…))` en 19 reglas (cursor, controles, barra de desplazamiento, `.modal-scroll`, `.modal-prose`, `.fx-spotlight`).

### 5.2 Grupos (b) y (d) con uso: pasan a variable (22 tokens)

| Token | Usos | Con `dark:` | Dónde | Grupo |
|:--|--:|--:|:--|:--|
| `primary-brand` | 6 | 0 | botón Hero (index 82), insignia «Más popular» (suscripción 274), banner (index 679), franja (`FranjaBeneficios` 13), ring-offset del banner (index 718, 728) | **(d)** → `primary-brand` + `primary-brand-block` |
| `secondary-container` | 11 | 5 | rosa de comillas (carousel.js 25, 34), capullo de la `Ramita`, números 02/04 de la Galería en oscuro (galeria 157, 291), número «06» y filete del capítulo «Novias MaGu» (galeria 500, 501), segmento activo del control del Hero (hero-carousel.js 142, index 127), «especial» del banner (index 694), medallón de ícono (index 374); además `.fx-starlight` y `--accent` vía `theme()` | **(d)** → acento del titular (§5.7) |
| `dark-background` | 40 (1 en comentario) | 7 | bloque fotográfico 32; superficie 7 (ver 5.4) | **(d)** → propuesta §5.7 |
| `dark-on-background` | 28 | 26 | bloque fotográfico 2 (index 17, galeria 492); superficie 26 | **(d)** → propuesta §5.7 |
| `dark-neutral-100` | 7 | 6 | bloque fotográfico 1 (galeria 508); superficie 6 (contacto, bordes de campos) | **(d)** → propuesta §5.7 |
| `dark-surface-container-low` | 11 | 11 | solo superficie: panel móvil (header 129), tarjetas de contacto y suscripción | (b), un solo rol |
| `dark-surface-variant` | 13 | 13 | solo superficie: bordes de tarjetas (contacto, suscripción) | (b), un solo rol |
| `dark-on-surface-variant` | 21 | 21 | solo superficie: texto secundario en oscuro (404, contacto, suscripción) | (b), un solo rol |
| `dark-neutral-50` | 1 | 0 | solo bloque fotográfico (galeria 502) | (b), un solo rol |
| `neutral-50` | 62 | 0 | texto crema sobre Hero, banner y franja (index 41, franja 8, suscripción 6); `bg-neutral-50` del botón «Agendar Reunión»; anillos de foco; `.fx-starlight` y `.dark ::selection` vía `theme()` | (b) |
| `outline-variant` | 53 | 0 | bordes y separadores, siempre con opacidad (`/20`, `/30`, `/40`, `/60`) | (b) |
| `primary-fixed` | 13 | 3 | anillos de foco (Hero y tarjetas de Galería, 10) y precios en oscuro (suscripción, 3) | (b); dos usos, ver §5.7 |
| `on-primary` | 8 | 4 | `hover:text-on-primary` (index 4) y `dark:text-on-primary` de los botones primarios (4) | (b) |
| `secondary` | 9 | 0 | capullo de la `Ramita`, botón «Explorar las suscripciones», números 02/04 en claro; `.dark ::selection` vía `theme()` | (b) |
| `outline` | 6 | 0 | borde de campos de Contacto | (b) |
| `surface-container-lowest` | 2 | 0 | `hover:bg-…/10` de botones de contorno del Hero; `--star` de `.fx-starlight` vía `theme()` | (b) |
| `on-secondary` | 1 | 0 | texto del botón «Explorar las suscripciones» | (b) |
| `on-secondary-container` | 1 | 0 | ícono del medallón (index 374) | (b) |
| `on-primary-fixed` | 1 | 0 | texto del botón «Agendar Reunión» | (b) |
| `neutral-100` | 1 | 0 | `hover:bg-neutral-100` de «Agendar Reunión» | (b) |
| `neutral-900` | 1 | 0 | capa tenue del menú móvil (header 156); color base de las 2 sombras del header y de `shadow-glass` | (b) |
| `primary-container` | 0 | 0 | sin clases; lo usa `.bg-brillo` (28 %) vía `theme()` | (b) |

### 5.3 Grupo (b) sin uso en el DOM: se convierten por completitud (27 tokens)

`surface-container-highest`, `surface-dim`, `surface-variant`, `surface-bright`, `surface-tint`, `inverse-surface`, `inverse-on-surface`, `primary-fixed-dim`, `on-primary-fixed-variant`, `inverse-primary`,
`secondary-light`, `secondary-hover`, `secondary-fixed`, `secondary-fixed-dim`, `on-secondary-fixed`, `on-secondary-fixed-variant`, los 8 de la familia `tertiary`, `neutral-300`, `neutral-500` y `dark-neutral-300`.
**Decidido por el desarrollador (10 a 14-12-2026) [informado]:** se quedan como variables en `tokens.css` y como clases en `tailwind.config.js`. Una revisión posterior decide cuáles se eliminan: deuda **DT-63**
(propuesta -/+ en `_planificacion/README.md`, `propuestas-it01.md` sección E). Comprobado por programa: 0 usos como clase en `src/` y 1 declaración cada uno (en `tokens.css`) [medido].

### 5.4 Los `dark-*` separados por uso (bloque fotográfico o superficie del modo oscuro)

| Token | Bloque fotográfico (sin `dark:`) | Superficie del modo oscuro (con `dark:`) |
|:--|:--|:--|
| `dark-background` | Hero: fondo (index 17), tarjeta de vidrio `/60` (index 69), etiquetas `/60` sobre las fotos del carrusel de Servicios (index 483, 509, 535, 563), control del carrusel `/65` (index 124), ring-offset de botones (index 82, 488, 514, 542, 569, 135), degradados sobre foto (index 480, 506, 532, 560; servicios 380), Lightbox `/95` (galeria 606), capítulo «Novias MaGu» (galeria 492, 494), modal de servicio `/70` (servicios 369), hero de Suscripción (23, 80, 81) | Campos del formulario de Contacto (113, 123, 133, 142, 170, 180) y velo `/90` de un panel de Suscripción (176) |
| `dark-on-background` | Texto del Hero (index 17) y del capítulo «Novias MaGu» (galeria 492) | Texto de tarjetas en oscuro: contacto 16, suscripción 9, 404 1 |
| `dark-neutral-100` | Texto del capítulo «Novias MaGu» (galeria 508) | Borde de los campos de Contacto (6) |
| `dark-surface-container-low` | — | Panel móvil, tarjetas de Contacto y de Suscripción (11) |
| `dark-surface-variant` | — | Bordes de tarjetas de Contacto y de Suscripción (13) |
| `dark-on-surface-variant` | — | Texto secundario en 404, Contacto y Suscripción (21) |
| `dark-neutral-50` | Texto del capítulo «Novias MaGu» (galeria 502) | — |

Hallazgo [código]: en estas superficies, `dark-background` (`#1F2421`), `dark-on-background` (`#F3F3F0`), `dark-surface-container-low` (`#2B302D`) y `dark-on-surface-variant` (`#BFC5BE`) valen **exactamente** lo mismo que
el valor oscuro de `background`, `on-background`, `surface-container-low` y `on-surface-variant`; por eso varios pares `X dark:dark-X` son redundantes con el token reactivo. Quitar los pares sería una refactorización de
clases que esta iteración no pide (ver §5.6, opción B).

### 5.5 Grupo (c): se quedan fijos

| Elemento | Dónde | Motivo |
|:--|:--|:--|
| `error`, `on-error`, `error-container`, `on-error-container`, `success`, `info` | `tailwind.config.js`; sin uso en el DOM | Estados (definición §2.1) |
| `warning` | estrellas de reseñas (carousel.js 35, index 610) | Estado |
| `.bg-noise` | `input.css` (SVG `feTurbulence` en base64, sin atributo de color) | Textura (grupo c) |
| `#FFC2C6` fijo de los pétalos del sello | `src/assets/marca/sello-valdivia.svg` y comentario de `SelloOrigen.astro` | D-20 |
| `#000` de las máscaras `.carousel-fade` | `input.css` (4 apariciones) | Máscara de opacidad: no pinta color |

**Decidido por el desarrollador (14-12-2026) [informado]:** los colores por defecto de Tailwind `white` y `black` no son tokens del proyecto y **quedan fijos sobre fotografías** (grupo c), igual con la temporada: `text-white` ×37, `bg-black/40` ×34, `border-white/10` ×7,
`text-white/70` ×3, `ring-white` ×3, `border-white/15` ×3, `border-white/20` ×1 y `bg-black/30` ×1 (el velo de la foto del hero de Suscripción) [código, conteo de la Fase A]. Quedan documentados en `tokens.css` (lista «fuera de este archivo») y en la propuesta de `DESIGN.md` §2.6;
nótese que `bg-black/30` es un velo oscuro sobre una foto y `DESIGN.md` §11.7 prohíbe los scrims en el Hero del Inicio (el de Suscripción es otra página).

### 5.6 Literales de color

| Dónde | Literal | Grupo | Tratamiento |
|:--|:--|:--|:--|
| `input.css`, 6 reglas con 10 llamadas `theme('colors.…')` | `::selection`, `.dark ::selection` (×2), `.bg-brillo`, `.fx-starlight` (×3), `.fx-starlight--accent` (×2), `.hero-glass` | (b) | Reemplazados por `rgb(var(--color-…))` ✅ |
| `SiteHeader.astro` 12 y 129 | `rgba(53,54,58,0.06)` y `rgba(53,54,58,0.12)` | (b) | Reemplazados por `rgb(var(--color-neutral-900)/…)` ✅ |
| `tailwind.config.js` `boxShadow.glass` | `rgb(255 255 255 / 0.12)` y `rgb(53 54 58 / 0.6)` | (b) | Propuesta A.4 (blanco del brillo interior se queda: no cambia con la temporada) |
| `src/js/**/*.js` | ningún hexadecimal, `rgb()` ni `rgba()` | — | Nada que cambiar [medido] |
| `src/**/*.astro` (clases arbitrarias) | solo las 2 sombras del header | (b) | ✅ |

### 5.7 Tokens de doble rol (d) y nombres propuestos

| Token actual | Rol 1 (se queda) | Rol 2 (se separa) | Nombre propuesto (valor actual igual) | Estado |
|:--|:--|:--|:--|:--|
| `primary-brand` | botón «Explorar Servicios» e insignia «Más popular» | fondo del banner del Inicio, de `FranjaBeneficios` y `ring-offset` del banner | `primary-brand-block` (`--color-primary-brand-block`) | **Decidido (D-14)**; variable ya en `tokens.css`; clases en la Fase B |
| `secondary-container` | rosa: comillas, «especial», capullo de la `Ramita`, números 02/04 y «06», segmento activo, medallón | acento del titular del Hero: `--ink` de `.fx-starlight--accent` y `--ink-3` de `.fx-starlight` | **`hero-accent`** (`--color-hero-accent`, hoy `255 194 198`) | **Decidido (14-12-2026)**; variable en `tokens.css` y `.fx-starlight` ya la lee (Fase A.2); clase en `tailwind.config.js` pendiente (propuesta A) |
| `dark-background` | bloque fotográfico (se queda con el nombre) | superficie del modo oscuro (campos de Contacto ×6, velo `/90` ×1) | **`surface-dark`** (`--color-surface-dark`, hoy `31 36 33`) | **Decidido (14-12-2026)**; variable en `tokens.css`; clases del marcado en la Fase B |
| `dark-on-background` | bloque fotográfico (se queda) | texto sobre superficies oscuras (28 usos con `dark:`: 26) | **`on-surface-dark`** (`--color-on-surface-dark`, hoy `243 243 240`) | **Decidido (14-12-2026)**; variable en `tokens.css`; clases del marcado en la Fase B |
| `dark-neutral-100` | bloque fotográfico (se queda) | borde de campos de Contacto (6) | **`outline-dark`** (`--color-outline-dark`, hoy `138 145 139`) | **Decidido (14-12-2026)**; variable en `tokens.css`; clases del marcado en la Fase B |

Criterio de los nombres: sufijo `-dark` = valor de la variante `dark:` (superficie), prefijo `dark-` = contraste fijo (heredado, `DESIGN.md` §3). `dark-surface-container-low`, `dark-surface-variant`,
`dark-on-surface-variant` y `dark-neutral-50` tienen un solo rol y **no** se dividen.

* **Opción A (elegida por el desarrollador, 14-12-2026):** aplicar la división con los nombres de arriba: 4 variables nuevas en `tokens.css` ✅ (Fase A.2), las 2 líneas del acento en `.fx-starlight` ✅ (Fase A.2), 4 tokens nuevos en `tailwind.config.js` (propuesta A, a cargo del desarrollador) y
  39 clases cambiadas (7 + 26 + 6: `dark:bg-dark-background` → `dark:bg-surface-dark`, etc.) en la Fase B. Sin cambio visual. **El bloque fotográfico conserva `dark-*`; solo la superficie del modo oscuro pasa a los nombres nuevos.**
  `.dark` no redeclara las 4 variables: valen igual en claro y oscuro, solo se leen con `dark:` o en el Hero (bloque fijo) y la temporada las redefinirá en `.vino-oro` y `.vino-oro.dark` (It. 03).
* **Opción B (descartada):** eliminar los pares redundantes (por ejemplo, `text-on-surface dark:text-dark-on-background` → `text-on-surface`), porque el token reactivo ya vale lo mismo en oscuro. Reduce tokens, pero toca hasta 54 clases
  (26 + 21 + 7) y la iteración no lo pide.
* **Candidatos a vigilar en la It. 03** (no son (d) según la definición, no se proponen cambios): `primary-fixed` (anillo de foco sobre foto frente a precios en oscuro) y `neutral-50` (crema de texto frente al relleno del
  botón «Agendar Reunión»).

## 6. Marcadores de patrón (Tarea 3.2): tabla definitiva por página [código, medido]

Criterio (D-17, D-19): `patron-seccion` va en cada `<section>` de contenido cuyo fondo visible es `background` o `surface-container-low`, sin heros, sin bloques con foto de fondo, sin tarjetas ni modales. La sección que contiene el banner del Inicio o `FranjaBeneficios` la lleva. Tailwind no genera CSS para el marcador (0 coincidencias en el CSS compilado) [medido].
«Fondo visible» es el de la propia sección o, si no declara uno, el de `<main>` (`bg-background`) o el del `<body>` (`bg-background`). «Ancho»: **full-bleed** = la caja de la sección ocupa todo el ancho (`w-full`, con el tope `max-w-[80rem]` solo en un `<div>` interior); **max-w** = el tope de 80 rem está en la propia `<section>`, así que su caja (y un patrón de fondo) cubre solo 1280 px.

| Página | Sección | Archivo:línea | Fondo visible | Ancho | Marcador |
|:--|:--|:--|:--|:--|:--|
| Inicio | Hero `#titular` | `index.astro:16` | `dark-background` con fotos | full-bleed (`w-full -mt-20`) | No (hero) |
| Inicio | Franja operativa | `index.astro:149` | `surface-container-low` | full-bleed | **Sí** |
| Inicio | `#servicios` | `index.astro:188` | `background` (de `<main>`) | full-bleed | **Sí** |
| Inicio | `#suscripcion` | `index.astro:359` | `surface-container-low` | full-bleed | **Sí** |
| Inicio | `#galeria` | `index.astro:458` | `background` (de `<main>`) | full-bleed | **Sí** |
| Inicio | Reseñas | `index.astro:595` | `surface-container-low` | full-bleed | **Sí** |
| Inicio | Sección del banner | `index.astro:675` | `background` (de `<main>`); el banner `primary-brand` va en un `<div>` interior | full-bleed | **Sí** (D-19) |
| Servicios | Catálogo de servicios | `servicios.astro:14` | `background` (de `<main>`) | **max-w** (`w-full max-w-[80rem] mx-auto` en la propia `<section>`) | **Sí** |
| Servicios | `FranjaBeneficios` | `FranjaBeneficios.astro:9` (usada en `servicios.astro:364`, dentro de `<main>`) | `background` (de `<main>`); la franja `primary-brand` va en un `<div>` interior | full-bleed | **Sí** (D-19) |
| Servicios | `#modal-gallery-section` | `servicios.astro:394` | el del modal de servicio (dentro de `#service-modal`) | n/a (modal) | No (modal) |
| Suscripción Floral | Hero | `suscripcion-floral.astro:16` | foto de fondo | full-bleed (`h-[80vh] md:h-[600px]`) | No (hero) |
| Suscripción Floral | `#info-suscripcion` | `suscripcion-floral.astro:96` | `background` (de `<main>`) | **max-w** (`w-full max-w-[80rem] mx-auto` en la propia `<section>`) | **Sí** |
| Suscripción Floral | `#planes` | `suscripcion-floral.astro:192` | `background` (de `<main>`) | full-bleed (el `max-w-[80rem]` está en el `<div>` de la línea 193) | **Sí** |
| Suscripción Floral | `FranjaBeneficios` | `FranjaBeneficios.astro:9` (usada en `suscripcion-floral.astro:415`, fuera de `<main>`) | `background` (del `<body>`) | full-bleed | **Sí** (D-19) |
| Galería | Encabezado de página | `galeria.astro:15` | `surface` | full-bleed | No (fondo `surface`) |
| Galería | `#suscripcion-floral` | `galeria.astro:42` | `background` | full-bleed | **Sí** |
| Galería | `#gift-cards` | `galeria.astro:152` | `surface-container-low` | full-bleed | **Sí** |
| Galería | `#decoracion-mesas` | `galeria.astro:201` | `background` | full-bleed | **Sí** |
| Galería | `#ramos-de-novia` | `galeria.astro:286` | `surface-container-low` | full-bleed | **Sí** |
| Galería | `#floristeria` | `galeria.astro:395` | `background` | full-bleed | **Sí** |
| Galería | `#novias-magu` | `galeria.astro:492` | `dark-background` con foto de fondo | full-bleed | No (foto de fondo) |
| Galería | `FranjaBeneficios` | `FranjaBeneficios.astro:9` (usada en `galeria.astro:633`, fuera de `<main>`) | `background` (del `<body>`) | full-bleed | **Sí** (D-19) |
| Contacto | Tarjeta del formulario | `contacto.astro:81` | `surface` (`dark:dark-surface-container-low`) | tarjeta (`max-w-4xl`) | No (tarjeta) |
| 404 | — | — | — | — | No tiene `<section>`: el contenido va directo en `<main>` |
| Todas | Footer | `SiteFooter.astro:11` | `surface-container-low` | full-bleed | `patron-pie` **Sí** |

**Totales** [código, medido]: 21 `<section>` en `src/` (index 7, galería 7, suscripción 3, servicios 2, contacto 1 y `FranjaBeneficios` 1); 15 llevan `patron-seccion` y 6 no (el hero del Inicio, `#modal-gallery-section`, el hero de Suscripción, el encabezado de la Galería, `#novias-magu` y la tarjeta de Contacto). `FranjaBeneficios` es un componente único: su `<section>` lleva la clase una vez y aparece en 3 páginas. En `_site/`: `patron-seccion` ×17 (index 6, galeria 6, servicios 2, suscripción 3) y `patron-pie` ×6.

**Corrección del reporte de la Fase A [informado por el desarrollador, verificado en el código]:** el reporte final de la Fase A decía que el catálogo de Servicios y `#info-suscripcion` «quedaron sin marcador» por tener `max-w-[80rem]`. Es falso: ambos **sí** llevan `patron-seccion` (`servicios.astro:14` y `suscripcion-floral.astro:96`) y ya estaban contados en los 15 y en la tabla de la Fase A. Lo que no se resolvió es otra cosa: esas dos `<section>` tienen el tope de ancho en la propia caja.

**Nota para la It. 04 (no corregida aquí; ningún marcador se movió):** en esas dos secciones (`servicios.astro:14` y `suscripcion-floral.astro:96`) un patrón de fondo pintaría solo 1280 px centrados y dejaría lisos los márgenes en pantallas más anchas. La It. 04 decide si el tope pasa a un `<div>` interior (como `#planes`) o si el marcador va en un contenedor de ancho completo.
## 7. Desviaciones, hallazgos y deuda fuera de alcance

1. **Rama inexistente al iniciar.** La especificación decía que `feat/tema-vino-oro` ya estaba creada; el repositorio estaba en `main`. El agente no puede crear ramas (§3 de `AGENTS.md`); el desarrollador la creó y se confirmó con `git status` [medido].
2. **Primera referencia inválida** (transiciones de color a medias), descartada y rehecha (§2).
3. **Volcados en lugar de capturas «a ciegas»:** además de las 84 capturas, la comparación principal es de estilos calculados, que detecta cambios de color que un píxel no muestra (estados, anillos, variables). Los estados de interacción
   y los modales no se cubren (🕒 PENDIENTE para la Fase B).
4. **`tailwind.config.js`, `DESIGN.md` y `README.md` no se tocaron**, como pide la iteración; sus propuestas están en `propuestas-it01.md`.
5. **`.bg-brillo` con `0` en lugar de `0%`** (ver §3).
6. **Hallazgo (DT nueva sugerida, severidad baja):** el indicador `#carousel-progress-thumb` se actualiza con un `resize` con retardo y puede quedar atrasado en lecturas inmediatas; no es visible para una persona, pero estorba a las mediciones automáticas.
7. **Hallazgo:** los pares `X dark:dark-X` redundantes con tokens reactivos (§5.4).
8. **Hallazgo:** secciones con `max-w-[80rem]` que no cubrirán el ancho completo con un patrón (§6).
9. **Hallazgo (contexto):** `_planificacion/02-arquitectura/stack-tecnologico.md` §2 aún dice «darkMode: 'class'»; es coherente con esta iteración (el cambio es de la It. 02). Se actualizará con su autorización.
10. **Nota: commit `dc3cae8` (cambio del arnés, ajeno a la iteración) [medido: `git show --stat`].** `Épica 12 - Arnés: browser_evaluate sin aprobación manual, revisado por hook que bloquea red y ofuscación y pregunta si altera la página`, del desarrollador el 14-12-2026: toca solo `.claude/hooks/pruebas/probar-hooks.mjs` (+51), `.claude/hooks/revisar-evaluate-playwright.mjs` (nuevo, 111 líneas) y `.claude/settings.json` (+172 / −10 en total). No toca `src/`, ni el sitio ni ningún archivo de la iteración, y el agente no lo editó ni lo revisó (`.claude/**` es de solo lectura para el agente). Se registra solo para que el historial no lo confunda con trabajo de la Iteración 01; en la Fase B cambia cómo se aprueba `browser_evaluate` en el navegador del agente.
11. **Corrección de un error del reporte de la Fase A:** ver §6. El catálogo de Servicios y `#info-suscripcion` sí llevan `patron-seccion`; la tabla por página de §6 es la definitiva (21 `<section>`: 15 con marcador, 6 sin él) [código].
12. **El commit `4df9840` ya usó el mensaje «Iteración 01: colores centralizados…»** (el que esta bitácora reservaba para la Fase B), y contiene la Fase A. Los cambios de la Fase A.2 quedan sin commitear; se sugieren mensajes distintos en §10 [medido: `git log`].
13. **Verificación de la config propuesta sin ejecutarla:** el hook `bloquear-comandos-riesgosos.mjs` solo deja correr `node scripts/*.mjs`; un script de comprobación en la carpeta de trabajo del agente fue bloqueado, y se rehízo la comprobación en PowerShell (lectura de texto, §4.3). No se evadió el bloqueo.
14. **Fase B: referencia rehecha desde `903581e`.** La referencia de render de la Fase A no se conservó, así que se tomó una nueva con el código de `903581e` (la config ya leyendo variables) antes de editar. La comparación de la Fase B prueba, por tanto, que las 43 clases renombradas no cambian nada respecto de ese estado; el paso de hexadecimal a variable ya se había probado en la Fase A (§4) y por regla a regla del CSS.
15. **Capturas de Galería: ruido de fotos, no de color.** 8 de las 84 capturas difieren de la referencia (≤ 15.793 píxeles, nivel ≤ 15) dentro de una foto, en un primer pliegue sin clases cambiadas; la propia referencia recapturada difiere más (38.810 píxeles, nivel 17) (§4.4). Para recapturar la referencia se sirvió temporalmente su copia de `_site/` en el puerto 4331 y se restituyó el `_site/` nuevo; la compilación final (`build:cf`, código 0) es del código actual.
16. **Comentarios que aún dicen `primary-brand`.** `index.astro:678` (comentario HTML «fondo sólido primary-brand», que sí llega a `_site/`) y `FranjaBeneficios.astro:5` (comentario del encabezado) siguen nombrando el token anterior; no se cambiaron para que el diff del HTML sea solo de clases (restricción de la tarea). Se sugiere ajustarlos en la It. 02.
17. **Intentos bloqueados por el arnés, sin efecto:** un `curl` a `localhost` para comprobar el servidor (prohibido por `AGENTS.md` §3.5) y un `browser_evaluate` con `constructor` (bloqueado por `revisar-evaluate-playwright.mjs`). Se reemplazaron por la salida del servidor y por una consulta sin ese término.
18. **Envío válido del formulario de Contacto no probado:** abre `wa.me` (`contact-form.js:82`), fuera de `localhost:4331`; no está permitido en el navegador del agente. Los estilos de ese flujo no cambiaron, pero queda 🕒 PENDIENTE como prueba manual.
19. **`suscripcion-floral.astro:176`:** ver la nota de §4.4 (etiqueta sobre foto contada como superficie, reversible sin efecto visual).

## 8. Archivos modificados y propuestas para archivos protegidos

* Modificados en la Fase A (ya en `4df9840`): `src/css/input.css`, `src/components/SiteHeader.astro`, `SiteFooter.astro`, `secciones/FranjaBeneficios.astro`, `src/pages/index.astro`, `galeria.astro`, `servicios.astro`, `suscripcion-floral.astro`.
* Nuevos en la Fase A (ya en `4df9840`): `src/css/tokens.css`, `_planificacion/04-bitacora/bitacora-epica-12/bitacora-iteracion-01.md` y `propuestas-it01.md`.
* **Tocados en la Fase A.2:** `src/css/tokens.css` (+17), `src/css/input.css` (+2 / −2), `_planificacion/04-bitacora/bitacora-epica-12/propuestas-it01.md` y `bitacora-iteracion-01.md` (actualizados). Ningún `.astro`, ningún `.js`.
* Propuestas `-/+` (**sin aplicar**): `propuestas-it01.md` — A. `tailwind.config.js` (57 líneas `-`, 5 tokens nuevos), B. `DESIGN.md` (30), C. `README.md` (1), D. `AGENTS.md` (1, opcional), E. `_planificacion/README.md` (2: DT-63 y su fila del historial). Las 91 líneas `-` se verificaron por programa como idénticas a las del archivo original.
* **Tocados en la Fase B:** `src/components/secciones/FranjaBeneficios.astro`, `src/pages/index.astro`, `contacto.astro`, `suscripcion-floral.astro` y `404.astro` (43 clases, solo nombres de clase), esta bitácora, `propuestas-it01.md` (encabezado: A aplicada, B a E aplicables ahora) y `_planificacion/04-bitacora/estado-actual.md` (una línea). Ningún `.js`, ningún CSS.
* **Propuestas pendientes del desarrollador tras la Fase B (orden):** B `DESIGN.md` (30 líneas `-`), C `README.md` (1), D `AGENTS.md` (1, opcional) y E `_planificacion/README.md` (2: DT-63 y su fila del historial). Las 34 líneas `-` se re-verificaron por programa contra los archivos actuales: todas idénticas y con una única coincidencia. La sección A ya está aplicada (`903581e`).

## 9. Fase B: plan y estado (ejecutada el 14-12-2026; resultados en §4.4)

Los puntos 1 a 4 se ejecutaron tal como se planearon (la pasada de clases dio 39 y las 4 del banner y la franja; el punto 3 con las reservas de §4.4); el punto 5 se cumplió con esta bitácora y la línea de `estado-actual.md`.

1. `bg-primary-brand` → `bg-primary-brand-block` en el banner del Inicio (index 679) y en `FranjaBeneficios` (13), y `focus-visible:ring-offset-primary-brand` → `…-primary-brand-block` en los botones del banner (index 718, 728). Sin tocar el botón «Explorar Servicios» (82) ni la insignia «Más popular» (suscripción 274).
2. **Pasada de clases del grupo (d), opción A (decidida el 14-12-2026):** solo en superficies del modo oscuro (el bloque fotográfico conserva `dark-*`): `dark:bg-dark-background` → `dark:bg-surface-dark` (7), `dark:text-dark-on-background` → `dark:text-on-surface-dark` (26) y `dark:border-dark-neutral-100` → `dark:border-outline-dark` (6), con las variantes de opacidad (`/90`) y de estado que existan. 39 clases según el inventario de la Fase A (§5.4): se recuentan por programa antes de editar. Requiere los 4 tokens en `tailwind.config.js` (propuesta A).
3. Repetir la verificación completa (84 volcados y 84 capturas), más la comparación regla a regla del CSS compilado y estados de interacción forzados.
4. 0 hexadecimales (b) fuera de `tokens.css` y `tailwind.config.js`; mismo SHA-256 del script del tema; View Transition; lista de exclusión.
5. Cerrar esta bitácora y agregar la línea a `estado-actual.md`.

## 10. Mensaje de commit sugerido

* **Fase A.2** (este cierre parcial: `tokens.css`, `input.css` y propuestas): `Épica 12 - Iteración 01: variables hero-accent, surface-dark, on-surface-dark y outline-dark en tokens.css y propuestas definitivas.`
* **Fase B** (cierre de la iteración; el mensaje `Épica 12 - Iteración 01: colores centralizados en tokens.css sin cambios visuales.` ya se usó en `4df9840`): `Épica 12 - Iteración 01: banner y franja con primary-brand-block y superficies del modo oscuro con sus tokens, sin cambios visuales.`
