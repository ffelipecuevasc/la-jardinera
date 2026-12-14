# Bitácora de Ejecución - Épica 12 - Iteración 01 (parcial: Fase A)

**Fecha de ejecución:** 14-12-2026 (Fase A)
**Agente:** Claude Code
**Objetivo:** que todo color del sitio salga de una variable CSS declarada en `src/css/tokens.css`, sin cambiar un solo píxel.
**Estado:** 🕒 Fase A ejecutada y verificada; **Fase B pendiente** de que el desarrollador aplique `tailwind.config.js`.

Etiquetas: [código] confirmado por lectura o búsqueda en el código; [medido] salida de un comando o de una medición; [render] confirmado en el
navegador del agente (Edge sin cabeza, `http://localhost:4331`); [informado] dicho por el desarrollador. Lo no medido va como 🕒 PENDIENTE.

---

## 1. Resumen ejecutivo

* Se creó `src/css/tokens.css` con **60 variables en `:root`** y **10 en `.dark`**, más los bloques `.vino-oro` y `.vino-oro.dark` vacíos [código, medido].
  Los 20 valores que ya existían en `input.css` se movieron sin cambios (20 de 20 iguales, comprobado por programa) [medido].
* `input.css` importa `tokens.css` al inicio, ya no declara variables de color y sus 6 reglas con `theme('colors.…')` leen variables [código].
* Se agregaron los marcadores sin estilo `patron-seccion` (15 `<section>` en el código: 14 en 4 páginas y la de `FranjaBeneficios`, que se repite en 3 páginas; 17 apariciones en `_site/`) y `patron-pie` (footer) [código, medido].
* Las dos sombras del header leen `--color-neutral-900` [código].
* **Verificación [render] de las 84 combinaciones** (6 páginas × 7 viewports × 2 temas): 0 diferencias de estilo calculado; la única diferencia de
  geometría es el ancho de un indicador decorativo del carrusel de reseñas (≤ 0,4 px con la página asentada); 67 de 84 capturas idénticas píxel a píxel
  y las otras 17 dentro del ruido medido de la propia referencia (§4).
* No se tocó `tailwind.config.js` ni ningún archivo protegido. Las propuestas `-/+` están en `propuestas-it01.md` (84 líneas `-` verificadas por programa).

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
| `src/css/tokens.css` (nuevo, 155 líneas, CRLF sin BOM) | Cabecera con la regla «un componente nunca declara un color» y «un token, un rol»; `:root` (60 variables), `.dark` (10), `.vino-oro` y `.vino-oro.dark` vacíos y remitidos a la It. 03 | +155 |
| `src/css/input.css` | `@import './tokens.css';` al inicio; se quitan las 20 variables de color de `@layer base` (queda `--expo-out`); `::selection`, `.dark ::selection`, `.bg-brillo`, `.fx-starlight`, `.fx-starlight--accent` y el respaldo de `.hero-glass` pasan de `theme('colors.…')` a `rgb(var(--color-…))` | +19 / −55 |
| `src/components/SiteHeader.astro` | `shadow-[0_1px_8px_rgba(53,54,58,0.06)]` y `shadow-[0_8px_24px_rgba(53,54,58,0.12)]` pasan a `rgb(var(--color-neutral-900)/0.06)` y `/0.12` | +2 / −2 |
| `src/components/SiteFooter.astro` | `patron-pie` en la raíz `<footer>` | +1 / −1 |
| `src/components/secciones/FranjaBeneficios.astro` | `patron-seccion` en su `<section>` | +1 / −1 |
| `src/pages/index.astro` | `patron-seccion` en 6 secciones | +6 / −6 |
| `src/pages/galeria.astro` | `patron-seccion` en 5 secciones | +5 / −5 |
| `src/pages/servicios.astro` | `patron-seccion` en 1 sección | +1 / −1 |
| `src/pages/suscripcion-floral.astro` | `patron-seccion` en 2 secciones | +2 / −2 |
| `_planificacion/04-bitacora/bitacora-epica-12/` | Esta bitácora y `propuestas-it01.md` | nuevos |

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
**Decisión a confirmar:** la iteración no los nombra. Se convirtieron para que `tailwind.config.js` quede «solo variables, salvo estados» (DoD de la épica). Si prefieres dejarlos como hexadecimal o eliminarlos, se
quitan de `tokens.css` y de la propuesta sin efecto visual.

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

**Consulta (no decidida, no tocada):** los colores por defecto de Tailwind `white` y `black` no son tokens del proyecto y quedan fijos sobre fotografías: `text-white` ×37, `bg-black/40` ×34, `border-white/10` ×7,
`text-white/70` ×3, `ring-white` ×3, `border-white/15` ×3, `border-white/20` ×1 y `bg-black/30` ×1 (el velo de la foto del hero de Suscripción). Siguen igual con la temporada salvo que decidas lo contrario;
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
| `secondary-container` | rosa: comillas, «especial», capullo de la `Ramita`, números 02/04 y «06», segmento activo, medallón | acento del titular del Hero: `--ink` de `.fx-starlight--accent` y `--ink-3` de `.fx-starlight` | **`hero-accent`** (`--color-hero-accent`, hoy `255 194 198`) | **Propuesto**, sin aplicar |
| `dark-background` | bloque fotográfico (se queda con el nombre) | superficie del modo oscuro (campos de Contacto ×6, velo `/90` ×1) | **`surface-dark`** (`--color-surface-dark`, hoy `31 36 33`) | **Propuesto**, sin aplicar |
| `dark-on-background` | bloque fotográfico (se queda) | texto sobre superficies oscuras (28 usos con `dark:`: 26) | **`on-surface-dark`** (`--color-on-surface-dark`, hoy `243 243 240`) | **Propuesto**, sin aplicar |
| `dark-neutral-100` | bloque fotográfico (se queda) | borde de campos de Contacto (6) | **`outline-dark`** (`--color-outline-dark`, hoy `138 145 139`) | **Propuesto**, sin aplicar |

Criterio de los nombres: sufijo `-dark` = valor de la variante `dark:` (superficie), prefijo `dark-` = contraste fijo (heredado, `DESIGN.md` §3). `dark-surface-container-low`, `dark-surface-variant`,
`dark-on-surface-variant` y `dark-neutral-50` tienen un solo rol y **no** se dividen.

* **Opción A (recomendada):** aplicar la división con los nombres de arriba: 4 variables nuevas en `tokens.css`, 4 tokens nuevos en `tailwind.config.js`, 39 clases cambiadas (7 + 26 + 6: `dark:bg-dark-background` → `dark:bg-surface-dark`,
  etc.) y las 2 líneas del acento en `.fx-starlight`. Sin cambio visual. Es una pasada adicional pequeña antes de cerrar la iteración.
* **Opción B:** eliminar los pares redundantes (por ejemplo, `text-on-surface dark:text-dark-on-background` → `text-on-surface`), porque el token reactivo ya vale lo mismo en oscuro. Reduce tokens, pero toca hasta 54 clases
  (26 + 21 + 7) y la iteración no lo pide.
* **Candidatos a vigilar en la It. 03** (no son (d) según la definición, no se proponen cambios): `primary-fixed` (anillo de foco sobre foto frente a precios en oscuro) y `neutral-50` (crema de texto frente al relleno del
  botón «Agendar Reunión»).

## 6. Marcadores de patrón (Tarea 3.2) [código, medido]

`patron-seccion` solo en `<section>` con fondo visible `background` o `surface-container-low`, sin heros ni bloques con foto de fondo. Tailwind no genera CSS para ellos (0 coincidencias en el CSS compilado) [medido].

| Página | Con `patron-seccion` | Sin él, y por qué |
|:--|:--|:--|
| Inicio | 6: franja operativa (`bg-surface-container-low`), `#servicios`, `#suscripcion` (`bg-surface-container-low`), `#galeria`, reseñas (`bg-surface-container-low`), sección del banner (D-19) | `#titular` (hero) |
| Servicios | 1: la sección del catálogo (`max-w-[80rem]`, ver nota) + la de `FranjaBeneficios` | `<section id="modal-gallery-section">` (dentro de un modal) |
| Suscripción Floral | 2: `#info-suscripcion` (`max-w-[80rem]`, ver nota) y `#planes` + la de `FranjaBeneficios` | el hero (`h-[80vh]`) |
| Galería | 5: `#suscripcion-floral`, `#gift-cards`, `#decoracion-mesas`, `#ramos-de-novia`, `#floristeria` + la de `FranjaBeneficios` | el encabezado de página (`bg-surface`, no es `background` ni `surface-container-low`) y `#novias-magu` (foto de fondo) |
| Contacto | 0 | su única `<section>` es la tarjeta del formulario (`bg-surface`) |
| 404 | 0 | no tiene `<section>`: el contenido va directo en `<main>` |
| Footer (6 páginas) | `patron-pie` en la raíz `<footer>` de `SiteFooter.astro` | — |

`FranjaBeneficios` es un componente único: su `<section>` lleva la clase una vez y aparece en Servicios, Suscripción Floral y Galería. Totales en `_site/`: `patron-seccion` ×17 en 4 páginas (index 6, galeria 6, servicios 2,
suscripción 3) y `patron-pie` ×6 [medido].

**Nota para la It. 04 (no corregida aquí):** en Servicios (catálogo) y en Suscripción (`#info-suscripcion`) la `<section>` tiene `max-w-[80rem] mx-auto`; un patrón de fondo pintaría solo esos 1280 px y no el ancho completo.
Habrá que decidir si el marcador va en un contenedor de ancho completo o si el ancho máximo pasa al `<div>` interior.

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

## 8. Archivos modificados y propuestas para archivos protegidos

* Modificados: `src/css/input.css`, `src/components/SiteHeader.astro`, `SiteFooter.astro`, `secciones/FranjaBeneficios.astro`, `src/pages/index.astro`, `galeria.astro`, `servicios.astro`, `suscripcion-floral.astro`.
* Nuevos: `src/css/tokens.css`, `_planificacion/04-bitacora/bitacora-epica-12/bitacora-iteracion-01.md` y `propuestas-it01.md`.
* Propuestas `-/+` (**sin aplicar**): `propuestas-it01.md` — A. `tailwind.config.js` (57 líneas `-`), B. `DESIGN.md` (25), C. `README.md` (1), D. `AGENTS.md` (1, opcional). Las 84 líneas `-` se verificaron por programa como idénticas a las del archivo.

## 9. Pendiente de la Fase B (cuando el desarrollador aplique `tailwind.config.js`)

1. `bg-primary-brand` → `bg-primary-brand-block` en el banner del Inicio (index 679) y en `FranjaBeneficios` (13), y `focus-visible:ring-offset-primary-brand` → `…-primary-brand-block` en los botones del banner (index 718, 728). Sin tocar el botón «Explorar Servicios» (82) ni la insignia «Más popular» (suscripción 274).
2. Repetir la verificación completa (84 volcados y 84 capturas), más la comparación regla a regla del CSS compilado y estados de interacción forzados.
3. 0 hexadecimales (b) fuera de `tokens.css` y `tailwind.config.js`; mismo SHA-256 del script del tema; View Transition; lista de exclusión.
4. Cerrar esta bitácora y agregar la línea a `estado-actual.md`.

## 10. Mensaje de commit sugerido

Fase B (al cerrar la iteración): `Épica 12 - Iteración 01: colores centralizados en tokens.css sin cambios visuales.`
