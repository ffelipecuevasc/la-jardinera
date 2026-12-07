# Propuestas -/+ para las Iteraciones 04 y 05 (Épica 11)

**Fecha:** 07-12-2026 · **Agente:** Claude Code · **Archivos:** `iteracion-04.md` e `iteracion-05.md` de `epica-11-refinamiento-visual/`. No se aplica nada: las aplica el desarrollador.

**Bloques:** 6 (3 de `iteracion-04.md` y 3 de `iteracion-05.md`; los bloques 3 y 6 son OPCIONALES, ver su sección). Cada línea `-` y cada línea de contexto (con un espacio al inicio) es idéntica a la del repositorio en el número de línea del encabezado `@@ -L,n +L,m @@` (comprobado con un script). Aplicar de abajo hacia arriba en cada archivo mantiene válidos los números de línea. IDs de decisión nuevos: `D-02-I04` (It. 04) y `D-04-I05` (It. 05); ninguno existe en la épica.

### Propuesta de edición — `_planificacion/03-planificacion/epicas/epica-11-refinamiento-visual/iteracion-04.md` (1 de 6)

**Sección:** §1.1 Decisiones aplicables (fila nueva)

**Motivo:** Decisión pendiente del desarrollador (siguiente ID libre de la It. 04): si el objetivo es que los botones del banner queden en una sola línea en todos los anchos. No se decide aquí.

```diff
@@ -25,1 +25,2 @@
 | D-01-I04 | Confirmación de la clienta de los textos de la §1.2. | Pendiente; los textos no aprobados se conservan |
+| D-02-I04 | Objetivo de los botones del banner: ¿«Agendar reunión» y «Contactar WhatsApp» deben quedar en una sola línea en todos los anchos (320 a 1280 px)? La It. 01 midió que hoy se parten en 2 líneas a 1280 px. Se decide con el resultado del barrido de la Tarea 0. | Pendiente; lo decide el desarrollador |
```

### Propuesta de edición — `_planificacion/03-planificacion/epicas/epica-11-refinamiento-visual/iteracion-04.md` (2 de 6)

**Sección:** Tarea 0: Estado inicial (punto 4 nuevo)

**Motivo:** Hallazgo del banner del Inicio medido en la It. 01 (bitácora de la It. 01, §5.3, hallazgo 2) y barrido obligatorio con criterio de salida.

```diff
@@ -56,1 +56,8 @@
    1280 px [medido].
+4. **Banner: botones en 2 líneas (hallazgo de la It. 01; bitácora de la It. 01, §5.3, hallazgo 2).** A 1280 px
+   «Agendar Reunión» (205 × 68 px) y «Contactar WhatsApp» (227 × 68 px) se parten en 2 líneas. Con `text-wrap` anulado
+   y el titular con su fuente anterior siguen igual, así que no lo causó la It. 01. Medir el banner con un barrido
+   cada 4 px entre 320 y 1280 px, en claro y oscuro, y registrar en qué anchos cada botón se parte en 2 líneas, con su
+   ancho, su alto y su número de líneas por ancho [medido]. Con ese resultado el desarrollador decide D-02-I04 (§1.1).
+   **Criterio de salida:** el resultado medido del barrido registrado en la bitácora y 0 desbordes horizontales del
+   banner y de la página en todo el barrido.
```

### Propuesta de edición — `_planificacion/03-planificacion/epicas/epica-11-refinamiento-visual/iteracion-04.md` (3 de 6)

**Sección:** Tarea 7: Verificación y registro (punto 6 nuevo; el actual 6 pasa a 7) · **OPCIONAL**

**Motivo:** No existe una tabla de verificación final en esta iteración: la verificación vive en la lista numerada de la Tarea 7 y en los Escenarios de §4. Este bloque agrega el ítem equivalente a la lista. Si prefieres no tocar la Tarea 7, omite este bloque.

```diff
@@ -127,2 +127,5 @@
 5. Árbol de encabezados del Inicio y del footer sin saltos, igual al de la Épica 10 [render].
-6. Bitácora, línea en `estado-actual.md`, propuestas -/+ (`DESIGN.md` §2.7 Patrón C → banner del Inicio en Patrón B,
+6. Banner: repetir el barrido de la Tarea 0 (punto 4) con el texto y los estilos finales (incluido «Contactar por
+   WhatsApp» si D-01-I04 lo aprueba), en claro y oscuro, y compararlo con el de la Tarea 0 [medido]. Resultado
+   conforme a D-02-I04 y 0 desbordes horizontales.
+7. Bitácora, línea en `estado-actual.md`, propuestas -/+ (`DESIGN.md` §2.7 Patrón C → banner del Inicio en Patrón B,
```

### Propuesta de edición — `_planificacion/03-planificacion/epicas/epica-11-refinamiento-visual/iteracion-05.md` (4 de 6)

**Sección:** §1.1 Decisiones aplicables (fila nueva)

**Motivo:** Decisión pendiente del desarrollador (siguiente ID libre de la It. 05) con las opciones, sin elegir, para el desborde de títulos de tarjeta de Servicios entre 1024 y 1100 px.

```diff
@@ -34,1 +34,2 @@
 | D-03-I05 | Forma del anillo de foco del botón de pausa de Suscripción: la misma que fijó D-01-I03 en el Inicio, salvo que las mediciones sobre estas fotos lo impidan. | Pendiente; se confirma con la Tarea 4 |
+| D-04-I05 | Cómo se elimina el desborde de títulos de las tarjetas del catálogo de Servicios entre 1024 y 1100 px (Tarea 0), sin cambiar la estructura de 4 columnas ni el tamaño del token `headline-md` salvo decisión del desarrollador. Opciones, sin elegir: a) ajustar el espacio horizontal de la tarjeta o de la rejilla en ese intervalo; b) permitir el corte de palabra solo en esos títulos (`overflow-wrap` o `hyphens`); c) usar en ese intervalo un token de tamaño ya existente para el título de tarjeta (cambia el tamaño visible en esos anchos); d) cambiar el tamaño del token `headline-md` (propuesta -/+ para `tailwind.config.js` y `DESIGN.md`); e) cambiar el número de columnas en ese intervalo; f) aceptar el desborde, sin recorte, como limitación (D-06-I01 de la It. 01). | Pendiente; lo decide el desarrollador con el barrido de la Tarea 0 |
```

### Propuesta de edición — `_planificacion/03-planificacion/epicas/epica-11-refinamiento-visual/iteracion-05.md` (5 de 6)

**Sección:** Tarea 0: Estado inicial (párrafos nuevos)

**Motivo:** Defecto preexistente de los títulos de tarjeta de Servicios: cita D-06-I01 y la bitácora de la It. 01 sin repetir el análisis, barrido obligatorio y criterio de salida.

```diff
@@ -51,1 +51,14 @@
 Build, SHA-256 del script del tema y capturas de las 5 páginas en los 7 viewports × 2 temas [medido] [render].
+
+**Defecto preexistente: títulos de tarjeta de Servicios (D-06-I01 de la It. 01; bitácora de la It. 01, §5.3 y §7).**
+Con `headline-md` de 25 / 29 px, «Celebraciones» (162,8 px) desborda de 1024 a 1084 px y «Condolencias» (155,6 px) de
+1024 a 1056 px; con la línea base de 24 px ya desbordaban (1024 a 1072 px y 1024 a 1044 px). No se recortan: terminan
+dentro del relleno de la tarjeta. El análisis completo está en esa bitácora y no se repite aquí.
+
+**Barrido obligatorio:** medir cada 4 px entre 1024 y 1100 px, en claro y oscuro, el desborde de los títulos de las
+tarjetas del catálogo, con el ancho de cada palabra y el ancho útil de su título [medido]. Medir solo en 3 anchos dejó
+pasar estas bandas en la It. 01. Con el resultado se presentan las opciones de D-04-I05 (§1.1) al desarrollador, que
+decide.
+
+**Criterio de salida:** 0 desbordes de título en todo el barrido, sin cambiar la estructura de 4 columnas ni el tamaño
+del token `headline-md` sin una decisión del desarrollador.
```

### Propuesta de edición — `_planificacion/03-planificacion/epicas/epica-11-refinamiento-visual/iteracion-05.md` (6 de 6)

**Sección:** Tarea 7: Verificación y registro (punto 4 nuevo; el actual 4 pasa a 5) · **OPCIONAL**

**Motivo:** No existe una tabla de verificación final en esta iteración: la verificación vive en la lista numerada de la Tarea 7 y en los Escenarios de §4. Este bloque agrega el ítem equivalente a la lista. Si prefieres no tocar la Tarea 7, omite este bloque.

```diff
@@ -108,2 +108,5 @@
    acordeón y Lightbox de la Galería, formulario (validación sin enviar), 404 anidada.
-4. Bitácora (con bytes del hero de Suscripción antes y después y la tabla del anillo de foco), propuestas -/+
+4. Servicios: repetir el barrido de la Tarea 0 (cada 4 px entre 1024 y 1100 px, claro y oscuro) con el catálogo final
+   y compararlo con el de la Tarea 0 [medido]. 0 desbordes de título en todo el barrido, con la estructura de 4
+   columnas y el token `headline-md` según D-04-I05.
+5. Bitácora (con bytes del hero de Suscripción antes y después y la tabla del anillo de foco), propuestas -/+
```
