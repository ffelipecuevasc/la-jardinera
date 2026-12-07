# Propuestas -/+ del cierre de la Iteración 01 (Épica 11)

**Fecha:** 07-12-2026 · **Agente:** Claude Code · **Archivos protegidos:** `README.md` y `_planificacion/README.md`

**Bloques:** 3 (2 de `README.md` y 1 de `_planificacion/README.md`). Cada línea `-` es idéntica a la del repositorio en el número de línea indicado (comprobado con un script); el encabezado `@@ -L,n +L,m @@` da la línea de inicio. La hoja de ruta de `README.md` §15 no se toca: la Épica 11 sigue abierta.

### Propuesta de edición — `README.md` (1 de 3)

**Sección:** §4 Stack tecnológico (fila «Tipografías»)

**Motivo:** Noto Serif Display se suma a las familias autoalojadas (Épica 11 · It. 01).

```diff
@@ -59,1 +59,1 @@
-| Tipografías            | Noto Serif y Montserrat                      | Autoalojadas en `public/fonts/` (WOFF2 variables, SIL OFL) |
+| Tipografías            | Noto Serif Display, Noto Serif y Montserrat  | Autoalojadas en `public/fonts/` (WOFF2 variables, SIL OFL) |
```

### Propuesta de edición — `README.md` (2 de 3)

**Sección:** §5 Estructura del repositorio (`public/fonts/`)

**Motivo:** La carpeta suma `noto-serif-display-v29-latin.woff2`, su cursiva y `OFL-noto-serif-display.txt`.

```diff
@@ -85,1 +85,1 @@
-│   ├── fonts/                 # Montserrat y Noto Serif (WOFF2 variables) y sus licencias OFL
+│   ├── fonts/                 # Montserrat, Noto Serif y Noto Serif Display (WOFF2) y sus licencias OFL
```

### Propuesta de edición — `_planificacion/README.md` (3 de 3)

**Sección:** §12 Registro de deuda técnica abierta (fila DT-35)

**Motivo:** DT-35 queda corregida en código, sin darla por resuelta hasta confirmarla con PageSpeed y con red limitada.

```diff
@@ -256,1 +256,1 @@
-| DT-35 | CLS móvil intermitente del Inicio: 0,06253 en 1 de cada 3 a 6 corridas (It. 04 c3 y cierre de la It. 06 c3, `1298842a`), elemento `section#titular > div.relative`, causa medida «Web font loaded» de `noto-serif-italic-v33-latin.woff2` (`font-display: swap`). Queda bajo el umbral de D-01 (≤ 0,1) y bajo el 0,074 de D-04 de la Épica 10 · It. 03, por eso no se corrige en la Épica 10 (decisión del desarrollador, 02-12-2026). Corrección candidata: `size-adjust` u otro ajuste de la cursiva de Noto Serif, con medición propia. El peso de las fotos 2 a 4 del carrusel quedó resuelto (It. 02 y 05). | Media | Épica 11 · It. 01 (verificación en la It. 02 y la It. 07) |
+| DT-35 | **Corregida en código, pendiente de confirmar con PageSpeed (Épica 11 · It. 02) y con red limitada** (07-12-2026, Épica 11 · It. 01, commit `35f0425`). CLS móvil intermitente del Inicio: 0,06253 en 1 de cada 3 a 6 corridas (It. 04 c3 y cierre de la It. 06 c3, `1298842a`), elemento `section#titular > div.relative`, causa medida «Web font loaded» de `noto-serif-italic-v33-latin.woff2` (`font-display: swap`). Queda bajo el umbral de D-01 (≤ 0,1) y bajo el 0,074 de D-04 de la Épica 10 · It. 03, por eso no se corrige en la Épica 10 (decisión del desarrollador, 02-12-2026). Corrección aplicada: respaldo métrico `Noto Serif Display Fallback` (`size-adjust` de 118 % en 400, 121,5 % en 500 y 111,9 % en la cursiva) entre Noto Serif Display y `serif`, y `preload` de la cursiva de Display solo en el Inicio. Verificación determinista [render]: con el respaldo ajustado el titular y la tarjeta del Inicio miden igual que en el estado final en 320, 360, 412, 768, 1024 y 1280 px y en 740×360; sin ajuste, el titular salta de 2 a 1 línea en 412 px (el viewport de PageSpeed móvil). **No se da por resuelta:** falta confirmarla con PageSpeed (Tarea 0 de la It. 02 y It. 07) y con la red limitada (lección 8 de la Épica 10). El peso de las fotos 2 a 4 del carrusel quedó resuelto (It. 02 y 05). | Media | Épica 11 · It. 02 (confirmación con PageSpeed) e It. 07 |
```
