# Propuestas -/+ de la Iteración 03 (Épica 12), Fase A: archivos protegidos

Generado al cerrar la **Fase A** (14-12-2026), la fase preparatoria sin cambio visual. Cada línea `-` es la línea completa del archivo precedida de `- ` (guion y un espacio) y cada línea `+` la propuesta precedida de `+ `. Se verificó por programa que cada línea `-` existe tal cual y con una única coincidencia en su archivo actual (§ «Verificación» al final). **Ninguna propuesta se aplicó: las aplica el desarrollador.**

> **Actualización de la Fase B (14-12-2026):** las secciones A y B de la Fase A **ya están aplicadas** por el desarrollador (`tailwind.config.js` tiene la clave `"on-primary-brand"` y `DESIGN.md` §2.1 dice 70 y 13 variables) [medido]; se conservan abajo como registro y ya no pasan la verificación de líneas `-` porque sus líneas actuales son las `+`. **Lo pendiente es la sección C** (Fase B), cuyas líneas `-` se verificaron contra los archivos actuales.

> **Orden:** 1) la sección A (`tailwind.config.js`) es **requisito de la Fase B**: sin ella la clase `text-on-primary-brand` no existe. Con la variable ya declarada en `tokens.css`, aplicarla antes no cambia ningún píxel (nadie usa la clase todavía). 2) La sección B (`DESIGN.md`) es consistente desde ahora: describe lo que la Fase A ya dejó en `tokens.css` e `input.css`. El resto de la documentación de `DESIGN.md` (token nuevo en §2.4, marco del banner en §2.7, sección «Temas de temporada») se propone al cerrar la iteración, junto con la paleta, porque depende del cambio de clases de la Fase B.

---

## A. `tailwind.config.js`

### Propuesta de edición — `tailwind.config.js`
**Sección:** `theme.extend.colors`, grupo «6. MARCA — PRIMARY (ESTÁTICOS)», justo después de `primary-brand-block`
**Motivo:** D-14 (Épica 12 · It. 03): el botón dorado `primary-brand` de la temporada necesita su propio color de texto; hoy `index.astro:82` y `suscripcion-floral.astro:274` usan `text-neutral-50`, el mismo crema de 36 elementos de bloques oscuros. El token vale lo mismo que `neutral-50` (`248 247 243`). La clase no se usa en el marcado hasta la Fase B.
```diff
-                 "primary-brand-block": withOpacity('--color-primary-brand-block'),
+                 "primary-brand-block": withOpacity('--color-primary-brand-block'),
+                 /* "on-primary-brand" (D-14, Épica 12 · It. 03): texto sobre primary-brand (botón "Explorar Servicios" del Hero e insignia "Más popular"). Hoy vale lo mismo que neutral-50; la temporada lo pinta distinto. */
+                 "on-primary-brand": withOpacity('--color-on-primary-brand'),
```


---

## B. `DESIGN.md`

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.1 Arquitectura: tokens reactivos y estáticos, viñeta de `src/css/tokens.css`
**Motivo:** La Fase A de la It. 03 agrega 6 variables a `:root` (`--color-on-primary-brand`, `--color-banner-line`, `--banner-line-alpha`, `--color-selection-bg`, `--selection-bg-pct` y `--color-selection-text`) y 3 a `.dark` (las 3 de la selección de texto): `:root` pasa de 64 a 70 variables y `.dark` de 10 a 13 [medido en el CSS compilado].
```diff
-   `input.css`. Tiene cuatro bloques: `:root` (diseño permanente, claro; 64 variables), `.dark` (diseño permanente, oscuro;
-   10 variables, solo las reactivas), `.vino-oro` y `.vino-oro.dark` (tema de temporada, vacíos hasta la It. 03). **Un
+   `input.css`. Tiene cuatro bloques: `:root` (diseño permanente, claro; 70 variables), `.dark` (diseño permanente, oscuro;
+   13 variables, solo las reactivas), `.vino-oro` y `.vino-oro.dark` (tema de temporada, vacíos hasta la It. 03). **Un
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.1, viñeta «Variante `dark:` y temporada»
**Motivo:** La regla `.dark ::selection` ya no existe (la It. 03, Fase A, la reemplazó por una sola regla `::selection` que lee variables); el ejemplo del texto deja de ser cierto.
```diff
-   `[.dark_&]:inline` (`SiteHeader.astro`). Una regla escrita a mano con `.dark` (por ejemplo `.dark ::selection`) no sigue la
-   variante ampliada: debe recibir su valor de temporada por variable.
+   `[.dark_&]:inline` (`SiteHeader.astro`). Una regla escrita a mano con `.dark` no sigue la
+   variante ampliada: debe leer sus colores de variables de `tokens.css` (la selección de texto ya lo hace, §12.5).
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §12.5 Superficies del navegador
**Motivo:** La selección de texto pasó de dos reglas (`::selection` y `.dark ::selection`) a una regla que lee variables declaradas en `:root` y `.dark`, con el mismo resultado calculado [medido con `getComputedStyle(el, '::selection')`].
```diff
- En `@layer base` de `input.css`, con tokens: `::selection` con `secondary-container` al 70 % y texto `on-surface` (en
- `.dark`, `secondary` al 85 % con texto `neutral-50`); `caret-color` y `accent-color` en `primary`; `scrollbar-color` del
- documento con `primary` al 35 %. Son colores estáticos del navegador: no animan.
+ En `@layer base` de `input.css`, con tokens: una sola regla `::selection` que lee las variables `--color-selection-bg`,
+ `--selection-bg-pct` y `--color-selection-text` de `tokens.css` (claro: `secondary-container` al 70 % y texto `on-surface`; en
+ `.dark`, `secondary` al 85 % y `neutral-50`; la temporada las redefine); `caret-color` y `accent-color` en `primary`;
+ `scrollbar-color` del documento con `primary` al 35 %. Son colores estáticos del navegador: no animan.
```


---

## Verificación [medido, por programa]

Las 8 líneas `-` (1 de `tailwind.config.js`, 7 de `DESIGN.md`) se compararon con la línea completa de su archivo actual (sin el prefijo `- `, sin el fin de línea): las 8 existen **idénticas y con una única coincidencia**. Líneas `+`: 11. Las líneas `+` de la sección A no cambian el comportamiento hasta que la Fase B use la clase.

---

## C. `DESIGN.md` (Fase B: paleta de temporada, logotipo y token de texto del botón)

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.1 Arquitectura, viñeta de `src/css/tokens.css`
**Motivo:** La Fase B de la It. 03 llena los bloques `.vino-oro` (41 variables) y `.vino-oro.dark` (25) [medido en el CSS compilado]; ya no están vacíos.
```diff
-   13 variables, solo las reactivas), `.vino-oro` y `.vino-oro.dark` (tema de temporada, vacíos hasta la It. 03). **Un
+   13 variables, solo las reactivas), `.vino-oro` y `.vino-oro.dark` (tema de temporada, con la paleta «Vino y Oro» desde la It. 03: 41 y 25 variables). **Un
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.4 Marca, fila nueva después de `primary-brand-block`
**Motivo:** D-14: el texto del botón dorado de la temporada necesita su propio token. Las dos clases (`index.astro:82` y `suscripcion-floral.astro:274`) ya usan `text-on-primary-brand` (Fase B).
```diff
- | `primary-brand-block`      | `#316944` | Estático   | **Solo** fondo del banner del Inicio y de la franja de beneficios (§2.7) y `ring-offset` de los botones del banner (D-14, Épica 12 · It. 01). Hoy vale lo mismo que `primary-brand`; la temporada los pinta distinto. |
+ | `primary-brand-block`      | `#316944` | Estático   | **Solo** fondo del banner del Inicio y de la franja de beneficios (§2.7) y `ring-offset` de los botones del banner (D-14, Épica 12 · It. 01). Hoy vale lo mismo que `primary-brand`; la temporada los pinta distinto. |
+ | `on-primary-brand`         | `#F8F7F3` | Estático   | **Solo** el texto del botón «Explorar Servicios» del Hero y de la insignia «Más popular», que van sobre `primary-brand` (D-14, Épica 12 · It. 03). Hoy vale lo mismo que `neutral-50`; la temporada lo pinta vino oscuro sobre el dorado. |
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.8 Activos gráficos dependientes del tema, párrafo «Con la temporada encendida»
**Motivo:** Reemplaza la nota provisoria de la It. 02 por el comportamiento real del header de temporada.
```diff
- **Con la temporada encendida (Épica 12):** los dos isotipos del header usan `dark:hidden` y `dark:block`, que siguen la variante
- ampliada (§2.1): en temporada se verían siempre en su versión oscura. Se mantienen sin cambios en la It. 02; la It. 03 los
- reemplaza por el isotipo de temporada con `SoloTemporada` y `SinTemporada`.
+ **Con la temporada encendida (Épica 12 · It. 03):** cada isotipo permanente va dentro de su propio `SinTemporada` y, con la temporada, `SoloTemporada` muestra **una sola** imagen en claro y en oscuro (los dos fondos de la temporada son oscuros): `public/logos/la-jardinera-isotipo-vino-oro.webp` (160 × 116, 12.634 B), con el mismo `alt`, `width="160" height="116"` y `h-[38px] w-auto`, sin variantes `dark:`. Se genera con `node scripts/optimizar-imagenes.mjs isotipo-vino-oro` desde `recursos/la-jardinera-vino-oro.png` con `CAJA_ISOTIPO`; no se copia el `.webp` de `recursos/`. Con la temporada apagada el HTML del header sale idéntico y el navegador no pide el archivo de temporada; encendida, no pide los dos isotipos permanentes [render].
```


---

## Verificación de la sección C [medido, por programa]

Las 5 líneas `-` de la sección C (todas de `DESIGN.md`) se compararon con la línea completa de su archivo actual (sin el prefijo `- ` ni el fin de línea): las 5 existen **idénticas y con una única coincidencia**. Aplicar B y C no cambia el sitio: son solo documentación.

**Para el cierre de la iteración (no incluido aquí):** la sección «Temas de temporada» de `DESIGN.md` con la paleta y las pasadas de contraste, la regla del marco del banner en §2.7 y la nota de DT-62 en §2.10 (D-21), que dependen de las mediciones de la Fase C.

---

## D. `DESIGN.md` y `AGENTS.md` (Fase C: cierre de la iteración)

> Los bloques de esta sección toman sus líneas `-` del estado **actual** de los archivos (incluidos los cambios sin comitear del desarrollador en `DESIGN.md`). No tocan las líneas de las secciones A a C. El bloque (a) registra como abiertas las 3 fallas de §22 de la bitácora (header y selección de la Galería); cuando el desarrollador las resuelva, hay que actualizar esa lista.

### Propuesta de edición — `DESIGN.md`
**Sección:** Nueva §2.12 «Temas de temporada», a continuación de §2.11
**Motivo:** Documenta la paleta, la regla de lo que no tiene valor de temporada (incluido `--color-on-primary-container`, verde y sin uso) y el historial de contraste de la Fase C. No renumera ninguna sección.
```diff
- - Una clase nueva de este tipo se agrega solo con tokens y sin estilo propio; el estilo lo da el tema, en `input.css`.
+ - Una clase nueva de este tipo se agrega solo con tokens y sin estilo propio; el estilo lo da el tema, en `input.css`.
+ 
+ ### 2.12 Temas de temporada («Vino y Oro», Épica 12)
+ 
+ Una segunda piel del sitio, activable con una constante de compilación (`src/data/temporada.js`, ADR-006; `AGENTS.md` §5, regla 11) y definida solo por variables de `tokens.css`: `.vino-oro` (41 variables, claro) y `.vino-oro.dark` (25, oscuro). Los dos modos son pieles de fondo oscuro (D-15) y las variantes `dark:` actúan en ambos (§2.1). Con `null` ninguna página referencia ni descarga un recurso de la temporada; el logotipo de temporada puede existir en `public/` y en `_site/` (§2.8).
+ 
+ | Rol (variable) | Claro (`.vino-oro`) | Oscuro (`.vino-oro.dark`) |
+ |:--|:--|:--|
+ | `background` | `#5B1421` | `#1C080C` |
+ | `surface` | `#6A1B2A` | `#2A0E14` |
+ | `surface-container-low` (y `surface-dark`) | `#4D0F1B` | `#14060A` |
+ | `surface-container` | `#7A2535` | `#3A121B` |
+ | `surface-container-high` | `#8A2D40` | `#4A1822` |
+ | `on-surface` y `on-background` | `#F7ECDF` | `#F3E8E0` |
+ | `on-surface-variant` | `#E6CFC4` | `#D4BDB4` |
+ | `primary` (acento, enlaces, líneas, selección) | `#E2C07E` | `#D4B06C` |
+ | `primary-brand` y `primary-container` (botón principal, brillo) | `#D9B46C` | `#C9A35E` |
+ | `on-primary`, `on-primary-brand`, `on-primary-fixed`, `on-secondary-container` | `#3A0A13` | ídem |
+ | `primary-brand-block` (banner y franja) | `#3A0A13` | `#3A0E17` |
+ | `secondary` / `on-secondary` (botón secundario) | `#F7ECDF` / `#5B1421` | ídem |
+ | `secondary-container` (acento rosa) | `#F4B9C0` | `#EBA9B1` |
+ | `hero-accent` y `primary-fixed` | `#E8C987` | ídem |
+ | Tinta de la tarjeta del Hero (`dark-background`, D-16) | `#2E0810` | ídem |
+ | `banner-line` (marco del banner y de la franja, opacidad 100 %) | `#E2C07E` | `#D4B06C` |
+ | Selección de texto (fondo al 70 % / 85 %, texto) | `#E2C07E` al 70 %, `#3A0A13` | `#D4B06C` al 85 %, `#3A0A13` |
+ 
+ **Qué no cambia de valor y por qué.** `--color-on-primary-container` no tiene valor de temporada y **queda verde** en ambos modos (`:root` `26 84 49`, `.dark` `180 241 193`); no lo usa ninguna clase, así que no se ve (deuda DT-63). Tampoco tienen valor los tokens sin uso (`primary-fixed-dim`, `inverse-*`, `tertiary*`, `secondary-fixed*`, `secondary-light`, `secondary-hover`, `surface-dim` y afines), `surface-container-lowest`, `white` ni `black`.
+ 
+ **Contraste medido en render real (Épica 12 · It. 03, Fase C, 14-12-2026; temporada encendida, Edge sin cabeza).** Resultados con el protocolo de §2.10:
+ 
+ | Medición | Resultado | Umbral |
+ |:--|:--|--:|
+ | Hero del Inicio: 4 fotos × 7 viewports × 2 temas (808 mediciones) | 0 fallas; mínimos: «Florería» 5,08:1, «La Jardinera» 4,29:1 (texto grande), párrafo 4,96:1, borde del contorno 4,04:1, ícono de pausa 4,63:1 | 3 y 4,5 |
+ | Anillo de foco del botón de pausa con Tab real (24 escenas) | contra el botón 4,63:1, contra el entorno 4,04:1; 0 bajo 3:1 | 3 |
+ | Hero de Suscripción Floral (foto gris clara; 24 escenas) | 0 fallas; mínimo 7,81:1 | 4,5 |
+ | Banner y franja de beneficios (D-19; 28 capturas) | 0 fallas; mínimo 7,27:1; marco dorado: mediana 8,2:1, mínimo 4,87:1 | 3 y 4,5 |
+ | Pares de tokens en 6 páginas × 2 modos (85 pares) | 0 fallas; texto mínimo 5,49:1; marcador de posición 5,56:1 y 5,77:1; bordes de campo 8,63:1 y 9,65:1 | 3 y 4,5 |
+ | Header (D-21), 56 escenas | enlaces neutros 5,32:1; texto de marca iluminado 6,20:1 | 4,5 |
+ 
+ **Fallas abiertas (decisión pendiente del desarrollador).** (1) Texto de marca del header, tramo apagado (`--spotlight-unlit` al 32 %): 1,97 a 2,60:1 en las 56 escenas (el nombre de marca está exento por WCAG 1.4.3). (2) Enlace activo del header sobre la foto 3 en tema claro a 1280×800: 4,47:1 (como la DT-62 del diseño permanente, §2.10). (3) Selección de texto de la Galería en claro (`selection:bg-primary/20 selection:text-primary` en su `<body>`): 3,93:1 sobre `surface-container` y 3,45:1 sobre `surface-container-high`.
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.7 Patrón B, banner del Inicio (después de «Mínimos medidos»)
**Motivo:** Registra el marco interior de 1 px que dejó la Fase A y su color de temporada (D-19).
```diff
-   contorno 5,37:1, botón primario 16,01:1 y borde del contorno 3,51:1 (el párrafo en oscuro a 740×360 solo está calculado).
+   contorno 5,37:1, botón primario 16,01:1 y borde del contorno 3,51:1 (el párrafo en oscuro a 740×360 solo está calculado).
+   **Marco interior del banner y de la franja (Épica 12 · It. 03, D-19):** `.bg-brillo` (el velo interior que ambos comparten) dibuja un `outline` de 1 px con `outline-offset: -1px` y `border-radius: inherit`, de color `rgb(var(--color-banner-line) / var(--banner-line-alpha))`. En el diseño permanente la opacidad es 0 % (no se ve; con colores forzados se quita con `@media (forced-colors: active)`); la temporada lo pinta dorado al 100 %. No ocupa espacio (el layout no se mueve) y ninguna utilidad `shadow-*` o `ring-*` puede pisarlo. Es decorativo: con la temporada mide una mediana de 8,2:1 y un mínimo de 4,87:1 contra el interior.
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.10 Excepción D-09-I08 (DT-62)
**Motivo:** D-21: la DT-62 no se corrige en el diseño permanente y la Épica 12 mide el header de temporada; el texto «se propone resolverla en la Épica 12» ya no es cierto.
```diff
- **Excepción D-09-I08 (DT-62):** el enlace activo «Inicio» del header (`text-primary` sobre `bg-surface/80` con desenfoque) baja
- de 4,5:1 solo sobre la foto 4, en tema claro y de 1024 a 1280 px; es transitorio (mientras se muestra esa foto). Aceptada por
- el desarrollador el 10-12-2026; se propone resolverla en la Épica 12 (paleta del header).
+ **Excepción D-09-I08 (DT-62):** el enlace activo «Inicio» del header (`text-primary` sobre `bg-surface/80` con desenfoque) baja
+ de 4,5:1 solo sobre la foto 4, en tema claro y de 1024 a 1280 px; es transitorio (mientras se muestra esa foto). Aceptada por
+ el desarrollador el 10-12-2026. La Épica 12 **no la corrige** en el diseño permanente (D-21: destino «Por decidir»): solo mide el header de temporada. En la temporada (Fase C, 56 escenas, `text-primary` dorado `#E2C07E`) el enlace activo baja de 4,5:1 en una sola escena, la foto 3 a 1280×800 en claro (4,47:1); ver §2.12.
```

### Propuesta de edición — `AGENTS.md`
**Sección:** §5, regla 11 (línea 159)
**Motivo:** Reformula «sin rastro» como «no se referencia ni se descarga»: el isotipo de temporada (`public/logos/la-jardinera-isotipo-vino-oro.webp`) existe en `_site/` aunque ninguna página lo use (decisión de la Fase B, verificada en la Fase C: 0 referencias en HTML y 0 peticiones con la temporada apagada).
```diff
-     `null` no puede quedar rastro de la temporada en el HTML ni en los recursos (ni la clase de `<html>`, ni marcado, ni imágenes, fuentes o scripts); el CSS solo lleva sus variables y selectores inertes. Un valor inválido hace
+     `null`, ninguna página referencia ni descarga recursos de la temporada (ni la clase de `<html>`, ni marcado, ni imágenes, fuentes o scripts en el HTML); el logotipo de temporada puede existir en `public/` y en `_site/` mientras ninguna página lo referencie; el CSS solo lleva sus variables y selectores inertes. Un valor inválido hace
```

---

## Verificación de la sección D [medido, por programa]

Las 6 líneas `-` de la sección D (5 de `DESIGN.md` y 1 de `AGENTS.md`) se compararon con la línea completa de su archivo actual (sin el prefijo `- ` ni el fin de línea): las 6 existen **idénticas y con una única coincidencia**; ninguna es una línea de las secciones A a C. Líneas `+`: 46. Aplicarlas no cambia el sitio: son solo documentación.

---

## E. Cierre de la iteración (Fase D): decisiones D-22 a D-24, DT-64 y versión final de la documentación

> **Aclaración sobre lo aplicado.** La línea de la It. 03 de `estado-actual.md` (Fase C) decía «propuestas de las secciones C y D de `propuestas-it03.md` por aplicar». **La sección C ya está aplicada** (`DESIGN.md` trae la fila `on-primary-brand` y «41 y 25 variables» [medido]); **la D no** (`DESIGN.md` no tiene §2.12 ni el marco en §2.7, y `AGENTS.md` no tiene la regla 11 reformulada). Esta sección E **no modifica A a D**: reemplaza el bloque D de la §2.12 por una versión final (**aplica el E.1 y no el D de la §2.12**; las demás de D, que no cambian, siguen vigentes: §2.7, §2.10 y `AGENTS.md`) y suma `DESIGN.md` §12.5 y `_planificacion/README.md`. Las líneas `-` de esta sección son las del estado actual de los archivos.

### E.1 `DESIGN.md` (§2.12 final)

### Propuesta de edición — `DESIGN.md`
**Sección:** Nueva §2.12 «Temas de temporada», a continuación de §2.11 (REEMPLAZA al bloque D de `DESIGN.md` que crea esta misma sección: aplica este y no el otro)
**Motivo:** Versión final de la sección: tabla completa de las 41 y 25 variables, las decisiones D-22 a D-24 en lugar de la lista de «fallas abiertas», la medición de la selección y la DT-64. Usa la misma línea `-` que el bloque D.
```diff
- - Una clase nueva de este tipo se agrega solo con tokens y sin estilo propio; el estilo lo da el tema, en `input.css`.
+ - Una clase nueva de este tipo se agrega solo con tokens y sin estilo propio; el estilo lo da el tema, en `input.css`.
+ 
+ ### 2.12 Temas de temporada («Vino y Oro», Épica 12)
+ 
+ Una segunda piel del sitio, activable con una constante de compilación (`src/data/temporada.js`, ADR-006; `AGENTS.md` §5, regla 11) y definida solo por variables de `tokens.css`: `.vino-oro` (41 variables, claro) y `.vino-oro.dark` (25, oscuro). Los dos modos son pieles de fondo oscuro (D-15) y las variantes `dark:` actúan en ambos (§2.1). Con `null` ninguna página referencia ni descarga un recurso de la temporada; el logotipo de temporada puede existir en `public/` y en `_site/` (§2.8). Las 41 variables (las 25 de `.vino-oro.dark` repiten las que cambian respecto del claro o que `.dark` también declara; el resto se hereda):
+ 
+ | Variable | Rol | Claro (`.vino-oro`) | Oscuro (`.vino-oro.dark`) |
+ |:--|:--|:--|:--|
+ | `--color-background` | Fondo de página | `#5B1421` | `#1C080C` |
+ | `--color-surface` | Tarjetas | `#6A1B2A` | `#2A0E14` |
+ | `--color-surface-container-low` | Secciones alternadas y footer | `#4D0F1B` | `#14060A` |
+ | `--color-surface-container` | Contenedores | `#7A2535` | `#3A121B` |
+ | `--color-surface-container-high` | Contenedores altos | `#8A2D40` | `#4A1822` |
+ | `--color-on-surface` | Texto principal | `#F7ECDF` | `#F3E8E0` |
+ | `--color-on-surface-variant` | Texto secundario | `#E6CFC4` | `#D4BDB4` |
+ | `--color-on-background` | Texto sobre el fondo | `#F7ECDF` | `#F3E8E0` |
+ | `--color-primary` | Acento, enlaces y etiquetas | `#E2C07E` | `#D4B06C` |
+ | `--color-selection-bg` | Selección de texto: fondo | `#E2C07E` | `#D4B06C` |
+ | `--selection-bg-pct` | Selección de texto: opacidad del fondo | `70%` | `85%` |
+ | `--color-selection-text` | Selección de texto: texto | `#3A0A13` | `#3A0A13` |
+ | `--color-primary-brand` | Botón principal e insignia | `#D9B46C` | `#C9A35E` |
+ | `--color-on-primary-brand` | Texto del botón principal e insignia | `#3A0A13` | ídem (hereda) |
+ | `--color-on-primary` | Texto sobre `primary` | `#3A0A13` | ídem (hereda) |
+ | `--color-primary-container` | Brillo `.bg-brillo` y relleno | `#D9B46C` | `#C9A35E` |
+ | `--color-primary-fixed` | Anillos de foco y precios | `#E8C987` | ídem (hereda) |
+ | `--color-on-primary-fixed` | Texto del botón «Agendar Reunión» | `#3A0A13` | ídem (hereda) |
+ | `--color-secondary` | Botón secundario | `#F7ECDF` | ídem (hereda) |
+ | `--color-on-secondary` | Texto del botón secundario | `#5B1421` | ídem (hereda) |
+ | `--color-secondary-container` | Acento rosa (comillas, «especial», medallón) | `#F4B9C0` | `#EBA9B1` |
+ | `--color-on-secondary-container` | Texto sobre el acento rosa | `#3A0A13` | ídem (hereda) |
+ | `--color-hero-accent` | Acento del titular del Hero | `#E8C987` | ídem (hereda) |
+ | `--color-primary-brand-block` | Banner del Inicio y franja de beneficios | `#3A0A13` | `#3A0E17` |
+ | `--color-banner-line` | Marco interior del banner y de la franja | `#E2C07E` | `#D4B06C` |
+ | `--banner-line-alpha` | Opacidad del marco | `100%` | ídem (hereda) |
+ | `--color-neutral-50` | Crema sobre bloques oscuros | `#F7ECDF` | ídem (hereda) |
+ | `--color-neutral-100` | Crema atenuado | `#E6CFC4` | ídem (hereda) |
+ | `--color-neutral-900` | Sombras y capa tenue del menú | `#14060A` | ídem (hereda) |
+ | `--color-outline` | Contorno | `#E2C07E` | `#D4B06C` |
+ | `--color-outline-variant` | Líneas y separadores | `#E2C07E` | `#D4B06C` |
+ | `--color-surface-dark` | Superficie de `dark:` (campos y velos) | `#4D0F1B` | `#14060A` |
+ | `--color-on-surface-dark` | Texto de `dark:` en tarjetas y campos | `#F7ECDF` | `#F3E8E0` |
+ | `--color-outline-dark` | Borde de los campos de Contacto | `#E2C07E` | `#D4B06C` |
+ | `--color-dark-surface-container-low` | Panel móvil y tarjetas de Contacto y Suscripción (`dark:`) | `#4D0F1B` | `#14060A` |
+ | `--color-dark-surface-variant` | Bordes de tarjetas (`dark:`) | `#E2C07E` | `#D4B06C` |
+ | `--color-dark-on-surface-variant` | Texto secundario (`dark:`) | `#E6CFC4` | `#D4BDB4` |
+ | `--color-dark-background` | Tinta del Hero y de los bloques fotográficos (D-16) | `#2E0810` | ídem (hereda) |
+ | `--color-dark-on-background` | Texto del Hero y de los bloques fotográficos | `#F7ECDF` | ídem (hereda) |
+ | `--color-dark-neutral-50` | Texto atenuado de «Novias MaGu» | `#E6CFC4` | ídem (hereda) |
+ | `--color-dark-neutral-100` | Texto de leyendas de «Novias MaGu» | `#D4BDB4` | ídem (hereda) |
+ 
+ **Qué no cambia de valor y por qué.** `--color-on-primary-container` no tiene valor de temporada y **queda verde** en ambos modos (`:root` `26 84 49`, `.dark` `180 241 193`); no lo usa ninguna clase, así que no se ve (DT-63). Tampoco tienen valor los tokens sin uso (`primary-fixed-dim`, `inverse-*`, `tertiary*`, `secondary-fixed*`, `secondary-light`, `secondary-hover`, `surface-dim` y afines), `surface-container-lowest`, `white` ni `black`.
+ 
+ **Contraste medido en render real (Épica 12 · It. 03, Fases C y D, 14-12-2026; temporada encendida, Edge sin cabeza).** Resultados con el protocolo de §2.10:
+ 
+ | Medición | Resultado | Umbral |
+ |:--|:--|--:|
+ | Hero del Inicio: 4 fotos × 7 viewports × 2 temas (808 mediciones) | 0 fallas; mínimos: «Florería» 5,08:1, «La Jardinera» 4,29:1 (texto grande), párrafo 4,96:1, borde del contorno 4,04:1, ícono de pausa 4,63:1 | 3 y 4,5 |
+ | Anillo de foco del botón de pausa con Tab real (24 escenas) | contra el botón 4,63:1, contra el entorno 4,04:1; 0 bajo 3:1 | 3 |
+ | Hero de Suscripción Floral (foto gris clara; 24 escenas) | 0 fallas; mínimo 7,81:1 | 4,5 |
+ | Banner y franja de beneficios (D-19; 28 capturas) | 0 fallas; mínimo 7,27:1; marco dorado: mediana 8,2:1, mínimo 4,87:1 | 3 y 4,5 |
+ | Pares de tokens en 6 páginas × 2 modos (85 pares) | 0 fallas; texto mínimo 5,49:1; marcador de posición 5,56:1 y 5,77:1; bordes de campo 8,63:1 y 9,65:1 | 3 y 4,5 |
+ | Selección de texto (regla del sitio), sobre los 5 fondos | claro 5,54 a 6,40:1; oscuro 6,14 a 6,46:1 | 4,5 |
+ | Header (D-21), 56 escenas | enlaces neutros 5,32:1; texto de marca iluminado 6,20:1 | 4,5 |
+ 
+ **Decisiones sobre las fallas de contraste (14-12-2026).** (D-22) El enlace activo del header en la temporada baja de 4,5:1 en una sola escena (4,47:1, foto 3, 1280×800, claro): excepción transitoria, resuelta junto con la DT-62 (§2.10), destino «Por decidir». (D-23) El texto de marca «La Jardinera» del header, en su tramo apagado (`--spotlight-unlit` al 32 %, 1,97 a 2,60:1 en las 56 escenas), se deja: es el nombre de marca, exento por WCAG 1.4.3, y la regla es la del diseño permanente. (D-24) La selección de texto de la Galería, que fallaba en claro (3,93:1 y 3,45:1 sobre `surface-container` y `surface-container-high`), se alineó a la regla del sitio (§12.5). Deuda nueva DT-64: el botón «Enviar por WhatsApp» de Contacto lleva un halo blanco fijo de 2 px entre el botón y su anillo de foco (`focus-visible:ring-offset-2` sin color de desplazamiento).
```

### E.2 `DESIGN.md` (§12.5)

### Propuesta de edición — `DESIGN.md`
**Sección:** §12.5 Superficies del navegador
**Motivo:** D-24: la Galería deja de tener su propio estilo de selección. Documenta el cambio del diseño permanente (con los valores anteriores) y la regla para páginas nuevas.
```diff
- En `@layer base` de `input.css`, con tokens: una sola regla `::selection` que lee las variables `--color-selection-bg`,
- `--selection-bg-pct` y `--color-selection-text` de `tokens.css` (claro: `secondary-container` al 70 % y texto `on-surface`; en
- `.dark`, `secondary` al 85 % y `neutral-50`; la temporada las redefine); `caret-color` y `accent-color` en `primary`;
- `scrollbar-color` del documento con `primary` al 35 %. Son colores estáticos del navegador: no animan.
+ En `@layer base` de `input.css`, con tokens: una sola regla `::selection` que lee las variables `--color-selection-bg`,
+ `--selection-bg-pct` y `--color-selection-text` de `tokens.css` (claro: `secondary-container` al 70 % y texto `on-surface`; en
+ `.dark`, `secondary` al 85 % y `neutral-50`; la temporada las redefine); `caret-color` y `accent-color` en `primary`;
+ `scrollbar-color` del documento con `primary` al 35 %. Son colores estáticos del navegador: no animan. **La Galería no tiene excepción** (Épica 12 · It. 03, D-24): hasta entonces su `<body>` pisaba la regla con `selection:bg-primary/20 selection:text-primary` (verde translúcido: `rgba(49, 105, 68, .2)` con texto `#316944` en claro y `rgba(140, 199, 154, .2)` con `#8CC79A` en oscuro); ahora usa la regla del sitio, igual que las demás páginas. Es un cambio deliberado del diseño permanente. Con la temporada, la selección mide 5,54 a 6,40:1 en claro y 6,14 a 6,46:1 en oscuro sobre los 5 fondos. Una página nueva no debe llevar utilidades `selection:`.
```

### E.3 `_planificacion/README.md`

### Propuesta de edición — `_planificacion/README.md`
**Sección:** §12 Registro de deuda técnica abierta (filas DT-62, DT-63 y DT-64) y §13 Historial (última fila)
**Motivo:** D-21 y D-22 para la DT-62 (destino «Por decidir»); DT-63 con el texto de `propuestas-it01.md` (sección E, que no se aplicó) más `--color-on-primary-container`; DT-64 nueva (halo blanco). Verificado: el texto de la DT-62 de `propuestas-it01.md` coincide con la línea actual del archivo.
```diff
- | DT-62 | Enlace activo del header bajo el mínimo AA sobre la foto 4 del Hero, en tema claro, de 1024 a 1280 px (transitorio: solo mientras se muestra esa foto). Medido en la Épica 11 · It. 08 (10-12-2026, `scripts/medir-contraste-it04.mjs`): 4,17:1 a 1024×768 y 4,39:1 a 1280×800 (`text-primary` sobre `bg-surface/80` con desenfoque y follaje oscuro detrás); en tema oscuro pasa (mínimo 4,54:1) y con las fotos 1 a 3 pasa en ambos temas. Excepción D-09-I08 aceptada por el desarrollador; sin cambios en `SiteHeader.astro`. | Baja | Épica 12 (tema vino-oro, redefine la paleta del header) |
+ | DT-62 | Enlace activo del header bajo el mínimo AA sobre la foto 4 del Hero, en tema claro, de 1024 a 1280 px (transitorio: solo mientras se muestra esa foto). Medido en la Épica 11 · It. 08 (10-12-2026, `scripts/medir-contraste-it04.mjs`): 4,17:1 a 1024×768 y 4,39:1 a 1280×800 (`text-primary` sobre `bg-surface/80` con desenfoque y follaje oscuro detrás); en tema oscuro pasa (mínimo 4,54:1) y con las fotos 1 a 3 pasa en ambos temas. Excepción D-09-I08 aceptada por el desarrollador; sin cambios en `SiteHeader.astro`. D-21 (10-12-2026): la Épica 12 no la corrige en el diseño permanente; solo mide el header de temporada. Excepción D-22 (14-12-2026): con la temporada, el enlace activo (`text-primary` dorado) baja de 4,5:1 en una sola escena (4,47:1, foto 3, 1280×800, tema claro; Épica 12 · It. 03, Fase C, 56 escenas) y se trata como excepción transitoria, resuelta junto con esta deuda. | Baja | Por decidir |
+ | DT-63 | 27 tokens de color sin uso en el DOM se conservan como variables en `src/css/tokens.css` y como clases en `tailwind.config.js` (decisión del desarrollador, 10 a 14-12-2026, Épica 12 · It. 01): `surface-container-highest`, `surface-dim`, `surface-variant`, `surface-bright`, `surface-tint`, `inverse-surface`, `inverse-on-surface`, `primary-fixed-dim`, `on-primary-fixed-variant`, `inverse-primary`, `secondary-light`, `secondary-hover`, `secondary-fixed`, `secondary-fixed-dim`, `on-secondary-fixed`, `on-secondary-fixed-variant`, los 8 de la familia `tertiary` (`tertiary`, `tertiary-container`, `tertiary-fixed`, `tertiary-fixed-dim`, `on-tertiary`, `on-tertiary-container`, `on-tertiary-fixed`, `on-tertiary-fixed-variant`), `neutral-300`, `neutral-500` y `dark-neutral-300`. Revisar cuáles se eliminan de `tokens.css`, `tailwind.config.js` y `DESIGN.md` y cuáles se dejan reservados. Sin efecto visual [medido: 0 usos como clase en `src/` y 1 declaración cada uno, en `tokens.css`]. Además, `--color-on-primary-container` (0 usos como clase) no tiene valor de temporada y queda verde en `.vino-oro` y `.vino-oro.dark` (Épica 12 · It. 03, Fase B: `.dark` lo redeclara y se omitió por indicación; no se ve) [medido: 0 elementos con ese color en el barrido de la Fase B]. | Baja | Por decidir (revisión al cerrar la Épica 12) |
+ | DT-64 | Halo blanco fijo (`#FFFFFF`) de 2 px entre el botón «Enviar por WhatsApp» de Contacto y su anillo de foco dorado: `contacto.astro` pone `focus-visible:ring-offset-2` sin color de desplazamiento y Tailwind usa blanco. Medido en la Épica 12 · It. 03, Fase C [render: `box-shadow` `rgb(255, 255, 255) 0 0 0 2px, rgb(226, 192, 126) 0 0 0 4px`]: el anillo dorado contra el fondo cumple (8,63:1 claro y 9,65:1 oscuro), pero queda un doble anillo blanco y dorado; en el diseño permanente con fondo claro pasaba inadvertido. Candidato: un `ring-offset-*` con token del sitio. No se tocó `contacto.astro` (decisión del 14-12-2026). | Baja | Por decidir |
```

### Propuesta de edición — `_planificacion/README.md`
**Sección:** §13 Historial de esta carpeta, al final de la tabla
**Motivo:** Registrar el cambio.
```diff
- | 10-12-2026  | Épica 11 · It. 07 (cierre): DT-27, DT-32, DT-35, DT-49 y DT-50 resueltas y DT-43 certificada en producción; DT-52 pasa a «Por decidir»; se registran DT-57 a DT-61. |
+ | 10-12-2026  | Épica 11 · It. 07 (cierre): DT-27, DT-32, DT-35, DT-49 y DT-50 resueltas y DT-43 certificada en producción; DT-52 pasa a «Por decidir»; se registran DT-57 a DT-61. |
+ | 14-12-2026  | Épica 12 · It. 03 (cierre): se registran DT-63 (variables sin sustituto, con `--color-on-primary-container` verde y sin uso) y DT-64 (halo blanco del botón de envío de Contacto); DT-62 pasa a «Por decidir» (D-21) con la excepción D-22. |
```

---

## Verificación de la sección E [medido, por programa]

Las 7 líneas `-` de la sección E (1 + 4 de `DESIGN.md` y 2 de `_planificacion/README.md`) se compararon con la línea completa de su archivo actual (sin el prefijo `- ` ni el fin de línea): las 7 existen **idénticas y con una única coincidencia**. El texto de la DT-62 de `propuestas-it01.md` es idéntico a la línea actual de `_planificacion/README.md` (verificado por programa); el de la DT-63 se toma de esa propuesta (que no se aplicó) y se le agrega `--color-on-primary-container`. Líneas `+`: 74. Aplicarlas no cambia el sitio: son solo documentación.
