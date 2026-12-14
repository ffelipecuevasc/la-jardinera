# Propuestas -/+ de la Iteración 01 (Épica 12): archivos protegidos

Generado al cerrar la **Fase A**, actualizado en la **Fase A.2** y vuelto a verificar al cerrar la **Fase B** (14-12-2026). **Estado tras la Fase B: la sección A ya fue aplicada por el desarrollador (commit `903581e`) y las secciones B, C, D y E son aplicables ahora** (la pasada de clases de la Fase B ya está hecha en el código). Decisiones del desarrollador: los 27 tokens sin uso se quedan como variables (deuda DT-63, sección E), `white` y `black` de Tailwind sobre fotos quedan fijos (grupo c) y el grupo (d) se divide con la opción A (`hero-accent`, `surface-dark`, `on-surface-dark`, `outline-dark`). Cada línea `-` es la línea completa del archivo precedida de `- ` (guion y un espacio), y cada línea `+` la propuesta precedida de `+ `; se verificó por programa que cada `-` de las secciones B a E (34 líneas: 30 de `DESIGN.md`, 1 de `README.md`, 1 de `AGENTS.md` y 2 de `_planificacion/README.md`) existe tal cual y con una única coincidencia en su archivo actual; las 57 de la sección A ya no están en `tailwind.config.js` porque se aplicaron. **Las secciones B a E no se aplicaron: las aplica el desarrollador.** Las secciones A y B son las que pide la iteración; lo marcado **adicional** es consecuencia directa de ellas.

> **Orden (cumplido hasta la Fase B):** 1) sección A (`tailwind.config.js`), aplicada por el desarrollador en `903581e`; 2) Fase B, ejecutada por el agente: `bg-primary-brand-block` en el banner y en `FranjaBeneficios` y la pasada de 39 clases del grupo (d) (`dark:…-dark-background` → `dark:…-surface-dark`, etc.); 3) **ahora, en este orden: B (`DESIGN.md`), C (`README.md`), D (`AGENTS.md`, opcional) y E (`_planificacion/README.md`)**. Las de `DESIGN.md` que describen los 4 tokens nuevos (§2.4, §3 y §7.2) ya son correctas porque la pasada de clases está hecha. La sección A se conserva solo como registro de lo aplicado: su contenido coincide con el `tailwind.config.js` actual salvo un salto de línea al final [medido].

---

## A. `tailwind.config.js` (YA APLICADA en `903581e`; solo registro)

Los grupos (a), (b) y (d) pasan de hexadecimal a `withOpacity('--color-…')` **con el mismo nombre de clase**; los tokens nuevos son 5, todos del grupo (d) y con el mismo valor actual: `primary-brand-block`, `hero-accent`, `surface-dark`, `on-surface-dark` y `outline-dark`; los 7 estados (grupo c) no cambian; `darkMode` no cambia (es de la It. 02). Resultado: `tailwind.config.js` queda con 64 colores leídos de variables (10 reactivos + 49 existentes + 5 nuevos), igual que las 64 variables de `:root` en `tokens.css`, y 7 estados en hexadecimal.

### Propuesta de edición — `tailwind.config.js`
**Sección:** Comentario «1. SUPERFICIES — REACTIVAS»
**Motivo:** La fuente de las variables pasa a `tokens.css`.
```diff
-                    Fuente de verdad: src/css/input.css (:root / .dark)
+                    Fuente de verdad: src/css/tokens.css (:root / .dark)
```

### Propuesta de edición — `tailwind.config.js`
**Sección:** Comentario «6. MARCA — PRIMARY (ESTÁTICOS)»
**Motivo:** Documenta la división de `primary-brand` en dos roles (D-14).
```diff
-                    "primary-brand" (NUEVO) congela el verde original (#316944)
-                    para elementos de marca que deben verse IGUAL en ambos temas:
-                    botón CTA del Hero y degradado del banner de newsletter, ambos
-                    combinados con texto blanco fijo (text-neutral-50). Si esos
-                    usos apuntaran al "primary" reactivo, el texto quedaría
-                    ilegible en dark mode. Ver DESIGN.md §2.4.
+                    "primary-brand" congela el verde de marca (#316944) para los elementos
+                    que deben verse IGUAL en ambos temas: el botón "Explorar Servicios" del Hero
+                    y la insignia "Más popular". "primary-brand-block" (D-14, Épica 12) es el mismo
+                    verde en su otro rol: fondo del banner del Inicio y de FranjaBeneficios y
+                    ring-offset de los botones del banner. Ambos van con texto fijo (text-neutral-50):
+                    si apuntaran al "primary" reactivo, el texto quedaría ilegible en dark mode. Ver DESIGN.md §2.4.
```

### Propuesta de edición — `tailwind.config.js`
**Sección:** `theme.extend.colors` (49 tokens existentes pasan a variable y se agregan 5 nuevos; los 10 reactivos ya leen su variable y no cambian)
**Motivo:** que `tokens.css` sea la única fuente de colores. Mismos nombres de clase, mismos valores (verificados contra `tokens.css`). Se agrega `primary-brand-block` justo después de `primary-brand`, `hero-accent` después de la familia `secondary` y los 3 tokens de superficie del modo oscuro (`surface-dark`, `on-surface-dark`, `outline-dark`) en un grupo nuevo, el 12, al final de `colors`. Cada token nuevo lleva un comentario con su rol.
```diff
-                 "surface-container-highest": "#e1e3de",
+                 "surface-container-highest": withOpacity('--color-surface-container-highest'),
-                 "surface-container-lowest": "#ffffff",
+                 "surface-container-lowest": withOpacity('--color-surface-container-lowest'),
-                 "surface-dim": "#d8dbd5",
+                 "surface-dim": withOpacity('--color-surface-dim'),
-                 "surface-variant": "#e1e3de",
+                 "surface-variant": withOpacity('--color-surface-variant'),
-                 "surface-bright": "#f8faf4",
+                 "surface-bright": withOpacity('--color-surface-bright'),
-                 "surface-tint": "#316944",
+                 "surface-tint": withOpacity('--color-surface-tint'),
-                 "inverse-surface": "#2e312e",
+                 "inverse-surface": withOpacity('--color-inverse-surface'),
-                 "inverse-on-surface": "#eff1ec",
+                 "inverse-on-surface": withOpacity('--color-inverse-on-surface'),
-                 "outline": "#717971",
+                 "outline": withOpacity('--color-outline'),
-                 "outline-variant": "#c0c9bf",
+                 "outline-variant": withOpacity('--color-outline-variant'),
-                 "primary-brand": "#316944",
+                 "primary-brand": withOpacity('--color-primary-brand'),
+                 "primary-brand-block": withOpacity('--color-primary-brand-block'),
-                 "on-primary": "#1F2421",
+                 "on-primary": withOpacity('--color-on-primary'),
-                 "primary-container": "#8cc79a",
+                 "primary-container": withOpacity('--color-primary-container'),
-                 "primary-fixed": "#b4f1c1",
+                 "primary-fixed": withOpacity('--color-primary-fixed'),
-                 "primary-fixed-dim": "#99d4a6",
+                 "primary-fixed-dim": withOpacity('--color-primary-fixed-dim'),
-                 "on-primary-fixed-variant": "#17512e",
+                 "on-primary-fixed-variant": withOpacity('--color-on-primary-fixed-variant'),
-                 "on-primary-fixed": "#00210d",
+                 "on-primary-fixed": withOpacity('--color-on-primary-fixed'),
-                 "inverse-primary": "#99d4a6",
+                 "inverse-primary": withOpacity('--color-inverse-primary'),
-                 "secondary": "#805256",
+                 "secondary": withOpacity('--color-secondary'),
-                 "on-secondary": "#ffffff",
+                 "on-secondary": withOpacity('--color-on-secondary'),
-                 "secondary-container": "#ffc2c6",
+                 "secondary-container": withOpacity('--color-secondary-container'),
-                 "on-secondary-container": "#7b4d51",
+                 "on-secondary-container": withOpacity('--color-on-secondary-container'),
-                 "secondary-light": "#F8D4D8",
+                 "secondary-light": withOpacity('--color-secondary-light'),
-                 "secondary-hover": "#E89DA5",
+                 "secondary-hover": withOpacity('--color-secondary-hover'),
-                 "secondary-fixed": "#ffdadb",
+                 "secondary-fixed": withOpacity('--color-secondary-fixed'),
-                 "secondary-fixed-dim": "#f3b7bb",
+                 "secondary-fixed-dim": withOpacity('--color-secondary-fixed-dim'),
-                 "on-secondary-fixed": "#321115",
+                 "on-secondary-fixed": withOpacity('--color-on-secondary-fixed'),
-                 "on-secondary-fixed-variant": "#653b3f",
+                 "on-secondary-fixed-variant": withOpacity('--color-on-secondary-fixed-variant'),
+                 /* "hero-accent" (D-14, Épica 12): acento del titular del Hero (.fx-starlight y su variante --accent). Mismo rosa que secondary-container, que conserva el resto de los usos; la temporada los pinta distinto. */
+                 "hero-accent": withOpacity('--color-hero-accent'),
-                 "tertiary": "#8d4a57",
+                 "tertiary": withOpacity('--color-tertiary'),
-                 "tertiary-container": "#f6a3b1",
+                 "tertiary-container": withOpacity('--color-tertiary-container'),
-                 "tertiary-fixed": "#ffd9de",
+                 "tertiary-fixed": withOpacity('--color-tertiary-fixed'),
-                 "tertiary-fixed-dim": "#ffb2be",
+                 "tertiary-fixed-dim": withOpacity('--color-tertiary-fixed-dim'),
-                 "on-tertiary": "#ffffff",
+                 "on-tertiary": withOpacity('--color-on-tertiary'),
-                 "on-tertiary-container": "#743643",
+                 "on-tertiary-container": withOpacity('--color-on-tertiary-container'),
-                 "on-tertiary-fixed": "#3a0816",
+                 "on-tertiary-fixed": withOpacity('--color-on-tertiary-fixed'),
-                 "on-tertiary-fixed-variant": "#703340",
+                 "on-tertiary-fixed-variant": withOpacity('--color-on-tertiary-fixed-variant'),
-                 "neutral-50": "#F8F7F3",
+                 "neutral-50": withOpacity('--color-neutral-50'),
-                 "neutral-100": "#F1EEE8",
+                 "neutral-100": withOpacity('--color-neutral-100'),
-                 "neutral-300": "#D9DDD8",
+                 "neutral-300": withOpacity('--color-neutral-300'),
-                 "neutral-500": "#676A70",
+                 "neutral-500": withOpacity('--color-neutral-500'),
-                 "neutral-900": "#35363A",
+                 "neutral-900": withOpacity('--color-neutral-900'),
-                 "dark-background": "#1F2421",
+                 "dark-background": withOpacity('--color-dark-background'),
-                 "dark-on-background": "#F3F3F0",
+                 "dark-on-background": withOpacity('--color-dark-on-background'),
-                 "dark-surface-container-low": "#2B302D",
+                 "dark-surface-container-low": withOpacity('--color-dark-surface-container-low'),
-                 "dark-surface-variant": "#5A615D",
+                 "dark-surface-variant": withOpacity('--color-dark-surface-variant'),
-                 "dark-neutral-50": "#BFC5BE",
+                 "dark-neutral-50": withOpacity('--color-dark-neutral-50'),
-                 "dark-neutral-100": "#8A918B",
+                 "dark-neutral-100": withOpacity('--color-dark-neutral-100'),
-                 "dark-neutral-300": "#5A615D",
+                 "dark-neutral-300": withOpacity('--color-dark-neutral-300'),
-                 "dark-on-surface-variant": "#BFC5BE",
+                 "dark-on-surface-variant": withOpacity('--color-dark-on-surface-variant'),
+ 
+                 /* ============================================================
+                    12. SUPERFICIE DEL MODO OSCURO (ESTÁTICOS, D-14 · Épica 12)
+                    Se usan solo con la variante dark: sobre superficies del sitio.
+                    Los bloques fotográficos conservan dark-background,
+                    dark-on-background y dark-neutral-100 (grupo 11). Hoy valen lo
+                    mismo que ellos; la temporada los pinta distinto. Ver DESIGN.md §3.
+                    ============================================================ */
+                 /* "surface-dark": fondo de los campos del formulario de Contacto y velo de un panel de Suscripción Floral, en modo oscuro. */
+                 "surface-dark": withOpacity('--color-surface-dark'),
+                 /* "on-surface-dark": texto de tarjetas y campos sobre superficies del modo oscuro (Contacto, Suscripción Floral y 404). */
+                 "on-surface-dark": withOpacity('--color-on-surface-dark'),
+                 /* "outline-dark": borde de los campos del formulario de Contacto en modo oscuro. */
+                 "outline-dark": withOpacity('--color-outline-dark'),
```

_Líneas `-` de este bloque: 49 (una por cada token existente que pasa a variable). Tokens nuevos: 5 (`primary-brand-block`, `hero-accent`, `surface-dark`, `on-surface-dark`, `outline-dark`)._

### Propuesta de edición — `tailwind.config.js`
**Sección:** `theme.extend.boxShadow.glass`
**Motivo:** El color de la sombra sale de una variable (`neutral-900`, `53 54 58`). Mismo valor resultante.
```diff
-                 "glass": "inset 0 1px 0 rgb(255 255 255 / 0.12), 0 30px 70px -30px rgb(53 54 58 / 0.6)"
+                 "glass": "inset 0 1px 0 rgb(255 255 255 / 0.12), 0 30px 70px -30px rgb(var(--color-neutral-900) / 0.6)"
```

---

## B. `DESIGN.md`

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.1 Arquitectura: tokens reactivos y estáticos
**Motivo:** Describe `tokens.css`, sus 4 bloques, la regla «un componente nunca declara un color» y «un token, un rol».
```diff
- - **Reactivo:** variable CSS `--color-*` en `src/css/input.css` con un valor en `:root` (claro) y otro en `.dark`
-   (oscuro), conectada en `tailwind.config.js` con `withOpacity()`. Formato obligatorio: tres componentes RGB separados
-   por espacios (`--color-primary: 49 105 68;`) para permitir opacidad (`bg-primary/40`).
- - **Estático:** hexadecimal fijo. Solo es válido cuando el color (a) va con su propio `on-*` sobre un relleno propio,
-   (b) vive en un bloque de contraste fijo sobre fotografía (§3) o (c) se usa siempre con opacidad reducida.
+ - **Reactivo:** variable CSS `--color-*` declarada en `src/css/tokens.css` con un valor en `:root` (claro) y otro en
+   `.dark` (oscuro), conectada en `tailwind.config.js` con `withOpacity()`. Formato obligatorio: tres componentes RGB
+   separados por espacios, con el hexadecimal en el comentario (`--color-primary: 49 105 68; /* #316944 */`), para
+   permitir opacidad (`bg-primary/40`).
+ - **Estático:** variable `--color-*` declarada solo en `:root`, igual en claro y oscuro (`.dark` no la repite). Solo es
+   válido cuando el color (a) va con su propio `on-*` sobre un relleno propio, (b) vive en un bloque de contraste fijo
+   sobre fotografía (§3) o (c) se usa siempre con opacidad reducida. Los estados (§2.6) son la única excepción: siguen
+   como hexadecimal en `tailwind.config.js`. Los colores `white` y `black` de Tailwind no son tokens (§2.6).
+ - **`src/css/tokens.css` (Épica 12 · It. 01):** única fuente de los colores del sitio, importada al inicio de
+   `input.css`. Tiene cuatro bloques: `:root` (diseño permanente, claro; 64 variables), `.dark` (diseño permanente, oscuro;
+   10 variables, solo las reactivas), `.vino-oro` y `.vino-oro.dark` (tema de temporada, vacíos hasta la It. 03). **Un
+   componente nunca declara un color: solo lee una variable**, mediante la clase de su token o `rgb(var(--color-…))`.
+ - **Un token, un rol (D-14):** si un token cumple dos funciones que la temporada pinta distinto, se divide en dos tokens
+   con el mismo valor actual. Divisiones de la Épica 12 · It. 01: `primary-brand` → `primary-brand` y `primary-brand-block`
+   (§2.4); `secondary-container` → `secondary-container` y `hero-accent` (§2.4); `dark-background`, `dark-on-background` y
+   `dark-neutral-100` → los mismos, para el bloque fotográfico, y `surface-dark`, `on-surface-dark` y `outline-dark`, para
+   la superficie del modo oscuro (§3).
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.2 Tokens reactivos
**Motivo:** Indica que estos tokens son variables de `tokens.css`.
```diff
- ### 2.2 Tokens reactivos
+ ### 2.2 Tokens reactivos
+ 
+ Variables de `tokens.css` con un valor en `:root` y otro en `.dark`; `tailwind.config.js` las lee con `withOpacity('--color-…')`.
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.3 Superficies estáticas
**Motivo:** Indica que estos tokens son variables fijas de `tokens.css`.
```diff
- ### 2.3 Superficies estáticas
+ ### 2.3 Superficies estáticas
+ 
+ Variables de `:root` en `tokens.css`, iguales en claro y oscuro. Ninguna se declara como hexadecimal en `tailwind.config.js`.
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.4 Marca
**Motivo:** Indica que estos tokens son variables fijas de `tokens.css` y anuncia la división.
```diff
- ### 2.4 Marca
+ ### 2.4 Marca
+ 
+ Variables de `:root` en `tokens.css` (todas, salvo `primary`, que es reactiva). Un token, un rol (D-14): `primary-brand` se dividió en dos.
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.4 Marca, fila `primary-brand`
**Motivo:** D-14: `primary-brand` queda para el botón y la insignia; el fondo del banner y de la franja pasa a `primary-brand-block` (mismo valor, hoy).
```diff
- | `primary-brand`            | `#316944` | Estático   | **Solo** botón "Explorar Servicios" del Hero, insignia "Más popular" sobre foto, fondo del banner del Inicio y de la franja de beneficios (§2.7) y `ring-offset` de los botones del banner. |
+ | `primary-brand`            | `#316944` | Estático   | **Solo** botón "Explorar Servicios" del Hero e insignia "Más popular" sobre foto. |
+ | `primary-brand-block`      | `#316944` | Estático   | **Solo** fondo del banner del Inicio y de la franja de beneficios (§2.7) y `ring-offset` de los botones del banner (D-14, Épica 12 · It. 01). Hoy vale lo mismo que `primary-brand`; la temporada los pinta distinto. |
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.4 Marca, fila `secondary-container` (nueva fila `hero-accent`)
**Motivo:** D-14 y decisión del 14-12-2026: el acento del titular del Hero pasa a `hero-accent`; `secondary-container` conserva el resto de los usos rosa. Mismo valor hoy. La clase `hero-accent` no existe en el marcado: el titular lo lee por `.fx-starlight` en `input.css`, que ya usa `--color-hero-accent`.
```diff
- | `secondary-container`      | `#FFC2C6` | Estático   | Acentos sobre bloques oscuros fijos (Hero, capítulo Novias MaGu), capullo de la `Ramita` y números «02» y «04» de la Galería en oscuro (8,82:1). |
+ | `secondary-container`      | `#FFC2C6` | Estático   | Acentos rosa sobre bloques oscuros fijos (capítulo Novias MaGu, segmento activo del control del Hero, «especial» del banner), comillas de las reseñas, capullo de la `Ramita`, medallón de ícono y números «02» y «04» de la Galería en oscuro (8,82:1). El acento del titular del Hero pasó a `hero-accent`. |
+ | `hero-accent`              | `#FFC2C6` | Estático   | **Solo** el acento del titular del Hero: `--ink-3` de `.fx-starlight` y `--ink` de `.fx-starlight--accent` (§7.2). Hoy vale lo mismo que `secondary-container`; la temporada los pinta distinto (D-14, Épica 12 · It. 01). |
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.5 Texto, contornos y neutrales
**Motivo:** Indica que estos tokens son variables fijas de `tokens.css`.
```diff
- ### 2.5 Texto, contornos y neutrales
+ ### 2.5 Texto, contornos y neutrales
+ 
+ Variables de `:root` en `tokens.css`, iguales en claro y oscuro.
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.6 Estados
**Motivo:** Deja explícito que los estados son la excepción: siguen como hexadecimal en `tailwind.config.js` (grupo c), y que `white` y `black` de Tailwind sobre fotografías quedan fijos (decisión del desarrollador, 14-12-2026).
```diff
- `error #D96A6A` · `success #6FBF73` · `warning #E7B857` (estrellas de reseñas) · `info #73A8D8`. Iguales en ambos temas.
+ `error #D96A6A` · `success #6FBF73` · `warning #E7B857` (estrellas de reseñas) · `info #73A8D8`. Iguales en ambos temas. Son la única excepción a las variables de `tokens.css`: quedan como hexadecimal en `tailwind.config.js` (`error`, `on-error`, `error-container`, `on-error-container`, `warning`, `success`, `info`).
+ 
+ Los colores `white` y `black` de Tailwind sobre fotografías (`text-white`, `bg-black/40`, `border-white/10`, `ring-white` y variantes con opacidad) **no son tokens del proyecto y quedan fijos**: no cambian con la temporada. Forman parte del grupo (c), igual que la textura `.bg-noise`, los trazos de máscara `#000` y el rosa fijo de los sellos de origen. Un uso nuevo sobre fotografía se agrega solo con esos colores, no con un token.
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.7 Patrón B, banner del Inicio
**Motivo:** El fondo del banner usa `primary-brand-block` (D-14).
```diff
-   **Banner del Inicio (Épica 11 · It. 04):** `bg-primary-brand text-neutral-50` con el brillo `.bg-brillo` (degradado radial de
+   **Banner del Inicio (Épica 11 · It. 04):** `bg-primary-brand-block text-neutral-50` con el brillo `.bg-brillo` (degradado radial de
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.7 Patrón B, franja de beneficios
**Motivo:** El fondo de la franja usa `primary-brand-block` (D-14).
```diff
-   `bg-primary-brand text-neutral-50` + `.bg-brillo` + `.bg-noise`, sin variantes `dark:`; títulos y párrafos `text-neutral-50`, íconos
+   `bg-primary-brand-block text-neutral-50` + `.bg-brillo` + `.bg-noise`, sin variantes `dark:`; títulos y párrafos `text-neutral-50`, íconos
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.7 Excepción D-A
**Motivo:** La excepción D-A se refiere al fondo del banner y la franja: `primary-brand-block`.
```diff
-   **Excepción D-A (Épica 11 · It. 07):** en tema oscuro, el banner y la franja (`primary-brand` sólido) quedan ≈ 1,52× más claros que
+   **Excepción D-A (Épica 11 · It. 07):** en tema oscuro, el banner y la franja (`primary-brand-block` sólido) quedan ≈ 1,52× más claros que
```

### Propuesta de edición — `DESIGN.md`
**Sección:** Nueva §2.11, al final de §2.10
**Motivo:** Documenta los marcadores sin estilo `patron-seccion` y `patron-pie` (D-17, D-19). No renumera ninguna sección.
```diff
- (360×740, 768×1024 y 1280×800 × 4 fotos × 2 temas): mínimos **3,57:1 contra la corona** y **4,11:1 contra el botón**; 0 escenas bajo 3:1.
+ (360×740, 768×1024 y 1280×800 × 4 fotos × 2 temas): mínimos **3,57:1 contra la corona** y **4,11:1 contra el botón**; 0 escenas bajo 3:1.
+ 
+ ### 2.11 Marcadores de patrón (`patron-seccion` y `patron-pie`)
+ 
+ Clases **sin estilo**: Tailwind no genera CSS para ellas (Épica 12 · It. 01, D-17). Marcan dónde pondrá un patrón de fondo el
+ tema de temporada; con el diseño permanente no producen ningún efecto.
+ 
+ - `patron-seccion`: cada `<section>` de contenido cuyo fondo visible es `background` o `surface-container-low`. Quedan fuera
+   los heros (Inicio y Suscripción Floral), los bloques con fotografía de fondo (capítulo «Novias MaGu» de la Galería), las
+   tarjetas y los modales. La sección que contiene el banner del Inicio o `FranjaBeneficios` **sí** la lleva (D-19): el
+   patrón va en la sección, nunca dentro del bloque de marca.
+ - `patron-pie`: elemento raíz de `SiteFooter.astro`.
+ - Una clase nueva de este tipo se agrega solo con tokens y sin estilo propio; el estilo lo da el tema, en `input.css`.
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §3 Tokens de contraste fijo
**Motivo:** Aclara que son variables de `tokens.css` que valen igual en claro y oscuro, pero que un tema de temporada puede redefinir.
```diff
- Estos tokens **no** pertenecen al sistema reactivo: estilizan bloques oscuros en ambos temas porque tienen fotografía o
- fondo fijo (Hero del Inicio, capítulo "Novias MaGu" de la Galería, visor Lightbox, rótulo del modal de servicio). El
- prefijo `dark-` es heredado; conceptualmente significa "contraste fijo", no "modo oscuro".
+ Estos tokens **no** pertenecen al sistema reactivo: estilizan bloques oscuros en ambos temas porque tienen fotografía o
+ fondo fijo (Hero del Inicio, capítulo "Novias MaGu" de la Galería, visor Lightbox, rótulo del modal de servicio). El
+ prefijo `dark-` es heredado; conceptualmente significa "contraste fijo", no "modo oscuro".
+ Son variables fijas de `tokens.css` (`:root`): valen lo mismo en claro y en oscuro y no cambian con el modo, pero un tema de
+ temporada puede redefinirlas en `.vino-oro` / `.vino-oro.dark`.
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §3 Tokens de contraste fijo, después de la «Restricción de uso» (nueva regla de nombres y tabla de superficie del modo oscuro)
**Motivo:** D-14 y decisión del 14-12-2026 (opción A): el bloque fotográfico conserva `dark-*`; la superficie del modo oscuro pasa a `*-dark`. Los 3 tokens valen hoy lo mismo que su `dark-*`. La pasada de clases de la Fase B ya está hecha en el código: aplicable ahora.
```diff
- (≈ 1,5–2,3:1 a 11 px). No usarlo para texto sobre fotografía; usar `neutral-50` (§11.7).
+ (≈ 1,5–2,3:1 a 11 px). No usarlo para texto sobre fotografía; usar `neutral-50` (§11.7).
+ 
+ **Regla de nombres (D-14, Épica 12):** el bloque fotográfico conserva `dark-*`; la superficie del modo oscuro usa `*-dark`. El
+ prefijo `dark-` significa «contraste fijo»; el sufijo `-dark` significa «valor de la variante `dark:` sobre una superficie del sitio».
+ Un componente de superficie nunca usa `dark-background`, `dark-on-background` ni `dark-neutral-100`: usa su par `-dark`.
+ 
+ | Token             | Valor     | Uso                                                                                          |
+ |:------------------|:----------|:---------------------------------------------------------------------------------------------|
+ | `surface-dark`    | `#1F2421` | `dark:bg-surface-dark`: campos del formulario de Contacto y velo de un panel de Suscripción Floral. |
+ | `on-surface-dark` | `#F3F3F0` | `dark:text-on-surface-dark`: texto de tarjetas y campos en modo oscuro (Contacto, Suscripción Floral y 404). |
+ | `outline-dark`    | `#8A918B` | `dark:border-outline-dark`: borde de los campos del formulario de Contacto.                  |
+ 
+ Son variables de `:root` en `tokens.css`; `.dark` no las repite porque solo se leen con `dark:`. Hoy valen lo mismo que
+ `dark-background`, `dark-on-background` y `dark-neutral-100`; la temporada puede pintarlos distinto.
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §7.2 Tokens del efecto (tabla) y §7.3 Jerarquía tipográfica
**Motivo:** El acento del titular del Hero lee `hero-accent` (D-14); el efecto ya usa `--color-hero-accent` en `input.css`.
```diff
- | `--ink`   | `neutral-50`           | `secondary-container`   |
- | `--ink-3` | `secondary-container`  | `neutral-50`            |
+ | `--ink`   | `neutral-50`           | `hero-accent`           |
+ | `--ink-3` | `hero-accent`          | `neutral-50`            |
- | "La Jardinera"    | 400  | Cursiva | `secondary-container` |
+ | "La Jardinera"    | 400  | Cursiva | `hero-accent`         |
```

### Adicional (consecuencias de la sección A)

### Propuesta de edición — `DESIGN.md`
**Sección:** §4.4 Sombras (filas Header y Panel móvil)
**Motivo:** Las sombras del header leen la variable de `neutral-900` en lugar de `rgba(53,54,58,…)`. Mismo valor resultante.
```diff
- | Header                      | `shadow-[0_1px_8px_rgba(53,54,58,0.06)]`        |
- | Panel móvil                 | `shadow-[0_8px_24px_rgba(53,54,58,0.12)]`       |
+ | Header                      | `shadow-[0_1px_8px_rgb(var(--color-neutral-900)/0.06)]` |
+ | Panel móvil                 | `shadow-[0_8px_24px_rgb(var(--color-neutral-900)/0.12)]` |
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §4.4 Sombras (nota de color)
**Motivo:** Precisa que el color se lee de la variable.
```diff
- El color de las sombras personalizadas deriva de `neutral-900` (`#35363A`).
+ El color de las sombras personalizadas deriva de `neutral-900` (`#35363A`) y se lee de la variable `--color-neutral-900` (`tokens.css`).
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §4.4 `shadow-glass`
**Motivo:** El valor de `shadow-glass` usa la variable (se aplica junto con la sección A.4).
```diff
- -30px rgb(53 54 58 / 0.6)`, es decir, un brillo interior de 1 px en el borde superior y una sombra con desplazamiento real.
+ -30px rgb(var(--color-neutral-900) / 0.6)`, es decir, un brillo interior de 1 px en el borde superior y una sombra con desplazamiento real.
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §7.2 Tokens del efecto
**Motivo:** Las variables del efecto ya no usan `theme()`: leen `rgb(var(--color-…))`.
```diff
- Definidos dentro de la clase (no en `:root`) mediante `theme()` para quedar atados a `tailwind.config.js`:
+ Definidos dentro de la clase (no en `:root`) con `rgb(var(--color-…))`, para leer las variables de `tokens.css`:
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §9.1 Barra
**Motivo:** Clase de sombra del header con la variable.
```diff
- `<header class="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(53,54,58,0.06)]">`
+ `<header class="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgb(var(--color-neutral-900)/0.06)]">`
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §9.2 Panel móvil anclado
**Motivo:** Clase de sombra del panel con la variable.
```diff
- shadow-[0_8px_24px_rgba(53,54,58,0.12)]`. Fondo sólido, sin desenfoque ni transparencia, sin animación de entrada.
+ shadow-[0_8px_24px_rgb(var(--color-neutral-900)/0.12)]`. Fondo sólido, sin desenfoque ni transparencia, sin animación de entrada.
```

---

## C. `README.md`

### Propuesta de edición — `README.md`
**Sección:** §5 Estructura del repositorio
**Motivo:** Registra `src/css/tokens.css`.
```diff
- │   ├── css/input.css          # Capa base, variables de tema y componentes CSS
+ │   ├── css/tokens.css         # Variables de color: única fuente (claro, oscuro y tema de temporada)
+ │   ├── css/input.css          # Capa base, componentes CSS y efectos (importa tokens.css)
```

---

## D. `AGENTS.md` (opcional)

### Propuesta de edición — `AGENTS.md`
**Sección:** §5 Reglas de arquitectura, punto 4
**Motivo:** Los colores ahora viven en `src/css/tokens.css`; sin esto el punto 4 queda incompleto.
```diff
- 4. **Solo tokens de `DESIGN.md` y `tailwind.config.js`.** Prohibido inventar colores, tamaños o clases. Los tonos
+ 4. **Solo tokens de `DESIGN.md`, `tailwind.config.js` y `src/css/tokens.css`.** Prohibido inventar colores, tamaños o clases. Los tonos
```

---

## E. `_planificacion/README.md`

Deuda nueva con el siguiente número libre tras DT-62. El texto de las filas `-` (DT-62 y la última del historial) se tomó de las líneas 283 y 305 del archivo, que se verificaron por programa. Mismo formato de tabla que las filas vecinas.

### Propuesta de edición — `_planificacion/README.md`
**Sección:** §12 Registro de deuda técnica abierta, después de DT-62
**Motivo:** Registrar la decisión del desarrollador: los 27 tokens sin uso se quedan como variables y se revisa después cuáles se eliminan.
```diff
- | DT-62 | Enlace activo del header bajo el mínimo AA sobre la foto 4 del Hero, en tema claro, de 1024 a 1280 px (transitorio: solo mientras se muestra esa foto). Medido en la Épica 11 · It. 08 (10-12-2026, `scripts/medir-contraste-it04.mjs`): 4,17:1 a 1024×768 y 4,39:1 a 1280×800 (`text-primary` sobre `bg-surface/80` con desenfoque y follaje oscuro detrás); en tema oscuro pasa (mínimo 4,54:1) y con las fotos 1 a 3 pasa en ambos temas. Excepción D-09-I08 aceptada por el desarrollador; sin cambios en `SiteHeader.astro`. | Baja | Épica 12 (tema vino-oro, redefine la paleta del header) |
+ | DT-62 | Enlace activo del header bajo el mínimo AA sobre la foto 4 del Hero, en tema claro, de 1024 a 1280 px (transitorio: solo mientras se muestra esa foto). Medido en la Épica 11 · It. 08 (10-12-2026, `scripts/medir-contraste-it04.mjs`): 4,17:1 a 1024×768 y 4,39:1 a 1280×800 (`text-primary` sobre `bg-surface/80` con desenfoque y follaje oscuro detrás); en tema oscuro pasa (mínimo 4,54:1) y con las fotos 1 a 3 pasa en ambos temas. Excepción D-09-I08 aceptada por el desarrollador; sin cambios en `SiteHeader.astro`. | Baja | Épica 12 (tema vino-oro, redefine la paleta del header) |
+ | DT-63 | 27 tokens de color sin uso en el DOM se conservan como variables en `src/css/tokens.css` y como clases en `tailwind.config.js` (decisión del desarrollador, 10 a 14-12-2026, Épica 12 · It. 01): `surface-container-highest`, `surface-dim`, `surface-variant`, `surface-bright`, `surface-tint`, `inverse-surface`, `inverse-on-surface`, `primary-fixed-dim`, `on-primary-fixed-variant`, `inverse-primary`, `secondary-light`, `secondary-hover`, `secondary-fixed`, `secondary-fixed-dim`, `on-secondary-fixed`, `on-secondary-fixed-variant`, los 8 de la familia `tertiary` (`tertiary`, `tertiary-container`, `tertiary-fixed`, `tertiary-fixed-dim`, `on-tertiary`, `on-tertiary-container`, `on-tertiary-fixed`, `on-tertiary-fixed-variant`), `neutral-300`, `neutral-500` y `dark-neutral-300`. Revisar cuáles se eliminan de `tokens.css`, `tailwind.config.js` y `DESIGN.md` y cuáles se dejan reservados. Sin efecto visual [medido: 0 usos como clase en `src/` y 1 declaración cada uno, en `tokens.css`]. | Baja | Por decidir (revisión al cerrar la Épica 12) |
```

### Propuesta de edición — `_planificacion/README.md`
**Sección:** §13 Historial de esta carpeta, al final de la tabla
**Motivo:** Registrar el cambio.
```diff
- | 10-12-2026  | Épica 11 · It. 07 (cierre): DT-27, DT-32, DT-35, DT-49 y DT-50 resueltas y DT-43 certificada en producción; DT-52 pasa a «Por decidir»; se registran DT-57 a DT-61. |
+ | 10-12-2026  | Épica 11 · It. 07 (cierre): DT-27, DT-32, DT-35, DT-49 y DT-50 resueltas y DT-43 certificada en producción; DT-52 pasa a «Por decidir»; se registran DT-57 a DT-61. |
+ | 14-12-2026  | Épica 12 · It. 01 (Fase A.2): se registra DT-63 (27 tokens de color sin uso, conservados como variables). |
```
