# Iteración 05: Propagación a las Páginas Interiores

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §5, `DESIGN.md` §2.7, §8, §11.4, §11.5 y
§11.6, la definición de esta épica, las bitácoras de las Iteraciones 01 a 04 y la decisión D-06 (división en dos
iteraciones). Recorre las 5 páginas en el sitio compilado antes de editar. No inventes decisiones.

**Autorización explícita de esta iteración:** `src/pages/servicios.astro`, `suscripcion-floral.astro`, `galeria.astro`,
`contacto.astro` y `404.astro`; `src/components/secciones/FranjaBeneficios.astro`; las plantillas de
`src/js/modules/modal.js`, `gallery.js`, `subscription.js` y `contact-form.js` solo en clases e íconos; la clase
`.modal-prose` de `src/css/input.css`. Si D-06 divide la iteración: **05** = Servicios, Suscripción Floral y
`FranjaBeneficios`; **05b** = Galería, Contacto y 404. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Llevar a las páginas interiores los patrones del Inicio, sin cambiar su estructura: encabezados con `Ramita` y sin
sobretítulos, botones en píldora, íconos de trazo, tipografía Display y bloques de marca con contraste AA.

### 1.1 Decisiones aplicables

| ID | Decisión | Estado |
|:---|:---------|:-------|
| D-05 | Sistema aprobado en la vista previa del Inicio. | Decidido (22-11-2026) |
| D-06 | Una iteración o dos (05 y 05b). | Pendiente; se decide antes de empezar |
| D-01-I05 | Confirmación de la clienta de los sobretítulos que se retiran (§1.2). | Pendiente |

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

### Tarea 1: Inventario [código]

Por página: encabezados (`✦`, sobretítulos), botones, íconos, tarjetas, bloques de marca y usos de `font-light`
restantes. Contraste actual de `FranjaBeneficios` en ambos temas [medido].

### Tarea 2: `FranjaBeneficios` [código]

Mismo tratamiento que el banner del Inicio (It. 04, Tarea 5): `primary-brand` sólido igual en ambos temas, brillo radial,
`.bg-noise`, `IlustracionTallos` opcional e íconos de trazo sin medallón de vidrio. Todo el texto ≥ 4,5:1. Se corrige
una sola vez, en el componente, para las 3 páginas que lo usan.

### Tarea 3: Servicios [código]

Encabezado con `EncabezadoSeccion` (nivel `h1`); tarjetas del catálogo con imagen `rounded-2xl`, título Display, botón
«Ver más» en píldora de contorno y fondos de tarjeta en `surface` (se evalúan las variantes `primary/10` y
`secondary/10` de `DESIGN.md` §11.2 contra el nuevo sistema y se documenta la decisión). Modal: `.modal-prose` con los
subtítulos en Display y la `Ramita` en vez del rombo dibujado con CSS (si aporta; si no, se conserva el rombo actual).

### Tarea 4: Suscripción Floral [código]

Hero de la página: tarjeta clara con la `Ramita`, título Display y bajada; respeta la solución de pausa y movimiento
reducido de la Épica 10 (DT-36). «Condiciones del servicio» y «Zonas de envío» con íconos de trazo. Tarjetas de planes:
precios en Display con `tabular-nums`, plan destacado con anillo `primary` y la insignia «Más popular», botones en
píldora.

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
2. Interacciones: modales de Servicios (apertura, trampa de foco, desplazamiento, `Escape`), acordeón de planes,
   acordeón y Lightbox de la Galería, formulario (validación sin enviar), 404 anidada.
3. Bitácora, propuestas -/+ (`DESIGN.md` §2.7, §8, §11.2, §11.4 a §11.6) y mensaje de commit:
   `Épica 11 - Iteración 05: páginas interiores con el sistema refinado y franja de beneficios con contraste AA.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Estructura y orden de secciones de las 5 páginas sin cambios.
* Contrato de datos de `services.js` sin cambios (`DESIGN.md` §8.2).
* Galería: colores completos (prohibido `grayscale`), Lightbox en `z-[100]`.
* Formulario: etiquetas, `aria-live` del estado y apertura de WhatsApp intactos.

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
