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
