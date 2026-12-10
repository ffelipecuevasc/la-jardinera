# Propuestas -/+ de la Épica 11 · Iteración 07 (cierre de la épica)

**Fecha:** 10-12-2026 · **Agente:** Claude Code · **No se aplica nada:** las aplica el desarrollador.

**Bloques:** 17 (8 para `DESIGN.md`, 7 para `_planificacion/README.md` y 2 para `README.md`). Las líneas `-` y de contexto son
idénticas a las del archivo en el número de línea del encabezado `@@ -L,n` (leídas el 10-12-2026, `HEAD` `c66f1bd`). Los
encabezados usan los números **originales**: aplicar cada archivo **de abajo hacia arriba** (del último bloque al primero) para que
no se corran. Solo el bloque 8 de 8 de `DESIGN.md` toca la última línea del archivo (858, sin salto final): agrega una línea después
de ella, precedida de un salto de línea.

## `DESIGN.md`

### Propuesta de edición — `DESIGN.md` (1 de 8)

**Sección:** §2.4 Marca, fila `primary-fixed`
**Motivo:** Desde la It. 03 (Inicio) y la It. 05 (Suscripción), los botones de pausa usan `ring-neutral-50` (DT-49); `primary-fixed`
sigue en los anillos de los botones y enlaces del Hero del Inicio (`index.astro:82`, `:91`, `:107`) y de las tarjetas del carrusel de
la Galería (`galeria.astro:515` a `:587`).

```diff
@@ -137,1 +137,1 @@
-| `primary-fixed`            | `#B4F1C1` | Estático   | Extremo del degradado en oscuro, precios en oscuro, anillos de foco sobre foto. |
+| `primary-fixed`            | `#B4F1C1` | Estático   | Extremo del degradado en oscuro, precios en oscuro y anillos de foco de los botones y enlaces del Hero del Inicio y de las tarjetas del carrusel de la Galería. No en los botones de pausa (`ring-neutral-50`, DT-49). |
```

### Propuesta de edición — `DESIGN.md` (2 de 8)

**Sección:** §2.7 Patrón B, excepción D-A
**Motivo:** El Escenario 1 de la It. 07 pide que ningún bloque oscuro sea más claro que `surface-container-high`; el banner y la
franja en `primary-brand` sólido lo superan (≈ 1,52× de luminancia, medición de la Fase 2). Excepción aceptada.

```diff
@@ -176,2 +176,5 @@
   `bg-primary-brand text-neutral-50` + `.bg-brillo` + `.bg-noise`, sin variantes `dark:`; títulos y párrafos `text-neutral-50`, íconos
   de trazo `w-8 h-8` sin medallón y sin píldoras (D-01-I05). Sin tallos: solapaban el texto entre 1024 y 1040 px. Mínimo medido 4,58:1.
+  **Excepción D-A (Épica 11 · It. 07):** en tema oscuro, el banner y la franja (`primary-brand` sólido) quedan ≈ 1,52× más claros que
+  `surface-container-high`, contra la regla del modo oscuro diseñado. Se aceptan por identidad de marca; su texto pasa AA en oscuro
+  (banner: 49 mediciones, 0 fallas, mínimo 4,71:1 en el párrafo).
```

### Propuesta de edición — `DESIGN.md` (3 de 8)

**Sección:** §2.10, criterio del anillo de foco
**Motivo:** Cifra oficial de DT-49 en Suscripción Floral, medida con Tab real (Fase 2 de la It. 07, 24 escenas).

```diff
@@ -261,2 +261,4 @@
 real enfocado, su borde suavizado la baja a 2,51–2,82:1 en 8 de 24 escenas (todas a 360×740; It. 08), por eso la medida oficial es la corona.
 
+**Hero de Suscripción Floral (DT-49, Épica 11 · It. 07):** mismo criterio, con Tab real y `:focus-visible` confirmado en 24 escenas
+(360×740, 768×1024 y 1280×800 × 4 fotos × 2 temas): mínimos **3,57:1 contra la corona** y **4,11:1 contra el botón**; 0 escenas bajo 3:1.
```

### Propuesta de edición — `DESIGN.md` (4 de 8)

**Sección:** §5, nota 5
**Motivo:** No hay `✦` en el sitio desde la It. 05b (§11.1); la nota queda resuelta.

```diff
@@ -370,2 +370,2 @@
-5. **Rombo ✦ en `text-secondary`** sobre fondo oscuro: bajo contraste (decorativo). Algunas instancias no llevan
-   `aria-hidden="true"`.
+5. **Rombo ✦ en `text-secondary` (resuelto en la Épica 11 · It. 05b, 09-12-2026):** reemplazado por la `Ramita` (§11.1); 0 `✦`
+   en `src/` y `_site/`.
```

### Propuesta de edición — `DESIGN.md` (5 de 8)

**Sección:** §11.6 Tarjetas de planes (Suscripción)
**Motivo:** La cifra de la corona (4,23:1) se midió sin Tab real; la oficial con Tab real es 3,57:1 (corona) y 4,11:1 (botón).

```diff
@@ -652,2 +652,3 @@
 en la tarjeta; botón de pausa de 56 px (`w-14 h-14 bg-dark-background/65`) con el anillo del Inicio sobre un círculo de 36 px (DT-49): 168
-mediciones con las 4 fotos y sus variantes, mínimos 5,03:1 (capa interior), 4,23:1 (corona) y 4,11:1 (ícono). Variantes `hero-N-movil-828.webp`
+mediciones con las 4 fotos y sus variantes, mínimos 5,03:1 (capa interior) y 4,11:1 (ícono); anillo real enfocado con Tab (It. 07, 24 escenas):
+3,57:1 contra la corona y 4,11:1 contra el botón (§2.10). Variantes `hero-N-movil-828.webp`
```

### Propuesta de edición — `DESIGN.md` (6 de 8)

**Sección:** §13, isotipo y favicon
**Motivo:** Los 4 WebP del logotipo completo se retiraron en la It. 07 (`8800453`).

```diff
@@ -776,2 +776,2 @@
-  Se generan con `node scripts/optimizar-imagenes.mjs isotipo`, `iconos-navegador` y `favicon`. Los WebP del logotipo
-  completo (`-88`/`-132`) quedan sin uso.
+  Se generan con `node scripts/optimizar-imagenes.mjs isotipo`, `iconos-navegador` y `favicon`. Los WebP del logotipo
+  completo (`-88`/`-132`) se retiraron en la Épica 11 · It. 07; en `public/logos/` quedan los PNG originales (fuente del script).
```

### Propuesta de edición — `DESIGN.md` (7 de 8)

**Sección:** §11.1 / header (logotipo de 44 px) — sin bloque: el header no tiene fila de alto del logotipo en `DESIGN.md`; el cambio
`min-h-11` (`8800453`) se registra solo en §15 (bloque 8).

### Propuesta de edición — `DESIGN.md` (8 de 8)

**Sección:** §15 Registro de cambios
**Motivo:** Entrada de la It. 07 (cierre de la épica).

```diff
@@ -858,1 +858,2 @@
   1080×1920 y 540 px, §13), contraste del Hero remedido con `/60` y excepción D-09-I08 del enlace activo del header (§2.10, §11.7) y 2 `alt` con Valdivia (§14.9).
+- **Épica 11 · Iteración 07 (cierre):** foco al cruzar a escritorio (DT-32, §9.2), enlace del logotipo con `min-h-11` y botón de la 404 con `dark:text-on-primary` (AA en oscuro); excepción D-A del banner y la franja en oscuro (§2.7); DT-49 de Suscripción con Tab real, 3,57 / 4,11:1 (§2.10, §11.6); `primary-fixed` según su uso real (§2.4); nota del `✦` resuelta (§5); WebP del logotipo completo retirados (§13). Producción: móvil 97 a 100 y escritorio 100, CLS 0.
```

## `_planificacion/README.md`

### Propuesta de edición — `_planificacion/README.md` (1 de 7)

**Sección:** §12, DT-27
```diff
@@ -248,1 +248,1 @@
-| DT-27 | **Corregida en código; medición en la It. 07** (09-12-2026, Épica 11 · It. 05, D-02-I05). Variantes `hero-1` a `hero-4` de 828 × 1366 (recorte central, mismo encuadre) con `<picture>` bajo 768 px en vertical: bytes del hero a 360 px 457.404 → 175.830 B en la primera vista y 842.040 → 331.514 B las 4 [medido]; PageSpeed de la vista previa `a33e5698`, Suscripción móvil 100 / 98 / 100 (mediana 100, LCP 1,9 s) frente a 91 (LCP 3,5 s) en la It. 04 [medido]. Antecedente: 82 / 82 / 82 en producción tras la fusión de la Épica 10 (LCP 4.654 ms); causa: `hero-1` de 2752 px sin versión móvil y `hero-2` (306.074 B) pedido en el `load`. | Media | Corregida en código; medición en la Épica 11 · It. 07 |
+| DT-27 | ✅ **Resuelta** (10-12-2026, Épica 11 · It. 07, producción). Suscripción Floral móvil 99 / 99 / 99 (1 análisis independiente; c2 y c3 en caché), LCP 2.188 ms con `hero-1-movil-828.webp`, frente a 82 y 4.654 ms al cierre de la Épica 10 [medido]. Corrección: variantes `hero-1` a `hero-4` de 828 × 1366 con `<picture>` bajo 768 px en vertical (Épica 11 · It. 05, D-02-I05). | Media | Resuelta (Épica 11 · It. 05 y 07) |
```

### Propuesta de edición — `_planificacion/README.md` (2 de 7)

**Sección:** §12, DT-32
```diff
@@ -253,1 +253,1 @@
-| DT-32 | Al cruzar a ≥ 1024 px con el foco en un enlace del panel móvil, el enlace se oculta y el foco queda en `body` (H-13, Épica 09 · It. 03; ya ocurría antes). | Baja | Épica 11 · It. 07 |
+| DT-32 | ✅ **Resuelta** (09-12-2026, Épica 11 · It. 07, `18fce1c`). Al cruzar a ≥ 1024 px con el foco en el panel móvil, `navigation.js` lo pasa al enlace equivalente de la barra de escritorio o, desde la hamburguesa o sin equivalente, al botón de tema; antes quedaba en `body` [código + render]. El caso inverso (1280 → 768 px) queda en DT-57. | Baja | Resuelta (Épica 11 · It. 07) |
```

### Propuesta de edición — `_planificacion/README.md` (3 de 7)

**Sección:** §12, DT-35
```diff
@@ -256,1 +256,1 @@
-| DT-35 | **Confirmada con red limitada (3 corridas, sin Layout Shift sobre `#titular`); sigue abierta, certificación en la It. 07** (07-12-2026, Épica 11 · It. 01, commit `35f0425`; PageSpeed de la It. 02 el 07-12-2026). CLS móvil intermitente del Inicio: 0,06253 en 1 de cada 3 a 6 corridas (It. 04 c3 y cierre de la It. 06 c3, `1298842a`), elemento `section#titular > div.relative`, causa medida «Web font loaded» de `noto-serif-italic-v33-latin.woff2` (`font-display: swap`). Queda bajo el umbral de D-01 (≤ 0,1) y bajo el 0,074 de D-04 de la Épica 10 · It. 03, por eso no se corrige en la Épica 10 (decisión del desarrollador, 02-12-2026). Corrección aplicada: respaldo métrico `Noto Serif Display Fallback` (`size-adjust` de 118 % en 400, 121,5 % en 500 y 111,9 % en la cursiva) entre Noto Serif Display y `serif`, y `preload` de la cursiva de Display solo en el Inicio. Verificación determinista [render]: con el respaldo ajustado el titular y la tarjeta del Inicio miden igual que en el estado final en 320, 360, 412, 768, 1024 y 1280 px y en 740×360; sin ajuste, el titular salta de 2 a 1 línea en 412 px (el viewport de PageSpeed móvil). PageSpeed en la vista previa de la It. 01 (Épica 11 · It. 02, Lighthouse 13.7.0): CLS 0 en 6 de 6 corridas móviles y 3 de 3 de escritorio, con 4 y 2 mediciones independientes (las demás, en caché) [medido]; seis corridas en 0 no prueban que el defecto desapareció. Red limitada (Épica 11 · It. 03, 08-12-2026, hecha por el desarrollador en Chrome DevTools: Fast 3G, caché desactivada, CPU 4×, 360×740 y 1280×800, 3 corridas): sin Layout Shift sobre `section#titular`; el titular mantuvo 2 líneas a 360 px y 1 línea a 1280 px sin saltar al llegar la fuente y «La Jardinera» no se partió; DevTools no mostró un valor numérico de CLS [informado]. **No se da por resuelta:** falta la certificación de la It. 07. Las fotos 2 a 4 del carrusel se reemplazaron en la It. 08 (escritorio de 262.560 a 302.478 B, ≤ 300 KiB; se piden después de `load`, no afectan el CLS inicial). | Media | Épica 11 · It. 07 (certificación) |
+| DT-35 | ✅ **Resuelta** (certificada el 10-12-2026, Épica 11 · It. 07, producción). CLS del Inicio 0 en las 3 corridas móviles (1 análisis independiente) y en las 3 de escritorio (2 análisis); 0 apariciones de «Web font loaded» en los 6 JSON [medido]. Antes: 0,06253 intermitente por `noto-serif-italic-v33-latin.woff2` (`font-display: swap`). Corrección: respaldo métrico `Noto Serif Display Fallback` y `preload` de la cursiva de Display solo en el Inicio (Épica 11 · It. 01, `35f0425`); vistas previas de las It. 02, 07 y 08 y red limitada de la It. 03 sin desplazamientos. Reserva: el defecto era intermitente y la certificación tiene pocos análisis independientes. | Media | Resuelta (Épica 11 · It. 01 y 07) |
```

### Propuesta de edición — `_planificacion/README.md` (4 de 7)

**Sección:** §12, DT-43 (agrega la certificación de producción al final de la descripción)
```diff
@@ -264,1 +264,1 @@
-| DT-43 | ✅ **Resuelta** (08-12-2026, Épica 11 · It. 02, D-09 y D-07-I02). Los íconos del navegador se rehicieron con el isotipo, con los mismos nombres y rutas y sin cambios en `BaseLayout.astro` [medido]: `icono-192.png` 38.723 → 28.893 B (−9.830 B, −25,4 %) y `apple-touch-icon.png` 26.759 → 20.290 B (−6.469 B, −24,2 %), ambos con la caja `{ left: 106, top: 0, width: 3275, height: 2379 }`. `favicon.ico` 2.678 → 2.823 B (+145 B, +5,4 %, no es ahorro): usa el recorte cerrado `{ left: 681, top: 0, width: 2379, height: 2379 }` para que se lea a 16 px. Limitación conocida: en una pestaña oscura los tallos del favicon se ven poco (tinta oscura del logotipo original; `DESIGN.md` §5, candidato de deuda). Respaldo del «antes» en `referencia/e11-it02-originales/`. Hallazgo de la Épica 10 · Iteración 02. | Baja | Resuelta (Épica 11 · It. 02) |
+| DT-43 | ✅ **Resuelta** (08-12-2026, Épica 11 · It. 02, D-09 y D-07-I02). Los íconos del navegador se rehicieron con el isotipo, con los mismos nombres y rutas y sin cambios en `BaseLayout.astro` [medido]: `icono-192.png` 38.723 → 28.893 B (−9.830 B, −25,4 %) y `apple-touch-icon.png` 26.759 → 20.290 B (−6.469 B, −24,2 %), ambos con la caja `{ left: 106, top: 0, width: 3275, height: 2379 }`. `favicon.ico` 2.678 → 2.823 B (+145 B, +5,4 %, no es ahorro): usa el recorte cerrado `{ left: 681, top: 0, width: 2379, height: 2379 }` para que se lea a 16 px. Limitación conocida: en una pestaña oscura los tallos del favicon se ven poco (tinta oscura del logotipo original; `DESIGN.md` §5, candidato de deuda). Respaldo del «antes» en `referencia/e11-it02-originales/`. Hallazgo de la Épica 10 · Iteración 02. **Certificada en la It. 07 (10-12-2026):** 2.823 / 28.893 / 20.290 B en `public/` y `_site/`; Lighthouse no pide estos íconos (0 apariciones en los 30 JSON de producción) [medido]. | Baja | Resuelta (Épica 11 · It. 02; certificada en la It. 07) |
```

### Propuesta de edición — `_planificacion/README.md` (5 de 7)

**Sección:** §12, DT-49, DT-50 y DT-52
```diff
@@ -270,4 +270,4 @@
-| DT-49 | **Corregida en código; verificación en la It. 07** (Inicio: 08-12-2026, Épica 11 · It. 03; Suscripción Floral: 09-12-2026, It. 05, D-03-I05). Anillo `ring-neutral-50` con `ring-offset-dark-background` sobre un círculo de 36 px. En Suscripción el botón mide 56 px (`w-14 h-14 bg-dark-background/65`) para que la corona de 22 a 27 px quede sobre su fondo, como la píldora del Inicio: 168 mediciones (7 viewports × 4 fotos con sus variantes móviles × 2 temas), mínimos 5,03:1 contra la capa interior, 4,23:1 contra la corona y 4,11:1 el ícono [medido]. Con 44 px y halo, la corona caía sobre la foto (1,03 a 2,98:1). Inicio: 24 de 24 escenas, mínimos 4,62:1 y 3,11:1 [render + medido]; remedido en la It. 08 con las fotos 2 a 4 nuevas (10-12-2026): 24 de 24 escenas, mínimos 4,26:1 contra el botón, 3,82:1 contra el entorno y 10,23:1 contra la separación [render + medido]. Antecedente: `ring-primary-fixed` daba 1,00 a 3,09:1 contra fotos claras (bitácora de la Épica 10 · It. 05, §4.2). | Baja | Corregida en código; verificación en la Épica 11 · It. 07 |
-| DT-50 | ✅ **Resuelta en código** (09-12-2026, Épica 11 · It. 04); verificación en la It. 07. Las 4 flechas de la Galería del Inicio pasan a `w-12 h-12 shrink-0` y los botones de reseñas a `w-11 h-11 shrink-0`: en render miden 48 × 48 y 44 × 44 px en los 7 viewports y en 390 px, en modo claro [render]. Antecedente: Enlaces solo de ícono de «Imágenes de nuestros ramos» (Inicio): `w-10 h-10`, y en render miden 40 × 40, 36 × 40, 30 × 40 y 40 × 40 px a 1280 px (`flex` los encoge); bajo los 44 px de `AGENTS.md` §5, regla 10. PageSpeed no lo marca (`target-size` usa 24 px). Hallazgo de la Épica 10 · It. 06. | Media | Resuelta en código; verificación en la Épica 11 · It. 07 |
+| DT-49 | ✅ **Resuelta** (verificada el 10-12-2026, Épica 11 · It. 07). Anillo `ring-neutral-50` con `ring-offset-dark-background` sobre un círculo de 36 px (Inicio: It. 03; Suscripción Floral: It. 05, botón de 56 px). Cifras oficiales con Tab real y `:focus-visible`: Inicio (It. 08, fotos nuevas) 24 de 24 escenas, mínimos 4,26:1 contra el botón, 3,82:1 contra el entorno y 10,23:1 contra la separación; Suscripción Floral (It. 07) 24 de 24 escenas, mínimos 3,57:1 contra la corona y 4,11:1 contra el botón (reemplaza el 4,23:1 de la It. 05, medido sin Tab) [render + medido]. Antecedente: `ring-primary-fixed` daba 1,00 a 3,09:1 contra fotos claras. | Baja | Resuelta (Épica 11 · It. 03, 05 y 07) |
+| DT-50 | ✅ **Resuelta** (verificada el 10-12-2026, Épica 11 · It. 07). Las 4 flechas de la Galería del Inicio (`w-12 h-12 shrink-0`) miden 48 × 48 px en 320×640, 360×800, 412×915, 768×1024, 740×360, 1024×768 y 1280×800 [render + medido]; botones de reseñas 44 × 44 (It. 04). Antecedente: 30 a 40 px a 1280 px con `w-10 h-10` (Épica 10 · It. 06). | Media | Resuelta (Épica 11 · It. 04 y 07) |
 | DT-51 | `email-decode.min.js` (`/cdn-cgi/scripts/…/cloudflare-static/`) inyectado solo en el dominio propio, no en las vistas previas: ~1.245 B, prioridad Medium, termina entre 120 y 196 ms, antes del LCP, sin bloqueo del render y sin efecto en las metas (hallazgo del cierre de la Épica 10, 03-12-2026, Anexo B de `bitacora-cierre-epica-10.md`). No es código del repositorio. Causa probable [inferido]: *Email Address Obfuscation* (Scrape Shield) de Cloudflare; con esa función, los correos pueden verse como «[email protected]» sin JavaScript. Desactivarla es una decisión del desarrollador en el panel de Cloudflare. | Baja | Por decidir |
-| DT-52 | En el carrusel de Servicios bajo 768 px, Chrome no re-centra con Tab una tarjeta que ya asoma parcialmente (la 2.ª y la 4.ª); sí lo hace con las ocultas, y la última es alcanzable por snap (`scrollLeft` 814). El foco no queda oculto, así que no incumple WCAG 2.4.11. Corregirlo exige JS fuera del alcance de la It. 04. | Baja | Épica 11 · It. 07 |
+| DT-52 | En el carrusel de Servicios bajo 768 px, Chrome no re-centra con Tab una tarjeta que ya asoma parcialmente (la 2.ª y la 4.ª); sí lo hace con las ocultas, y la última es alcanzable por snap (`scrollLeft` 814). El foco no queda oculto, así que no incumple WCAG 2.4.11. Corregirlo exige JS fuera del alcance de la It. 04. No se corrigió en la It. 07. | Baja | Por decidir |
```

### Propuesta de edición — `_planificacion/README.md` (6 de 7)

**Sección:** §12, filas nuevas DT-57 a DT-61 (antes de DT-62)
```diff
@@ -277,2 +277,7 @@
 | DT-56 | Textos alternativos con adjetivos de calidad o genéricos (opcional): `galeria.astro:99-100` («de autor»), `:123-124` («elegante»), `:306-307` («fino»), `:318-319` («romántico»), `:342-343` («contemporáneo», «exclusivo») y `suscripcion-floral.astro:349` («exuberante»); `aria-label` de video genéricos en `galeria.astro:87`, `:111`, `:135`, `:184`, `:233`, `:539` y `:551`, y `alt` de planes en `suscripcion-floral.astro:211` y `:269`. `index.astro:39`, `:50` y `:61` (fotos 2 a 4 del Hero, It. 08) quedan fuera (textos aprobados por la clienta el 10-12-2026). | Baja | Épica 11 · It. 07 o posterior (opcional) |
+| DT-57 | Al pasar de 1280 a 768 px con el foco en la barra de escritorio, el foco cae en `body` (dirección contraria a DT-32). Hallazgo de la Épica 11 · It. 07. | Baja | Por decidir |
+| DT-58 | Enlaces del footer de 20 a 29 px de alto en móvil, bajo los 44 px de `AGENTS.md` §5, regla 10 (mismas clases que en `600356d`; preexistente). Hallazgo de la Épica 11 · It. 07. | Baja | Por decidir |
+| DT-59 | Tarjetas colapsadas del acordeón de la Galería de 33 a 40 px de ancho a 320 y 360 px (preexistente). Hallazgo de la Épica 11 · It. 07. | Baja | Por decidir |
+| DT-60 | Efectos sin alternativa de movimiento reducido (`DESIGN.md` §12.4): zoom y flecha al pasar el cursor, desplazamiento suave de las reseñas y barrido de la View Transition (preexistentes). Hallazgo de la Épica 11 · It. 07. | Baja | Por decidir |
+| DT-61 | Regresión global de la Épica 11 · It. 07 (Tarea 4): 5 de los 7 viewports no tienen captura de referencia de la It. 01; en el Hero del Inicio, las fotos 2 a 4 tienen como referencia las capturas «después» de la It. 08. | Baja | Registro (sin acción) |
 | DT-62 | Enlace activo del header bajo el mínimo AA sobre la foto 4 del Hero, en tema claro, de 1024 a 1280 px (transitorio: solo mientras se muestra esa foto). Medido en la Épica 11 · It. 08 (10-12-2026, `scripts/medir-contraste-it04.mjs`): 4,17:1 a 1024×768 y 4,39:1 a 1280×800 (`text-primary` sobre `bg-surface/80` con desenfoque y follaje oscuro detrás); en tema oscuro pasa (mínimo 4,54:1) y con las fotos 1 a 3 pasa en ambos temas. Excepción D-09-I08 aceptada por el desarrollador; sin cambios en `SiteHeader.astro`. | Baja | Épica 12 (tema vino-oro, redefine la paleta del header) |
```

### Propuesta de edición — `_planificacion/README.md` (7 de 7)

**Sección:** §13 Historial de esta carpeta
```diff
@@ -299,1 +299,2 @@
 | 10-12-2026  | Épica 11 · It. 08 (excepcional): fotos 2 a 4 del Hero del Inicio reemplazadas; DT-49 remedida en el Inicio; DT-35 y DT-56 actualizadas; se registra DT-62 (excepción D-09-I08 del enlace activo del header sobre la foto 4). |
+| 10-12-2026  | Épica 11 · It. 07 (cierre): DT-27, DT-32, DT-35, DT-49 y DT-50 resueltas y DT-43 certificada en producción; DT-52 pasa a «Por decidir»; se registran DT-57 a DT-61. |
```

## `README.md`

### Propuesta de edición — `README.md` (1 de 2)

**Sección:** §5 Estructura del repositorio
**Motivo:** `public/logos/` ya no tiene el logotipo en WebP sino el isotipo, los íconos del navegador y los PNG originales; los
componentes de marca y de sección (It. 02, 04, 05b y 06) y `src/assets/marca/` no figuran.

```diff
@@ -88,1 +88,1 @@
-│   ├── logos/                 # Logotipo de La Jardinera (variante clara y blanca)
+│   ├── logos/                 # Isotipo (claro y blanco), íconos del navegador y PNG originales del logotipo
@@ -93,1 +93,2 @@
-│   ├── components/            # SiteHeader, SiteFooter y SeoHead; secciones/ con FranjaBeneficios
+│   ├── components/            # SiteHeader, SiteFooter y SeoHead; secciones/ (EncabezadoSeccion, FranjaBeneficios) y marca/ (Ramita, IlustracionTallos, SelloOrigen)
+│   ├── assets/marca/          # SVG de marca en línea (sello-valdivia.svg)
```

### Propuesta de edición — `README.md` (2 de 2)

**Sección:** §15 Hoja de ruta
```diff
@@ -245,2 +245,5 @@
 4. **Épica 10 — Rendimiento y calidad Lighthouse** (completada con reservas, 02-12-2026): imágenes, fuentes, videos, hero de Suscripción Floral y accesibilidad, medidos con PageSpeed Insights; queda la brecha de Suscripción Floral móvil.
+5. **Épica 11 — Refinamiento visual** (completada con reservas, 10-12-2026): iteraciones 01 a 08 (con la 05b y la 08 excepcional):
+   tipografía Display, isotipo e íconos, Hero del Inicio, banner y reseñas, Servicios y Suscripción, Galería, Contacto y 404, sello de
+   origen de Valdivia, nuevas fotos del Hero y cierre con modo oscuro y accesibilidad. Producción: móvil 97 a 100 y escritorio 100.
 
```
