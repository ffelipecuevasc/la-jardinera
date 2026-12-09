# Propuestas -/+ de la Épica 11 · Iteración 03

**Fecha:** 08-12-2026 · **Agente:** Claude Code. Archivos protegidos: **no se aplica nada**; los aplica el desarrollador.

**Bloques:** 2 para `tailwind.config.js` (BOM, CRLF, termina en `}` **sin** salto de línea final y así debe quedar). Cada línea `-`
y cada línea de contexto (con un espacio al inicio) es idéntica a la del repositorio en el número de línea del encabezado
`@@ -L,n +L,m @@`, comprobado con un script que aplica los bloques sobre una copia, de abajo hacia arriba. Aplicar de abajo hacia
arriba (primero el bloque 2, después el 1) mantiene válidos los números de línea.

**Alcance:** solo los tokens que usa la tarjeta de vidrio y el control del carrusel de la Iteración 03. Ninguna clase de
Tailwind cambia de valor: los cinco tokens son nuevos y no existe una clase previa con esos nombres. `borderRadius` conserva
`DEFAULT`, `lg` y `xl` tal cual (§4.3 de `DESIGN.md`).

---

## `tailwind.config.js`

### Tokens nuevos

| Token                | Clase           | Valor                                                                        | Uso                                                                 |
|:---------------------|:----------------|:-----------------------------------------------------------------------------|:--------------------------------------------------------------------|
| `borderRadius.glass` | `rounded-glass` | `1.25rem` (20 px)                                                            | **Solo** la tarjeta de vidrio del Hero. Reemplaza a `rounded-3xl` (§11.7). |
| `boxShadow.glass`    | `shadow-glass`  | `inset 0 1px 0 rgb(255 255 255 / 0.12), 0 30px 70px -30px rgb(53 54 58 / 0.6)` | **Solo** la tarjeta de vidrio del Hero. Reemplaza a `shadow-2xl` (§4.4). |
| `maxWidth.hero-glass`| `max-w-hero-glass` | `55rem` (880 px)                                                          | Ancho máximo de la tarjeta de vidrio.                               |
| `maxWidth.hero-copy` | `max-w-hero-copy`  | `34em` (relativo al tamaño de letra del párrafo)                          | Ancho máximo del párrafo del Hero.                                  |
| `spacing.segment`    | `w-segment`     | `1.375rem` (22 px)                                                           | Ancho de cada segmento del control del carrusel (alto de 2 px con `h-0.5`). |

Cinco tokens en cuatro propiedades de Tailwind: `borderRadius`, `boxShadow`, `maxWidth` (dos) y `spacing`.

### Valores que quedan por decidir o verificar

* **D-02-I03 (decidida como punto de partida el 08-12-2026):** brillo interior `0.12` y sombra `0.6`. Se ajustan, si hace falta, tras
  ver la tarjeta en render real; el cambio sería solo de esos dos números.
* **Color de la sombra:** `rgb(53 54 58)` es `neutral-900` (`#35363A`), el color base de las sombras del proyecto (§2.5 y §4.4).
  El valor va escrito en componentes RGB, igual que las sombras del header y del panel móvil de §4.4.
* **Brillo interior en blanco:** `rgb(255 255 255 / 0.12)` es `surface-container-lowest` (`#FFFFFF`, §2.3) con opacidad, el uso
  autorizado sobre fotografía; el `border-white/15` de la tarjeta usa el mismo blanco. Va escrito en RGB dentro del token y no
  como referencia a otro token.
* **`34em`:** es relativo al párrafo (18 px desde `md`, 16 px en móvil): 612 px y 544 px respectivamente. No es lo mismo que
  `max-w-2xl` (672 px) que usa hoy el párrafo.

### Propuesta de edición — `tailwind.config.js` (1 de 2)

**Sección:** `theme.extend.borderRadius` (líneas 153 a 155) y nuevas propiedades `boxShadow` y `maxWidth` justo después.

**Motivo:** radio de 20 px, sombra con desplazamiento real y anchos máximos de la tarjeta de vidrio y de su párrafo (Tareas 1 y 2
de la Iteración 03). Sin valores arbitrarios en el marcado.

```diff
@@ -151,8 +151,15 @@
                 "dark-on-surface-variant": "#BFC5BE",
             },
             borderRadius: {
-                "DEFAULT": "0.125rem", "lg": "0.25rem", "xl": "0.5rem"
+                "DEFAULT": "0.125rem", "lg": "0.25rem", "xl": "0.5rem", "glass": "1.25rem"
             },
+            boxShadow: {
+                "glass": "inset 0 1px 0 rgb(255 255 255 / 0.12), 0 30px 70px -30px rgb(53 54 58 / 0.6)"
+            },
+            maxWidth: {
+                "hero-glass": "55rem",
+                "hero-copy": "34em"
+            },
             spacing: {
                 "space-1": "0.5rem",
                 "space-10": "5rem",
```

### Propuesta de edición — `tailwind.config.js` (2 de 2)

**Sección:** `theme.extend.spacing` (última entrada, línea 170).

**Motivo:** ancho de 22 px de los segmentos del control del carrusel (Tarea 3 de la Iteración 03).

```diff
@@ -167,7 +174,8 @@
                 "space-2": "1rem",
                 "margin-desktop": "2.5rem",
                 "space-3": "1.5rem",
-                "space-4": "2rem"
+                "space-4": "2rem",
+                "segment": "1.375rem"
             },
             fontFamily: {
                 "label-md": ["Montserrat", "sans-serif"],
```
