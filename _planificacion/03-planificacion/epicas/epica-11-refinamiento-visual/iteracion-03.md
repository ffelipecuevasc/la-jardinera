# Iteración 03: Inicio — Hero y Franja de Beneficios

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §5, `DESIGN.md` §2.10, §3, §7, §11.7,
§12 y §13, el ADR-004 de `decisiones-tecnicas.md` (carrusel del hero), la bitácora de la Épica 09 · It. 02 (protocolo
de las 416 mediciones), las bitácoras de las Iteraciones 01 y 02 de esta épica y el panel «Refinado · escritorio» de la
vista previa, y las filas de DT-35 y DT-49 de `_planificacion/README.md` §12. No inventes decisiones ni cifras.

**Autorización explícita de esta iteración:** `src/pages/index.astro` (secciones `#titular` y franja de beneficios),
`src/js/modules/hero-carousel.js` (solo contador y segmentos) y `src/css/input.css` (bloque del hero). Ninguna otra
sección del Inicio. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Refinar el primer pliegue del Inicio sin cambiar su concepto: la fotografía a pleno color, sin scrims, con la tarjeta de
vidrio centrada, el titular Starlight y los mismos textos. Al rehacer el control del carrusel se corrige el anillo de
foco del botón de pausa (DT-49, D-08).

### 1.1 Decisiones aplicables

| ID | Decisión | Estado |
|:---|:---------|:-------|
| D-05 | Hero refinado aprobado en la vista previa. | Decidido (22-11-2026) |
| ADR-004 | Comportamiento del carrusel (7 s, 1000 ms, pausa, movimiento reducido). | Vigente: no cambia |
| D-08 | DT-49 del Inicio se corrige aquí; la It. 07 la verifica. | Decidido (03-12-2026) |
| D-01-I03 | Forma del anillo de foco del botón de pausa (por ejemplo, anillo doble con separación, o color de anillo distinto de `primary-fixed`). | Pendiente; se decide con las mediciones de la Tarea 3 |

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

Build, SHA-256 del script del tema y capturas del hero en los 7 viewports × 2 temas [medido] [render].

### Tarea 1: Tarjeta de vidrio [código]

1. Radio de 20 px (`rounded-[20px]` o token nuevo si la Iteración 01 lo propuso; documentarlo en `DESIGN.md` §4.3).
2. Borde `border-white/15` con brillo interior de 1 px en el borde superior y sombra con desplazamiento real
   (0 30 70 -30 de `neutral-900`), en lugar de `shadow-2xl`. Proponer el valor como token de sombra en `DESIGN.md` §4.4.
3. Ancho máximo de 880 px y relleno de 56/64 px en escritorio y de 36/24 px en móvil.
4. Tinte **sin cambios**: `bg-dark-background/60` con el mismo desenfoque y saturación.

### Tarea 2: Contenido de la tarjeta [código]

1. Titular en Noto Serif Display: «Florería» en 500 y «La Jardinera» en 400 itálica con `secondary-container`, con el
   efecto Starlight intacto. «La Jardinera» no se parte (`whitespace-nowrap` en el `span` de acento): una sola línea en
   escritorio y dos líneas limpias en móvil.
2. Párrafo en itálica 400 (no 300), ancho máximo de 34 em y 18 px desde `md`.
3. Botones: «Explorar servicios» primario sólido (`primary-brand`) con flecha; «Suscripción floral» de contorno
   (`border-neutral-50/50`, texto `neutral-50`, relleno `white/10` al pasar el cursor). Ambos en píldora (Iteración 01).
4. Fila meta sin cambios de contenido; íconos de trazo (Iteración 02).

### Tarea 3: Control del carrusel [código]

1. El botón de pausa actual se integra en un control en píldora (abajo a la derecha en escritorio y centrado en móvil):
   contador `01 / 04` con `tabular-nums`, 4 segmentos de 22 × 2 px (el activo en `secondary-container`) y el botón de
   pausa de 36 px dentro de un objetivo de 44 × 44 px.
2. `hero-carousel.js` actualiza el contador y el segmento activo en cada cambio. El contador tiene
   `aria-live="off"` (el carrusel ya se pausa y anunciarlo cada 7 s sería ruido) y los segmentos `aria-hidden`.
3. Con movimiento reducido o sin JS el control no se muestra, igual que hoy (D-05 de la Épica 09).
4. **Anillo de foco (DT-49):** hoy `ring-primary-fixed` mide ≥ 4,25:1 contra el botón pero 1,00 a 3,09:1 contra la
   tarjeta clara o fotos claras. El anillo del nuevo botón de pausa, según D-01-I03, debe medir ≥ 3:1 contra el botón y
   contra lo que lo rodea (control en píldora, tarjeta y las 4 fotos), en ambos temas. Solo tokens del proyecto.

### Tarea 4: Franja de beneficios [código]

Fondo `surface-container-low`, dos columnas separadas por una línea fina (`border-outline-variant/30`), íconos de trazo
de 28 px en `primary` sin círculo ni sombra, título en tipo oración («Despacho en el día», «Pagos seguros y
facturación») en Montserrat 600 de 15 px, como `<p>` y no como `<h4>` (evita el salto de encabezados, DT-25).

### Tarea 5: Contraste del hero [medido]

Repetir el protocolo de `DESIGN.md` §2.10: 4 fotos × 7 viewports × 2 temas, línea por línea, con el percentil 95 del
fondo. Incluir los botones de contorno, el control del carrusel y el anillo de foco del botón de pausa (DT-49). Si algo falla, aplicar la regla de §11.7 (subir a
`/65`); nunca scrims.

**No se puede omitir ni reducir:** la It. 01 cambió la familia, el peso y la escala del titular y el peso del párrafo del
hero sin repetir las 416 mediciones (bitácora de la It. 01); esta tarea es la primera medición de contraste del hero
desde esos cambios. Aquí también los 2 botones del hero pasan a 48 px de alto (`min-h-12`), que la It. 01 dejó pendiente.

### Tarea 6: Verificación y registro

1. Build; ADR-004 intacto (7 s, 1000 ms, pausa, pestaña oculta, fuera de pantalla, movimiento reducido) [render].
2. Titular con Noto Serif Display Italic: sin desplazamiento al cargar la fuente con la corrección de DT-35 de la
   It. 01, en 360×740 y 1280×800 con la red limitada [render]. Si la It. 01 corrigió otra cara, se detiene y se avisa.
3. Teclado: foco visible en el botón de pausa sobre las 4 fotos en ambos temas [render].
4. Bitácora con la tabla de contraste (incluido DT-49), propuestas -/+ (`DESIGN.md` §2.10, §4.3, §4.4, §11.7, §12;
   `_planificacion/README.md` §12, DT-49 «Inicio corregido en código; Suscripción en la It. 05») y mensaje de commit:
   `Épica 11 - Iteración 03: hero refinado, control del carrusel con foco AA (DT-49) y franja de beneficios.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Sin scrims en el hero; fotografía a pleno color; `fetchpriority="high"` solo en la foto 1.
* Efecto Starlight con su respaldo, movimiento reducido y `forced-colors`.
* Altura del hero: `min-h-[92vh]` sin cambios.
* Botón de pausa con objetivo ≥ 44 × 44 px y el patrón del ADR-004 (texto e ícono cambian, sin `aria-pressed`).

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Contraste**
    * **Dado** el hero en sus 4 fotos, 7 viewports y 2 temas,
    * **Entonces** 0 fallas AA en las mediciones del protocolo.
* **Escenario 2: Titular**
    * **Dado** 1024 y 1280 px,
    * **Entonces** «Florería La Jardinera» ocupa una línea; en 320 px, dos líneas sin cortar «La Jardinera».
* **Escenario 3: Control del carrusel**
    * **Cuando** cambia la foto,
    * **Entonces** el contador y el segmento activo coinciden con ella, y la pausa funciona con teclado.
* **Escenario 4: Jerarquía**
    * **Entonces** hay un solo botón sólido en la tarjeta y el otro es de contorno.
* **Escenario 5: Foco del botón de pausa (DT-49)**
    * **Dado** el botón de pausa enfocado con teclado sobre las 4 fotos, en ambos temas,
    * **Entonces** su anillo mide ≥ 3:1 contra el botón y contra su entorno.