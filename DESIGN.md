# DESIGN.md — Sistema de Diseño de La Jardinera Florería

> **Única fuente de la verdad** para tipografía, color, espaciado, componentes, efectos y accesibilidad visual del
> sitio https://lajardinerafloreria.cl.
>
> **Gobernanza:** solo el desarrollador edita este archivo. Los agentes de IA lo leen de forma obligatoria antes de
> cualquier cambio visual y proponen modificaciones mediante el protocolo de `AGENTS.md` §2.
>
> **Regla general:** está prohibido inventar colores, tamaños, sombras o clases que no estén declarados aquí o en
> `tailwind.config.js`. Si un diseño necesita algo nuevo, primero se propone el token, después se usa.
>
> La numeración de secciones es estable: el código fuente las cita (por ejemplo, `input.css` remite a §6 y §8, y
> `services.js` a §8.2). No renumerar sin actualizar esas referencias.

---

## 0. Identidad y principios

La Jardinera es una florería de autor en Valdivia. El sitio debe transmitir la **frescura húmeda del sur de Chile**:
orgánico, cálido y editorial, con fotografía botánica protagonista y una interfaz sobria que no compite con ella.

1. **Editorial antes que comercial.** Titulares en serif, cuerpo en sans-serif, mucho aire y jerarquía clara.
2. **La fotografía manda.** La UI usa superficies neutras cálidas; el color de marca se reserva para acentos.
3. **Un solo momento memorable por página.** En el Inicio, ese momento es el titular del Hero (§7). El resto de la
   interfaz se mantiene tranquila.
4. **Movimiento con propósito.** Las animaciones responden a una acción o capturan la atención una vez. Todo respeta
   `prefers-reduced-motion`.
5. **Accesible por construcción.** Contraste AA en ambos temas, foco visible y objetivos táctiles de 44 px.

---

## 1. Tipografía

### 1.1 Familias

| Rol                     | Familia        | Pesos cargados (autoalojadas en `public/fonts/`)      |
|:------------------------|:---------------|:------------------------------------------------------|
| Titulares grandes       | **Noto Serif Display** | 400, 500 · itálica 400                        |
| Texto serif menor       | **Noto Serif** | 400, 600 · itálica 400, 600                           |
| Cuerpo e interfaz       | **Montserrat** | 400, 500, 600, 700 · itálica 400, 600, 700            |

**Restricción de pesos:** usar un peso no cargado (por ejemplo, `font-bold` en Noto Serif, que llega hasta 600) obliga al
navegador a sintetizar el trazo, con resultado degradado. Antes de usar otro peso, se amplía el
rango de peso del `@font-face` correspondiente en `src/css/input.css` (archivos variables de `public/fonts/`, Montserrat
v31, Noto Serif v33 y Noto Serif Display v29, licencia SIL OFL). Noto Serif Display llega hasta 500 y su cursiva es
estática en 400: `font-semibold` o `font-bold` sobre ella obligan a sintetizar el trazo. La cursiva de Montserrat parte
en 400.

**Respaldo métrico (DT-35):** `Noto Serif Display Fallback` (normal e itálica) usa una fuente local con `size-adjust` (y
overrides de métrica si la medición lo exige) para que el titular conserve sus saltos de línea mientras llega Display.
Va entre `Noto Serif Display` y `serif` en las familias `font-display-*` y `font-headline-*` de titulares grandes.

### 1.2 Escala (tokens `fontSize`)

| Token                 | Tamaño / interlineado | Tracking   | Peso | Familia asociada      |
|:----------------------|:----------------------|:-----------|:-----|:----------------------|
| `display-hero`        | 70 / 72 px            | -0.025em   | 500  | `font-display-hero`   |
| `display-hero-mobile` | 44 / 48 px            | -0.02em    | 400  | `font-display-hero-mobile` |
| `headline-xl`         | 52 / 56 px            | -0.02em    | 400  | `font-headline-xl`    |
| `headline-xl-mobile`  | 36 / 40 px            | -0.015em   | 400  | `font-headline-xl-mobile` |
| `headline-lg`         | 32 / 40 px            | —          | 400  | `font-headline-lg`    |
| `headline-md`         | 25 / 29 px            | -0.01em    | 400  | `font-headline-md`    |
| `headline-sm`         | 18 / 26 px            | —          | 400  | `font-headline-sm`    |
| `body-lg`             | 18 / 28 px            | —          | 400  | `font-body-lg`        |
| `body-md`             | 16 / 24 px            | —          | 400  | `font-body-md`        |
| `body-sm`             | 14 / 20 px            | —          | 400  | `font-body-sm`        |
| `body-xs`             | 12 / 16 px            | —          | 400  | `font-body-xs`        |
| `label-lg`            | 14 / 20 px            | 0.06em     | 600  | `font-label-lg`       |
| `label-md`            | 12 / 16 px            | 0.08em     | 600  | `font-label-md`       |
| `label-sm`            | 11 / 14 px            | 0.05em     | 500  | `font-label-sm`       |

**Importante:** las clases `font-*` solo fijan la **familia** y las clases `text-*` fijan **tamaño, interlineado y
peso**. Siempre se usan en pareja: `font-headline-md text-headline-md`.

### 1.3 Mapa de uso

| Elemento                         | Clases                                                                                   |
|:---------------------------------|:-----------------------------------------------------------------------------------------|
| H1 del Hero (Inicio)             | `font-display-hero text-headline-xl-mobile md:text-headline-xl md:leading-none lg:text-display-hero font-medium md:font-medium lg:font-medium tracking-tight` + §7 |
| H1 de página interior            | `font-headline-xl text-headline-lg lg:text-headline-xl`                                  |
| H2 de sección                    | `font-headline-xl text-headline-lg lg:text-headline-xl` o `font-headline-lg text-headline-md lg:text-headline-lg` |
| H3 de tarjeta                    | `font-headline-md text-headline-md` (o `text-headline-sm lg:text-headline-md`)           |
| Sobretítulo (kicker)             | **Prohibido sobre un encabezado** (Épica 11; excepción: la Galería, §11.5). Solo como etiqueta suelta: `font-label-md text-label-md uppercase tracking-widest text-primary` |
| Enlace de navegación (escritorio)| `font-label-md text-label-md uppercase tracking-[0.1em] xl:tracking-[0.16em]`            |
| Enlace de navegación (móvil)     | `font-label-md text-label-md uppercase tracking-wider`                                   |
| Texto de marca en el header      | `font-headline-md text-headline-sm sm:text-headline-md italic tracking-tight whitespace-nowrap fx-spotlight` |
| Párrafo principal                | `font-body-md text-body-md text-on-surface-variant leading-relaxed`                      |
| Texto secundario / metadatos     | `font-body-sm text-body-sm text-on-surface-variant`                                      |
| Ajuste de texto                  | `h1, h2, h3` con `text-wrap: balance` y `p` con `text-wrap: pretty` (`@layer base` de `input.css`) |

---

## 2. Sistema de color

### 2.1 Arquitectura: tokens reactivos y estáticos

- **Reactivo:** variable CSS `--color-*` declarada en `src/css/tokens.css` con un valor en `:root` (claro) y otro en
  `.dark` (oscuro), conectada en `tailwind.config.js` con `withOpacity()`. Formato obligatorio: tres componentes RGB
  separados por espacios, con el hexadecimal en el comentario (`--color-primary: 49 105 68; /* #316944 */`), para
  permitir opacidad (`bg-primary/40`).
- **Estático:** variable `--color-*` declarada solo en `:root`, igual en claro y oscuro (`.dark` no la repite). Solo es
  válido cuando el color (a) va con su propio `on-*` sobre un relleno propio, (b) vive en un bloque de contraste fijo
  sobre fotografía (§3) o (c) se usa siempre con opacidad reducida. Los estados (§2.6) son la única excepción: siguen
  como hexadecimal en `tailwind.config.js`. Los colores `white` y `black` de Tailwind no son tokens (§2.6).
- **`src/css/tokens.css` (Épica 12 · It. 01):** única fuente de los colores del sitio, importada al inicio de
  `input.css`. Tiene cuatro bloques: `:root` (diseño permanente, claro; 70 variables), `.dark` (diseño permanente, oscuro;
  13 variables, solo las reactivas), `.vino-oro` y `.vino-oro.dark` (tema de temporada, con la paleta «Vino y Oro» desde la It. 03: 41 y 25 variables). **Un
  componente nunca declara un color: solo lee una variable**, mediante la clase de su token o `rgb(var(--color-…))`.
- **Un token, un rol (D-14):** si un token cumple dos funciones que la temporada pinta distinto, se divide en dos tokens
  con el mismo valor actual. Divisiones de la Épica 12 · It. 01: `primary-brand` → `primary-brand` y `primary-brand-block`
  (§2.4); `secondary-container` → `secondary-container` y `hero-accent` (§2.4); `dark-background`, `dark-on-background` y
  `dark-neutral-100` → los mismos, para el bloque fotográfico, y `surface-dark`, `on-surface-dark` y `outline-dark`, para
  la superficie del modo oscuro (§3).
- **Variante `dark:` y temporada (Épica 12 · It. 02, D-15):** `tailwind.config.js` declara
  `darkMode: ['variant', '&:is(.dark *, .vino-oro *)']`. Con la temporada apagada equivale a `darkMode: "class"`; con
  `'vino-oro'` en `src/data/temporada.js`, la clase `vino-oro` de `<html>` activa las variantes `dark:` en claro y en oscuro, y
  los dos modos se distinguen solo por las variables de `.vino-oro` y `.vino-oro.dark` (`tokens.css`). **Excepción:** los
  íconos de sol y luna del botón de tema siguen solo a `.dark` y se escriben con la variante literal `[.dark_&]:hidden` y
  `[.dark_&]:inline` (`SiteHeader.astro`). Una regla escrita a mano con `.dark` no sigue la
  variante ampliada: debe leer sus colores de variables de `tokens.css` (la selección de texto ya lo hace, §12.5).

**Regla de pareja fondo/primer plano:** todo relleno reactivo obliga a que su texto e íconos también sean reactivos.
Mezclar un fondo reactivo con un primer plano congelado (por ejemplo, `bg-primary` + `text-neutral-50` sin variante
`dark:`) está prohibido fuera del Patrón C (§2.7).

### 2.2 Tokens reactivos

Variables de `tokens.css` con un valor en `:root` y otro en `.dark`; `tailwind.config.js` las lee con `withOpacity('--color-…')`.

| Token                    | Uso principal                               | Claro     | Oscuro    |
|:-------------------------|:--------------------------------------------|:----------|:----------|
| `background`             | Fondo general de página                     | `#F8F7F3` | `#1F2421` |
| `surface`                | Tarjetas, paneles, header, panel móvil      | `#FCFBF8` | `#252B27` |
| `surface-container-low`  | Secciones alternadas, footer                | `#F1EEE8` | `#2B302D` |
| `surface-container`      | Botones circulares e íconos del header      | `#EDEFE9` | `#333A36` |
| `surface-container-high` | Hover de botones circulares                 | `#E7E9E3` | `#3D4540` |
| `on-surface`             | Texto principal                             | `#191C19` | `#F3F3F0` |
| `on-surface-variant`     | Texto secundario, enlaces neutros           | `#414941` | `#BFC5BE` |
| `on-background`          | Texto sobre `background`                    | `#191C19` | `#F3F3F0` |
| `primary`                | Acento de texto/ícono, enlace activo        | `#316944` | `#8CC79A` |
| `on-primary-container`   | Texto sobre `primary-container/20`          | `#1A5431` | `#B4F1C1` |

### 2.3 Superficies estáticas

Variables de `:root` en `tokens.css`, iguales en claro y oscuro. Ninguna se declara como hexadecimal en `tailwind.config.js`.

| Token                      | Valor     | Uso autorizado                                                                 |
|:---------------------------|:----------|:-------------------------------------------------------------------------------|
| `surface-container-lowest` | `#FFFFFF` | Con opacidad (`/10`, `/15`, `/20`, `/30`) en botones "vidrio" sobre foto y en el Patrón C (siempre con pareja `dark:`); opaco en `dark:bg-surface-container-lowest` del botón primario del banner; destellos del efecto Starlight (§7). |
| `surface-container-highest`, `surface-dim`, `surface-variant`, `surface-bright`, `surface-tint`, `inverse-surface`, `inverse-on-surface` | — | Sin uso en el DOM; se conservan por compatibilidad. |

### 2.4 Marca

Variables de `:root` en `tokens.css` (todas, salvo `primary`, que es reactiva). Un token, un rol (D-14): `primary-brand` se dividió en dos.

| Token                      | Valor     | Naturaleza | Uso                                                                            |
|:---------------------------|:----------|:-----------|:-------------------------------------------------------------------------------|
| `primary`                  | reactivo  | Reactivo   | Acentos, enlace activo, rellenos de botones primarios con su pareja `dark:`.   |
| `primary-brand`            | `#316944` | Estático   | **Solo** botón "Explorar Servicios" del Hero e insignia "Más popular" sobre foto. |
| `primary-brand-block`      | `#316944` | Estático   | **Solo** fondo del banner del Inicio y de la franja de beneficios (§2.7) y `ring-offset` de los botones del banner (D-14, Épica 12 · It. 01). Hoy vale lo mismo que `primary-brand`; la temporada los pinta distinto. |
| `on-primary-brand`         | `#F8F7F3` | Estático   | **Solo** el texto del botón «Explorar Servicios» del Hero y de la insignia «Más popular», que van sobre `primary-brand` (D-14, Épica 12 · It. 03). Hoy vale lo mismo que `neutral-50`; la temporada lo pinta vino oscuro sobre el dorado. |
| `on-primary`               | `#1F2421` | Estático   | Texto oscuro sobre verde claro (modo oscuro).                                  |
| `primary-container`        | `#8CC79A` | Estático   | Solo el brillo `.bg-brillo` (al 28 %) del banner del Inicio y de la franja de beneficios. |
| `primary-fixed`            | `#B4F1C1` | Estático   | Extremo del degradado en oscuro, precios en oscuro y anillos de foco de los botones y enlaces del Hero del Inicio y de las tarjetas del carrusel de la Galería. No en los botones de pausa (`ring-neutral-50`, DT-49). |
| `on-primary-fixed`         | `#00210D` | Estático   | Solo el texto del botón "Agendar Reunión" del banner del Inicio (sobre `bg-neutral-50`). |
| `on-primary-fixed-variant` | `#17512E` | Estático   | Sin uso en el DOM desde la Épica 11 · It. 05 (la franja de beneficios pasó al Patrón B). |
| `secondary`                | `#805256` | Estático   | Botón "Explorar las suscripciones", capullo de la `Ramita` y números «02» y «04» de los capítulos de la Galería (modo claro). |
| `on-secondary`             | `#FFFFFF` | Estático   | Texto sobre `secondary`.                                                       |
| `secondary-container`      | `#FFC2C6` | Estático   | Acentos rosa sobre bloques oscuros fijos (capítulo Novias MaGu, segmento activo del control del Hero, «especial» del banner), comillas de las reseñas, capullo de la `Ramita`, medallón de ícono y números «02» y «04» de la Galería en oscuro (8,82:1). El acento del titular del Hero pasó a `hero-accent`. |
| `hero-accent`              | `#FFC2C6` | Estático   | **Solo** el acento del titular del Hero: `--ink-3` de `.fx-starlight` y `--ink` de `.fx-starlight--accent` (§7.2). Hoy vale lo mismo que `secondary-container`; la temporada los pinta distinto (D-14, Épica 12 · It. 01). |
| `tertiary` y derivados     | —         | Estático   | Sin uso en el DOM.                                                             |

### 2.5 Texto, contornos y neutrales

Variables de `:root` en `tokens.css`, iguales en claro y oscuro.

| Token              | Valor     | Uso                                                                  |
|:-------------------|:----------|:---------------------------------------------------------------------|
| `outline`          | `#717971` | Borde de campos de formulario (modo claro).                          |
| `outline-variant`  | `#C0C9BF` | Siempre con opacidad (`/20`, `/30`, `/40`, `/60`) para bordes y separadores. |
| `neutral-50`       | `#F8F7F3` | Texto crema sobre bloques oscuros o verdes fijos.                    |
| `neutral-100`      | `#F1EEE8` | Solo `hover:bg-neutral-100` del botón "Agendar Reunión" del banner del Inicio. |
| `neutral-300`      | `#D9DDD8` | Reservado.                                                           |
| `neutral-500`      | `#676A70` | Reservado.                                                           |
| `neutral-900`      | `#35363A` | Capa tenue del menú móvil (`bg-neutral-900/40`) y color base de las sombras. |

Los tonos `neutral-200/400/600/700/800/950` que Tailwind trae por defecto **no** son tokens del proyecto (ver §5).

### 2.6 Estados

`error #D96A6A` · `success #6FBF73` · `warning #E7B857` (estrellas de reseñas) · `info #73A8D8`. Iguales en ambos temas. Son la única excepción a las variables de `tokens.css`: quedan como hexadecimal en `tailwind.config.js` (`error`, `on-error`, `error-container`, `on-error-container`, `warning`, `success`, `info`).

Los colores `white` y `black` de Tailwind sobre fotografías (`text-white`, `bg-black/40`, `border-white/10`, `ring-white` y variantes con opacidad) **no son tokens del proyecto y quedan fijos**: no cambian con la temporada. Forman parte del grupo (c), igual que la textura `.bg-noise`, los trazos de máscara `#000` y el rosa fijo de los sellos de origen. Un uso nuevo sobre fotografía se agrega solo con esos colores, no con un token.

### 2.7 Patrones de composición autorizados

- **Patrón A — superficie reactiva + primer plano reactivo.** El caso mayoritario: `bg-surface` con `text-on-surface`,
  `text-on-surface-variant` o `text-primary`.
- **Patrón B — relleno estático autosuficiente + su `on-*`.** Botones y chips que no dependen del tema:
  `bg-secondary text-on-secondary`, `bg-primary-brand text-neutral-50`, y todo bloque de contraste fijo (§3).
  **Banner del Inicio (Épica 11 · It. 04):** `bg-primary-brand-block text-neutral-50` con el brillo `.bg-brillo` (degradado radial de
  `primary-container` al 28 %, arriba a la derecha, definido en `input.css`) y la textura `.bg-noise`; igual en ambos temas, sin
  variantes `dark:`. Titular `text-neutral-50` con "especial" en itálica `text-secondary-container`; párrafo y nota de reserva
  `text-neutral-50` (con `neutral-100` el párrafo medía 4,36:1 a 740×360); botón primario `bg-neutral-50 text-on-primary-fixed`
  y botón de contorno `border-neutral-50/70 text-neutral-50`. Mínimos medidos: titular 4,66:1, párrafo 4,71:1, nota y botón de
  contorno 5,37:1, botón primario 16,01:1 y borde del contorno 3,51:1 (el párrafo en oscuro a 740×360 solo está calculado).
  **Marco interior del banner y de la franja (Épica 12 · It. 03, D-19):** `.bg-brillo` (el velo interior que ambos comparten) dibuja un `outline` de 1 px con `outline-offset: -1px` y `border-radius: inherit`, de color `rgb(var(--color-banner-line) / var(--banner-line-alpha))`. En el diseño permanente la opacidad es 0 % (no se ve; con colores forzados se quita con `@media (forced-colors: active)`); la temporada lo pinta dorado al 100 %. No ocupa espacio (el layout no se mueve) y ninguna utilidad `shadow-*` o `ring-*` puede pisarlo. Es decorativo: con la temporada mide una mediana de 8,2:1 y un mínimo de 4,87:1 contra el interior.
  **Franja de beneficios (Épica 11 · It. 05):** `FranjaBeneficios.astro` (Servicios, Suscripción y Galería) con el mismo tratamiento:
  `bg-primary-brand-block text-neutral-50` + `.bg-brillo` + `.bg-noise`, sin variantes `dark:`; títulos y párrafos `text-neutral-50`, íconos
  de trazo `w-8 h-8` sin medallón y sin píldoras (D-01-I05). Sin tallos: solapaban el texto entre 1024 y 1040 px. Mínimo medido 4,58:1.
  **Excepción D-A (Épica 11 · It. 07):** en tema oscuro, el banner y la franja (`primary-brand-block` sólido) quedan ≈ 1,52× más claros que
  `surface-container-high`, contra la regla del modo oscuro diseñado. Se aceptan por identidad de marca; su texto pasa AA en oscuro
  (banner: 49 mediciones, 0 fallas, mínimo 4,71:1 en el párrafo).
- **Patrón C — bloque de marca reactivo.** Fondo `from-primary to-primary-container dark:to-primary-fixed` con primer
  plano invertido por variante `dark:`. Sin uso desde la Épica 11 · It. 05 (el banner del Inicio y la franja de beneficios
  pasaron al Patrón B); la tabla siguiente se conserva como referencia.

| Elemento del Patrón C | Modo claro                                           | Modo oscuro                                                                   |
|:----------------------|:-----------------------------------------------------|:------------------------------------------------------------------------------|
| Degradado             | `bg-gradient-to-br from-primary to-primary-container` | `dark:to-primary-fixed` (obligatorio: sin él el degradado se aplana)          |
| Píldora               | `bg-surface-container-lowest/15 text-neutral-50`     | `dark:bg-on-primary-fixed/10 dark:text-on-primary-fixed`                     |
| Titular               | `text-neutral-50`                                    | `dark:text-on-primary-fixed`                                                  |
| Párrafo               | `text-neutral-100`                                   | `dark:text-on-primary-fixed-variant`                                          |
| Botón primario        | `bg-surface text-on-surface`                         | `dark:bg-surface-container-lowest dark:text-on-primary-fixed dark:hover:bg-primary-fixed` |
| Botón secundario      | `bg-surface-container-lowest/20 text-neutral-50`     | `dark:bg-on-primary-fixed/10 dark:text-on-primary-fixed`                     |
| Medallón de ícono     | `bg-surface-container-lowest/20 border-white/20`     | `dark:bg-on-primary-fixed/15 dark:border-on-primary-fixed/20`                |

Copiar el degradado sin las variantes de primer plano reproduce el fallo de contraste original (1,81:1).

### 2.8 Activos gráficos dependientes del tema

| Activo                                    | Tema claro | Tema oscuro |
|:------------------------------------------|:-----------|:------------|
| `public/logos/la-jardinera-isotipo.webp` (160 × 116, solo el ramo) | Visible (`block dark:hidden`) | Oculto |
| `public/logos/la-jardinera-isotipo-blanco.webp` (160 × 116)        | Oculto     | Visible (`hidden dark:block`) |

Ambas etiquetas `<img>` llevan el mismo `alt` («Logotipo La Jardinera»), `width="160" height="116"` y `h-[38px] w-auto`, sin
`srcset` (Épica 11 · It. 02). Prohibido resolverlo con `<picture>` y `prefers-color-scheme`: el tema del sitio depende de la
clase `.dark`, no del sistema operativo. Los íconos del navegador no dependen del tema (§13).

**Con la temporada encendida (Épica 12 · It. 03):** cada isotipo permanente va dentro de su propio `SinTemporada` y, con la temporada, `SoloTemporada` muestra **una sola** imagen en claro y en oscuro (los dos fondos de la temporada son oscuros): `public/logos/la-jardinera-isotipo-vino-oro.webp` (160 × 116, 12.634 B), con el mismo `alt`, `width="160" height="116"` y `h-[38px] w-auto`, sin variantes `dark:`. Se genera con `node scripts/optimizar-imagenes.mjs isotipo-vino-oro` desde `recursos/la-jardinera-vino-oro.png` con `CAJA_ISOTIPO`; no se copia el `.webp` de `recursos/`. Con la temporada apagada el HTML del header sale idéntico y el navegador no pide el archivo de temporada; encendida, no pide los dos isotipos permanentes [render].

### 2.9 Contrastes medidos en render real (panel móvil, Iteración 10)

| Tema   | Elemento                 | Ratio   | Nivel |
|:-------|:-------------------------|:--------|:------|
| Claro  | Enlace activo            | 6,17:1  | AA    |
| Claro  | Enlaces neutros          | 8,86:1  | AAA   |
| Claro  | Botón WhatsApp (tonal)   | 5,38:1  | AA    |
| Oscuro | Enlace activo            | 6,88:1  | AA    |
| Oscuro | Enlaces neutros          | 7,64:1  | AAA   |
| Oscuro | Botón Instagram          | 6,64:1  | AA    |

### 2.10 Contrastes medidos en render real (Hero, Épica 09 · Iteración 02 y Épica 11 · Iteraciones 03 y 08)

Medidos con píxeles reales en las 4 fotos del carrusel, 7 viewports y ambos temas, con la tarjeta en `/60`. Resultados
idénticos en ambos temas (el Hero es un bloque de contraste fijo, §3). El fondo se toma en el percentil 95 más claro del
rectángulo de cada línea de texto, separando las líneas del titular por color.
La Épica 11 · It. 03 repitió el protocolo con el Hero rehecho (titular, párrafo, botones, control del carrusel y anillo de
foco): 56 escenas, **808 mediciones y 0 fallas**, salvo la excepción documentada de más abajo (`scripts/medir-contraste-hero.mjs`).
La Épica 11 · It. 08 (fotos 2 a 4 nuevas, 10-12-2026) lo repitió completo: 56 escenas, **808 mediciones y 0 fallas** con `/60`,
más 24 escenas del anillo real con Tab. Las cifras de la tabla son las de la It. 08 (vigentes).

| Elemento                                   | Peor caso medido | Mínimo | Nivel |
|:-------------------------------------------|:-----------------|:-------|:------|
| "La Jardinera" (foto 3, 412×915)           | 3,84:1           | 3      | AA (texto grande) |
| "Florería" (foto 3, 768×1024)              | 4,73:1           | 3      | AA (texto grande) |
| Párrafo (foto 3, 768×1024)                 | 4,62:1           | 4,5    | AA    |
| "Explorar Servicios" (constante)           | 6,06:1           | 4,5    | AA    |
| "Suscripción Floral" (foto 2, 740×360)     | 6,09:1           | 4,5    | AA    |
| Borde del botón de contorno, `border-neutral-50/70` (foto 2, 1024×768) | 3,91:1 | 3 | AA (no textual) |
| Ubicación (foto 3, 768×1024; oculta bajo 768 px) | 5,10:1     | 4,5    | AA    |
| "Descubrir más" (foto 3, 768×1024)         | 6,00:1           | 4,5    | AA    |
| Contador del carrusel (foto 4, 740×360)    | 6,24:1           | 4,5    | AA    |
| Ícono del botón de pausa (foto 4, 412×915) | 4,22:1           | 3      | AA (no textual) |
| Segmento activo del contador (foto 4, 1024×768) | 3,83:1      | 3      | AA (no textual) |
| Anillo de foco contra el botón (foto 4, 412×915) | 4,31:1     | 3      | AA (no textual) |
| Anillo de foco contra su entorno, corona de 22 a 27 px (foto 3, 768×1024) | 4,57:1 | 3 | AA (no textual) |
| Anillo de foco real, enfocado con Tab, contra el botón / su entorno (foto 4, 360×740 / foto 3, 768×1024) | 4,26:1 / 3,82:1 | 3 | AA (no textual) |
| Texto de marca del header sobre las fotos (foto 3, 1280×800, oscuro) | 7,38:1 | 4,5 | AA |
| Enlaces neutros del header sobre las fotos (foto 2, 1024×768, oscuro) | 5,10:1 | 4,5 | AA |
| Enlace activo del header sobre las fotos 1 a 3 y sobre la foto 4 en oscuro (foto 3, 1280×800, oscuro) | 4,54:1 | 4,5 | AA |
| Enlace activo del header sobre la foto 4 en tema claro (1024×768 / 1280×800) | 4,17:1 / 4,39:1 | 4,5 | **Excepción D-09-I08 (DT-62)** |

Con `/45` solo cumplía la foto 1 (11 incumplimientos, 9 de ellos con la foto 4) y con `/55` quedaba "Descubrir más" en
4,46:1 (foto 2, 768×1024); `/60` es el mínimo con 0 fallas. **Si cambia o se agrega una fotografía, se vuelve a medir**
(ver §11.7, regla 1).

**Excepción documentada: segmentos inactivos del contador** (`bg-neutral-50/40`). En la It. 08, 30 de las 56 escenas quedan bajo
3:1 (mínimo 2,34:1, foto 4, 1280×800). Son decorativos (`aria-hidden`) y el estado lo comunica el contador de texto (mínimo
6,24:1); la WCAG 1.4.11 exige 3:1 solo a los componentes y gráficos necesarios para entender el contenido.

**Excepción D-09-I08 (DT-62):** el enlace activo «Inicio» del header (`text-primary` sobre `bg-surface/80` con desenfoque) baja
de 4,5:1 solo sobre la foto 4, en tema claro y de 1024 a 1280 px; es transitorio (mientras se muestra esa foto). Aceptada por
el desarrollador el 10-12-2026. La Épica 12 **no la corrige** en el diseño permanente (D-21: destino «Por decidir»): solo mide el header de temporada. En la temporada (Fase C, 56 escenas, `text-primary` dorado `#E2C07E`) el enlace activo baja de 4,5:1 en una sola escena, la foto 3 a 1280×800 en claro (4,47:1); ver §2.12.

**Criterio del anillo de foco:** el entorno es la corona de 22 a 27 px alrededor del centro del círculo de 36 px (el anillo
mide 22 px de radio exterior). La banda de 2 px justo fuera del anillo (22 a 24 px) es solo un dato adicional: con el anillo
real enfocado, su borde suavizado la baja a 2,51–2,82:1 en 8 de 24 escenas (todas a 360×740; It. 08), por eso la medida oficial es la corona.

**Hero de Suscripción Floral (DT-49, Épica 11 · It. 07):** mismo criterio, con Tab real y `:focus-visible` confirmado en 24 escenas
(360×740, 768×1024 y 1280×800 × 4 fotos × 2 temas): mínimos **3,57:1 contra la corona** y **4,11:1 contra el botón**; 0 escenas bajo 3:1.

### 2.11 Marcadores de patrón (`patron-seccion` y `patron-pie`)

Clases **sin estilo**: Tailwind no genera CSS para ellas (Épica 12 · It. 01, D-17). Marcan dónde pondrá un patrón de fondo el
tema de temporada; con el diseño permanente no producen ningún efecto.

- `patron-seccion`: cada `<section>` de contenido cuyo fondo visible es `background` o `surface-container-low`. Quedan fuera
  los heros (Inicio y Suscripción Floral), los bloques con fotografía de fondo (capítulo «Novias MaGu» de la Galería), las
  tarjetas y los modales. La sección que contiene el banner del Inicio o `FranjaBeneficios` **sí** la lleva (D-19): el
  patrón va en la sección, nunca dentro del bloque de marca.
- `patron-pie`: elemento raíz de `SiteFooter.astro`.
- Una clase nueva de este tipo se agrega solo con tokens y sin estilo propio; el estilo lo da el tema, en `input.css`.
- Con la temporada activa, `input.css` (bloque «Patrones de fondo de temporada», todo bajo `.vino-oro`) agrega a cada marcador una
  capa `::before` **detrás** del contenido: la sección es `position: relative; isolation: isolate` y la capa va en `z-index: -1`, así que
  queda sobre el fondo de la sección y bajo el texto, las tarjetas y los bloques de marca (que tienen fondo opaco: el banner y
  `FranjaBeneficios` no reciben patrón, D-19). Sin cambios en el HTML. Las rutas de los SVG viven en `tokens.css`
  (`--patron-secciones` y `--patron-footer`): sin la clase `.vino-oro` en `<html>` ninguna regla las lee y el navegador no las pide.
- `patron-seccion`: azulejo de 112 px. Las secciones que además llevan `bg-surface-container-low` (`index.astro` ×3 y `galeria.astro` ×2)
  desplazan el azulejo medio azulejo (56 px × 56 px). Las que llevan `max-w-[80rem]` (Servicios y Suscripción Floral) ensanchan la capa a
  `100vw` con `left: calc(50% - 50vw)` y `.vino-oro main` lleva `overflow-x: clip`, que recorta el exceso cuando hay barra de desplazamiento
  sin crear un contenedor de desplazamiento (el header sticky y los anillos de foco no cambian). `patron-pie`: azulejo de 40 × 56 px.
  Contacto y la 404 no llevan `patron-seccion`: solo reciben el patrón del pie.
- Con colores forzados (`@media (forced-colors: active)`) una regla explícita quita ambos patrones.

### 2.12 Temas de temporada («Vino y Oro», Épica 12)

Una segunda piel del sitio, activable con una constante de compilación (`src/data/temporada.js`, ADR-006; `AGENTS.md` §5, regla 11) y definida solo por variables de `tokens.css`: `.vino-oro` (41 variables, claro) y `.vino-oro.dark` (25, oscuro). Los dos modos son pieles de fondo oscuro (D-15) y las variantes `dark:` actúan en ambos (§2.1). Con `null` ninguna página referencia ni descarga un recurso de la temporada; el logotipo, los 4 patrones de fondo y el sello de temporada pueden existir en `public/`, `_astro/` y `_site/` mientras ninguna página los referencie (§2.8, §13). Las 41 variables (las 25 de `.vino-oro.dark` repiten las que cambian respecto del claro o que `.dark` también declara; el resto se hereda):

| Variable | Rol | Claro (`.vino-oro`) | Oscuro (`.vino-oro.dark`) |
|:--|:--|:--|:--|
| `--color-background` | Fondo de página | `#5B1421` | `#1C080C` |
| `--color-surface` | Tarjetas | `#6A1B2A` | `#2A0E14` |
| `--color-surface-container-low` | Secciones alternadas y footer | `#4D0F1B` | `#14060A` |
| `--color-surface-container` | Contenedores | `#7A2535` | `#3A121B` |
| `--color-surface-container-high` | Contenedores altos | `#8A2D40` | `#4A1822` |
| `--color-on-surface` | Texto principal | `#F7ECDF` | `#F3E8E0` |
| `--color-on-surface-variant` | Texto secundario | `#E6CFC4` | `#D4BDB4` |
| `--color-on-background` | Texto sobre el fondo | `#F7ECDF` | `#F3E8E0` |
| `--color-primary` | Acento, enlaces y etiquetas | `#E2C07E` | `#D4B06C` |
| `--color-selection-bg` | Selección de texto: fondo | `#E2C07E` | `#D4B06C` |
| `--selection-bg-pct` | Selección de texto: opacidad del fondo | `70%` | `85%` |
| `--color-selection-text` | Selección de texto: texto | `#3A0A13` | `#3A0A13` |
| `--color-primary-brand` | Botón principal e insignia | `#D9B46C` | `#C9A35E` |
| `--color-on-primary-brand` | Texto del botón principal e insignia | `#3A0A13` | ídem (hereda) |
| `--color-on-primary` | Texto sobre `primary` | `#3A0A13` | ídem (hereda) |
| `--color-primary-container` | Brillo `.bg-brillo` y relleno | `#D9B46C` | `#C9A35E` |
| `--color-primary-fixed` | Anillos de foco y precios | `#E8C987` | ídem (hereda) |
| `--color-on-primary-fixed` | Texto del botón «Agendar Reunión» | `#3A0A13` | ídem (hereda) |
| `--color-secondary` | Botón secundario | `#F7ECDF` | ídem (hereda) |
| `--color-on-secondary` | Texto del botón secundario | `#5B1421` | ídem (hereda) |
| `--color-secondary-container` | Acento rosa (comillas, «especial», medallón) | `#F4B9C0` | `#EBA9B1` |
| `--color-on-secondary-container` | Texto sobre el acento rosa | `#3A0A13` | ídem (hereda) |
| `--color-hero-accent` | Acento del titular del Hero | `#E8C987` | ídem (hereda) |
| `--color-primary-brand-block` | Banner del Inicio y franja de beneficios | `#3A0A13` | `#3A0E17` |
| `--color-banner-line` | Marco interior del banner y de la franja | `#E2C07E` | `#D4B06C` |
| `--banner-line-alpha` | Opacidad del marco | `100%` | ídem (hereda) |
| `--color-neutral-50` | Crema sobre bloques oscuros | `#F7ECDF` | ídem (hereda) |
| `--color-neutral-100` | Crema atenuado | `#E6CFC4` | ídem (hereda) |
| `--color-neutral-900` | Sombras y capa tenue del menú | `#14060A` | ídem (hereda) |
| `--color-outline` | Contorno | `#E2C07E` | `#D4B06C` |
| `--color-outline-variant` | Líneas y separadores | `#E2C07E` | `#D4B06C` |
| `--color-surface-dark` | Superficie de `dark:` (campos y velos) | `#4D0F1B` | `#14060A` |
| `--color-on-surface-dark` | Texto de `dark:` en tarjetas y campos | `#F7ECDF` | `#F3E8E0` |
| `--color-outline-dark` | Borde de los campos de Contacto | `#E2C07E` | `#D4B06C` |
| `--color-dark-surface-container-low` | Panel móvil y tarjetas de Contacto y Suscripción (`dark:`) | `#4D0F1B` | `#14060A` |
| `--color-dark-surface-variant` | Bordes de tarjetas (`dark:`) | `#E2C07E` | `#D4B06C` |
| `--color-dark-on-surface-variant` | Texto secundario (`dark:`) | `#E6CFC4` | `#D4BDB4` |
| `--color-dark-background` | Tinta del Hero y de los bloques fotográficos (D-16) | `#2E0810` | ídem (hereda) |
| `--color-dark-on-background` | Texto del Hero y de los bloques fotográficos | `#F7ECDF` | ídem (hereda) |
| `--color-dark-neutral-50` | Texto atenuado de «Novias MaGu» | `#E6CFC4` | ídem (hereda) |
| `--color-dark-neutral-100` | Texto de leyendas de «Novias MaGu» | `#D4BDB4` | ídem (hereda) |

**Qué no cambia de valor y por qué.** `--color-on-primary-container` no tiene valor de temporada y **queda verde** en ambos modos (`:root` `26 84 49`, `.dark` `180 241 193`); no lo usa ninguna clase, así que no se ve (DT-63). Tampoco tienen valor los tokens sin uso (`primary-fixed-dim`, `inverse-*`, `tertiary*`, `secondary-fixed*`, `secondary-light`, `secondary-hover`, `surface-dim` y afines), `surface-container-lowest`, `white` ni `black`.

**Ornamentos y patrones de temporada (Épica 12 · It. 04, 14-12-2026).** Con la temporada activa los componentes de marca eligen su variante con `SoloTemporada` / `SinTemporada`; con `null` las 6 páginas salen idénticas a las de la It. 03 (solo cambia el *hash* de la hoja de estilos) y ninguna pide un recurso de `/images/temporada/` [medido]:

| Pieza | Diseño permanente | Temporada |
|:--|:--|:--|
| Marca de sección | `Ramita` (§11.1) | `RamitaCorazon` (164 × 24; hojas y capullo en forma de corazón), elegida dentro de `Ramita.astro` |
| Ilustración del banner | `IlustracionTallos` | `IlustracionCorazon` (72 px, mismo lugar; holgura mínima de 8 px de 1024 a 1920 px) |
| Sello de origen | `sello-valdivia.svg` | `sello-valdivia-vino-oro.svg` (copia exacta del recurso; rosa `#F4B9C0` fijo, excepción D-20, §13) |
| Medallón «Florería Fresca» (Inicio) | ícono `flower` de Lucide | ícono `heart` de Lucide, exacto (`lucide-static` 1.88.0, ISC; trazo 1,6): no es una excepción de §13 |
| Comillas de reseñas | `&ldquo;` en `secondary` | sin cambio de glifo: toman el acento rosa por variable |

**Patrones de fondo (marcadores de §2.11).** Los 4 SVG de `public/images/temporada/` (menos de 2 KB cada uno) **ya no son copia exacta** de `recursos/` de la épica: solo cambian el atributo `opacity` del `<g>` y el comentario, calibrados el 14-12-2026:

| Patrón | Superficie | Claro | Oscuro |
|:--|:--|--:|--:|
| Puntos y corazones (112 × 112 px) | `patron-seccion` | 0,30 | 0,32 |
| Damasco de corazones (40 × 56 px) | `patron-pie` | 0,24 | 0,18 |

Valores de partida de la épica: 0,30 (claro) y 0,24 (oscuro) para ambos. Se separó la opacidad del damasco porque a 0,30 pesaba visiblemente más que los puntos. **Techo en claro:** los puntos no deben pasar de 0,30; a 0,36 el dorado `#E2C07E` mide 4,21:1 en el peor píxel y 2 líneas bajan de 4,5:1 (a 0,42, 3,79:1).

**Contraste del texto sobre los patrones (It. 04; 24 escenas: 6 páginas × 360 y 1280 px × 2 modos; 2.128 líneas dentro de los marcadores, 1.062 medidas).** Protocolo de §2.10 (percentil 95 del fondo de cada línea) y, además, el peor píxel absoluto (p100), porque los puntos cubren menos del 5 % del rectángulo de una línea y el p95 no los ve. 0 fallas en ambos:

| Superficie | Mínimo p95 (claro / oscuro) | Mínimo p100 (claro / oscuro) |
|:--|:--|:--|
| Sección directa sobre el patrón | 7,71 / 9,39:1 | **4,71** / 5,68:1 |
| Sección alternada (5 secciones) | 8,63 / 9,65:1 | 5,12 / 5,93:1 |
| Pie sobre el damasco | 6,51 / 8,36:1 | 5,97 / 7,88:1 |

El 4,71:1 (dorado `#E2C07E` sobre los puntos, claro) queda en el límite: subir la opacidad de los puntos en claro lo rompe. Se excluyen del conteo las líneas sobre fondo opaco (1.048: tarjetas, botones, banner y franja) y 18 líneas de tarjetas de reseñas fuera de la ventana; ninguna línea queda sobre un fondo translúcido sin ancestro opaco. Medido con `scripts/medir-contraste-it04-patron.mjs`.

**Contraste medido en render real (Épica 12 · It. 03, Fases C y D, 14-12-2026; temporada encendida, Edge sin cabeza).** Resultados con el protocolo de §2.10:

| Medición | Resultado | Umbral |
|:--|:--|--:|
| Hero del Inicio: 4 fotos × 7 viewports × 2 temas (808 mediciones) | 0 fallas; mínimos: «Florería» 5,08:1, «La Jardinera» 4,29:1 (texto grande), párrafo 4,96:1, borde del contorno 4,04:1, ícono de pausa 4,63:1 | 3 y 4,5 |
| Anillo de foco del botón de pausa con Tab real (24 escenas) | contra el botón 4,63:1, contra el entorno 4,04:1; 0 bajo 3:1 | 3 |
| Hero de Suscripción Floral (foto gris clara; 24 escenas) | 0 fallas; mínimo 7,81:1 | 4,5 |
| Banner y franja de beneficios (D-19; 28 capturas) | 0 fallas; mínimo 7,27:1; marco dorado: mediana 8,2:1, mínimo 4,87:1 | 3 y 4,5 |
| Pares de tokens en 6 páginas × 2 modos (85 pares) | 0 fallas; texto mínimo 5,49:1; marcador de posición 5,56:1 y 5,77:1; bordes de campo 8,63:1 y 9,65:1 | 3 y 4,5 |
| Selección de texto (regla del sitio), sobre los 5 fondos | claro 5,54 a 6,40:1; oscuro 6,14 a 6,46:1 | 4,5 |
| Header (D-21), 56 escenas | enlaces neutros 5,32:1; texto de marca iluminado 6,20:1 | 4,5 |

**Decisiones sobre las fallas de contraste (14-12-2026).** (D-22) El enlace activo del header en la temporada baja de 4,5:1 en una sola escena (4,47:1, foto 3, 1280×800, claro): excepción transitoria, resuelta junto con la DT-62 (§2.10), destino «Por decidir». (D-23) El texto de marca «La Jardinera» del header, en su tramo apagado (`--spotlight-unlit` al 32 %, 1,97 a 2,60:1 en las 56 escenas), se deja: es el nombre de marca, exento por WCAG 1.4.3, y la regla es la del diseño permanente. (D-24) La selección de texto de la Galería, que fallaba en claro (3,93:1 y 3,45:1 sobre `surface-container` y `surface-container-high`), se alineó a la regla del sitio (§12.5). Deuda nueva DT-64: el botón «Enviar por WhatsApp» de Contacto lleva un halo blanco fijo de 2 px entre el botón y su anillo de foco (`focus-visible:ring-offset-2` sin color de desplazamiento).

---

## 3. Tokens de contraste fijo (Hero y bloques fotográficos)

Estos tokens **no** pertenecen al sistema reactivo: estilizan bloques oscuros en ambos temas porque tienen fotografía o
fondo fijo (Hero del Inicio, capítulo "Novias MaGu" de la Galería, visor Lightbox, rótulo del modal de servicio). El
prefijo `dark-` es heredado; conceptualmente significa "contraste fijo", no "modo oscuro".
Son variables fijas de `tokens.css` (`:root`): valen lo mismo en claro y en oscuro y no cambian con el modo, pero un tema de
temporada puede redefinirlas en `.vino-oro` / `.vino-oro.dark`.

| Token                        | Valor     |
|:-----------------------------|:----------|
| `dark-background`            | `#1F2421` |
| `dark-on-background`         | `#F3F3F0` |
| `dark-surface-container-low` | `#2B302D` |
| `dark-surface-variant`       | `#5A615D` |
| `dark-on-surface-variant`    | `#BFC5BE` |
| `dark-neutral-100`           | `#8A918B` |
| `dark-neutral-50`, `dark-neutral-300` | Duplicados de otros tokens (ver §5) |

**Excepción documentada:** `dark:bg-dark-surface-container-low` se usa además como fondo del panel móvil y de
tarjetas en modo oscuro. Es un uso heredado y aceptado; no se extiende a componentes nuevos.

**Restricción de uso:** `dark-neutral-100` (`#8A918B`) no alcanza AA como texto sobre la tarjeta de vidrio del Hero
(≈ 1,5–2,3:1 a 11 px). No usarlo para texto sobre fotografía; usar `neutral-50` (§11.7).

**Regla de nombres (D-14, Épica 12):** el bloque fotográfico conserva `dark-*`; la superficie del modo oscuro usa `*-dark`. El
prefijo `dark-` significa «contraste fijo»; el sufijo `-dark` significa «valor de la variante `dark:` sobre una superficie del sitio».
Un componente de superficie nunca usa `dark-background`, `dark-on-background` ni `dark-neutral-100`: usa su par `-dark`.

| Token             | Valor     | Uso                                                                                          |
|:------------------|:----------|:---------------------------------------------------------------------------------------------|
| `surface-dark`    | `#1F2421` | `dark:bg-surface-dark`: campos del formulario de Contacto y velo de un panel de Suscripción Floral. |
| `on-surface-dark` | `#F3F3F0` | `dark:text-on-surface-dark`: texto de tarjetas y campos en modo oscuro (Contacto, Suscripción Floral y 404). |
| `outline-dark`    | `#8A918B` | `dark:border-outline-dark`: borde de los campos del formulario de Contacto.                  |

Son variables de `:root` en `tokens.css`; `.dark` no las repite porque solo se leen con `dark:`. Hoy valen lo mismo que
`dark-background`, `dark-on-background` y `dark-neutral-100`; la temporada puede pintarlos distinto.

---

## 4. Espaciado, layout, radios, sombras y capas

### 4.1 Espaciado (tokens `spacing`)

| Token            | Valor   | Token           | Valor   |
|:-----------------|:--------|:----------------|:--------|
| `space-unit`, `space-1` | 0,5 rem | `space-6` | 3 rem   |
| `space-2`        | 1 rem   | `space-8`       | 4 rem   |
| `space-3`        | 1,5 rem | `space-10`      | 5 rem   |
| `space-4`        | 2 rem   | `section-gap`   | 7,5 rem |
| `space-5`        | 2,5 rem | `gutter`        | 1,5 rem |
| `margin-mobile`  | 1,25 rem| `margin-desktop`| 2,5 rem |
| `container-max`  | 80 rem  | `segment`       | 1,375 rem |

La escala numérica por defecto de Tailwind sigue disponible (`gap-2`, `px-3`, `py-3.5`) y se usa para ajustes finos
de componentes. Para ritmo entre secciones y bloques, usar siempre los tokens `space-*`.

### 4.2 Layout

- **Contenedor estándar:** `max-w-[80rem] mx-auto px-margin-mobile lg:px-margin-desktop`.
- **Ritmo vertical de secciones:** `py-space-8 lg:py-space-10`.
- **Header fijo de 80 px:** `<main>` compensa con `pt-20`; el Hero del Inicio sube bajo la barra con `-mt-20`.
- **Breakpoints** (Tailwind por defecto): `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280. Enfoque *mobile-first*: la
  clase base describe el móvil y los prefijos amplían.
- **Anchos máximos del Hero (Épica 11 · It. 03):** `max-w-hero-glass` (55 rem, 880 px) para la tarjeta de vidrio y
  `max-w-hero-copy` (34 em, relativo a la letra del párrafo) para su párrafo.

### 4.3 Radios (tokens `borderRadius`)

| Clase           | Valor    | Nota                                                                 |
|:----------------|:---------|:---------------------------------------------------------------------|
| `rounded`       | 0,125 rem|                                                                      |
| `rounded-lg`    | 0,25 rem | Botones de ícono del visor de la Galería y aviso de servicio de Contacto. Los botones de texto son píldoras (`rounded-full`). |
| `rounded-xl`    | 0,5 rem  | Paneles internos, elementos pequeños y campos del formulario de Contacto (Épica 11 · It. 05b). |
| `rounded-2xl`   | 1 rem    | Valor por defecto de Tailwind (no redefinido): tarjetas, imágenes, formulario de contacto, hoja del modal. |
| `rounded-glass` | 1,25 rem | Token propio (`tailwind.config.js`, Épica 11 · It. 03): **solo** la tarjeta de vidrio del Hero (§11.7). |
| `rounded-3xl`   | 1,5 rem  | Valor por defecto de Tailwind (no redefinido). Sin uso en el proyecto desde la Épica 11 · It. 03. |
| `rounded-full`  | 9999 px (Tailwind por defecto) | Píldoras y círculos reales: botones, íconos, chips. No está redefinido. |

### 4.4 Sombras

| Uso                         | Clase                                           |
|:----------------------------|:------------------------------------------------|
| Header                      | `shadow-[0_1px_8px_rgb(var(--color-neutral-900)/0.06)]` |
| Panel móvil                 | `shadow-[0_8px_24px_rgb(var(--color-neutral-900)/0.12)]` |
| Tarjeta en reposo / hover   | `shadow-sm` → `hover:shadow-md` (o `hover:shadow-lg`) |
| Banners y bloques destacados| `shadow-xl`                                     |
| Modales                     | `shadow-2xl`                                    |
| Tarjeta de vidrio del Hero  | `shadow-glass` (token propio, §11.7)             |

El color de las sombras personalizadas deriva de `neutral-900` (`#35363A`) y se lee de la variable `--color-neutral-900` (`tokens.css`).

`shadow-glass` (Épica 11 · It. 03) es un token de `tailwind.config.js`: `inset 0 1px 0 rgb(255 255 255 / 0.12), 0 30px 70px
-30px rgb(var(--color-neutral-900) / 0.6)`, es decir, un brillo interior de 1 px en el borde superior y una sombra con desplazamiento real.
Es exclusivo de la tarjeta de vidrio del Hero; `shadow-2xl` queda para los modales.

### 4.5 Capas (z-index)

| Capa                         | Valor     |
|:-----------------------------|:----------|
| Contenido local              | `z-0` a `z-20` |
| Capa tenue del menú móvil    | `z-40`    |
| Header fijo                  | `z-50`    |
| Modal de servicio            | `z-50` (posterior en el DOM, se pinta encima del header) |
| Lightbox de Galería          | `z-[100]` |

---

## 5. Notas de auditoría y deuda de diseño

Hallazgos abiertos. No bloquean el trabajo, pero ningún componente nuevo debe repetirlos.

1. **`rounded-full` redefinido a 0,75 rem (resuelto en la Épica 11 · Iteración 01).** `rounded-full` vuelve al valor por
   defecto de Tailwind: los botones circulares y las píldoras son formas reales.
2. **Primer plano del botón primario inconsistente.** Conviven `text-white dark:text-neutral-950` (tonos por defecto
   de Tailwind) y `text-neutral-50 dark:text-on-primary`. Estándar propuesto: `text-neutral-50 dark:text-on-primary`.
3. **Footer con dos variantes (resuelto en la Épica 08 · Iteración 03, 18-10-2026):** el footer es ahora un solo
   componente (`SiteFooter.astro`) con `border-t border-outline-variant/20` y sin margen externo, en las 6 páginas. El
   enlace activo lleva `font-body-sm text-body-sm` y se ve a 14 px, igual que los inactivos.
4. **Clases `text-[Npx]` en SVG** heredadas de la migración de íconos: no tienen efecto porque el SVG declara
   `width`/`height`. El tamaño se controla con `w-*`/`h-*`.
5. **Rombo ✦ en `text-secondary` (resuelto en la Épica 11 · It. 05b, 09-12-2026):** reemplazado por la `Ramita` (§11.1); 0 `✦`
   en `src/` y `_site/`.
6. **Tokens duplicados o sin uso:** `dark-neutral-50` = `dark-on-surface-variant`; `dark-neutral-300` =
   `dark-surface-variant`; `primary-fixed-dim` = `inverse-primary`; familia `tertiary`, `secondary-light` y
   `secondary-hover` sin uso.
7. **FOUC del tema (resuelto en la Épica 08 · Iteración 07, 19-10-2026):** un único `<script is:inline>` en el `<head>` de
   `BaseLayout.astro` deja `dark` o `light` en `<html>` antes del primer pintado (excepción documentada en el ADR-003 de
   `decisiones-tecnicas.md`). `theme.js` conserva el botón de alternancia y la View Transitions API.
8. **Favicon poco legible en pestañas oscuras (limitación conocida, Épica 11 · It. 02):** `favicon.ico` usa el recorte cerrado
   del isotipo (D-07-I02); a 16 px las flores se distinguen, pero los tallos, de la tinta oscura del logotipo original, se ven
   poco en una pestaña oscura. Candidato de deuda, sin resolver: se puede añadir un segundo `<link rel="icon"
   media="(prefers-color-scheme: dark)">` con la variante blanca (aquí la media query sí es correcta).
9. **Estilos en línea heredados (resuelto):** la textura de ruido del banner (4 páginas) vive en la clase `.bg-noise`
   de `input.css` (`@layer components`); el HTML solo agrega `bg-noise` al `<div>` del banner. El del Hero del Inicio
   se resolvió en la Épica 01 · Iteración 08: ahora es un `<picture>`.
10. **Imágenes del Hero fuera de la convención de carpetas (resuelto en la Épica 09 · Iteración 02, 24-10-2026):** las
    8 imágenes del carrusel del Hero viven en `public/images/inicio/` (§13).

---

## 6. Componente: carrusel de testimonios

- Pista `#testimonials-track`: `flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-space-4 hide-scrollbar
  carousel-fade`. Tarjetas generadas por `carousel.js` desde `src/js/data/reviews.js`.
- Tarjeta: `bg-surface p-space-4 rounded-2xl shadow-sm border border-outline-variant/20 flex-none min-w-[300px]
  w-[85vw] md:w-[380px] snap-center`. Contenido (Épica 11 · It. 04): comillas "“" decorativas (`aria-hidden`) en
  `text-secondary dark:text-secondary-container`; estrellas con `role="img"` y su etiqueta; texto en `font-headline-sm
  text-body-md italic line-clamp-6`; pie con avatar de la inicial (`w-9 h-9`, alterna `bg-primary/10 text-primary` y
  `bg-secondary/10 text-secondary dark:text-secondary-container`), nombre en `<h3>` y fecha seguida de "· Google". Sin el
  logotipo de Google en cada tarjeta: queda en la insignia de la sección.
- `.carousel-fade` enmascara los bordes con `mask-image`; los estados `is-at-start`, `is-at-end` e `is-static` los
  controla el módulo. Funciona igual en ambos temas porque recorta opacidad, no pinta color.
- Indicador de progreso decorativo (`aria-hidden`) y contador `aria-live="polite"` que solo se reescribe si cambia.
- Botones anterior y siguiente: círculos `w-11 h-11 shrink-0` (44 px, DT-50).

---

## 7. Componente: titular del Hero (`fx-starlight`)

### 7.1 Descripción

Efecto de **constelación**: tres campos de destellos puntuales titilan sobre el relleno de las letras mientras un
brillo lineal recorre el titular. Reemplaza al antiguo resaltador `fx-marker`. Se aplica **exclusivamente** al `<h1>`
del Hero del Inicio (`src/pages/index.astro`).

```html
<h1 class="font-display-hero text-headline-xl-mobile md:text-headline-xl md:leading-none lg:text-display-hero text-neutral-50 font-medium md:font-medium lg:font-medium max-w-4xl tracking-tight">
    <span class="fx-starlight">Florería <span class="fx-starlight fx-starlight--accent italic font-normal">La Jardinera</span></span>
</h1>
```

El `<h1>` vive dentro de la tarjeta de vidrio del Hero (§11.7); el espaciado con el párrafo lo da el `gap-space-3` de la
tarjeta, por eso ya no lleva `mb-space-4`.

### 7.2 Tokens del efecto

Definidos dentro de la clase (no en `:root`) con `rgb(var(--color-…))`, para leer las variables de `tokens.css`:

| Variable  | Frase principal        | Variante `--accent`     |
|:----------|:-----------------------|:------------------------|
| `--ink`   | `neutral-50`           | `hero-accent`           |
| `--ink-3` | `hero-accent`          | `neutral-50`            |
| `--star`  | `surface-container-lowest` | `surface-container-lowest` |

El Hero es un bloque de contraste fijo (§3), por eso el efecto usa tokens estáticos y se ve igual en ambos temas.

### 7.3 Jerarquía tipográfica

| Elemento          | Peso | Estilo  | Color base            |
|:------------------|:-----|:--------|:----------------------|
| "Florería"        | 500  | Redonda | `neutral-50`          |
| "La Jardinera"    | 400  | Cursiva | `hero-accent`         |

El efecto conserva la tipografía del sistema: **no** cambia familia, tracking ni tamaño.

### 7.4 Reglas técnicas

1. Tamaños de destellos y desplazamientos en `em`: el efecto escala con el titular (36 px bajo `md`, 52 px desde `md`, 70 px desde `lg`).
2. El ciclo desplaza cada capa exactamente un mosaico: el bucle no tiene salto visible.
3. **Respaldo:** sin soporte de `background-clip: text`, el texto se pinta sólido con `--ink`.
4. **Movimiento reducido:** se detiene la animación y el brillo se iguala al color base (`--ink-3: var(--ink)`).
5. **Alto contraste forzado** (`forced-colors: active`): se eliminan fondo y filtro; el texto usa `CanvasText`.
6. El resplandor (`drop-shadow`) se declara solo en el `span` exterior; el anidado lo hereda por composición.
7. **Regla de seguridad para toda animación de entrada del proyecto:** un estado oculto (`opacity: 0`) nunca vive en
   la regla base, solo dentro de los keyframes con `animation-fill-mode: both`.

---

## 8. Componente: modal de servicio

### 8.1 Estructura

`#service-modal` (`role="dialog"`, `aria-modal="true"`, `aria-labelledby="modal-title"`) con capa
`bg-dark-background/70 backdrop-blur-sm`, panel `bg-surface rounded-t-2xl md:rounded-xl` que sube desde abajo en
móvil (`translate-y-full` → 0, 300 ms) y columna de imagen con el título sobre degradado de contraste fijo (sin la píldora «Servicio», D-01-I05). Cierre por
botón, capa y `Escape`; trampa de foco; fondo con `inert` y `aria-hidden` hasta terminar la animación de salida.
Botón de cierre `w-11 h-11` (44 × 44 px). Columna derecha `flex flex-col flex-1 min-w-0 min-h-0`: sin `min-h-0` no se
encoge dentro del panel bajo 768 px y el contenido queda inalcanzable. `.modal-scroll` vuelve al inicio en cada
apertura, porque la modal es una sola para los 8 servicios.
En horizontal bajo 768 px (`landscape:flex-row`, figura `landscape:h-auto landscape:w-2/5`) la modal usa las dos columnas
de `md`: en 740×360 deja 168 px de lectura y el botón «Cotizar este servicio» entero.

### 8.2 Contrato de datos

El campo `description` de `src/js/data/services.js` contiene **HTML semántico sin clases**: `<p>`, `<h4>`, `<ul>`,
`<li>`, `<strong>`, `<em>`. Su tipografía la gobierna `.modal-prose` en `input.css` (subtítulos en Display con rombo, viñetas en
guion corto, `<strong>` con trazo de resaltador estático). Las enumeraciones siempre en `<ul>`, nunca con `<br>` ni "•".
Los párrafos destacados (frase clave de un texto) van en un `<p>` propio con `<strong><em>…</em></strong>`, sin clases.

La galería del modal ajusta columnas con `sm:grid-cols-2|3|4`; esas tres clases están escritas en forma literal en
`src/pages/servicios.astro` (contenedor `#modal-gallery-container`) para que Tailwind las compile.

---

## 9. Componente: header y menú móvil

Componente único `src/components/SiteHeader.astro`, que recibe `paginaActiva` y genera los enlaces de la barra y del
panel desde `src/data/navegacion.js`. Devuelve el `<header>` y `#mobile-menu-scrim` como nodos hermanos.

### 9.1 Barra (todas las páginas)

`<header class="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgb(var(--color-neutral-900)/0.06)]">`
con contenedor `h-20` y tres bloques:

1. **Marca:** enlace `flex items-center gap-3 sm:gap-4 group` con los dos PNG (`h-11 w-auto shrink-0`), separador
   `hidden sm:block w-px h-8 bg-outline-variant/60` y texto con `fx-spotlight` (§12.1).
2. **Navegación de escritorio:** `hidden lg:flex items-center gap-1`. Enlace neutro: `text-on-surface-variant
   hover:text-primary`, subrayado `scale-x-0 group-hover:scale-x-100`. Enlace activo: `aria-current="page"`,
   `text-primary`, subrayado `scale-x-100`. Espaciado compacto entre 1024 y 1279 px (`px-2.5 xl:px-4`,
   `tracking-[0.1em] xl:tracking-[0.16em]`, subrayado `left-2.5 right-2.5 xl:left-4 xl:right-4`).
3. **Clúster de acciones:** `flex items-center gap-2 lg:gap-2 xl:gap-space-3`. Instagram y WhatsApp `hidden lg:flex
   w-8 h-8`; tema `w-11 h-11 lg:w-9 lg:h-9`; hamburguesa `lg:hidden w-11 h-11` con íconos
   `#mobile-menu-icon-open` / `#mobile-menu-icon-close`.

### 9.2 Panel móvil anclado

`#mobile-menu`: `hidden lg:hidden absolute top-full left-0 w-full max-h-[calc(100dvh-5rem)] overflow-y-auto
overscroll-contain bg-surface dark:bg-dark-surface-container-low border-t border-outline-variant/30
shadow-[0_8px_24px_rgb(var(--color-neutral-900)/0.12)]`. Fondo sólido, sin desenfoque ni transparencia, sin animación de entrada.

- Enlaces: `flex items-center min-h-[3rem] border-b border-outline-variant/30 font-label-md text-label-md uppercase
  tracking-wider` + `text-on-surface-variant hover:text-on-surface` (neutro) o `text-primary font-semibold` con
  `aria-current="page"` (activo). Foco: `focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary`.
- Fila social: WhatsApp primero (tonal `bg-primary/10 text-primary`), luego Instagram (`bg-surface-container
  text-on-surface-variant`), ambos `min-h-[3rem] rounded-xl`.
- Foco (SM-02, `navigation.js`): al abrir, el foco pasa al primer enlace. Con el panel abierto, Tab y Shift+Tab ciclan
  entre la hamburguesa y los enlaces del panel (el botón de tema queda fuera). Escape y la capa tenue cierran y devuelven
  el foco a la hamburguesa; un enlace cierra y navega.
- Cruce a escritorio (DT-32, Épica 11 · It. 07): al llegar a 1024 px con el foco en el panel, el panel se cierra y el foco
  pasa al enlace de la barra con el mismo `href` o, desde la hamburguesa o sin equivalente, al botón de tema. El caso
  inverso (de 1280 a 768 px con el foco en la barra) deja el foco en `body` (DT-57, abierta).

### 9.3 Capa tenue

`<div id="mobile-menu-scrim" class="hidden lg:hidden fixed inset-x-0 top-20 bottom-0 z-40 bg-neutral-900/40"
aria-hidden="true">`, **hermana** del header, nunca dentro de él.

### 9.4 Invariantes

Ningún descendiente del header con `fixed` (un `backdrop-filter` convierte al header en bloque contenedor de sus hijos
fijos). Alturas acopladas a `h-20`. Estado activo único por página; la 404 en estado neutro (`paginaActiva = null`).
El componente devuelve la capa tenue como hermana inmediata del header; nunca se renderiza dentro de él.

---

## 10. Componente: footer

Componente único `src/components/SiteFooter.astro`, que recibe `paginaActiva` y genera los enlaces desde
`src/data/navegacion.js`. Contenedor `w-full bg-surface-container-low border-t border-outline-variant/20`, **sin margen
externo**: el espacio sobre el footer lo decide cada página. Rejilla `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4
gap-space-6`:

1. Marca ("La *Jardinera*": `font-headline-md` con "Jardinera" en `<em class="italic">`) y frase de filosofía.
2. Navegación (`<nav data-active-classes="text-primary font-semibold">`) con los 5 enlaces. Enlace inactivo:
   `font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors`. Enlace activo
   (`aria-current="page"`; la 404 no tiene ninguno): `font-body-sm text-body-sm transition-colors text-primary
   font-semibold`.
3. Contacto (`tel:`, `mailto:`, Google Maps) con íconos `text-primary` y botones sociales `w-11 h-11 bg-surface-container`,
   siempre visibles (sin `hidden lg:flex`). El segundo `<path>` del ícono de Facebook lleva
   `class="fill-surface-container"` y nunca un color fijo: el relleno debe coincidir con el fondo del botón en ambos
   temas (en oscuro, 6,64:1 frente al círculo).
4. Medios de pago: Crédito/Débito, Transferencia, Efectivo.

Barra inferior (Épica 11 · It. 04; sello en la It. 06) bajo la rejilla: `mt-space-6 pt-space-3 border-t border-outline-variant/30 flex
flex-col items-center text-center gap-space-2 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-space-3 md:text-left font-body-xs text-body-xs
text-on-surface-variant`. A la izquierda, "© 2026 La Jardinera Florería · Valdivia, Región de Los Ríos"; al centro, `SelloOrigen` decorativo
(`w-24 md:w-28 h-auto text-primary`: 96 px bajo `md` y 112 px desde `md`, §11.8); a la derecha (`md:text-right`), el crédito "© 2026
Desarrollado por Felipe Cuevas." con el enlace en `text-primary font-semibold`. Bajo `md`, apilado y centrado.

---

## 11. Otros componentes

### 11.1 Encabezado de sección (`EncabezadoSeccion` y `Ramita`)

Componente `src/components/secciones/EncabezadoSeccion.astro` (Épica 11 · It. 02): `Ramita` + título + párrafo de entrada,
sin sobretítulo (§1.3; la It. 04 creó una ranura temporal `sobretitulo` y la retiró al aprobar la clienta D-01-I04).
Excepción (Épica 11 · It. 05b): la ranura opcional `antetitulo` pinta un `<p>` entre la `Ramita` y el título, fuera del `<h*>` para
no alterar su nombre accesible, con `font-label-md text-label-md uppercase tracking-[0.2em] text-primary mb-2`. Solo la usa el
encabezado de página de la Galería (D-01-I05, §11.5); mide 6,27:1 como mínimo en ambos temas.
Propiedades: `alineacion` (`centro` | `izquierda`), `nivel` (`h1` | `h2`), `id` opcional y `class` para el margen exterior
(por defecto `mb-space-8`). Ranuras: la por defecto es el título, `entrada` es el párrafo y `antetitulo` el sobretítulo (ambas opcionales). Clases literales por
variante. Los niveles de encabezado de la Épica 10 (DT-25) no cambian al adoptarlo.

```astro
<EncabezadoSeccion nivel="h2" alineacion="centro">
    Nuestros Servicios
    <Fragment slot="entrada">Cada diseño responde a una búsqueda formal…</Fragment>
</EncabezadoSeccion>
```

`Ramita` (`src/components/marca/Ramita.astro`) es la marca de sección que reemplaza al rombo `✦`: un fleurón en SVG de
`viewBox="0 0 164 24"`, siempre `aria-hidden="true"`, por defecto `w-[176px] h-auto text-primary` (Épica 11 · It. 04; la
versión de la It. 02 era de 96 × 28 y 116 px). Dos filetes que se afinan hacia los extremos, dos pares de hojas en
`currentColor` (las de atrás con opacidad `.42`, los filetes con `.6`) y un capullo central en
`fill-secondary dark:fill-secondary-container`. El Inicio, Servicios, Suscripción Floral, Contacto y el encabezado de página de la Galería usan el componente; la 404 usa la `Ramita` sola y los capítulos de la
Galería conservan su marcado (desviación aprobada, It. 05b). Sin rombo `✦` en el sitio desde la It. 05b. En la cita de Suscripción va en `text-primary` para que el capullo se distinga.
Medida en el Inicio: 4 por página, 176 px de ancho, 8 px de holgura hasta el título y 0 solapes (7 viewports + 390 px, ambos temas).
Con la temporada activa (Épica 12 · It. 04), `Ramita.astro` pinta `RamitaCorazon` (mismo `viewBox`, mismo `class` y mismos filetes; hojas y capullo en forma de corazón, el central en `secondary-container` con perfil `currentColor`) y la `Ramita` permanente queda dentro de `SinTemporada`, pegada a su cierre para que, apagada, el HTML salga idéntico. Todos los usos pasan por el componente.

### 11.2 Tarjeta estándar

`group flex flex-col bg-surface rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300
hover:-translate-y-1 border border-outline-variant/30`. Imagen en contenedor `relative w-full aspect-[4/5]
overflow-hidden bg-surface-container` con `w-full h-full object-cover group-hover:scale-105 transition-transform
duration-700 ease-out`. En Servicios (Épica 11 · It. 05) las 8 tarjetas usan `bg-surface` (sin las variantes `/10`) e imagen `rounded-2xl`;
relleno `p-space-4 lg:px-space-3 min-[1108px]:px-space-4` y rejilla `gap-space-4 lg:gap-space-3 min-[1108px]:gap-space-4` (D-04-I05:
0 desbordes de título y holgura ≥ 4,19 px de 1024 a 1112 px).

**Variante editorial (Servicios del Inicio, Épica 11 · It. 04):** sin caja, borde ni sombra. Enlace `group flex flex-col` con anillo
de foco (`focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background`);
imagen `aspect-[4/5] rounded-2xl` con la categoría en una píldora (`absolute left-space-2 bottom-space-2 bg-surface/90
font-label-sm uppercase`, con ícono de trazo de `w-4 h-4`); título `<h3>` en `headline-md`; descripción en `body-md`; pie con
`border-t border-outline-variant/30`, etiqueta en `text-primary` y flecha que se desplaza (`group-hover:translate-x-1`). Bajo
768 px las 4 tarjetas forman un carrusel horizontal (`snap-x snap-mandatory hide-scrollbar`, `w-[78%]`); desde 768 px, rejilla
de 2 columnas y, desde 1024 px, de 4.

### 11.3 Botones

| Variante             | Clases base                                                                                   |
|:---------------------|:----------------------------------------------------------------------------------------------|
| Primario             | `bg-primary hover:bg-primary/90 text-neutral-50 dark:text-on-primary rounded-full min-h-12 px-space-4 py-3.5 font-label-lg text-label-lg uppercase tracking-wider shadow-md` |
| Marca (solo Hero)    | `bg-primary-brand text-neutral-50 hover:opacity-90`                                           |
| Secundario           | `bg-secondary text-on-secondary hover:opacity-90`                                             |
| Contorno             | `text-primary border border-primary/40 hover:bg-primary/10`                                   |
| Contorno (Hero)      | `border border-neutral-50/70 text-neutral-50 hover:bg-surface-container-lowest/10`             |
| Tonal                | `bg-primary/10 hover:bg-primary/20 text-primary`                                              |
| Vidrio (sobre foto)  | `bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 backdrop-blur-md text-neutral-50` |
| Ícono (header)       | `w-11 h-11 lg:w-9 lg:h-9 rounded-full bg-surface-container text-on-surface-variant hover:text-primary hover:bg-surface-container-high` |

**Forma:** todas las variantes son píldoras (`rounded-full`) de 48 px de alto mínimo (`min-h-12`). Los 2 botones del Hero
(Épica 11 · It. 03) llevan `min-h-12 px-space-3 md:px-space-4 py-3 text-center text-balance` para no partirse en móvil: a 360 px
miden 48 / 48 px y a 320 px solo «Explorar Servicios» pasa a 2 líneas (aceptado). Desde la Épica 11 · It. 05 no quedan excepciones:
«Ver más» de Servicios es un botón de contorno de 48 px y los 3 CTAs de planes de Suscripción Floral miden 48 px.

**Botón "Vidrio" dentro de la tarjeta del Hero (§11.7):** no lleva `backdrop-blur-md`. La tarjeta ya difumina el fondo y
un segundo desenfoque anidado no aporta nada y encarece el pintado.

Todo botón o enlace-botón incluye foco visible: `focus-visible:outline-none focus-visible:ring-2
focus-visible:ring-primary` (con `focus-visible:ring-offset-2` en rellenos sólidos).

### 11.4 Formularios (Contacto)

Etiqueta `font-label-md text-label-md uppercase tracking-wider`; campo `w-full rounded-xl bg-background
dark:bg-dark-background border border-outline dark:border-dark-neutral-100 px-space-2 py-3 font-body-md text-body-md
focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary`. Campos obligatorios marcados con `*` en
`text-primary` y `aria-hidden`. Estado del envío en `role="status" aria-live="polite"`. Anillo (Épica 11 · It. 05b): mínimos 6,06:1 contra el
campo y 6,27:1 contra la tarjeta en claro; 8,07:1 y 6,88:1 en oscuro. Envío: botón primario (§11.3), 6,06:1 / 8,07:1; bajo 1024 px, 2 líneas (68 px).

### 11.5 Galería (acordeón y Lightbox)

Tarjeta-botón `gallery-carousel-card` con `flex-1 hover:grow-[10] focus-visible:grow-[10] transition-all
duration-700`, a todo color (prohibido `grayscale`). Lightbox `bg-dark-background/95 backdrop-blur-xl z-[100]`, con
controles blancos y anillo `focus-visible:ring-white`.
**Sobretítulos (excepción, D-01-I05 del 09-12-2026):** la Galería conserva sus sobretítulos de capítulo («Colección Residencial»,
«Gestos & Recuerdos», «Escenografía Botánica», «Línea Nupcial», «El Oficio Diario», «Experiencia Fluvial») y el del encabezado de
página; la clienta no aprobó retirarlos. Es la única página del sitio con sobretítulos.
**Épica 11 · It. 05b:** el encabezado de página usa `EncabezadoSeccion` (`h1`) con su sobretítulo en la ranura `antetitulo` (§11.1). Los 6
capítulos conservan su marcado («0N —», filete, sobretítulo, `h2` en `headline-md/lg` y entrada a la derecha), con el número en
`font-headline-md` (Display) y «02» / «04» en `text-secondary dark:text-secondary-container` (5,56:1 y 8,82:1).

### 11.6 Tarjetas de planes (Suscripción)

Plan destacado con `ring-2 ring-primary`, elevación `md:-mt-space-3` e insignia `bg-primary-brand text-neutral-50`
sobre la foto. Precios `text-primary dark:text-primary-fixed font-medium tabular-nums` en Display. Sin sobretítulos «Plan» ni «Recomendado»
(D-01-I05). Botones de 48 px (`min-h-12`); el destacado, `text-neutral-50 dark:text-on-primary` (6,06:1 y 8,07:1). Hero de la página: `Ramita`
en la tarjeta; botón de pausa de 56 px (`w-14 h-14 bg-dark-background/65`) con el anillo del Inicio sobre un círculo de 36 px (DT-49): 168
mediciones con las 4 fotos y sus variantes, mínimos 5,03:1 (capa interior) y 4,11:1 (ícono); anillo real enfocado con Tab (It. 07, 24 escenas):
3,57:1 contra la corona y 4,11:1 contra el botón (§2.10). Variantes `hero-N-movil-828.webp`
(828 × 1366, recorte central) con `<picture>` solo bajo 768 px y en vertical (DT-27).

### 11.7 Tarjeta de vidrio del Hero (Inicio)

Contenedor centrado del titular (§7), el párrafo, los botones y la fila de ubicación sobre la fotografía del Hero. La
fotografía se ve a pleno color: el Hero **no lleva scrims** (degradados oscuros, opacidad ni capas de oscurecido); la
legibilidad la da esta tarjeta. Es un bloque de contraste fijo (§3) y Patrón B (§2.7): relleno estático con su propio
primer plano, idéntico en ambos temas.

```html
<div class="hero-glass flex flex-col items-center text-center gap-space-3 w-full max-w-hero-glass mx-auto px-6 py-9 md:px-16 md:py-14 rounded-glass border border-white/15 bg-dark-background/60 backdrop-blur-xl backdrop-saturate-150 shadow-glass">
    <!-- h1 (§7), párrafo, botones y fila meta -->
</div>
```

1. **Tinte:** `bg-dark-background/60` es el mínimo medido que cumple AA con las 4 fotografías del carrusel (§2.10; repetido con 808 mediciones en la Épica 11 · It. 03 y de nuevo en la It. 08 con las fotos 2 a 4 nuevas, sin cambios ni `/65`). Si
   cambia o se agrega una fotografía y no alcanza, subir a `/65`; si `/65` tampoco basta, el problema es la fotografía
   (demasiado clara bajo la tarjeta): se cambia la imagen, no se agregan scrims.
2. **Respaldo sin `backdrop-filter`:** en `input.css`, un bloque `@supports not (...)` **fuera de `@layer`**, después de
   Starlight, sube el fondo de `.hero-glass` al 85 %. Debe quedar después de las utilidades en el CSS compilado (`_site/_astro/`); dentro de
   `@layer components` las utilidades le ganarían y nunca se aplicaría.
3. **Texto:** `text-neutral-50` para el párrafo y la fila meta; el titular mantiene su jerarquía (§7.3). Prohibido
   `text-dark-neutral-100` sobre la tarjeta (§3).
4. **Sin `backdrop-blur` anidado** dentro de la tarjeta (ver el botón "Vidrio", §11.3).
5. **Fila meta:** ubicación y enlace "Descubrir Más" van como última fila de la tarjeta, separada con
   `border-t border-white/20`, sin banda ni fondo propios.
6. **Movimiento:** el ícono con `animate-bounce` lleva `motion-reduce:animate-none` (§12.4).
7. **Radio y sombra:** `rounded-glass` (20 px) y `shadow-glass` son tokens propios (§4.3 y §4.4), exclusivos de esta tarjeta.
8. **Verificación:** el contraste del texto sobre la tarjeta se mide en render real, línea por línea, con el percentil 95
   del fondo y en 7 viewports (§14, punto 7).
9. **Botones:** el primario (`bg-primary-brand`) es el único relleno sólido de la tarjeta; el de contorno lleva
   `border-neutral-50/70` (con `/50` medía 2,43:1 y fallaba; con `/70` el mínimo es 3,26:1, §2.10). Ambos con `min-h-12
   px-space-3 md:px-space-4 py-3 text-center text-balance` (§11.3).
10. **Control del carrusel** (`#hero-carousel-control`, ADR-004): píldora fuera de la tarjeta, `absolute bottom-space-2 inset-x-0
   mx-auto w-fit md:inset-x-auto md:right-space-2 md:mx-0 z-10 inline-flex items-center gap-3 p-1 pl-space-2 rounded-full border
   border-white/15 bg-dark-background/65 text-neutral-50`, sin `backdrop-blur`. Nace `hidden` y `hero-carousel.js` la muestra solo
    si hay rotación (sin JS o con movimiento reducido no aparece). Contiene el contador `01 / 04` (`font-label-md text-label-md
   tabular-nums whitespace-nowrap`, `aria-live="off"`, §14.6), 4 segmentos decorativos `w-segment h-0.5 rounded-full` con
    `aria-hidden` (activo `bg-secondary-container`, inactivos `bg-neutral-50/40`) y el botón de pausa de 44 × 44 px (`w-11 h-11`)
    con un círculo interior de 36 px. El tinte `/65` y el `p-1` son parte del diseño: sostienen el contraste del anillo con su
    entorno. El contenedor de la tarjeta lleva `pb-space-10 md:pb-space-8`, que deja al menos 10 px entre el control y la tarjeta
    en los 7 viewports.
11. **Anillo de foco del botón de pausa (D-01-I03, opción B; DT-49):** el botón lleva `focus-visible:outline-none` y el anillo es
    el sustituto (§14, punto 3), sobre el círculo interior: `group-focus-visible:ring-2 group-focus-visible:ring-neutral-50
   group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-dark-background`. Medido con Tab (24 de 24 escenas): al
    menos 4,26:1 contra el botón y 3,82:1 contra su entorno (§2.10; Épica 11 · It. 08, fotos nuevas). El anillo anterior, `ring-primary-fixed`, medía 1,00 a
    3,09:1 contra fondos claros.

### 11.8 Sello de origen (`SelloOrigen`)

Componente `src/components/marca/SelloOrigen.astro` (Épica 11 · It. 06): sello «Hecho a mano en *Valdivia* · Los Ríos · Chile» (versión B,
«Óvalo editorial»), `viewBox="0 0 200 152"`, en línea. Propiedades `class` (por defecto `w-28 h-auto text-primary`) y `decorativo` (`aria-hidden`).
Usos: footer (96 / 112 px, decorativo, §10), «Zonas de envío» de Suscripción (128 px, `self-end`, `role="img"`) y 404 (140 px, decorativo). Mínimo 96 px. Trazo ≥ 5,61:1.
Con la temporada activa (Épica 12 · It. 04, D-20) pinta `src/assets/marca/sello-valdivia-vino-oro.svg` (un corazón en lugar de la flor central), con las mismas propiedades, el mismo tamaño mínimo y el mismo `aria-hidden` en los usos decorativos. Ver la excepción de color en §13.

---

## 12. Movimiento y efectos globales

### 12.1 `fx-spotlight` (texto de marca del header)

Haz radial que barre el texto (`background-clip: text`) durante 3,6 s en vaivén, con tokens reactivos
(`primary`, `on-surface`). Se acelera al pasar el cursor sobre la marca.

### 12.2 Otros efectos

| Efecto                    | Implementación                                                         |
|:--------------------------|:-----------------------------------------------------------------------|
| Cambio de tema            | View Transitions API con recorte diagonal (`reveal-light` / `reveal-dark`, 0,7 s, `--expo-out`) |
| Cross-fade del Hero de Suscripción | `opacity` con `duration-1000`, ciclo de 5 s con botón de pausa, pausado con la pestaña oculta o fuera de pantalla; con movimiento reducido, foto 1 fija y sin botón (ADR-004) |
| Carrusel del Hero del Inicio | `.hero-slide` con `transform` horizontal, 1000 ms `--expo-out`, 7 s entre el inicio de dos transiciones, control en píldora (contador `01 / 04`, 4 segmentos y botón de pausa con anillo de foco, §11.7), pausado con la pestaña oculta o fuera de pantalla; con movimiento reducido, foto 1 fija y sin control (ADR-004) |
| Elevación de tarjetas     | `hover:-translate-y-1` + sombra, 300 ms                                |
| Zoom de imagen            | `group-hover:scale-105`, 700 ms `ease-out`                             |

### 12.3 Duraciones y curvas

150 ms (por defecto), 300 ms (UI y modales), 700 ms (imágenes y acordeones), 1000 ms (cross-fade). Curva de firma:
`--expo-out: cubic-bezier(0.16, 1, 0.3, 1)`.

### 12.4 Movimiento reducido

Todo efecto continuo o de desplazamiento declara su alternativa en `@media (prefers-reduced-motion: reduce)`.
El hero de Suscripción Floral cambia de foto con un fundido cada 5 s, con el botón de pausa del Inicio (ADR-004). Con
movimiento reducido muestra solo la primera foto, sin botón y sin descargar las demás.
Los videos de la Galería no usan `autoplay`: llevan `preload="none"` y póster, se reproducen al acercarse a la pantalla
y tienen un botón global «Pausar videos» / «Reproducir videos» (patrón del ADR-004, 44 px de alto). Con movimiento
reducido parten en pausa y solo muestran el póster.

### 12.5 Superficies del navegador

En `@layer base` de `input.css`, con tokens: una sola regla `::selection` que lee las variables `--color-selection-bg`,
`--selection-bg-pct` y `--color-selection-text` de `tokens.css` (claro: `secondary-container` al 70 % y texto `on-surface`; en
`.dark`, `secondary` al 85 % y `neutral-50`; la temporada las redefine); `caret-color` y `accent-color` en `primary`;
`scrollbar-color` del documento con `primary` al 35 %. Son colores estáticos del navegador: no animan. **La Galería no tiene excepción** (Épica 12 · It. 03, D-24): hasta entonces su `<body>` pisaba la regla con `selection:bg-primary/20 selection:text-primary` (verde translúcido: `rgba(49, 105, 68, .2)` con texto `#316944` en claro y `rgba(140, 199, 154, .2)` con `#8CC79A` en oscuro); ahora usa la regla del sitio, igual que las demás páginas. Es un cambio deliberado del diseño permanente. Con la temporada, la selección mide 5,54 a 6,40:1 en claro y 6,14 a 6,46:1 en oscuro sobre los 5 fondos. Una página nueva no debe llevar utilidades `selection:`.

---

## 13. Iconografía e imágenes

- **Íconos (Épica 11 · It. 02):** familia única de trazo **Lucide** (ISC), copiada exacta de `lucide-static` 1.88.0, con
  `viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"`
  y el comentario `<!-- Lucide (ISC) -->`; 3 íconos de Lucide Lab con el mismo grosor de 1,6. Estrellas de calificación
  llenas (`star` con `fill="currentColor"`, dentro de `text-warning`). Solo los logotipos de marca (Instagram, WhatsApp,
  Facebook) conservan su forma. Tamaño con `width`/`height` o `w-*`/`h-*`, nunca con `text-[Npx]`. Decorativos con
  `aria-hidden="true"`; los botones solo-ícono llevan `aria-label`.
- **Componentes de marca:** `src/components/marca/Ramita.astro` (§11.1, fleurón de 164 × 24) e `IlustracionTallos.astro` (adorno de línea de
  `viewBox="0 0 200 300"` para bloques de marca, por defecto `text-neutral-50/25`, en posición absoluta; la base de los tallos
  se corta 0,8 unidades a propósito y el contenedor lleva `overflow-hidden`, D-06-I02). Ambos con `aria-hidden="true"`. En el banner del
  Inicio los tallos se muestran solo desde `lg` (`hidden lg:block`, `w-[72px]`, holgura de 8 a 21 px respecto del texto); con 64 px había
  solape entre 964 y 1020 px y con 80 px rozaban 10 px a 768 px.
  Con la temporada activa (Épica 12 · It. 04, D-18), el banner pinta `IlustracionCorazon` (`viewBox` 200 × 300: un tallo con un corazón grande de línea, dos ramitas con un corazón pequeño y un tercero flotante) en el mismo lugar y tamaño (`hidden lg:block`, `w-[72px]`, `text-neutral-50/25`); `IlustracionTallos` queda en `SinTemporada` en `index.astro`. Holgura mínima medida de 1024 a 1920 px: 8 px (a 1024 px, 21 px). `Ramita` elige `RamitaCorazon` por dentro (§11.1).
- **SVG de marca en línea (Épica 11 · It. 06):** los SVG de marca que deben heredar el color del tema viven en `src/assets/marca/` y se
  importan como componente de Astro (en línea, sin petición). `sello-valdivia.svg` es copia exacta del maestro de la épica (SHA-256 `E93FC362…A857`).
  Excepción de color: sus pétalos quedan fijos en `#FFC2C6` (`secondary-container`) al 65 % en ambos temas; trazos y letras en `currentColor`.
  **Excepción D-20 (Épica 12 · It. 04):** `sello-valdivia-vino-oro.svg` es copia exacta de `recursos/sello-valdivia-vino-oro.svg` de la épica (SHA-256 `F8DA3F34…D58E`); su corazón queda fijo en `#F4B9C0` al 80 % en ambos modos (mismo criterio que el `#FFC2C6` del sello permanente); trazos y letras en `currentColor`. `SelloOrigen.astro` importa los dos SVG y elige con `SinTemporada` / `SoloTemporada`.
- **Imágenes:** `.webp` en `public/images/<sección>/`, videos `.mp4` en `public/images/galeria/` (540 px de ancho, H.264
  y póster WebP en `public/images/galeria/posters/`, del mismo tamaño que el video). Siempre con `width`,
  `height` (los del archivo de `src`) y `alt`. `fetchpriority="high"` para la imagen principal sobre el pliegue;
  `loading="lazy"` para el resto. Variantes adaptables con sufijo de ancho (`-400`, `-480`, `-720`, `-800`) generadas
  con `scripts/optimizar-imagenes.mjs` (calidad 80, sin ampliar) y servidas con `srcset`/`sizes`; la ampliación de la
  Galería y la modal de Servicios usan siempre el archivo completo. Contenedor con `aspect-*` y `object-cover` para
  CLS = 0.
- **Isotipo y favicon (Épica 11 · It. 02):** header con `la-jardinera-isotipo.webp` y `la-jardinera-isotipo-blanco.webp`
  (160 × 116, ≤ 15 KiB, recorte `{ left: 106, top: 0, width: 3275, height: 2379 }` de los PNG originales; §2.8). Íconos del
  navegador con los mismos nombres y rutas: `logos/icono-192.png` y `logos/apple-touch-icon.png` (180 px, fondo `#F8F7F3`) con
  esa misma caja, y `favicon.ico` (32 px) con el recorte cerrado `{ left: 681, top: 0, width: 2379, height: 2379 }` (D-07-I02).
  Se generan con `node scripts/optimizar-imagenes.mjs isotipo`, `iconos-navegador` y `favicon`. Los WebP del logotipo
  completo (`-88`/`-132`) se retiraron en la Épica 11 · It. 07; en `public/logos/` quedan los PNG originales (fuente del script).
- **`<picture>`:** se usa **solo** para dirección de arte por orientación (`media="(orientation: portrait)"`), nunca para
  el tema claro/oscuro (§2.8). El `width` y `height` declarados son siempre los reales del archivo.
  **Hero del Inicio (carrusel, ADR-004):** 8 archivos en `public/images/inicio/`, `hero-01` a `hero-04` con sufijo
  `-desktop` (2752×1536, ≈ 16:9, ≤ 300 KiB) y `-mobile` (≈ 9:16, ≤ 200 KB): `hero-01-mobile` mide 1536×2752 y `hero-02` a
  `hero-04-mobile` miden 1080×1920 (Épica 11 · It. 08: recorte 9:16 centrado de altura completa de originales de 4096×2286,
  sin agrandar, `node scripts/optimizar-imagenes.mjs hero-inicio-it08`). Calidad WebP de escritorio: 80 en las fotos 1 y 3,
  70 en la 2 y 75 en la 4 (para quedar bajo 300 KiB); las verticales, 80. Termina la excepción de 864×1536 (D-09).
  Solo el `<img>` de `hero-01` lleva `fetchpriority="high"`; las fotos 2 a 4 llevan
  `loading="lazy"` y parten con `hidden`: la foto 2 se habilita después del evento `load` y las fotos 3 y 4 cuando entra
  la anterior (D-05, Épica 10 · Iteración 02); el avance espera a que la foto entrante esté decodificada. La composición deja el centro (que cubre la
  tarjeta, §11.7) con luminosidad media o baja y el interés visual en los bordes. Variantes móviles adaptables (Épica 10 · It. 05):
  `-mobile-540` en las cuatro y `-mobile-828` solo en la foto 1 (`srcset` `540w, 828w, 1536w`); las fotos 2 a 4 usan
  `540w, 1080w`. `srcset`/`sizes` solo en el `<source>` vertical.

---

## 14. Accesibilidad

1. Contraste mínimo WCAG 2.1 AA (4,5:1 texto normal, 3:1 texto grande) verificado en ambos temas.
2. Objetivos táctiles de 44 × 44 px en móvil (`w-11 h-11`, `min-h-[3rem]`).
3. Foco visible en todo elemento interactivo; nunca `outline-none` sin un anillo sustituto.
4. Modales con `role="dialog"`, `aria-modal`, trampa de foco, `Escape`, fondo `inert` y retorno del foco.
5. Estados sincronizados: `aria-expanded`, `aria-current="page"`, `aria-hidden`, `aria-label` dinámico del menú.
6. Contenido generado accesible: contadores con `aria-live="polite"` que no se reescriben sin cambios. Excepción
   documentada (Épica 11 · It. 03): el contador `01 / 04` del carrusel del Hero lleva `aria-live="off"`, porque el carrusel
   avanza solo cada 7 s y anunciar cada cambio sería ruido; el usuario puede pausarlo (ADR-004, WCAG 2.2.2).
7. **Texto sobre fotografía:** se mide en render real, línea por línea (no el rectángulo completo del bloque), con el
   percentil 95 más claro del fondo y en los 7 viewports de `_planificacion/README.md` §7. Medir el bloque entero mezcla
   líneas de colores distintos y da resultados engañosos.
8. **Controles solo de ícono dentro de un `flex`:** llevan `shrink-0` además de su tamaño (`w-12 h-12` o `w-11 h-11`); sin él el
   contenedor los encoge por debajo de 44 px (DT-50: 30 a 40 px a 1280 px en las flechas de la Galería; 48 × 48 px desde la
   Épica 11 · It. 04).
9. **Textos alternativos (Épica 11 · It. 06):** describen solo lo que se ve; nombran especies solo si se reconocen sin duda (si no, color y
   forma); ~120 caracteres como máximo; sin adjetivos de calidad. En la Galería, `aria-label` = «Ampliar » + `alt`; en los videos, solo lo
   que muestra el póster. Como máximo 3 `alt` nombran Valdivia o su río; desde la Épica 11 · It. 08 son 2 (`suscripcion-taller` y `nmg6`). Se aceptan nombres de
   producto y marca: «Gift Card Floral», «Plan Premiere», «Plan Luxe», «Novias MaGu» y «papel kraft».

---

## 15. Registro de cambios

- **Iteración Dark Mode:** arquitectura de tokens reactivos y estáticos; token `primary-brand`.
- **Corrección Dark Mode:** Patrón C para el banner y logotipo dual por tema.
- **Épica 06 (Fase 2):** header esencial en móvil, panel anclado y capa tenue; compactación de la barra entre `lg` y
  `xl` (Hallazgo H8).
- **Épica 07:** documento trasladado a la raíz del repositorio como fuente única. El titular del Hero reemplaza el
  resaltador `fx-marker` por el efecto `fx-starlight` (§7). Se documentan header, footer, botones, capas, radios y la
  deuda de diseño abierta (§5).
- **Épica 01 · Iteración 08 (extensión):** el Hero del Inicio pasa a fotografía a pleno color con dirección de arte
  (`<picture>`), sin scrims y con el logotipo retirado (ya está en la barra de navegación). Contenido en una tarjeta de
  vidrio (§11.7). Nuevos: §2.10, §11.7, restricción de `dark-neutral-100` en §3, `rounded-3xl` y `shadow-2xl` como
  excepciones (§4.3, §4.4), `<picture>` y las imágenes del Hero en §13, y la regla de medición en §14.
- **Épica 08 · Iteraciones 03 y 04:** footer y header pasan a componentes únicos de Astro (`SiteFooter.astro`,
  `SiteHeader.astro`), con los enlaces leídos de `src/data/navegacion.js`. El header no cambia de aspecto; el footer
  unifica su contenedor y el enlace activo (§5.3, §10).
- **Épica 08 · Iteraciones 07 y 08:** tema aplicado antes del primer pintado con el script de arranque del ADR-003 (§5) y
  rutas de archivo del documento actualizadas a la estructura de Astro (§1.1, §7.1, §8.2, §9.4 y §11.7).
- **Épica 09 · Iteración 03:** trampa de foco del panel móvil (§9.2, SM-02) y modal de servicio con columna `min-h-0`,
  botón de cierre de 44 px y desplazamiento reiniciado al abrir (§8.1).
- **Épica 09 · Iteración 04:** modal de servicio en dos columnas en horizontal bajo 768 px (§8.1).
- **Épica 10:** fuentes autoalojadas (§1.1), variantes de imágenes, logotipo y favicon (§13), videos de la Galería con
  carga diferida y botón global de pausa (§12.4, §13) y hero de Suscripción Floral con pausa y movimiento reducido (§12.2, §12.4).
  Se retira la regla `.accordion-grid`, sin uso (§12.2).
- **Épica 11 · Iteración 01:** Noto Serif Display autoalojada con respaldo métrico `Noto Serif Display Fallback` (§1.1), escala
  y mapa de uso con el H1 del Hero en `font-medium` (§1.2, §1.3, §7), `surface` cálido (§2.2), radios `rounded-2xl` y
  `rounded-full` (§4.3), botones con `min-h-12` (§11.3) y superficies del navegador tematizadas (§12.5).
- **Épica 11 · Iteración 02:** isotipo en el header (§2.8), favicon poco legible en pestaña oscura (§5.8), `EncabezadoSeccion`
  y `Ramita` (§11.1), íconos de trazo Lucide, componentes de marca e íconos del navegador con el isotipo (§13).
- **Épica 11 · Iteración 03:** tarjeta de vidrio con `rounded-glass` y `shadow-glass` (§4.3, §4.4), tokens `max-w-hero-glass`,
  `max-w-hero-copy` y `w-segment` (§4.1, §4.2), botones del Hero de 48 px con `text-balance` y contorno `/70` (§11.3), control del
  carrusel con contador, segmentos y anillo de foco AA (§11.7, §12.2, DT-49), 808 mediciones de contraste del Hero con la excepción
  de los segmentos inactivos (§2.10) y excepción de `aria-live="off"` en el contador (§14.6).
- **Épica 11 · Iteración 04:** banner del Inicio en Patrón B con `.bg-brillo` y párrafo `neutral-50` (§2.4, §2.5, §2.7), tarjeta de
  reseña nueva y botones de 44 px (§6), footer con barra inferior y botones sociales de 44 px (§10), `Ramita` en forma de fleurón de
  164 × 24 con `w-[176px]` y `EncabezadoSeccion` sin sobretítulo (§11.1), variante editorial de la tarjeta de Servicios (§11.2),
  tallos del banner desde `lg` (§13) y regla de `shrink-0` en controles solo de ícono (§14.8, DT-50).
- **Épica 11 · Iteración 05:** franja de beneficios en Patrón B sin píldoras ni tallos y Patrón C sin uso (§2.7); modal de servicio sin la píldora «Servicio» y subtítulos de `.modal-prose` en Display (§8.1, §8.2); tarjetas de Servicios en `bg-surface` con relleno reducido de 1024 a 1107 px (§11.2); fin de las excepciones de altura de los botones (§11.3); la Galería conserva sus sobretítulos (§11.5); planes de Suscripción sin sobretítulos y hero con botón de pausa de 56 px y variantes móviles bajo 768 px en vertical (§11.6, DT-27, DT-49).
- **Épica 11 · Iteración 05b:** filas de marca y neutrales según su uso real (§2.4, §2.5); campos de Contacto en `rounded-xl` (§4.3) con anillo `ring-primary` AA y botón de envío con tokens del proyecto (§11.4); ranura `antetitulo` de `EncabezadoSeccion`, solo en la Galería, y `Ramita` en Contacto y la 404, sin `✦` en el sitio (§11.1); capítulos de la Galería con su marcado y números «02» / «04» AA en oscuro (§11.5).
- **Épica 11 · Iteración 06:** barra inferior del footer en rejilla con el sello de origen (§10), componente `SelloOrigen` (§11.8), SVG de marca en línea desde `src/assets/marca/` con pétalos de color fijo (§13) y reglas de textos alternativos (§14.9).
- **Épica 11 · Iteración 08 (excepcional):** fotos 2 a 4 del Hero del Inicio reemplazadas (escritorio 2752×1536 y verticales de
  1080×1920 y 540 px, §13), contraste del Hero remedido con `/60` y excepción D-09-I08 del enlace activo del header (§2.10, §11.7) y 2 `alt` con Valdivia (§14.9).
- **Épica 11 · Iteración 07 (cierre):** foco al cruzar a escritorio (DT-32, §9.2), enlace del logotipo con `min-h-11` y botón de la 404 con `dark:text-on-primary` (AA en oscuro); excepción D-A del banner y la franja en oscuro (§2.7); DT-49 de Suscripción con Tab real, 3,57 / 4,11:1 (§2.10, §11.6); `primary-fixed` según su uso real (§2.4); nota del `✦` resuelta (§5); WebP del logotipo completo retirados (§13). Producción: móvil 97 a 100 y escritorio 100, CLS 0.