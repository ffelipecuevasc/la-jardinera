# Iteración 05: Propagación a las Páginas Interiores

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §5, `DESIGN.md` §2.7, §8, §11.4, §11.5 y
§11.6, la definición de esta épica (§2.3, D-07 y D-08), las bitácoras de las Iteraciones 01 a 04, la bitácora de la Épica 10 ·
It. 05 (hero de Suscripción Floral, DT-36), las filas de DT-27 y DT-49 de `_planificacion/README.md` §12 y la decisión
D-06 (división en dos iteraciones). Recorre las 5 páginas en el sitio compilado antes de editar. No inventes decisiones.

**Autorización explícita de esta iteración:** `src/pages/servicios.astro`, `suscripcion-floral.astro`, `galeria.astro`,
`contacto.astro` y `404.astro`; `src/components/secciones/FranjaBeneficios.astro`; las plantillas de
`src/js/modules/modal.js`, `gallery.js`, `subscription.js` y `contact-form.js` solo en clases e íconos; la clase
`.modal-prose` de `src/css/input.css`; variantes móviles nuevas de `public/images/suscripcion/hero-1` a `hero-4` con
`node scripts/optimizar-imagenes.mjs` (los originales no se borran ni se reemplazan). Si D-06 divide la iteración: **05** = Servicios, Suscripción Floral y
`FranjaBeneficios`; **05b** = Galería, Contacto y 404. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Llevar a las páginas interiores los patrones del Inicio, sin cambiar su estructura: encabezados con `Ramita` y sin
sobretítulos, botones en píldora, íconos de trazo, tipografía Display y bloques de marca con contraste AA. En Suscripción
Floral, además, llevar la página móvil a la meta de Performance (DT-27) y corregir el anillo de foco del botón de pausa
del hero (DT-49).

### 1.1 Decisiones aplicables

| ID | Decisión | Estado |
|:---|:---------|:-------|
| D-05 | Sistema aprobado en la vista previa del Inicio. | Decidido (22-11-2026) |
| D-06 | Una iteración o dos (05 y 05b). | Pendiente; se decide antes de empezar |
| D-01-I05 | Confirmación de la clienta de los sobretítulos que se retiran (§1.2). | Pendiente |
| D-07 | Medición con `node scripts/psi.mjs` (mediana de 3); metas de D-01 de la Épica 10 como piso. | Decidido (03-12-2026) |
| D-08 | DT-49 de Suscripción Floral se corrige aquí; la It. 07 la verifica. | Decidido (03-12-2026) |
| D-02-I05 | DT-27: anchos de las variantes móviles de las 4 fotos del hero y su entrega (`srcset`/`sizes` o `<picture>`). | Pendiente; se decide con el inventario de la Tarea 1 |
| D-03-I05 | Forma del anillo de foco del botón de pausa de Suscripción: la misma que fijó D-01-I03 en el Inicio, salvo que las mediciones sobre estas fotos lo impidan. | Pendiente; se confirma con la Tarea 4 |
| D-04-I05 | Cómo se elimina el desborde de títulos de las tarjetas del catálogo de Servicios entre 1024 y 1100 px (Tarea 0), sin cambiar la estructura de 4 columnas ni el tamaño del token `headline-md` salvo decisión del desarrollador. Opciones, sin elegir: a) ajustar el espacio horizontal de la tarjeta o de la rejilla en ese intervalo; b) permitir el corte de palabra solo en esos títulos (`overflow-wrap` o `hyphens`); c) usar en ese intervalo un token de tamaño ya existente para el título de tarjeta (cambia el tamaño visible en esos anchos); d) cambiar el tamaño del token `headline-md` (propuesta -/+ para `tailwind.config.js` y `DESIGN.md`); e) cambiar el número de columnas en ese intervalo; f) aceptar el desborde, sin recorte, como limitación (D-06-I01 de la It. 01). | Pendiente; lo decide el desarrollador con el barrido de la Tarea 0 |

### 1.2 Sobretítulos y píldoras que se retiran (requieren D-01-I05)

Inventario al 22-11-2026, a confirmar en la Tarea 1: Contacto («Conversemos»), Galería («Colección Residencia»,
«Gestos & Recuerdos», «Escenografía Botánica», «Línea Nupcial», «El Oficio Diario», «Experiencia Fluvial» y el del
encabezado de página), Suscripción Floral (etiquetas sobre los títulos de sección y «Plan» / «Recomendado» sobre los
nombres de plan) y `FranjaBeneficios` («Valdivia Urbano», «Compra Segura»). Se evalúa cada uno: si nombra algo que el
título no dice, su información pasa al párrafo o a una etiqueta sobre la foto; si repite el título, se retira. La
insignia «Más popular» del plan destacado se conserva: es estado, no sobretítulo.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

Build, SHA-256 del script del tema y capturas de las 5 páginas en los 7 viewports × 2 temas [medido] [render].

**Defecto preexistente: títulos de tarjeta de Servicios (D-06-I01 de la It. 01; bitácora de la It. 01, §5.3 y §7).**
Con `headline-md` de 25 / 29 px, «Celebraciones» (162,8 px) desborda de 1024 a 1084 px y «Condolencias» (155,6 px) de
1024 a 1056 px; con la línea base de 24 px ya desbordaban (1024 a 1072 px y 1024 a 1044 px). No se recortan: terminan
dentro del relleno de la tarjeta. El análisis completo está en esa bitácora y no se repite aquí.

**Barrido obligatorio:** medir cada 4 px entre 1024 y 1100 px, en claro y oscuro, el desborde de los títulos de las
tarjetas del catálogo, con el ancho de cada palabra y el ancho útil de su título [medido]. Medir solo en 3 anchos dejó
pasar estas bandas en la It. 01. Con el resultado se presentan las opciones de D-04-I05 (§1.1) al desarrollador, que
decide.

**Criterio de salida:** 0 desbordes de título en todo el barrido, sin cambiar la estructura de 4 columnas ni el tamaño
del token `headline-md` sin una decisión del desarrollador.

### Tarea 1: Inventario [código]

Por página: encabezados (`✦`, sobretítulos), botones, íconos, tarjetas, bloques de marca y usos de `font-light`
restantes. Contraste actual de `FranjaBeneficios` en ambos temas [medido].

Hero de Suscripción Floral (DT-27): dimensiones, bytes y ancho mostrado (360, 768 y 1280 px) de `hero-1` a `hero-4`,
cuáles se piden antes del LCP con y sin movimiento reducido, y el elemento LCP móvil según los JSON
`it06-produccion-suscripcion-movil-*` de la Épica 10 [medido]. Con eso se propone D-02-I05.

### Tarea 2: `FranjaBeneficios` [código]

Mismo tratamiento que el banner del Inicio (It. 04, Tarea 5): `primary-brand` sólido igual en ambos temas, brillo radial,
`.bg-noise`, `IlustracionTallos` opcional e íconos de trazo sin medallón de vidrio. Todo el texto ≥ 4,5:1. Se corrige
una sola vez, en el componente, para las 3 páginas que lo usan.

### Tarea 3: Servicios [código]

Encabezado con `EncabezadoSeccion` (nivel `h1`); tarjetas del catálogo con imagen `rounded-2xl`, título Display, botón
«Ver más» en píldora de contorno de 48 px de alto (hoy 32 px, D-05-I01 de la It. 01) y fondos de tarjeta en `surface` (se evalúan las variantes `primary/10` y
`secondary/10` de `DESIGN.md` §11.2 contra el nuevo sistema y se documenta la decisión). Modal: `.modal-prose` con los
subtítulos en Display y la `Ramita` en vez del rombo dibujado con CSS (si aporta; si no, se conserva el rombo actual).

### Tarea 4: Suscripción Floral [código]

Hero de la página: tarjeta clara con la `Ramita`, título Display y bajada; respeta la solución de pausa y movimiento
reducido de la Épica 10 (DT-36): fundido de 5 s, botón `#subscription-hero-toggle` de 44 px, fotos 2 a 4 sin pedirse
antes de `load` y sin descargarse con movimiento reducido.

1. **DT-27:** variantes móviles de las 4 fotos según D-02-I05, generadas desde los originales (sin recortes que cambien
   el encuadre); `width` y `height` reales. Comparación visual antes y después por foto en 360×740 y 412×915, con
   aprobación del desarrollador, y bytes de imagen del hero antes y después en móvil [medido] [render].
2. **DT-49:** anillo de foco del botón de pausa según D-03-I05, ≥ 3:1 contra el botón y contra las 4 fotos (y sus
   variantes móviles) en ambos temas [medido]. Contraste del texto del botón ≥ 4,5:1 sobre las mismas fotos.
3. «Condiciones del servicio» y «Zonas de envío» con íconos de trazo. Tarjetas de planes: precios en Display con
   `tabular-nums`, plan destacado con anillo `primary` y la insignia «Más popular», botones en píldora y CTAs de planes de 48 px de alto (hoy 40 px, D-05-I01 de la It. 01).

### Tarea 5: Galería [código]

Encabezado de página con `EncabezadoSeccion`; capítulos con el título Display y la entrada a la derecha, sin
sobretítulo; tarjetas del acordeón y Lightbox sin cambios de comportamiento (`DESIGN.md` §11.5). El capítulo «Novias
MaGu» conserva su bloque de contraste fijo.

### Tarea 6: Contacto y 404 [código]

Contacto: encabezado sin «Conversemos», tarjetas de WhatsApp y correo con íconos de trazo, formulario con campos de
`rounded-xl`, foco de 2 px en `primary` y botón de envío en píldora; estados de envío intactos (`DESIGN.md` §11.4). 404:
`Ramita` en lugar del `✦`, «404» en Display, botón en píldora.

### Tarea 7: Verificación y registro

1. Build; 0 `✦` en `src/` [medido]; contraste de `FranjaBeneficios`, tarjetas y formulario en ambos temas [medido].
2. Red de Suscripción Floral en la vista previa local, 360×740, con y sin movimiento reducido: se pide la variante
   móvil de `hero-1`, ninguna foto de escritorio del hero, y las fotos 2 a 4 no se piden antes de `load` [medido]. La
   cifra de PageSpeed (D-07) se mide tras el push, en la Tarea 0 de la It. 06, y la definitiva en la It. 07.
3. Interacciones: modales de Servicios (apertura, trampa de foco, desplazamiento, `Escape`), acordeón de planes,
   acordeón y Lightbox de la Galería, formulario (validación sin enviar), 404 anidada.
4. Servicios: repetir el barrido de la Tarea 0 (cada 4 px entre 1024 y 1100 px, claro y oscuro) con el catálogo final
   y compararlo con el de la Tarea 0 [medido]. 0 desbordes de título en todo el barrido, con la estructura de 4
   columnas y el token `headline-md` según D-04-I05.
5. Bitácora (con bytes del hero de Suscripción antes y después y la tabla del anillo de foco), propuestas -/+
   (`DESIGN.md` §2.7, §8, §11.2, §11.4 a §11.6; `_planificacion/README.md` §12, DT-27 «corregida en código, medición en la
   It. 07» y DT-49 «corregida en código, verificación en la It. 07») y mensaje de commit:
   `Épica 11 - Iteración 05: páginas interiores con el sistema refinado, franja de beneficios AA y hero móvil de Suscripción (DT-27, DT-49).`

---

## 3. Auditoría de No-Regresión e Invariantes

* Estructura y orden de secciones de las 5 páginas sin cambios.
* Contrato de datos de `services.js` sin cambios (`DESIGN.md` §8.2).
* Galería: colores completos (prohibido `grayscale`), Lightbox en `z-[100]`.
* Formulario: etiquetas, `aria-live` del estado y apertura de WhatsApp intactos.
* Hero de Suscripción Floral: comportamiento de DT-36 intacto (5 s, pausa, pestaña oculta, fuera de pantalla,
  movimiento reducido) y `alt` aprobados en la Épica 10 sin cambios.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Franja de beneficios**
    * **Dado** Servicios, Suscripción Floral y Galería en ambos temas,
    * **Entonces** la franja mide ≥ 4,5:1 en todo su texto y se ve igual en ambos temas.
* **Escenario 2: Coherencia**
    * **Dado** las 6 páginas,
    * **Entonces** todos los encabezados de sección usan `EncabezadoSeccion` y no queda ningún `✦` ni sobretítulo no aprobado.
* **Escenario 3: Interacciones**
    * **Entonces** modales, acordeones, Lightbox y formulario se comportan igual que en la Tarea 0.
* **Escenario 4: Hero móvil de Suscripción (DT-27)**
    * **Dado** Suscripción Floral en 360×740,
    * **Entonces** se descarga la variante móvil de `hero-1`, ninguna foto de escritorio del hero, y los bytes del hero
      bajan frente a la Tarea 1, sin diferencia de encuadre aprobada como visible.
* **Escenario 5: Foco del botón de pausa (DT-49)**
    * **Entonces** su anillo mide ≥ 3:1 contra el botón y contra las 4 fotos en ambos temas.