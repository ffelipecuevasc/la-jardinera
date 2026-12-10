# Propuestas -/+ de la Épica 11 · Iteración 08 (excepcional)

**Fecha:** 10-12-2026 · **Agente:** Claude Code · **No se aplica nada:** las aplica el desarrollador.

**Bloques:** 11 (6 para `DESIGN.md` y 5 para `_planificacion/README.md`). Las líneas `-` y de contexto son idénticas a las del
archivo en el número de línea del encabezado `@@ -L,n` (leídas el 10-12-2026, `HEAD` `23764bc`). Los encabezados usan los números
**originales**: aplicar cada archivo **de abajo hacia arriba** (del último bloque al primero) para que no se corran. Ningún bloque
toca la última línea de cada archivo. `README.md` §15 queda para la Fase 4 de la It. 07.

## `DESIGN.md`

### Propuesta de edición — `DESIGN.md` (1 de 6)

**Sección:** §2.10 Contrastes medidos en render real (Hero)

**Motivo:** La It. 08 reemplazó las fotos 2 a 4 y remidió el Hero con el mismo protocolo (56 escenas, 808 mediciones, 0 fallas con
`/60`); los peores casos cambian. Se agrega el header sobre las fotos con la excepción D-09-I08 (DT-62).

```diff
@@ -216,37 +216,41 @@
-### 2.10 Contrastes medidos en render real (Hero, Épica 09 · Iteración 02 y Épica 11 · Iteración 03)
+### 2.10 Contrastes medidos en render real (Hero, Épica 09 · Iteración 02 y Épica 11 · Iteraciones 03 y 08)
 
 Medidos con píxeles reales en las 4 fotos del carrusel, 7 viewports y ambos temas, con la tarjeta en `/60`. Resultados
 idénticos en ambos temas (el Hero es un bloque de contraste fijo, §3). El fondo se toma en el percentil 95 más claro del
 rectángulo de cada línea de texto, separando las líneas del titular por color.
 La Épica 11 · It. 03 repitió el protocolo con el Hero rehecho (titular, párrafo, botones, control del carrusel y anillo de
 foco): 56 escenas, **808 mediciones y 0 fallas**, salvo la excepción documentada de más abajo (`scripts/medir-contraste-hero.mjs`).
+La Épica 11 · It. 08 (fotos 2 a 4 nuevas, 10-12-2026) lo repitió completo: 56 escenas, **808 mediciones y 0 fallas** con `/60`,
+más 24 escenas del anillo real con Tab. Las cifras de la tabla son las de la It. 08 (vigentes).
 
 | Elemento                                   | Peor caso medido | Mínimo | Nivel |
 |:-------------------------------------------|:-----------------|:-------|:------|
-| "La Jardinera" (foto 4, 320×640)           | 3,87:1           | 3      | AA (texto grande) |
-| "Florería" (foto 4, 320×640)               | 5,42:1           | 3      | AA (texto grande) |
-| Párrafo (foto 2, 1280×800)                 | 5,71:1           | 4,5    | AA    |
+| "La Jardinera" (foto 3, 412×915)           | 3,84:1           | 3      | AA (texto grande) |
+| "Florería" (foto 3, 768×1024)              | 4,73:1           | 3      | AA (texto grande) |
+| Párrafo (foto 3, 768×1024)                 | 4,62:1           | 4,5    | AA    |
 | "Explorar Servicios" (constante)           | 6,06:1           | 4,5    | AA    |
-| "Suscripción Floral" (foto 2, 768×1024)    | 4,96:1           | 4,5    | AA    |
-| Borde del botón de contorno, `border-neutral-50/70` (foto 2, 768×1024) | 3,26:1 | 3 | AA (no textual) |
-| Ubicación (foto 3, 768×1024; oculta bajo 768 px) | 5,95:1     | 4,5    | AA    |
-| "Descubrir más" (foto 2, 768×1024)         | 5,05:1           | 4,5    | AA    |
-| Contador del carrusel (foto 3, 1280×800)   | 5,43:1           | 4,5    | AA    |
-| Ícono del botón de pausa (foto 3, 1024×768) | 4,43:1          | 3      | AA (no textual) |
-| Segmento activo del contador (foto 3, 1024×768) | 3,85:1      | 3      | AA (no textual) |
-| Anillo de foco contra el botón (foto 3, 1024×768) | 4,49:1    | 3      | AA (no textual) |
-| Anillo de foco contra su entorno, corona de 22 a 27 px (foto 3, 1024×768) | 3,83:1 | 3 | AA (no textual) |
-| Anillo de foco real, enfocado con Tab, contra su entorno (foto 3, 1280×800) | 3,11:1 | 3 | AA (no textual) |
-| Enlace activo del header sobre la foto, claro / oscuro (Épica 09, sin repetir) | 4,82:1 / 5,86:1 | 4,5 | AA |
+| "Suscripción Floral" (foto 2, 740×360)     | 6,09:1           | 4,5    | AA    |
+| Borde del botón de contorno, `border-neutral-50/70` (foto 2, 1024×768) | 3,91:1 | 3 | AA (no textual) |
+| Ubicación (foto 3, 768×1024; oculta bajo 768 px) | 5,10:1     | 4,5    | AA    |
+| "Descubrir más" (foto 3, 768×1024)         | 6,00:1           | 4,5    | AA    |
+| Contador del carrusel (foto 4, 740×360)    | 6,24:1           | 4,5    | AA    |
+| Ícono del botón de pausa (foto 4, 412×915) | 4,22:1           | 3      | AA (no textual) |
+| Segmento activo del contador (foto 4, 1024×768) | 3,83:1      | 3      | AA (no textual) |
+| Anillo de foco contra el botón (foto 4, 412×915) | 4,31:1     | 3      | AA (no textual) |
+| Anillo de foco contra su entorno, corona de 22 a 27 px (foto 3, 768×1024) | 4,57:1 | 3 | AA (no textual) |
+| Anillo de foco real, enfocado con Tab, contra el botón / su entorno (foto 4, 360×740 / foto 3, 768×1024) | 4,26:1 / 3,82:1 | 3 | AA (no textual) |
+| Texto de marca del header sobre las fotos (foto 3, 1280×800, oscuro) | 7,38:1 | 4,5 | AA |
+| Enlaces neutros del header sobre las fotos (foto 2, 1024×768, oscuro) | 5,10:1 | 4,5 | AA |
+| Enlace activo del header sobre las fotos 1 a 3 y sobre la foto 4 en oscuro (foto 3, 1280×800, oscuro) | 4,54:1 | 4,5 | AA |
+| Enlace activo del header sobre la foto 4 en tema claro (1024×768 / 1280×800) | 4,17:1 / 4,39:1 | 4,5 | **Excepción D-09-I08 (DT-62)** |
 
 Con `/45` solo cumplía la foto 1 (11 incumplimientos, 9 de ellos con la foto 4) y con `/55` quedaba "Descubrir más" en
 4,46:1 (foto 2, 768×1024); `/60` es el mínimo con 0 fallas. **Si cambia o se agrega una fotografía, se vuelve a medir**
 (ver §11.7, regla 1).
 
-**Excepción documentada: segmentos inactivos del contador** (`bg-neutral-50/40`). 24 de las 56 escenas dan entre 2,23:1 y
-2,98:1 (peor caso: foto 3, 1024×768). Son decorativos (`aria-hidden`) y el estado lo comunica el contador de texto (mínimo
-5,43:1); la WCAG 1.4.11 exige 3:1 solo a los componentes y gráficos necesarios para entender el contenido.
+**Excepción documentada: segmentos inactivos del contador** (`bg-neutral-50/40`). En la It. 08, 30 de las 56 escenas quedan bajo
+3:1 (mínimo 2,34:1, foto 4, 1280×800). Son decorativos (`aria-hidden`) y el estado lo comunica el contador de texto (mínimo
+6,24:1); la WCAG 1.4.11 exige 3:1 solo a los componentes y gráficos necesarios para entender el contenido.
+
+**Excepción D-09-I08 (DT-62):** el enlace activo «Inicio» del header (`text-primary` sobre `bg-surface/80` con desenfoque) baja
+de 4,5:1 solo sobre la foto 4, en tema claro y de 1024 a 1280 px; es transitorio (mientras se muestra esa foto). Aceptada por
+el desarrollador el 10-12-2026; se propone resolverla en la Épica 12 (paleta del header).
 
 **Criterio del anillo de foco:** el entorno es la corona de 22 a 27 px alrededor del centro del círculo de 36 px (el anillo
 mide 22 px de radio exterior). La banda de 2 px justo fuera del anillo (22 a 24 px) es solo un dato adicional: con el anillo
-real enfocado, su borde suavizado la baja a 2,55–2,88:1 en 12 de 24 escenas, por eso la medida oficial es la corona.
+real enfocado, su borde suavizado la baja a 2,51–2,82:1 en 8 de 24 escenas (todas a 360×740; It. 08), por eso la medida oficial es la corona.
```

### Propuesta de edición — `DESIGN.md` (2 de 6)

**Sección:** §11.7 Tarjeta de vidrio, punto 1 (tinte)

**Motivo:** `/60` se remidió con las fotos nuevas en la It. 08 y sigue siendo suficiente (no hizo falta `/65`).

```diff
@@ -660,1 +660,1 @@
-1. **Tinte:** `bg-dark-background/60` es el mínimo medido que cumple AA con las 4 fotografías del carrusel (§2.10; repetido con 808 mediciones en la Épica 11 · It. 03, sin cambios). Si
+1. **Tinte:** `bg-dark-background/60` es el mínimo medido que cumple AA con las 4 fotografías del carrusel (§2.10; repetido con 808 mediciones en la Épica 11 · It. 03 y de nuevo en la It. 08 con las fotos 2 a 4 nuevas, sin cambios ni `/65`). Si
```

### Propuesta de edición — `DESIGN.md` (3 de 6)

**Sección:** §11.7 Tarjeta de vidrio, punto 11 (anillo de foco, DT-49)

**Motivo:** Cifras del anillo real con las fotos de la It. 08.

```diff
@@ -689,3 +689,3 @@
    group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-dark-background`. Medido con Tab (24 de 24 escenas): al
-    menos 4,62:1 contra el botón y 3,11:1 contra su entorno (§2.10). El anillo anterior, `ring-primary-fixed`, medía 1,00 a
+    menos 4,26:1 contra el botón y 3,82:1 contra su entorno (§2.10; Épica 11 · It. 08, fotos nuevas). El anillo anterior, `ring-primary-fixed`, medía 1,00 a
     3,09:1 contra fondos claros.
```

### Propuesta de edición — `DESIGN.md` (4 de 6)

**Sección:** §13 Iconografía e imágenes, Hero del Inicio

**Motivo:** Archivos, dimensiones y calidades de las fotos 2 a 4 nuevas; `-mobile-828` solo en la foto 1; termina la excepción de
864 × 1536.

```diff
@@ -771,9 +771,12 @@
   **Hero del Inicio (carrusel, ADR-004):** 8 archivos en `public/images/inicio/`, `hero-01` a `hero-04` con sufijo
-  `-desktop` (2752×1536, ≈ 16:9, ≤ 300 KB) y `-mobile` (1536×2752, ≈ 9:16, ≤ 200 KB). Excepción (D-09): `hero-02-mobile`
-  y `hero-04-mobile` miden 864×1536, porque sus originales solo existen en 2752×1536 y su versión vertical es el recorte
-  central nativo, sin agrandar. Solo el `<img>` de `hero-01` lleva `fetchpriority="high"`; las fotos 2 a 4 llevan
+  `-desktop` (2752×1536, ≈ 16:9, ≤ 300 KiB) y `-mobile` (≈ 9:16, ≤ 200 KB): `hero-01-mobile` mide 1536×2752 y `hero-02` a
+  `hero-04-mobile` miden 1080×1920 (Épica 11 · It. 08: recorte 9:16 centrado de altura completa de originales de 4096×2286,
+  sin agrandar, `node scripts/optimizar-imagenes.mjs hero-inicio-it08`). Calidad WebP de escritorio: 80 en las fotos 1 y 3,
+  70 en la 2 y 75 en la 4 (para quedar bajo 300 KiB); las verticales, 80. Termina la excepción de 864×1536 (D-09).
+  Solo el `<img>` de `hero-01` lleva `fetchpriority="high"`; las fotos 2 a 4 llevan
   `loading="lazy"` y parten con `hidden`: la foto 2 se habilita después del evento `load` y las fotos 3 y 4 cuando entra
   la anterior (D-05, Épica 10 · Iteración 02); el avance espera a que la foto entrante esté decodificada. La composición deja el centro (que cubre la
   tarjeta, §11.7) con luminosidad media o baja y el interés visual en los bordes. Variantes móviles adaptables (Épica 10 · It. 05):
-  `hero-01-mobile` y `hero-03-mobile` en 828 px y las cuatro en 540 px (`-mobile-828`, `-mobile-540`), con `srcset`/`sizes`
-  solo en el `<source>` vertical.
+  `-mobile-540` en las cuatro y `-mobile-828` solo en la foto 1 (`srcset` `540w, 828w, 1536w`); las fotos 2 a 4 usan
+  `540w, 1080w`. `srcset`/`sizes` solo en el `<source>` vertical.
```

### Propuesta de edición — `DESIGN.md` (5 de 6)

**Sección:** §14, punto 9 (textos alternativos)

**Motivo:** El `alt` nuevo de la foto 4 no nombra Valdivia; quedan 2 `alt` con Valdivia o su río.

```diff
@@ -801,1 +801,1 @@
-   que muestra el póster. Como máximo 3 `alt` nombran Valdivia o su río (hero-04, `suscripcion-taller` y `nmg6`). Se aceptan nombres de
+   que muestra el póster. Como máximo 3 `alt` nombran Valdivia o su río; desde la Épica 11 · It. 08 son 2 (`suscripcion-taller` y `nmg6`). Se aceptan nombres de
```

### Propuesta de edición — `DESIGN.md` (6 de 6)

**Sección:** §15 Registro de cambios

**Motivo:** Entrada de la It. 08.

```diff
@@ -845,1 +845,3 @@
 - **Épica 11 · Iteración 06:** barra inferior del footer en rejilla con el sello de origen (§10), componente `SelloOrigen` (§11.8), SVG de marca en línea desde `src/assets/marca/` con pétalos de color fijo (§13) y reglas de textos alternativos (§14.9).
+- **Épica 11 · Iteración 08 (excepcional):** fotos 2 a 4 del Hero del Inicio reemplazadas (escritorio 2752×1536 y verticales de
+  1080×1920 y 540 px, §13), contraste del Hero remedido con `/60` y excepción D-09-I08 del enlace activo del header (§2.10, §11.7) y 2 `alt` con Valdivia (§14.9).
```

## `_planificacion/README.md`

### Propuesta de edición — `_planificacion/README.md` (1 de 5)

**Sección:** §12, fila DT-35

**Motivo:** La frase «El peso de las fotos 2 a 4 del carrusel quedó resuelto (It. 02 y 05)» queda desactualizada: la It. 08 cambió
esas fotos (escritorio 262.560 a 302.478 B, ≤ 300 KiB; se piden después de `load`).

```diff
@@ -256,1 +256,1 @@
-| DT-35 | … **No se da por resuelta:** falta la certificación de la It. 07. El peso de las fotos 2 a 4 del carrusel quedó resuelto (It. 02 y 05). | Media | Épica 11 · It. 07 (certificación) |
+| DT-35 | … **No se da por resuelta:** falta la certificación de la It. 07. Las fotos 2 a 4 del carrusel se reemplazaron en la It. 08 (escritorio de 262.560 a 302.478 B, ≤ 300 KiB; se piden después de `load`, no afectan el CLS inicial). | Media | Épica 11 · It. 07 (certificación) |
```

> La fila es muy larga: la elipsis `…` representa el texto intermedio, que no cambia. Solo se reemplaza la última oración de la
> descripción.

### Propuesta de edición — `_planificacion/README.md` (2 de 5)

**Sección:** §12, fila DT-49

**Motivo:** Cifras del Inicio con las fotos de la It. 08.

```diff
@@ -270,1 +270,1 @@
-| DT-49 | … Inicio: 24 de 24 escenas, mínimos 4,62:1 y 3,11:1 [render + medido]. Antecedente: …
+| DT-49 | … Inicio: 24 de 24 escenas, mínimos 4,62:1 y 3,11:1 [render + medido]; remedido en la It. 08 con las fotos 2 a 4 nuevas (10-12-2026): 24 de 24 escenas, mínimos 4,26:1 contra el botón, 3,82:1 contra el entorno y 10,23:1 contra la separación [render + medido]. Antecedente: …
```

> Solo se inserta el texto tras «[render + medido]» del Inicio; el resto de la fila no cambia.

### Propuesta de edición — `_planificacion/README.md` (3 de 5)

**Sección:** §12, fila DT-56

**Motivo:** `index.astro:61` ya no es el texto aprobado en la It. 06: es el `alt` nuevo de la foto 4, aprobado por la clienta el
10-12-2026.

```diff
@@ -277,1 +277,1 @@
-| DT-56 | … y `alt` de planes en `suscripcion-floral.astro:211` y `:269`. `index.astro:61` queda fuera (texto aprobado). | Baja | Épica 11 · It. 07 o posterior (opcional) |
+| DT-56 | … y `alt` de planes en `suscripcion-floral.astro:211` y `:269`. `index.astro:39`, `:50` y `:61` (fotos 2 a 4 del Hero, It. 08) quedan fuera (textos aprobados por la clienta el 10-12-2026). | Baja | Épica 11 · It. 07 o posterior (opcional) |
```

### Propuesta de edición — `_planificacion/README.md` (4 de 5)

**Sección:** §12, nueva fila DT-62 (después de la última fila de la tabla)

**Motivo:** Excepción D-09-I08 aceptada por el desarrollador (10-12-2026). Si las filas DT-57 a DT-61 de la It. 07 aún no están
aplicadas, esta va después de ellas.

```diff
@@ -277,1 +277,2 @@
 | DT-56 | … | Baja | Épica 11 · It. 07 o posterior (opcional) |
+| DT-62 | Enlace activo del header bajo el mínimo AA sobre la foto 4 del Hero, en tema claro, de 1024 a 1280 px (transitorio: solo mientras se muestra esa foto). Medido en la Épica 11 · It. 08 (10-12-2026, `scripts/medir-contraste-it04.mjs`): 4,17:1 a 1024×768 y 4,39:1 a 1280×800 (`text-primary` sobre `bg-surface/80` con desenfoque y follaje oscuro detrás); en tema oscuro pasa (mínimo 4,54:1) y con las fotos 1 a 3 pasa en ambos temas. Excepción D-09-I08 aceptada por el desarrollador; sin cambios en `SiteHeader.astro`. | Baja | Épica 12 (tema vino-oro, redefine la paleta del header) |
```

### Propuesta de edición — `_planificacion/README.md` (5 de 5)

**Sección:** §13 Historial de esta carpeta

**Motivo:** Fila de la It. 08.

```diff
@@ -297,1 +297,2 @@
 | 09-12-2026  | Épica 11 · It. 06: sello de origen de Valdivia y textos con voz del sur; DT-42 completada (los `alt` de la Galería del Inicio no describían su foto); se registran DT-54 a DT-56. |
+| 10-12-2026  | Épica 11 · It. 08 (excepcional): fotos 2 a 4 del Hero del Inicio reemplazadas; DT-49 remedida en el Inicio; DT-35 y DT-56 actualizadas; se registra DT-62 (excepción D-09-I08 del enlace activo del header sobre la foto 4). |
```
